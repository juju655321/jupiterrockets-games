(()=>{function fd(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=t(a?.axes[0]),d=t(a?.axes[1]),m=t(a?.axes[2]),v=t(a?.axes[3]),_=c[14]?-1:c[15]?1:f,g=c[12]?-1:c[13]?1:d;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=_<-.65,c[18]=_>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:_,dy:g,pan:m,tilt:v,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function hd(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let g of u)g();a=null}for(let[g,h,M]of[["walk","dx","dy"],["aim","pan","tilt"]]){let b=function(){y=null,c[h]=c[M]=0,x.style.transform=""},C=function(E){if(y!==E.pointerId)return;let w=T.getBoundingClientRect(),S=w.width*.36,I=E.clientX-w.left-w.width/2,L=E.clientY-w.top-w.height/2,A=S/Math.max(S,Math.hypot(I,L));c[h]=I*A/S,c[M]=L*A/S,x.style.transform="translate("+I*A+"px,"+L*A+"px)"},T=i(g),x=T.firstElementChild,y;u.push(b),T.onpointerdown=E=>{y==null&&(E.preventDefault(),t(),y=E.pointerId,T.setPointerCapture?.(y),C(E))},T.onpointermove=C,T.onpointerup=T.onpointercancel=T.onlostpointercapture=E=>{E.pointerId===y&&b()}}let d=i("road");d.onpointerdown=g=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:g.pointerId,x:g.clientX,y:g.clientY},d.setPointerCapture?.(g.pointerId))},d.onpointermove=g=>{if(a?.id!==g.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(g.clientX-a.x)*h,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(g.clientY-a.y)*h)),a.x=g.clientX,a.y=g.clientY},d.onpointerup=d.onpointercancel=d.onlostpointercapture=g=>{a?.id===g.pointerId&&(a=null)};function m(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],m();try{localStorage.setItem("dust.repair.layout",o)}catch{}},m();let v="";function _(){let g=e.pilot?e.mode:"guided";v!==g&&(f(),v=g,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",g==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=g==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:_,reset:f,enabled:l,get layout(){return o}}}var L1=["twin","heavy","rocket","twin","heavy"],ir=i=>L1[i]||"twin";var dd=i=>ir(i.model)==="rocket"?1:36;function $o(i){return ir(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var ul=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var U1=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function pd(i){return[i,...U1.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Ls=[16735235,40959,16759809,16716581,13511935,63642];var $r=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],gd=pd($r),pn=12e3;var{sin:en,cos:Us,abs:Qo,atan:K_,exp:$_,max:F1,min:$u}=Math,Fe=(i,e,t)=>F1(e,$u(i,t));function Fs(i){return i=Fe(i,0,1),i*i*(3-2*i)}var bi=i=>Fs($u((i-3920)/260,(6110-i)/260)),Wt=i=>9.64+.55*en(i/131)+.32*en(i/64)+bi(i)*1.2-.79*Fs($u((i-6e3)/250,(8050-i)/240)),Kr=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],hl=new Float32Array(pn+1);function md(i){if(!i||i===Kr.length-1)return 0;let[e,t]=Kr[i],[n,r]=Kr[i-1],[s,o]=Kr[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Kr.length;i++){let[e,t]=Kr[i-1],[n,r]=Kr[i],s=n-e,o=md(i-1)*s,a=md(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;hl[l]=t+(r-t)*Fs(c)+c*(1-c)*(o*(1-c)-a*c)}}function vt(i){if(i<=0||i>=pn)return 0;let e=Math.floor(i);return hl[e]+(i-e)*(hl[e+1]-hl[e])}var Mi=i=>(vt(i+2)-vt(i-2))*.25,ai=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],fl=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],_n=[];function oi(i,e,t){_n.push({s:i,x:vt(i)+e,kind:t})}oi(65,-2.65,"nitro");oi(65,2.65,"shield");for(let i=0;i<ai.length;i++){let[e]=ai[i],t=i%2?1:-1,n=ai[i+1]?.[0]??pn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(oi(e+25,s,fl[i%3]),i%4===2&&oi(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);oi(o,-a,fl[(i+1)%3]),oi(o,a,fl[3+[2,3,1,0,1,3][i%6]])}i+1<ai.length&&r>270&&oi(n-76,-t*(i%4===1?.25:2.8),fl[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;_n.every(t=>Qo(t.s-e)>14)&&ai.every(t=>Qo(t[0]-e)>22)&&oi(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(_n.some(r=>Qo(r.s-n)<14)||ai.some(r=>n>=r[0]-13&&n<r[0]+48))){oi(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}oi(87,-1.2,"fury");oi(245,0,"fury");var jo=_n.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<jo.length;i++){let e=Math.round((jo[i]+jo[i-1])/2);if(!(jo[i]-jo[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(_n.some(r=>Qo(r.s-n)<18)||ai.some(r=>n>=r[0]-15&&n<r[0]+70))){oi(n,0,"fury");break}}}_n.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var dl=new Float32Array(pn+1);for(let[i,e,t]of ai)for(let n=-t;n<=t;n++)dl[i+n]=e*.5*(1+Us(n*Math.PI/t));function N1(i){let e=Math.floor(i);return(i>0&&i<pn?dl[e]+(i-e)*(dl[e+1]-dl[e]):0)+(1-bi(i))*(3.5*en(i*.011)+1.3*en(i*.023)+.28*en(i*.047))+.19*en(i*.031)}function Re(i,e){let t=i-vt(e),n=Qo(t);if(n>=240)return 0;let r=1-bi(e),s=0;if(n<84){s=N1(e)+r*(t*.019*en(e*.026)+.067*en(e*.095+i*.22)+.028*Us(e*.159-i*.16));let v=Fs((n-Wt(e)+1.1)/51);if(v&&(s+=v*(13+8*en(e/48+i/26)+3*en(i/11+e/17)+6*Us(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*en(.024*e-.013*i)+.15*en(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Us(e*.052+i*.017),l=.058*i-.019*e+.81*en(.018*i+.027*e),c=en(o+.24*Us(2*o)+.065*en(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=en(l*.73+en(o)*1.23),d=1.1-1.09*Math.sqrt(f*f+.018),m=1.7+(.09+.91*r)*(u*(16.8+6.5*Us(a))+5.2*en(a*.73)+2.3*en(.041*i+.023*e)+d*(2.3+2.8*u));return n<84?s+Fs((n-20)/64)*(m-s):m*(1-Fs((n-120)/120))}var B1=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function O1(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||B1[i],model:n,bot:!e.name,x:s,s:r,y:Re(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:dd({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function xd(i=[],e=!1){let t=e?1:Fe(i.length,2,10),n=Array.from({length:t},(r,s)=>O1(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var{sin:ju,cos:z1,hypot:Qu,abs:vd,min:ea,max:tf}=Math,Jn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],ef=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function k1(i,e){let t=ef.findIndex(l=>l[0]>=e),[n,r]=ef[t-1],[s,o]=ef[t],a=Fe((.39-vd(i))*10,0,1)*Fe(ea(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*tf(0,1-vd(e-.11)*6)}function yd(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=ea(2,r+1))}function c(u,f,d,m){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Fe(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let v=ju(i.yaw),_=z1(i.yaw),g=f.dx||0,h=f.dy||0,M=.78*u/tf(1,Qu(g,h)),T=Fe(i.z+M*(v*g+_*h),-1.66,1.52),x=.58-.16*Fe(ea(T+.44,1.53-T)*3,0,1),y=Fe(i.x+M*(_*g-v*h),-x,x),b=ea(1,Qu(y-i.x,T-i.z)/M);i.x=y,i.z=T,i.moving=b>.03,i.notice-=u;let C=y+v*.364+_*.038,E=T-_*.364+v*.038,w=1/0;for(let[S,[I,L]]of Jn.entries()){let A=Qu(I-C,L-E);i.fix[S]<3&&A<w&&(w=A,i.idx=S)}return i.target=w<=.198&&i.pitch>.32?i.idx:-1,i.label=Jn[i.idx][2],i.range=w,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=ea(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:tf(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*b*ju(24*d)+.003*ju(d*19),m.group.position.set(y,k1(y,T)+i.bob,T),m.group.rotation.y=-i.yaw,m.group.scale.setScalar(1),m.group.visible=!0,m.update(d,i.hit,!0,b),b}return{init:o,stop:a,center:s,strike:l,walk:c}}var $d=0,Vf=1,jd=2;var Fa=1,Qd=2,Xi=3,Ei=0,gn=1,mt=2,dr=0,is=1,Gn=2,Gf=3,Hf=4,ep=5,Lr=100,tp=101,np=102,ip=103,rp=104,sp=200,op=201,ap=202,lp=203,Wl=204,Xl=205,cp=206,up=207,fp=208,hp=209,dp=210,pp=211,mp=212,gp=213,xp=214,Sc=0,wc=1,Tc=2,rs=3,Ac=4,Ec=5,Cc=6,Rc=7,Ic=0,vp=1,yp=2,pr=0,_p=1,bp=2,Mp=3,Sp=4,wp=5,Tp=6,Ap=7;var Wf=300,fs=301,hs=302,go=303,Pc=304,Na=306,Pn=1e3,Pr=1001,Vi=1002,Vn=1003,Ep=1004;var Ba=1005;var Xt=1006,Dc=1007;var xn=1008,Xf=1008,Ri=1009,qf=1010,Yf=1011,xo=1012,Lc=1013,qi=1014,Ii=1015,vo=1016,Uc=1017,Fc=1018,yo=1020,Zf=35902,Jf=35899,Kf=1021,$f=1022,Ln=1023,to=1026,_o=1027,Nc=1028,Bc=1029,jf=1030,Oc=1031;var zc=1033,Oa=33776,za=33777,ka=33778,Va=33779,kc=35840,Vc=35841,Gc=35842,Hc=35843,Wc=36196,Xc=37492,qc=37496,Yc=37808,Zc=37809,Jc=37810,Kc=37811,$c=37812,jc=37813,Qc=37814,eu=37815,tu=37816,nu=37817,iu=37818,ru=37819,su=37820,ou=37821,au=36492,lu=36494,cu=36495,uu=36283,fu=36284,hu=36285,du=36286;var pa=2300,ql=2301,Gl=2302,Lf=2400,Uf=2401,Ff=2402;var Cp=3200,Rp=3201;var pu=0,Ip=1,Pi="",yt="srgb",ss="srgb-linear",ma="linear",wt="srgb";var ns=7680;var Nf=519,Pp=512,Dp=513,Lp=514,Qf=515,Up=516,Fp=517,Np=518,Bp=519,Yl=35044,Rt=35048;var eh="300 es",Ai=2e3,ga=2001;var fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var nf=Math.PI/180,Zl=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function ot(i,e,t){return Math.max(e,Math.min(t,i))}function V1(i,e){return(i%e+e)%e}function rf(i,e,t){return(1-t)*i+t*e}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ct(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Zt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],m=s[o+1],v=s[o+2],_=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=m,e[t+2]=v,e[t+3]=_;return}if(f!==_||l!==d||c!==m||u!==v){let g=1-a,h=l*d+c*m+u*v+f*_,M=h>=0?1:-1,T=1-h*h;if(T>Number.EPSILON){let y=Math.sqrt(T),b=Math.atan2(y,h*M);g=Math.sin(g*b)/y,a=Math.sin(a*b)/y}let x=a*M;if(l=l*g+d*x,c=c*g+m*x,u=u*g+v*x,f=f*g+_*x,g===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],m=s[o+2],v=s[o+3];return e[t]=a*v+u*f+l*m-c*d,e[t+1]=l*v+u*d+c*f-a*m,e[t+2]=c*v+u*m+a*d-l*f,e[t+3]=u*v-a*f-l*d-c*m,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),m=l(r/2),v=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f-d*m*v;break;case"YXZ":this._x=d*u*f+c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f+d*m*v;break;case"ZXY":this._x=d*u*f-c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f-d*m*v;break;case"ZYX":this._x=d*u*f-c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f+d*m*v;break;case"YZX":this._x=d*u*f+c*m*v,this._y=c*m*f+d*u*v,this._z=c*u*v-d*m*f,this._w=c*u*f-d*m*v;break;case"XZY":this._x=d*u*f-c*m*v,this._y=c*m*f-d*u*v,this._z=c*u*v+d*m*f,this._w=c*u*f+d*m*v;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let m=.5/Math.sqrt(d+1);this._w=.25/m,this._x=(u-l)*m,this._y=(s-c)*m,this._z=(o-r)*m}else if(n>a&&n>f){let m=2*Math.sqrt(1+n-a-f);this._w=(u-l)/m,this._x=.25*m,this._y=(r+o)/m,this._z=(s+c)/m}else if(a>f){let m=2*Math.sqrt(1+a-n-f);this._w=(s-c)/m,this._x=(r+o)/m,this._y=.25*m,this._z=(l+u)/m}else{let m=2*Math.sqrt(1+f-n-a);this._w=(o-r)/m,this._x=(s+c)/m,this._y=(l+u)/m,this._z=.25*m}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ot(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let m=1-t;return this._w=m*o+t*this._w,this._x=m*n+t*this._x,this._y=m*r+t*this._y,this._z=m*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(_d.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(_d.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return sf.copy(this).projectOnVector(e),this.sub(sf)}reflect(e){return this.sub(sf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ot(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},sf=new W,_d=new Zt,it=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],m=n[5],v=n[8],_=r[0],g=r[3],h=r[6],M=r[1],T=r[4],x=r[7],y=r[2],b=r[5],C=r[8];return s[0]=o*_+a*M+l*y,s[3]=o*g+a*T+l*b,s[6]=o*h+a*x+l*C,s[1]=c*_+u*M+f*y,s[4]=c*g+u*T+f*b,s[7]=c*h+u*x+f*C,s[2]=d*_+m*M+v*y,s[5]=d*g+m*T+v*b,s[8]=d*h+m*x+v*C,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,m=c*s-o*l,v=t*f+n*d+r*m;if(v===0)return this.set(0,0,0,0,0,0,0,0,0);let _=1/v;return e[0]=f*_,e[1]=(r*c-u*n)*_,e[2]=(a*n-r*o)*_,e[3]=d*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-a*t)*_,e[6]=m*_,e[7]=(n*l-c*t)*_,e[8]=(o*t-n*s)*_,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(of.makeScale(e,t)),this}rotate(e){return this.premultiply(of.makeRotation(-e)),this}translate(e,t){return this.premultiply(of.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},of=new it;function th(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function no(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Op(){let i=no("canvas");return i.style.display="block",i}var bd={};function io(i){i in bd||(bd[i]=!0,console.warn(i))}function zp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Md=new it().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Sd=new it().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function G1(){let i={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=eo(r.r),r.g=eo(r.g),r.b=eo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Pi?ma:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return io("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ss]:{primaries:e,whitePoint:n,transfer:ma,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Md,fromXYZ:Sd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var dt=G1();function ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function eo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ns,Jl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ns===void 0&&(Ns=no("canvas")),Ns.width=e.width,Ns.height=e.height;let r=Ns.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ns}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=no("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ur(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ur(t[n]/255)*255):t[n]=ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},H1=0,ro=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Dr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(af(r[o].image)):s.push(af(r[o]))}else s=af(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function af(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Jl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var W1=0,lf=new W,Sn=class i extends fr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Pr,r=Pr,s=Xt,o=xn,a=Ln,l=Ri,c=i.DEFAULT_ANISOTROPY,u=Pi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Dr(),this.name="",this.source=new ro(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new it,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(lf).x}get height(){return this.source.getSize(lf).y}get depth(){return this.source.getSize(lf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Wf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Pr:e.x=e.x<0?0:1;break;case Vi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Pr:e.y=e.y<0?0:1;break;case Vi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Wf;Sn.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],m=l[5],v=l[9],_=l[2],g=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-_)<.01&&Math.abs(v-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+_)<.1&&Math.abs(v+g)<.1&&Math.abs(c+m+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let T=(c+1)/2,x=(m+1)/2,y=(h+1)/2,b=(u+d)/4,C=(f+_)/4,E=(v+g)/4;return T>x&&T>y?T<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(T),r=b/n,s=C/n):x>y?x<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(x),n=b/r,s=E/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=C/s,r=E/s),this.set(n,r,s,t),this}let M=Math.sqrt((g-v)*(g-v)+(f-_)*(f-_)+(d-u)*(d-u));return Math.abs(M)<.001&&(M=1),this.x=(g-v)/M,this.y=(f-_)/M,this.z=(d-u)/M,this.w=Math.acos((c+m+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ot(this.x,e.x,t.x),this.y=ot(this.y,e.y,t.y),this.z=ot(this.z,e.z,t.z),this.w=ot(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ot(this.x,e,t),this.y=ot(this.y,e,t),this.z=ot(this.z,e,t),this.w=ot(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ot(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Kl=class extends fr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Xt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Sn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Xt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ro(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ci=class extends Kl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},xa=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var $l=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=Vn,this.minFilter=Vn,this.wrapR=Pr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Si.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Si.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Si.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Si):Si.fromBufferAttribute(s,o),Si.applyMatrix4(e.matrixWorld),this.expandByPoint(Si);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),ml.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),ml.copy(n.boundingBox)),ml.applyMatrix4(e.matrixWorld),this.union(ml)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Si),Si.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ta),gl.subVectors(this.max,ta),Bs.subVectors(e.a,ta),Os.subVectors(e.b,ta),zs.subVectors(e.c,ta),Tr.subVectors(Os,Bs),Ar.subVectors(zs,Os),jr.subVectors(Bs,zs);let t=[0,-Tr.z,Tr.y,0,-Ar.z,Ar.y,0,-jr.z,jr.y,Tr.z,0,-Tr.x,Ar.z,0,-Ar.x,jr.z,0,-jr.x,-Tr.y,Tr.x,0,-Ar.y,Ar.x,0,-jr.y,jr.x,0];return!cf(t,Bs,Os,zs,gl)||(t=[1,0,0,0,1,0,0,0,1],!cf(t,Bs,Os,zs,gl))?!1:(xl.crossVectors(Tr,Ar),t=[xl.x,xl.y,xl.z],cf(t,Bs,Os,zs,gl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Si).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Si).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new W,new W,new W,new W,new W,new W,new W,new W],Si=new W,ml=new Gi,Bs=new W,Os=new W,zs=new W,Tr=new W,Ar=new W,jr=new W,ta=new W,gl=new W,xl=new W,Qr=new W;function cf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Qr.fromArray(i,s);let a=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),c=t.dot(Qr),u=n.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var X1=new Gi,na=new W,uf=new W,Hi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):X1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;na.subVectors(e,this.center);let t=na.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(na,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(uf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(na.copy(e.center).add(uf)),this.expandByPoint(na.copy(e.center).sub(uf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=new W,ff=new W,vl=new W,Er=new W,hf=new W,yl=new W,df=new W,so=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){ff.copy(e).add(t).multiplyScalar(.5),vl.copy(t).sub(e).normalize(),Er.copy(this.origin).sub(ff);let s=e.distanceTo(t)*.5,o=-this.direction.dot(vl),a=Er.dot(this.direction),l=-Er.dot(vl),c=Er.lengthSq(),u=Math.abs(1-o*o),f,d,m,v;if(u>0)if(f=o*l-a,d=o*a-l,v=s*u,f>=0)if(d>=-v)if(d<=v){let _=1/u;f*=_,d*=_,m=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;else d<=-v?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c):d<=v?(f=0,d=Math.min(Math.max(-s,-l),s),m=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),m=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),m=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(ff).addScaledVector(vl,d),m}intersectSphere(e,t){sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),r=sr.dot(sr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,s){hf.subVectors(t,e),yl.subVectors(n,e),df.crossVectors(hf,yl);let o=this.direction.dot(df),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Er.subVectors(this.origin,e);let l=a*this.direction.dot(yl.crossVectors(Er,yl));if(l<0)return null;let c=a*this.direction.dot(hf.cross(Er));if(c<0||l+c>o)return null;let u=-a*Er.dot(df);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ct=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,d,m,v,_,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,m,v,_,g)}set(e,t,n,r,s,o,a,l,c,u,f,d,m,v,_,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=m,h[7]=v,h[11]=_,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/ks.setFromMatrixColumn(e,0).length(),s=1/ks.setFromMatrixColumn(e,1).length(),o=1/ks.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,m=o*f,v=a*u,_=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=m+v*c,t[5]=d-_*c,t[9]=-a*l,t[2]=_-d*c,t[6]=v+m*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,m=l*f,v=c*u,_=c*f;t[0]=d+_*a,t[4]=v*a-m,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=m*a-v,t[6]=_+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,m=l*f,v=c*u,_=c*f;t[0]=d-_*a,t[4]=-o*f,t[8]=v+m*a,t[1]=m+v*a,t[5]=o*u,t[9]=_-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,m=o*f,v=a*u,_=a*f;t[0]=l*u,t[4]=v*c-m,t[8]=d*c+_,t[1]=l*f,t[5]=_*c+d,t[9]=m*c-v,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,m=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=_-d*f,t[8]=v*f+m,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=m*f+v,t[10]=d-_*f}else if(e.order==="XZY"){let d=o*l,m=o*c,v=a*l,_=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+_,t[5]=o*u,t[9]=m*f-v,t[2]=v*f-m,t[6]=a*u,t[10]=_*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(q1,e,Y1)}lookAt(e,t,n){let r=this.elements;return Kn.subVectors(e,t),Kn.lengthSq()===0&&(Kn.z=1),Kn.normalize(),Cr.crossVectors(n,Kn),Cr.lengthSq()===0&&(Math.abs(n.z)===1?Kn.x+=1e-4:Kn.z+=1e-4,Kn.normalize(),Cr.crossVectors(n,Kn)),Cr.normalize(),_l.crossVectors(Kn,Cr),r[0]=Cr.x,r[4]=_l.x,r[8]=Kn.x,r[1]=Cr.y,r[5]=_l.y,r[9]=Kn.y,r[2]=Cr.z,r[6]=_l.z,r[10]=Kn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],m=n[13],v=n[2],_=n[6],g=n[10],h=n[14],M=n[3],T=n[7],x=n[11],y=n[15],b=r[0],C=r[4],E=r[8],w=r[12],S=r[1],I=r[5],L=r[9],A=r[13],P=r[2],k=r[6],G=r[10],ee=r[14],j=r[3],ye=r[7],$=r[11],le=r[15];return s[0]=o*b+a*S+l*P+c*j,s[4]=o*C+a*I+l*k+c*ye,s[8]=o*E+a*L+l*G+c*$,s[12]=o*w+a*A+l*ee+c*le,s[1]=u*b+f*S+d*P+m*j,s[5]=u*C+f*I+d*k+m*ye,s[9]=u*E+f*L+d*G+m*$,s[13]=u*w+f*A+d*ee+m*le,s[2]=v*b+_*S+g*P+h*j,s[6]=v*C+_*I+g*k+h*ye,s[10]=v*E+_*L+g*G+h*$,s[14]=v*w+_*A+g*ee+h*le,s[3]=M*b+T*S+x*P+y*j,s[7]=M*C+T*I+x*k+y*ye,s[11]=M*E+T*L+x*G+y*$,s[15]=M*w+T*A+x*ee+y*le,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],m=e[14],v=e[3],_=e[7],g=e[11],h=e[15];return v*(+s*l*f-r*c*f-s*a*d+n*c*d+r*a*m-n*l*m)+_*(+t*l*m-t*c*d+s*o*d-r*o*m+r*c*u-s*l*u)+g*(+t*c*f-t*a*m-s*o*f+n*o*m+s*a*u-n*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],m=e[11],v=e[12],_=e[13],g=e[14],h=e[15],M=f*g*c-_*d*c+_*l*m-a*g*m-f*l*h+a*d*h,T=v*d*c-u*g*c-v*l*m+o*g*m+u*l*h-o*d*h,x=u*_*c-v*f*c+v*a*m-o*_*m-u*a*h+o*f*h,y=v*f*l-u*_*l-v*a*d+o*_*d+u*a*g-o*f*g,b=t*M+n*T+r*x+s*y;if(b===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let C=1/b;return e[0]=M*C,e[1]=(_*d*s-f*g*s-_*r*m+n*g*m+f*r*h-n*d*h)*C,e[2]=(a*g*s-_*l*s+_*r*c-n*g*c-a*r*h+n*l*h)*C,e[3]=(f*l*s-a*d*s-f*r*c+n*d*c+a*r*m-n*l*m)*C,e[4]=T*C,e[5]=(u*g*s-v*d*s+v*r*m-t*g*m-u*r*h+t*d*h)*C,e[6]=(v*l*s-o*g*s-v*r*c+t*g*c+o*r*h-t*l*h)*C,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*m+t*l*m)*C,e[8]=x*C,e[9]=(v*f*s-u*_*s-v*n*m+t*_*m+u*n*h-t*f*h)*C,e[10]=(o*_*s-v*a*s+v*n*c-t*_*c-o*n*h+t*a*h)*C,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*m-t*a*m)*C,e[12]=y*C,e[13]=(u*_*r-v*f*r+v*n*d-t*_*d-u*n*g+t*f*g)*C,e[14]=(v*a*r-o*_*r-v*n*l+t*_*l+o*n*g-t*a*g)*C,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*d+t*a*d)*C,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,m=s*u,v=s*f,_=o*u,g=o*f,h=a*f,M=l*c,T=l*u,x=l*f,y=n.x,b=n.y,C=n.z;return r[0]=(1-(_+h))*y,r[1]=(m+x)*y,r[2]=(v-T)*y,r[3]=0,r[4]=(m-x)*b,r[5]=(1-(d+h))*b,r[6]=(g+M)*b,r[7]=0,r[8]=(v+T)*C,r[9]=(g-M)*C,r[10]=(1-(d+_))*C,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=ks.set(r[0],r[1],r[2]).length(),o=ks.set(r[4],r[5],r[6]).length(),a=ks.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],wi.copy(this);let c=1/s,u=1/o,f=1/a;return wi.elements[0]*=c,wi.elements[1]*=c,wi.elements[2]*=c,wi.elements[4]*=u,wi.elements[5]*=u,wi.elements[6]*=u,wi.elements[8]*=f,wi.elements[9]*=f,wi.elements[10]*=f,t.setFromRotationMatrix(wi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ai,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),m=(n+r)/(n-r),v,_;if(l)v=s/(o-s),_=o*s/(o-s);else if(a===Ai)v=-(o+s)/(o-s),_=-2*o*s/(o-s);else if(a===ga)v=-o/(o-s),_=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=m,c[13]=0,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ai,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),m=-(n+r)/(n-r),v,_;if(l)v=1/(o-s),_=o/(o-s);else if(a===Ai)v=-2/(o-s),_=-(o+s)/(o-s);else if(a===ga)v=-1/(o-s),_=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=m,c[2]=0,c[6]=0,c[10]=v,c[14]=_,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},ks=new W,wi=new ct,q1=new W(0,0,0),Y1=new W(1,1,1),Cr=new W,_l=new W,Kn=new W,wd=new ct,Td=new Zt,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],m=r[10];switch(t){case"XYZ":this._y=Math.asin(ot(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,m),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ot(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,m),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ot(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,m),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ot(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,m),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ot(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,m));break;case"XZY":this._z=Math.asin(-ot(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,m),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return wd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(wd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Td.setFromEuler(this),this.setFromQuaternion(Td,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var va=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Z1=0,Ad=new W,Vs=new Zt,or=new ct,bl=new W,ia=new W,J1=new W,K1=new Zt,Ed=new W(1,0,0),Cd=new W(0,1,0),Rd=new W(0,0,1),Id={type:"added"},$1={type:"removed"},Gs={type:"childadded",child:null},pf={type:"childremoved",child:null},Tt=class i extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new wn,n=new Zt,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new ct},normalMatrix:{value:new it}}),this.matrix=new ct,this.matrixWorld=new ct,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new va,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.multiply(Vs),this}rotateOnWorldAxis(e,t){return Vs.setFromAxisAngle(e,t),this.quaternion.premultiply(Vs),this}rotateX(e){return this.rotateOnAxis(Ed,e)}rotateY(e){return this.rotateOnAxis(Cd,e)}rotateZ(e){return this.rotateOnAxis(Rd,e)}translateOnAxis(e,t){return Ad.copy(e).applyQuaternion(this.quaternion),this.position.add(Ad.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ed,e)}translateY(e){return this.translateOnAxis(Cd,e)}translateZ(e){return this.translateOnAxis(Rd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?bl.copy(e):bl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ia.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(ia,bl,this.up):or.lookAt(bl,ia,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Vs.setFromRotationMatrix(or),this.quaternion.premultiply(Vs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Id),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($1),pf.child=e,this.dispatchEvent(pf),pf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Id),Gs.child=e,this.dispatchEvent(Gs),Gs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,e,J1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ia,K1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),m=o(e.animations),v=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),m.length>0&&(n.animations=m),v.length>0&&(n.nodes=v)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new W(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ti=new W,ar=new W,mf=new W,lr=new W,Hs=new W,Ws=new W,Pd=new W,gf=new W,xf=new W,vf=new W,yf=new St,_f=new St,bf=new St,cr=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ti.subVectors(e,t),r.cross(Ti);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ti.subVectors(r,t),ar.subVectors(n,t),mf.subVectors(e,t);let o=Ti.dot(Ti),a=Ti.dot(ar),l=Ti.dot(mf),c=ar.dot(ar),u=ar.dot(mf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,m=(c*l-a*u)*d,v=(o*u-a*l)*d;return s.set(1-m-v,v,m)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return yf.setScalar(0),_f.setScalar(0),bf.setScalar(0),yf.fromBufferAttribute(e,t),_f.fromBufferAttribute(e,n),bf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(yf,s.x),o.addScaledVector(_f,s.y),o.addScaledVector(bf,s.z),o}static isFrontFacing(e,t,n,r){return Ti.subVectors(n,t),ar.subVectors(e,t),Ti.cross(ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ti.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Ti.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Hs.subVectors(r,n),Ws.subVectors(s,n),gf.subVectors(e,n);let l=Hs.dot(gf),c=Ws.dot(gf);if(l<=0&&c<=0)return t.copy(n);xf.subVectors(e,r);let u=Hs.dot(xf),f=Ws.dot(xf);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Hs,o);vf.subVectors(e,s);let m=Hs.dot(vf),v=Ws.dot(vf);if(v>=0&&m<=v)return t.copy(s);let _=m*c-l*v;if(_<=0&&c>=0&&v<=0)return a=c/(c-v),t.copy(n).addScaledVector(Ws,a);let g=u*v-m*f;if(g<=0&&f-u>=0&&m-v>=0)return Pd.subVectors(s,r),a=(f-u)/(f-u+(m-v)),t.copy(r).addScaledVector(Pd,a);let h=1/(g+_+d);return o=_*h,a=d*h,t.copy(n).addScaledVector(Hs,o).addScaledVector(Ws,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},kp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Rr={h:0,s:0,l:0},Ml={h:0,s:0,l:0};function Mf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,dt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=dt.workingColorSpace){return this.r=e,this.g=t,this.b=n,dt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=dt.workingColorSpace){if(e=V1(e,1),t=ot(t,0,1),n=ot(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Mf(o,s,e+1/3),this.g=Mf(o,s,e),this.b=Mf(o,s,e-1/3)}return dt.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=kp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=eo(e.r),this.g=eo(e.g),this.b=eo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return dt.workingToColorSpace(Mn.copy(this),e),Math.round(ot(Mn.r*255,0,255))*65536+Math.round(ot(Mn.g*255,0,255))*256+Math.round(ot(Mn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=dt.workingColorSpace){dt.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=dt.workingColorSpace){return dt.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=yt){dt.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Rr),this.setHSL(Rr.h+e,Rr.s+t,Rr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Rr),e.getHSL(Ml);let n=rf(Rr.h,Ml.h,t),r=rf(Rr.s,Ml.s,t),s=rf(Rr.l,Ml.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ge;Ge.NAMES=kp;var j1=0,ui=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=is,this.side=Ei,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Wl,this.blendDst=Xl,this.blendEquation=Lr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Nf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==Ei&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Wl&&(n.blendSrc=this.blendSrc),this.blendDst!==Xl&&(n.blendDst=this.blendDst),this.blendEquation!==Lr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Nf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends ui{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var $t=new W,Sl=new Ne,Q1=0,nt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:Q1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Yl,this.updateRanges=[],this.gpuType=Ii,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Sl.fromBufferAttribute(this,t),Sl.applyMatrix3(e),this.setXY(t,Sl.x,Sl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix3(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyMatrix4(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.applyNormalMatrix(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)$t.fromBufferAttribute(this,t),$t.transformDirection(e),this.setXYZ(t,$t.x,$t.y,$t.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Yl&&(e.usage=this.usage),e}};var ya=class extends nt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var _a=class extends nt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends nt{constructor(e,t,n){super(new Float32Array(e),t,n)}},em=0,li=new ct,Sf=new Tt,Xs=new W,$n=new Gi,ra=new Gi,an=new W,et=class i extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:em++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(th(e)?_a:ya)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new it().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return li.makeRotationFromQuaternion(e),this.applyMatrix4(li),this}rotateX(e){return li.makeRotationX(e),this.applyMatrix4(li),this}rotateY(e){return li.makeRotationY(e),this.applyMatrix4(li),this}rotateZ(e){return li.makeRotationZ(e),this.applyMatrix4(li),this}translate(e,t,n){return li.makeTranslation(e,t,n),this.applyMatrix4(li),this}scale(e,t,n){return li.makeScale(e,t,n),this.applyMatrix4(li),this}lookAt(e){return Sf.lookAt(e),Sf.updateMatrix(),this.applyMatrix4(Sf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Xs).negate(),this.translate(Xs.x,Xs.y,Xs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];$n.setFromBufferAttribute(s),this.morphTargetsRelative?(an.addVectors(this.boundingBox.min,$n.min),this.boundingBox.expandByPoint(an),an.addVectors(this.boundingBox.max,$n.max),this.boundingBox.expandByPoint(an)):(this.boundingBox.expandByPoint($n.min),this.boundingBox.expandByPoint($n.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if($n.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ra.setFromBufferAttribute(a),this.morphTargetsRelative?(an.addVectors($n.min,ra.min),$n.expandByPoint(an),an.addVectors($n.max,ra.max),$n.expandByPoint(an)):($n.expandByPoint(ra.min),$n.expandByPoint(ra.max))}$n.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)an.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(an));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)an.fromBufferAttribute(a,c),l&&(Xs.fromBufferAttribute(e,c),an.add(Xs)),r=Math.max(r,n.distanceToSquared(an))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new nt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let E=0;E<n.count;E++)a[E]=new W,l[E]=new W;let c=new W,u=new W,f=new W,d=new Ne,m=new Ne,v=new Ne,_=new W,g=new W;function h(E,w,S){c.fromBufferAttribute(n,E),u.fromBufferAttribute(n,w),f.fromBufferAttribute(n,S),d.fromBufferAttribute(s,E),m.fromBufferAttribute(s,w),v.fromBufferAttribute(s,S),u.sub(c),f.sub(c),m.sub(d),v.sub(d);let I=1/(m.x*v.y-v.x*m.y);isFinite(I)&&(_.copy(u).multiplyScalar(v.y).addScaledVector(f,-m.y).multiplyScalar(I),g.copy(f).multiplyScalar(m.x).addScaledVector(u,-v.x).multiplyScalar(I),a[E].add(_),a[w].add(_),a[S].add(_),l[E].add(g),l[w].add(g),l[S].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let E=0,w=M.length;E<w;++E){let S=M[E],I=S.start,L=S.count;for(let A=I,P=I+L;A<P;A+=3)h(e.getX(A+0),e.getX(A+1),e.getX(A+2))}let T=new W,x=new W,y=new W,b=new W;function C(E){y.fromBufferAttribute(r,E),b.copy(y);let w=a[E];T.copy(w),T.sub(y.multiplyScalar(y.dot(w))).normalize(),x.crossVectors(b,w);let I=x.dot(l[E])<0?-1:1;o.setXYZW(E,T.x,T.y,T.z,I)}for(let E=0,w=M.length;E<w;++E){let S=M[E],I=S.start,L=S.count;for(let A=I,P=I+L;A<P;A+=3)C(e.getX(A+0)),C(e.getX(A+1)),C(e.getX(A+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new nt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,m=n.count;d<m;d++)n.setXYZ(d,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let d=0,m=e.count;d<m;d+=3){let v=e.getX(d+0),_=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,v),s.fromBufferAttribute(t,_),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,v),l.fromBufferAttribute(n,_),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(v,a.x,a.y,a.z),n.setXYZ(_,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,m=t.count;d<m;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)an.fromBufferAttribute(e,t),an.normalize(),e.setXYZ(t,an.x,an.y,an.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),m=0,v=0;for(let _=0,g=l.length;_<g;_++){a.isInterleavedBufferAttribute?m=l[_]*a.data.stride+a.offset:m=l[_]*u;for(let h=0;h<u;h++)d[v++]=c[m++]}return new nt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],m=e(d,n);l.push(m)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let m=c[f];u.push(m.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,m=f.length;d<m;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Dd=new ct,es=new so,wl=new Hi,Ld=new W,Tl=new W,Al=new W,El=new W,wf=new W,Cl=new W,Ud=new W,Rl=new W,tt=class extends Tt{constructor(e=new et,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Cl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(wf.fromBufferAttribute(f,e),o?Cl.addScaledVector(wf,u):Cl.addScaledVector(wf.sub(t),u))}t.add(Cl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wl.copy(n.boundingSphere),wl.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(wl.containsPoint(es.origin)===!1&&(es.intersectSphere(wl,Ld)===null||es.origin.distanceToSquared(Ld)>(e.far-e.near)**2))&&(Dd.copy(s).invert(),es.copy(e.ray).applyMatrix4(Dd),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,m=s.drawRange;if(a!==null)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){let g=d[v],h=o[g.materialIndex],M=Math.max(g.start,m.start),T=Math.min(a.count,Math.min(g.start+g.count,m.start+m.count));for(let x=M,y=T;x<y;x+=3){let b=a.getX(x),C=a.getX(x+1),E=a.getX(x+2);r=Il(this,h,e,n,c,u,f,b,C,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),_=Math.min(a.count,m.start+m.count);for(let g=v,h=_;g<h;g+=3){let M=a.getX(g),T=a.getX(g+1),x=a.getX(g+2);r=Il(this,o,e,n,c,u,f,M,T,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let v=0,_=d.length;v<_;v++){let g=d[v],h=o[g.materialIndex],M=Math.max(g.start,m.start),T=Math.min(l.count,Math.min(g.start+g.count,m.start+m.count));for(let x=M,y=T;x<y;x+=3){let b=x,C=x+1,E=x+2;r=Il(this,h,e,n,c,u,f,b,C,E),r&&(r.faceIndex=Math.floor(x/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let v=Math.max(0,m.start),_=Math.min(l.count,m.start+m.count);for(let g=v,h=_;g<h;g+=3){let M=g,T=g+1,x=g+2;r=Il(this,o,e,n,c,u,f,M,T,x),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function tm(i,e,t,n,r,s,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ei,a),l===null)return null;Rl.copy(a),Rl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Rl);return c<t.near||c>t.far?null:{distance:c,point:Rl.clone(),object:i}}function Il(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Tl),i.getVertexPosition(l,Al),i.getVertexPosition(c,El);let u=tm(i,e,t,n,Tl,Al,El,Ud);if(u){let f=new W;cr.getBarycoord(Ud,Tl,Al,El,f),r&&(u.uv=cr.getInterpolatedAttribute(r,a,l,c,f,new Ne)),s&&(u.uv1=cr.getInterpolatedAttribute(s,a,l,c,f,new Ne)),o&&(u.normal=cr.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new W,materialIndex:0};cr.getNormal(Tl,Al,El,d.normal),u.face=d,u.barycoord=f}return u}var ln=class i extends et{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,m=0;v("z","y","x",-1,-1,n,t,e,o,s,0),v("z","y","x",1,-1,n,t,-e,o,s,1),v("x","z","y",1,1,e,n,t,r,o,2),v("x","z","y",1,-1,e,n,-t,r,o,3),v("x","y","z",1,-1,e,t,n,r,s,4),v("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function v(_,g,h,M,T,x,y,b,C,E,w){let S=x/C,I=y/E,L=x/2,A=y/2,P=b/2,k=C+1,G=E+1,ee=0,j=0,ye=new W;for(let $=0;$<G;$++){let le=$*I-A;for(let re=0;re<k;re++){let te=re*S-L;ye[_]=te*M,ye[g]=le*T,ye[h]=P,c.push(ye.x,ye.y,ye.z),ye[_]=0,ye[g]=0,ye[h]=b>0?1:-1,u.push(ye.x,ye.y,ye.z),f.push(re/C),f.push(1-$/E),ee+=1}}for(let $=0;$<E;$++)for(let le=0;le<C;le++){let re=d+le+k*$,te=d+le+k*($+1),Me=d+(le+1)+k*($+1),ae=d+(le+1)+k*$;l.push(re,te,ae),l.push(te,Me,ae),j+=6}a.addGroup(m,j,w),m+=j,d+=ee}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let r in n)e[r]=n[r]}return e}function nm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function nh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:dt.workingColorSpace}var Vp={clone:ds,merge:Tn},im=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,rm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends ui{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=im,this.fragmentShader=rm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=nm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},ba=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ct,this.projectionMatrix=new ct,this.projectionMatrixInverse=new ct,this.coordinateSystem=Ai,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Ir=new W,Fd=new Ne,Nd=new Ne,mn=class extends ba{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Zl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(nf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Zl*2*Math.atan(Math.tan(nf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Ir.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z),Ir.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Ir.x,Ir.y).multiplyScalar(-e/Ir.z)}getViewSize(e,t){return this.getViewBounds(e,Fd,Nd),t.subVectors(Nd,Fd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(nf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},qs=-90,Ys=1,jl=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(qs,Ys,e,t);r.layers=this.layers,this.add(r);let s=new mn(qs,Ys,e,t);s.layers=this.layers,this.add(s);let o=new mn(qs,Ys,e,t);o.layers=this.layers,this.add(o);let a=new mn(qs,Ys,e,t);a.layers=this.layers,this.add(a);let l=new mn(qs,Ys,e,t);l.layers=this.layers,this.add(l);let c=new mn(qs,Ys,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ai)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ga)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),m=e.getActiveMipmapLevel(),v=e.xr.enabled;e.xr.enabled=!1;let _=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=_,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,m),e.xr.enabled=v,n.texture.needsPMREMUpdate=!0}},Ma=class extends Sn{constructor(e=[],t=fs,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},Ql=class extends ci{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Ma(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new ln(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:dr});s.uniforms.tEquirect.value=t;let o=new tt(r,s),a=t.minFilter;return t.minFilter===xn&&(t.minFilter=Xt),new jl(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},Pt=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},sm={type:"move"},oo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Pt,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Pt,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Pt,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let _ of e.hand.values()){let g=t.getJointPose(_,n),h=this._getHandJoint(c,_);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),m=.02,v=.005;c.inputState.pinching&&d>m+v?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=m-v&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(sm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new Pt;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Sa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var ao=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},wa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Yl,this.updateRanges=[],this.version=0,this.uuid=Dr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new W,lo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Ct(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Ct(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Ct(t,this.array),n=Ct(n,this.array),r=Ct(r,this.array),s=Ct(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new nt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},co=class extends ui{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Zs,sa=new W,Js=new W,Ks=new W,$s=new Ne,oa=new Ne,Gp=new ct,Pl=new W,aa=new W,Dl=new W,Bd=new Ne,Tf=new Ne,Od=new Ne,Ta=class extends Tt{constructor(e=new co){if(super(),this.isSprite=!0,this.type="Sprite",Zs===void 0){Zs=new et;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new wa(t,5);Zs.setIndex([0,1,2,0,2,3]),Zs.setAttribute("position",new lo(n,3,0,!1)),Zs.setAttribute("uv",new lo(n,2,3,!1))}this.geometry=Zs,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Js.setFromMatrixScale(this.matrixWorld),Gp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Ks.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Js.multiplyScalar(-Ks.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ll(Pl.set(-.5,-.5,0),Ks,o,Js,r,s),Ll(aa.set(.5,-.5,0),Ks,o,Js,r,s),Ll(Dl.set(.5,.5,0),Ks,o,Js,r,s),Bd.set(0,0),Tf.set(1,0),Od.set(1,1);let a=e.ray.intersectTriangle(Pl,aa,Dl,!1,sa);if(a===null&&(Ll(aa.set(-.5,.5,0),Ks,o,Js,r,s),Tf.set(0,1),a=e.ray.intersectTriangle(Pl,Dl,aa,!1,sa),a===null))return;let l=e.ray.origin.distanceTo(sa);l<e.near||l>e.far||t.push({distance:l,point:sa.clone(),uv:cr.getInterpolation(sa,Pl,aa,Dl,Bd,Tf,Od,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ll(i,e,t,n,r,s){$s.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(oa.x=s*$s.x-r*$s.y,oa.y=r*$s.x+s*$s.y):oa.copy($s),i.copy(e),i.x+=oa.x,i.y+=oa.y,i.applyMatrix4(Gp)}var Dn=class extends Sn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=Vn,u=Vn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var cn=class extends nt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},js=new ct,zd=new ct,Ul=[],kd=new Gi,om=new ct,la=new tt,ca=new Hi,un=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new cn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,om)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),kd.copy(e.boundingBox).applyMatrix4(js),this.boundingBox.union(kd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,js),ca.copy(e.boundingSphere).applyMatrix4(js),this.boundingSphere.union(ca)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(la.geometry=this.geometry,la.material=this.material,la.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ca.copy(this.boundingSphere),ca.applyMatrix4(n),e.ray.intersectsSphere(ca)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,js),zd.multiplyMatrices(n,js),la.matrixWorld=zd,la.raycast(e,Ul);for(let o=0,a=Ul.length;o<a;o++){let l=Ul[o];l.instanceId=s,l.object=this,t.push(l)}Ul.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new cn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(r*this.count),r,this.count,Nc,Ii));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Af=new W,am=new W,lm=new it,zi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Af.subVectors(n,t).cross(am.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Af),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||lm.getNormalMatrix(e),r=this.coplanarPoint(Af).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Hi,cm=new Ne(.5,.5),Fl=new W,uo=class{constructor(e=new zi,t=new zi,n=new zi,r=new zi,s=new zi,o=new zi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ai,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],m=s[7],v=s[8],_=s[9],g=s[10],h=s[11],M=s[12],T=s[13],x=s[14],y=s[15];if(r[0].setComponents(c-o,m-u,h-v,y-M).normalize(),r[1].setComponents(c+o,m+u,h+v,y+M).normalize(),r[2].setComponents(c+a,m+f,h+_,y+T).normalize(),r[3].setComponents(c-a,m-f,h-_,y-T).normalize(),n)r[4].setComponents(l,d,g,x).normalize(),r[5].setComponents(c-l,m-d,h-g,y-x).normalize();else if(r[4].setComponents(c-l,m-d,h-g,y-x).normalize(),t===Ai)r[5].setComponents(c+l,m+d,h+g,y+x).normalize();else if(t===ga)r[5].setComponents(l,d,g,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=cm.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Fl.x=r.normal.x>0?e.max.x:e.min.x,Fl.y=r.normal.y>0?e.max.y:e.min.y,Fl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Fl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var fo=class extends ui{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},ec=new W,tc=new W,Vd=new ct,ua=new so,Nl=new Hi,Ef=new W,Gd=new W,nc=class extends Tt{constructor(e=new et,t=new fo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)ec.fromBufferAttribute(t,r-1),tc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=ec.distanceTo(tc);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Nl.copy(n.boundingSphere),Nl.applyMatrix4(r),Nl.radius+=s,e.ray.intersectsSphere(Nl)===!1)return;Vd.copy(r).invert(),ua.copy(e.ray).applyMatrix4(Vd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let m=Math.max(0,o.start),v=Math.min(u.count,o.start+o.count);for(let _=m,g=v-1;_<g;_+=c){let h=u.getX(_),M=u.getX(_+1),T=Bl(this,e,ua,l,h,M,_);T&&t.push(T)}if(this.isLineLoop){let _=u.getX(v-1),g=u.getX(m),h=Bl(this,e,ua,l,_,g,v-1);h&&t.push(h)}}else{let m=Math.max(0,o.start),v=Math.min(d.count,o.start+o.count);for(let _=m,g=v-1;_<g;_+=c){let h=Bl(this,e,ua,l,_,_+1,_);h&&t.push(h)}if(this.isLineLoop){let _=Bl(this,e,ua,l,v-1,m,v-1);_&&t.push(_)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Bl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(ec.fromBufferAttribute(a,r),tc.fromBufferAttribute(a,s),t.distanceSqToSegment(ec,tc,Ef,Gd)>n)return;Ef.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ef);if(!(c<e.near||c>e.far))return{distance:c,point:Gd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Hd=new W,Wd=new W,Aa=class extends nc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Hd.fromBufferAttribute(t,r),Wd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Hd.distanceTo(Wd);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var ho=class extends ui{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Xd=new ct,Bf=new so,Ol=new Hi,zl=new W,hr=class extends Tt{constructor(e=new et,t=new ho){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ol.copy(n.boundingSphere),Ol.applyMatrix4(r),Ol.radius+=s,e.ray.intersectsSphere(Ol)===!1)return;Xd.copy(r).invert(),Bf.copy(e.ray).applyMatrix4(Xd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),m=Math.min(c.count,o.start+o.count);for(let v=d,_=m;v<_;v++){let g=c.getX(v);zl.fromBufferAttribute(f,g),qd(zl,g,l,r,e,t,this)}}else{let d=Math.max(0,o.start),m=Math.min(f.count,o.start+o.count);for(let v=d,_=m;v<_;v++)zl.fromBufferAttribute(f,v),qd(zl,v,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function qd(i,e,t,n,r,s,o){let a=Bf.distanceSqToPoint(i);if(a<t){let l=new W;Bf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var fn=class extends Sn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends Sn{constructor(e,t,n=qi,r,s,o,a=Vn,l=Vn,c,u=to,f=1){if(u!==to&&u!==_o)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ro(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ea=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wi=class i extends et{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],m=[],v=0,_=[],g=n/2,h=0;M(),o===!1&&(e>0&&T(!0),t>0&&T(!1)),this.setIndex(u),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(m,2));function M(){let x=new W,y=new W,b=0,C=(t-e)/n;for(let E=0;E<=s;E++){let w=[],S=E/s,I=S*(t-e)+e;for(let L=0;L<=r;L++){let A=L/r,P=A*l+a,k=Math.sin(P),G=Math.cos(P);y.x=I*k,y.y=-S*n+g,y.z=I*G,f.push(y.x,y.y,y.z),x.set(k,C,G).normalize(),d.push(x.x,x.y,x.z),m.push(A,1-S),w.push(v++)}_.push(w)}for(let E=0;E<r;E++)for(let w=0;w<s;w++){let S=_[w][E],I=_[w+1][E],L=_[w+1][E+1],A=_[w][E+1];(e>0||w!==0)&&(u.push(S,I,A),b+=3),(t>0||w!==s-1)&&(u.push(I,L,A),b+=3)}c.addGroup(h,b,0),h+=b}function T(x){let y=v,b=new Ne,C=new W,E=0,w=x===!0?e:t,S=x===!0?1:-1;for(let L=1;L<=r;L++)f.push(0,g*S,0),d.push(0,S,0),m.push(.5,.5),v++;let I=v;for(let L=0;L<=r;L++){let P=L/r*l+a,k=Math.cos(P),G=Math.sin(P);C.x=w*G,C.y=g*S,C.z=w*k,f.push(C.x,C.y,C.z),d.push(0,S,0),b.x=k*.5+.5,b.y=G*.5*S+.5,m.push(b.x,b.y),v++}for(let L=0;L<r;L++){let A=y+L,P=I+L;x===!0?u.push(P,P+1,A):u.push(P+1,P,A),E+=3}c.addGroup(h,E,x===!0?1:2),h+=E}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var fi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,m=(o-u)/d;return(r+m)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ne:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],o=[],a=new W,l=new ct;for(let m=0;m<=e;m++){let v=m/e;r[m]=this.getTangentAt(v,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let m=1;m<=e;m++){if(s[m]=s[m-1].clone(),o[m]=o[m-1].clone(),a.crossVectors(r[m-1],r[m]),a.length()>Number.EPSILON){a.normalize();let v=Math.acos(ot(r[m-1].dot(r[m]),-1,1));s[m].applyMatrix4(l.makeRotationAxis(a,v))}o[m].crossVectors(r[m],s[m])}if(t===!0){let m=Math.acos(ot(s[0].dot(s[e]),-1,1));m/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(m=-m);for(let v=1;v<=e;v++)s[v].applyMatrix4(l.makeRotationAxis(r[v],m*v)),o[v].crossVectors(r[v],s[v])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ca=class extends fi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,m=c-this.aY;l=d*u-m*f+this.aX,c=d*f+m*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},ic=class extends Ca{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ih(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,m=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,m*=u,r(o,a,d,m)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var kl=new W,Cf=new ih,Rf=new ih,If=new ih,jn=class extends fi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(kl.subVectors(r[0],r[1]).add(r[0]),c=kl);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(kl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=kl),this.curveType==="centripetal"||this.curveType==="chordal"){let m=this.curveType==="chordal"?.5:.25,v=Math.pow(c.distanceToSquared(f),m),_=Math.pow(f.distanceToSquared(d),m),g=Math.pow(d.distanceToSquared(u),m);_<1e-4&&(_=1),v<1e-4&&(v=_),g<1e-4&&(g=_),Cf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,v,_,g),Rf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,v,_,g),If.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,v,_,g)}else this.curveType==="catmullrom"&&(Cf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Rf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),If.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Cf.calc(l),Rf.calc(l),If.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Yd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function um(i,e){let t=1-i;return t*t*e}function fm(i,e){return 2*(1-i)*i*e}function hm(i,e){return i*i*e}function ha(i,e,t,n){return um(i,e)+fm(i,t)+hm(i,n)}function dm(i,e){let t=1-i;return t*t*t*e}function pm(i,e){let t=1-i;return 3*t*t*i*e}function mm(i,e){return 3*(1-i)*i*i*e}function gm(i,e){return i*i*i*e}function da(i,e,t,n,r){return dm(i,e)+pm(i,t)+mm(i,n)+gm(i,r)}var rc=class extends fi{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(da(e,r.x,s.x,o.x,a.x),da(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sc=class extends fi{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(da(e,r.x,s.x,o.x,a.x),da(e,r.y,s.y,o.y,a.y),da(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends fi{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends fi{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends fi{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ha(e,r.x,s.x,o.x),ha(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ra=class extends fi{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(ha(e,r.x,s.x,o.x),ha(e,r.y,s.y,o.y),ha(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends fi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Yd(a,l.x,c.x,u.x,f.x),Yd(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},xm=Object.freeze({__proto__:null,ArcCurve:ic,CatmullRomCurve3:jn,CubicBezierCurve:rc,CubicBezierCurve3:sc,EllipseCurve:Ca,LineCurve:oc,LineCurve3:ac,QuadraticBezierCurve:lc,QuadraticBezierCurve3:Ra,SplineCurve:cc});var Ci=class i extends et{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ot(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new W,d=new Ne,m=new W,v=new W,_=new W,g=0,h=0;for(let M=0;M<=e.length-1;M++)switch(M){case 0:g=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,m.x=h*1,m.y=-g,m.z=h*0,_.copy(m),m.normalize(),l.push(m.x,m.y,m.z);break;case e.length-1:l.push(_.x,_.y,_.z);break;default:g=e[M+1].x-e[M].x,h=e[M+1].y-e[M].y,m.x=h*1,m.y=-g,m.z=h*0,v.copy(m),m.x+=_.x,m.y+=_.y,m.z+=_.z,m.normalize(),l.push(m.x,m.y,m.z),_.copy(v)}for(let M=0;M<=t;M++){let T=n+M*u*r,x=Math.sin(T),y=Math.cos(T);for(let b=0;b<=e.length-1;b++){f.x=e[b].x*x,f.y=e[b].y,f.z=e[b].x*y,o.push(f.x,f.y,f.z),d.x=M/t,d.y=b/(e.length-1),a.push(d.x,d.y);let C=l[3*b+0]*x,E=l[3*b+1],w=l[3*b+0]*y;c.push(C,E,w)}}for(let M=0;M<t;M++)for(let T=0;T<e.length-1;T++){let x=T+M*e.length,y=x,b=x+e.length,C=x+e.length+1,E=x+1;s.push(y,b,E),s.push(C,E,b)}this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var zt=class i extends et{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,m=[],v=[],_=[],g=[];for(let h=0;h<u;h++){let M=h*d-o;for(let T=0;T<c;T++){let x=T*f-s;v.push(x,-M,0),_.push(0,0,1),g.push(T/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let M=0;M<a;M++){let T=M+c*h,x=M+c*(h+1),y=M+1+c*(h+1),b=M+1+c*h;m.push(T,x,b),m.push(x,y,b)}this.setIndex(m),this.setAttribute("position",new Ze(v,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ia=class i extends et{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,d=(t-e)/r,m=new W,v=new Ne;for(let _=0;_<=r;_++){for(let g=0;g<=n;g++){let h=s+g/n*o;m.x=f*Math.cos(h),m.y=f*Math.sin(h),l.push(m.x,m.y,m.z),c.push(0,0,1),v.x=(m.x/t+1)/2,v.y=(m.y/t+1)/2,u.push(v.x,v.y)}f+=d}for(let _=0;_<r;_++){let g=_*(n+1);for(let h=0;h<n;h++){let M=h+g,T=M,x=M+n+1,y=M+n+2,b=M+1;a.push(T,x,b),a.push(x,y,b)}}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var jt=class i extends et{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new W,d=new W,m=[],v=[],_=[],g=[];for(let h=0;h<=n;h++){let M=[],T=h/n,x=0;h===0&&o===0?x=.5/t:h===n&&l===Math.PI&&(x=-.5/t);for(let y=0;y<=t;y++){let b=y/t;f.x=-e*Math.cos(r+b*s)*Math.sin(o+T*a),f.y=e*Math.cos(o+T*a),f.z=e*Math.sin(r+b*s)*Math.sin(o+T*a),v.push(f.x,f.y,f.z),d.copy(f).normalize(),_.push(d.x,d.y,d.z),g.push(b+x,1-T),M.push(c++)}u.push(M)}for(let h=0;h<n;h++)for(let M=0;M<t;M++){let T=u[h][M+1],x=u[h][M],y=u[h+1][M],b=u[h+1][M+1];(h!==0||o>0)&&m.push(T,x,b),(h!==n-1||l<Math.PI)&&m.push(x,y,b)}this.setIndex(m),this.setAttribute("position",new Ze(v,3)),this.setAttribute("normal",new Ze(_,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mt=class i extends et{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new W,f=new W,d=new W;for(let m=0;m<=n;m++)for(let v=0;v<=r;v++){let _=v/r*s,g=m/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(_),f.y=(e+t*Math.cos(g))*Math.sin(_),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(_),u.y=e*Math.sin(_),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(v/r),c.push(m/n)}for(let m=1;m<=n;m++)for(let v=1;v<=r;v++){let _=(r+1)*m+v-1,g=(r+1)*(m-1)+v-1,h=(r+1)*(m-1)+v,M=(r+1)*m+v;o.push(_,g,M),o.push(g,h,M)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Ur=class i extends et{constructor(e=new Ra(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Ne,u=new W,f=[],d=[],m=[],v=[];_(),this.setIndex(v),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(m,2));function _(){for(let T=0;T<t;T++)g(T);g(s===!1?t:0),M(),h()}function g(T){u=e.getPointAt(T/t,u);let x=o.normals[T],y=o.binormals[T];for(let b=0;b<=r;b++){let C=b/r*Math.PI*2,E=Math.sin(C),w=-Math.cos(C);l.x=w*x.x+E*y.x,l.y=w*x.y+E*y.y,l.z=w*x.z+E*y.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let T=1;T<=t;T++)for(let x=1;x<=r;x++){let y=(r+1)*(T-1)+(x-1),b=(r+1)*T+(x-1),C=(r+1)*T+x,E=(r+1)*(T-1)+x;v.push(y,b,E),v.push(b,C,E)}}function M(){for(let T=0;T<=t;T++)for(let x=0;x<=r;x++)c.x=T/t,c.y=x/r,m.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new xm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ht=class extends ui{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Pa=class extends ui{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=pu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Ic,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},uc=class extends ui{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Cp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},fc=class extends ui{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Vl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function vm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var as=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},hc=class extends as{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Lf,endingEnd:Lf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Uf:s=e,a=2*t-n;break;case Ff:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Uf:o=e,l=2*n-t;break;case Ff:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,m=this._weightNext,v=(n-t)/(r-t),_=v*v,g=_*v,h=-d*g+2*d*_-d*v,M=(1+d)*g+(-1.5-2*d)*_+(-.5+d)*v+1,T=(-1-m)*g+(1.5+m)*_+.5*v,x=m*g-m*_;for(let y=0;y!==a;++y)s[y]=h*o[u+y]+M*o[c+y]+T*o[l+y]+x*o[f+y];return s}},dc=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},pc=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},Qn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Vl(t,this.TimeBufferType),this.values=Vl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Vl(e.times,Array),values:Vl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new hc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case pa:t=this.InterpolantFactoryMethodDiscrete;break;case ql:t=this.InterpolantFactoryMethodLinear;break;case Gl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return pa;case this.InterpolantFactoryMethodLinear:return ql;case this.InterpolantFactoryMethodSmooth:return Gl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&vm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Gl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,d=f-n,m=f+n;for(let v=0;v!==n;++v){let _=t[f+v];if(_!==t[d+v]||_!==t[m+v]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let m=0;m!==n;++m)t[d+m]=t[f+m]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};Qn.prototype.ValueTypeName="";Qn.prototype.TimeBufferType=Float32Array;Qn.prototype.ValueBufferType=Float32Array;Qn.prototype.DefaultInterpolation=ql;var Fr=class extends Qn{constructor(e,t,n){super(e,t,n)}};Fr.prototype.ValueTypeName="bool";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=pa;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var mc=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}};mc.prototype.ValueTypeName="color";var gc=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}};gc.prototype.ValueTypeName="number";var xc=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Zt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Da=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new xc(this.times,this.values,this.getValueSize(),e)}};Da.prototype.ValueTypeName="quaternion";Da.prototype.InterpolantFactoryMethodSmooth=void 0;var Nr=class extends Qn{constructor(e,t,n){super(e,t,n)}};Nr.prototype.ValueTypeName="string";Nr.prototype.ValueBufferType=Array;Nr.prototype.DefaultInterpolation=pa;Nr.prototype.InterpolantFactoryMethodLinear=void 0;Nr.prototype.InterpolantFactoryMethodSmooth=void 0;var vc=class extends Qn{constructor(e,t,n,r){super(e,t,n,r)}};vc.prototype.ValueTypeName="vector";var Hl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},yc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let m=c[f],v=c[f+1];if(m.global&&(m.lastIndex=0),m.test(u))return v}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Hp=new yc,po=class{constructor(e){this.manager=e!==void 0?e:Hp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};po.DEFAULT_MATERIAL_NAME="__DEFAULT";var Qs=new WeakMap,_c=class extends po{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Hl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=Qs.get(o);f===void 0&&(f=[],Qs.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=no("img");function l(){u(),t&&t(this);let f=Qs.get(this)||[];for(let d=0;d<f.length;d++){let m=f[d];m.onLoad&&m.onLoad(this)}Qs.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Hl.remove(`image:${e}`);let d=Qs.get(this)||[];for(let m=0;m<d.length;m++){let v=d[m];v.onError&&v.onError(f)}Qs.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Hl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ls=class extends po{constructor(e){super(e)}load(e,t,n,r){let s=new Sn,o=new _c(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},mo=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},La=class extends mo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Pf=new ct,Zd=new W,Jd=new W,bc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Ri,this.map=null,this.mapPass=null,this.matrix=new ct,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new uo,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Zd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Zd),Jd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Jd),t.updateMatrixWorld(),Pf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Pf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Pf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Kd=new ct,fa=new W,Df=new W,Of=class extends bc{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),fa.setFromMatrixPosition(e.matrixWorld),n.position.copy(fa),Df.copy(n.position),Df.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Df),n.updateMatrixWorld(),r.makeTranslation(-fa.x,-fa.y,-fa.z),Kd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Kd,n.coordinateSystem,n.reversedDepth)}},cs=class extends mo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Of}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},us=class extends ba{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},zf=class extends bc{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ua=class extends mo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new zf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var hi=class extends et{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Mc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var rh="\\[\\]\\.:\\/",ym=new RegExp("["+rh+"]","g"),sh="[^"+rh+"]",_m="[^"+rh.replace("\\.","")+"]",bm=/((?:WC+[\/:])*)/.source.replace("WC",sh),Mm=/(WCOD+)?/.source.replace("WCOD",_m),Sm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",sh),wm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",sh),Tm=new RegExp("^"+bm+Mm+Sm+wm+"$"),Am=["material","materials","bones","map"],kf=class{constructor(e,t,n){let r=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(ym,"")}static parseTrackName(e){let t=Tm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Am.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=kf;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var t3=new Float32Array(1);function oh(i,e,t,n){let r=Em(n);switch(t){case Kf:return i*e;case Nc:return i*e/r.components*r.byteLength;case Bc:return i*e/r.components*r.byteLength;case jf:return i*e*2/r.components*r.byteLength;case Oc:return i*e*2/r.components*r.byteLength;case $f:return i*e*3/r.components*r.byteLength;case Ln:return i*e*4/r.components*r.byteLength;case zc:return i*e*4/r.components*r.byteLength;case Oa:case za:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ka:case Va:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Vc:case Hc:return Math.max(i,16)*Math.max(e,8)/4;case kc:case Gc:return Math.max(i,8)*Math.max(e,8)/2;case Wc:case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case au:case lu:case cu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case uu:case fu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case hu:case du:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Em(i){switch(i){case Ri:case qf:return{byteLength:1,components:1};case xo:case Yf:case vo:return{byteLength:2,components:1};case Uc:case Fc:return{byteLength:2,components:4};case qi:case Lc:case Ii:return{byteLength:4,components:1};case Zf:case Jf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function d0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Dm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let m;if(c instanceof Float32Array)m=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)m=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?m=i.HALF_FLOAT:m=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)m=i.SHORT;else if(c instanceof Uint32Array)m=i.UNSIGNED_INT;else if(c instanceof Int32Array)m=i.INT;else if(c instanceof Int8Array)m=i.BYTE;else if(c instanceof Uint8Array)m=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)m=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:m,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((m,v)=>m.start-v.start);let d=0;for(let m=1;m<f.length;m++){let v=f[d],_=f[m];_.start<=v.start+v.count+1?v.count=Math.max(v.count,_.start+_.count-v.start):(++d,f[d]=_)}f.length=d+1;for(let m=0,v=f.length;m<v;m++){let _=f[m];i.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Lm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Um=`#ifdef USE_ALPHAHASH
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
#endif`,Fm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Nm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Bm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Om=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,zm=`#ifdef USE_AOMAP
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
#endif`,km=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Vm=`#ifdef USE_BATCHING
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
#endif`,Gm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Hm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Wm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Xm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,qm=`#ifdef USE_IRIDESCENCE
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
#endif`,Ym=`#ifdef USE_BUMPMAP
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ng=`#define PI 3.141592653589793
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
} // validated`,ig=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,rg=`vec3 transformedNormal = objectNormal;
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
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,cg="gl_FragColor = linearToOutputTexel( gl_FragColor );",ug=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,fg=`#ifdef USE_ENVMAP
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
#endif`,hg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,dg=`#ifdef USE_ENVMAP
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
#endif`,pg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,xg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,vg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,yg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,_g=`#ifdef USE_GRADIENTMAP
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
}`,bg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Mg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Sg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,wg=`uniform bool receiveShadow;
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
#endif`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Cg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Rg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ig=`PhysicalMaterial material;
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
#endif`,Pg=`struct PhysicalMaterial {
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
}`,Dg=`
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,zg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,kg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Vg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Gg=`#if defined( USE_POINTS_UV )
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
#endif`,Hg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Wg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Xg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,qg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Yg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Zg=`#ifdef USE_MORPHTARGETS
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
#endif`,Jg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Kg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,$g=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,tx=`#ifdef USE_NORMALMAP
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
#endif`,nx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ix=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,rx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,sx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ox=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ax=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,lx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,cx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,ux=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,fx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,hx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,dx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,xx=`float getShadowMask() {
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
}`,vx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,yx=`#ifdef USE_SKINNING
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
#endif`,_x=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,bx=`#ifdef USE_SKINNING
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
#endif`,Mx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Sx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,wx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Tx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Dx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Lx=`uniform sampler2D t2D;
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
}`,Ux=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Fx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Bx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Ox=`#include <common>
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
}`,zx=`#if DEPTH_PACKING == 3200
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
}`,kx=`#define DISTANCE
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Hx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Wx=`uniform float scale;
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
}`,Xx=`uniform vec3 diffuse;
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
}`,qx=`#include <common>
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
}`,Yx=`uniform vec3 diffuse;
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define MATCAP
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
}`,$x=`#define MATCAP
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define NORMAL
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
}`,e2=`#define PHONG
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
}`,t2=`#define PHONG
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
}`,n2=`#define STANDARD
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
}`,i2=`#define STANDARD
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
}`,r2=`#define TOON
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
}`,s2=`#define TOON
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
}`,o2=`uniform float size;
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
}`,a2=`uniform vec3 diffuse;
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
}`,l2=`#include <common>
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
}`,c2=`uniform vec3 color;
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
}`,u2=`uniform float rotation;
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
}`,f2=`uniform vec3 diffuse;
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
}`,rt={alphahash_fragment:Lm,alphahash_pars_fragment:Um,alphamap_fragment:Fm,alphamap_pars_fragment:Nm,alphatest_fragment:Bm,alphatest_pars_fragment:Om,aomap_fragment:zm,aomap_pars_fragment:km,batching_pars_vertex:Vm,batching_vertex:Gm,begin_vertex:Hm,beginnormal_vertex:Wm,bsdfs:Xm,iridescence_fragment:qm,bumpmap_pars_fragment:Ym,clipping_planes_fragment:Zm,clipping_planes_pars_fragment:Jm,clipping_planes_pars_vertex:Km,clipping_planes_vertex:$m,color_fragment:jm,color_pars_fragment:Qm,color_pars_vertex:eg,color_vertex:tg,common:ng,cube_uv_reflection_fragment:ig,defaultnormal_vertex:rg,displacementmap_pars_vertex:sg,displacementmap_vertex:og,emissivemap_fragment:ag,emissivemap_pars_fragment:lg,colorspace_fragment:cg,colorspace_pars_fragment:ug,envmap_fragment:fg,envmap_common_pars_fragment:hg,envmap_pars_fragment:dg,envmap_pars_vertex:pg,envmap_physical_pars_fragment:Tg,envmap_vertex:mg,fog_vertex:gg,fog_pars_vertex:xg,fog_fragment:vg,fog_pars_fragment:yg,gradientmap_pars_fragment:_g,lightmap_pars_fragment:bg,lights_lambert_fragment:Mg,lights_lambert_pars_fragment:Sg,lights_pars_begin:wg,lights_toon_fragment:Ag,lights_toon_pars_fragment:Eg,lights_phong_fragment:Cg,lights_phong_pars_fragment:Rg,lights_physical_fragment:Ig,lights_physical_pars_fragment:Pg,lights_fragment_begin:Dg,lights_fragment_maps:Lg,lights_fragment_end:Ug,logdepthbuf_fragment:Fg,logdepthbuf_pars_fragment:Ng,logdepthbuf_pars_vertex:Bg,logdepthbuf_vertex:Og,map_fragment:zg,map_pars_fragment:kg,map_particle_fragment:Vg,map_particle_pars_fragment:Gg,metalnessmap_fragment:Hg,metalnessmap_pars_fragment:Wg,morphinstance_vertex:Xg,morphcolor_vertex:qg,morphnormal_vertex:Yg,morphtarget_pars_vertex:Zg,morphtarget_vertex:Jg,normal_fragment_begin:Kg,normal_fragment_maps:$g,normal_pars_fragment:jg,normal_pars_vertex:Qg,normal_vertex:ex,normalmap_pars_fragment:tx,clearcoat_normal_fragment_begin:nx,clearcoat_normal_fragment_maps:ix,clearcoat_pars_fragment:rx,iridescence_pars_fragment:sx,opaque_fragment:ox,packing:ax,premultiplied_alpha_fragment:lx,project_vertex:cx,dithering_fragment:ux,dithering_pars_fragment:fx,roughnessmap_fragment:hx,roughnessmap_pars_fragment:dx,shadowmap_pars_fragment:px,shadowmap_pars_vertex:mx,shadowmap_vertex:gx,shadowmask_pars_fragment:xx,skinbase_vertex:vx,skinning_pars_vertex:yx,skinning_vertex:_x,skinnormal_vertex:bx,specularmap_fragment:Mx,specularmap_pars_fragment:Sx,tonemapping_fragment:wx,tonemapping_pars_fragment:Tx,transmission_fragment:Ax,transmission_pars_fragment:Ex,uv_pars_fragment:Cx,uv_pars_vertex:Rx,uv_vertex:Ix,worldpos_vertex:Px,background_vert:Dx,background_frag:Lx,backgroundCube_vert:Ux,backgroundCube_frag:Fx,cube_vert:Nx,cube_frag:Bx,depth_vert:Ox,depth_frag:zx,distanceRGBA_vert:kx,distanceRGBA_frag:Vx,equirect_vert:Gx,equirect_frag:Hx,linedashed_vert:Wx,linedashed_frag:Xx,meshbasic_vert:qx,meshbasic_frag:Yx,meshlambert_vert:Zx,meshlambert_frag:Jx,meshmatcap_vert:Kx,meshmatcap_frag:$x,meshnormal_vert:jx,meshnormal_frag:Qx,meshphong_vert:e2,meshphong_frag:t2,meshphysical_vert:n2,meshphysical_frag:i2,meshtoon_vert:r2,meshtoon_frag:s2,points_vert:o2,points_frag:a2,shadow_vert:l2,shadow_frag:c2,sprite_vert:u2,sprite_frag:f2},Be={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new it}},envmap:{envMap:{value:null},envMapRotation:{value:new it},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new it}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new it}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new it},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new it},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new it},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new it}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new it}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new it}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0},uvTransform:{value:new it}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new it},alphaMap:{value:null},alphaMapTransform:{value:new it},alphaTest:{value:0}}},Yi={basic:{uniforms:Tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:rt.meshbasic_vert,fragmentShader:rt.meshbasic_frag},lambert:{uniforms:Tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:rt.meshlambert_vert,fragmentShader:rt.meshlambert_frag},phong:{uniforms:Tn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:rt.meshphong_vert,fragmentShader:rt.meshphong_frag},standard:{uniforms:Tn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag},toon:{uniforms:Tn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:rt.meshtoon_vert,fragmentShader:rt.meshtoon_frag},matcap:{uniforms:Tn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:rt.meshmatcap_vert,fragmentShader:rt.meshmatcap_frag},points:{uniforms:Tn([Be.points,Be.fog]),vertexShader:rt.points_vert,fragmentShader:rt.points_frag},dashed:{uniforms:Tn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:rt.linedashed_vert,fragmentShader:rt.linedashed_frag},depth:{uniforms:Tn([Be.common,Be.displacementmap]),vertexShader:rt.depth_vert,fragmentShader:rt.depth_frag},normal:{uniforms:Tn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:rt.meshnormal_vert,fragmentShader:rt.meshnormal_frag},sprite:{uniforms:Tn([Be.sprite,Be.fog]),vertexShader:rt.sprite_vert,fragmentShader:rt.sprite_frag},background:{uniforms:{uvTransform:{value:new it},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:rt.background_vert,fragmentShader:rt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new it}},vertexShader:rt.backgroundCube_vert,fragmentShader:rt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:rt.cube_vert,fragmentShader:rt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:rt.equirect_vert,fragmentShader:rt.equirect_frag},distanceRGBA:{uniforms:Tn([Be.common,Be.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:rt.distanceRGBA_vert,fragmentShader:rt.distanceRGBA_frag},shadow:{uniforms:Tn([Be.lights,Be.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:rt.shadow_vert,fragmentShader:rt.shadow_frag}};Yi.physical={uniforms:Tn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new it},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new it},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new it},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new it},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new it},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new it},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new it},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new it},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new it},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new it},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new it},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new it}}]),vertexShader:rt.meshphysical_vert,fragmentShader:rt.meshphysical_frag};var mu={r:0,b:0,g:0},ps=new wn,h2=new ct;function d2(i,e,t,n,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,u,f=null,d=0,m=null;function v(T){let x=T.isScene===!0?T.background:null;return x&&x.isTexture&&(x=(T.backgroundBlurriness>0?t:e).get(x)),x}function _(T){let x=!1,y=v(T);y===null?h(a,l):y&&y.isColor&&(h(y,1),x=!0);let b=i.xr.getEnvironmentBlendMode();b==="additive"?n.buffers.color.setClear(0,0,0,1,o):b==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||x)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(T,x){let y=v(x);y&&(y.isCubeTexture||y.mapping===Na)?(u===void 0&&(u=new tt(new ln(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:ds(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(b,C,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ps.copy(x.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(h2.makeRotationFromEuler(ps)),u.material.toneMapped=dt.getTransfer(y.colorSpace)!==wt,(f!==y||d!==y.version||m!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),u.layers.enableAll(),T.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new tt(new zt(2,2),new bt({name:"BackgroundMaterial",uniforms:ds(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ei,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=dt.getTransfer(y.colorSpace)!==wt,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||d!==y.version||m!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,d=y.version,m=i.toneMapping),c.layers.enableAll(),T.unshift(c,c.geometry,c.material,0,0,null))}function h(T,x){T.getRGB(mu,nh(i)),n.buffers.color.setClear(mu.r,mu.g,mu.b,x,o)}function M(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(T,x=1){a.set(T),l=x,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(T){l=T,h(a,l)},render:_,addToRenderList:g,dispose:M}}function p2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(S,I,L,A,P){let k=!1,G=f(A,L,I);s!==G&&(s=G,c(s.object)),k=m(S,A,L,P),k&&v(S,A,L,P),P!==null&&e.update(P,i.ELEMENT_ARRAY_BUFFER),(k||o)&&(o=!1,x(S,I,L,A),P!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(P).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,I,L){let A=L.wireframe===!0,P=n[S.id];P===void 0&&(P={},n[S.id]=P);let k=P[I.id];k===void 0&&(k={},P[I.id]=k);let G=k[A];return G===void 0&&(G=d(l()),k[A]=G),G}function d(S){let I=[],L=[],A=[];for(let P=0;P<t;P++)I[P]=0,L[P]=0,A[P]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:L,attributeDivisors:A,object:S,attributes:{},index:null}}function m(S,I,L,A){let P=s.attributes,k=I.attributes,G=0,ee=L.getAttributes();for(let j in ee)if(ee[j].location>=0){let $=P[j],le=k[j];if(le===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(le=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(le=S.instanceColor)),$===void 0||$.attribute!==le||le&&$.data!==le.data)return!0;G++}return s.attributesNum!==G||s.index!==A}function v(S,I,L,A){let P={},k=I.attributes,G=0,ee=L.getAttributes();for(let j in ee)if(ee[j].location>=0){let $=k[j];$===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&($=S.instanceColor));let le={};le.attribute=$,$&&$.data&&(le.data=$.data),P[j]=le,G++}s.attributes=P,s.attributesNum=G,s.index=A}function _(){let S=s.newAttributes;for(let I=0,L=S.length;I<L;I++)S[I]=0}function g(S){h(S,0)}function h(S,I){let L=s.newAttributes,A=s.enabledAttributes,P=s.attributeDivisors;L[S]=1,A[S]===0&&(i.enableVertexAttribArray(S),A[S]=1),P[S]!==I&&(i.vertexAttribDivisor(S,I),P[S]=I)}function M(){let S=s.newAttributes,I=s.enabledAttributes;for(let L=0,A=I.length;L<A;L++)I[L]!==S[L]&&(i.disableVertexAttribArray(L),I[L]=0)}function T(S,I,L,A,P,k,G){G===!0?i.vertexAttribIPointer(S,I,L,P,k):i.vertexAttribPointer(S,I,L,A,P,k)}function x(S,I,L,A){_();let P=A.attributes,k=L.getAttributes(),G=I.defaultAttributeValues;for(let ee in k){let j=k[ee];if(j.location>=0){let ye=P[ee];if(ye===void 0&&(ee==="instanceMatrix"&&S.instanceMatrix&&(ye=S.instanceMatrix),ee==="instanceColor"&&S.instanceColor&&(ye=S.instanceColor)),ye!==void 0){let $=ye.normalized,le=ye.itemSize,re=e.get(ye);if(re===void 0)continue;let te=re.buffer,Me=re.type,ae=re.bytesPerElement,K=Me===i.INT||Me===i.UNSIGNED_INT||ye.gpuType===Lc;if(ye.isInterleavedBufferAttribute){let H=ye.data,se=H.stride,ie=ye.offset;if(H.isInstancedInterleavedBuffer){for(let fe=0;fe<j.locationSize;fe++)h(j.location+fe,H.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=H.meshPerAttribute*H.count)}else for(let fe=0;fe<j.locationSize;fe++)g(j.location+fe);i.bindBuffer(i.ARRAY_BUFFER,te);for(let fe=0;fe<j.locationSize;fe++)T(j.location+fe,le/j.locationSize,Me,$,se*ae,(ie+le/j.locationSize*fe)*ae,K)}else{if(ye.isInstancedBufferAttribute){for(let H=0;H<j.locationSize;H++)h(j.location+H,ye.meshPerAttribute);S.isInstancedMesh!==!0&&A._maxInstanceCount===void 0&&(A._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let H=0;H<j.locationSize;H++)g(j.location+H);i.bindBuffer(i.ARRAY_BUFFER,te);for(let H=0;H<j.locationSize;H++)T(j.location+H,le/j.locationSize,Me,$,le*ae,le/j.locationSize*H*ae,K)}}else if(G!==void 0){let $=G[ee];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(j.location,$);break;case 3:i.vertexAttrib3fv(j.location,$);break;case 4:i.vertexAttrib4fv(j.location,$);break;default:i.vertexAttrib1fv(j.location,$)}}}}M()}function y(){E();for(let S in n){let I=n[S];for(let L in I){let A=I[L];for(let P in A)u(A[P].object),delete A[P];delete I[L]}delete n[S]}}function b(S){if(n[S.id]===void 0)return;let I=n[S.id];for(let L in I){let A=I[L];for(let P in A)u(A[P].object),delete A[P];delete I[L]}delete n[S.id]}function C(S){for(let I in n){let L=n[I];if(L[S.id]===void 0)continue;let A=L[S.id];for(let P in A)u(A[P].object),delete A[P];delete L[S.id]}}function E(){w(),o=!0,s!==r&&(s=r,c(s.object))}function w(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:E,resetDefaultState:w,dispose:y,releaseStatesOfGeometry:b,releaseStatesOfProgram:C,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function m2(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let m=0;for(let v=0;v<f;v++)m+=u[v];t.update(m,n,1)}function l(c,u,f,d){if(f===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let v=0;v<c.length;v++)o(c[v],u[v],d[v]);else{m.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let v=0;for(let _=0;_<f;_++)v+=u[_]*d[_];t.update(v,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function g2(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let C=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(C.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(C){return!(C!==Ln&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(C){let E=C===vo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(C!==Ri&&n.convert(C)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&C!==Ii&&!E)}function l(C){if(C==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";C="mediump"}return C==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),m=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),M=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),T=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=v>0,b=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:m,maxVertexTextures:v,maxTextureSize:_,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:M,maxVaryings:T,maxFragmentUniforms:x,vertexTextures:y,maxSamples:b}}function x2(i){let e=this,t=null,n=0,r=!1,s=!1,o=new zi,a=new it,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let m=f.length!==0||d||n!==0||r;return r=d,n=f.length,m},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,m){let v=f.clippingPlanes,_=f.clipIntersection,g=f.clipShadows,h=i.get(f);if(!r||v===null||v.length===0||s&&!g)s?u(null):c();else{let M=s?0:n,T=M*4,x=h.clippingState||null;l.value=x,x=u(v,d,T,m);for(let y=0;y!==T;++y)x[y]=t[y];h.clippingState=x,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,m,v){let _=f!==null?f.length:0,g=null;if(_!==0){if(g=l.value,v!==!0||g===null){let h=m+_*4,M=d.matrixWorldInverse;a.getNormalMatrix(M),(g===null||g.length<h)&&(g=new Float32Array(h));for(let T=0,x=m;T!==_;++T,x+=4)o.copy(f[T]).applyMatrix4(M,a),o.normal.toArray(g,x),g[x+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function v2(i){let e=new WeakMap;function t(o,a){return a===go?o.mapping=fs:a===Pc&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===go||a===Pc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Ql(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Mo=4,Wp=[.125,.215,.35,.446,.526,.582],xs=20,ah=new us,Xp=new Ge,lh=null,ch=0,uh=0,fh=!1,gs=(1+Math.sqrt(5))/2,bo=1/gs,qp=[new W(-gs,bo,0),new W(gs,bo,0),new W(-bo,0,gs),new W(bo,0,gs),new W(0,gs,-bo),new W(0,gs,bo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],y2=new W,vu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=y2}=s;lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Jp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Zp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(lh,ch,uh),this._renderer.xr.enabled=fh,e.scissorTest=!1,gu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),lh=this._renderer.getRenderTarget(),ch=this._renderer.getActiveCubeFace(),uh=this._renderer.getActiveMipmapLevel(),fh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Xt,minFilter:Xt,generateMipmaps:!1,type:vo,format:Ln,colorSpace:ss,depthBuffer:!1},r=Yp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Yp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=_2(s)),this._blurMaterial=b2(s,e,t)}return r}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,ah)}_sceneToCubeUV(e,t,n,r,s){let l=new mn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,m=f.toneMapping;f.getClearColor(Xp),f.toneMapping=pr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let _=new _t({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),g=new tt(new ln,_),h=!1,M=e.background;M?M.isColor&&(_.color.copy(M),e.background=null,h=!0):(_.color.copy(Xp),h=!0);for(let T=0;T<6;T++){let x=T%3;x===0?(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[T],s.y,s.z)):x===1?(l.up.set(0,0,c[T]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[T],s.z)):(l.up.set(0,c[T],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[T]));let y=this._cubeSize;gu(r,x*y,T>2?y:0,y,y),f.setRenderTarget(r),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=m,f.autoClear=d,e.background=M}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===fs||e.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Jp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Zp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;gu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,ah)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=qp[(r-s-1)%qp.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new tt(this._lodPlanes[r],c),d=c.uniforms,m=this._sizeLods[n]-1,v=isFinite(s)?Math.PI/(2*m):2*Math.PI/(2*xs-1),_=s/v,g=isFinite(s)?1+Math.floor(u*_):xs;g>xs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${xs}`);let h=[],M=0;for(let C=0;C<xs;++C){let E=C/_,w=Math.exp(-E*E/2);h.push(w),C===0?M+=w:C<g&&(M+=2*w)}for(let C=0;C<h.length;C++)h[C]=h[C]/M;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:T}=this;d.dTheta.value=v,d.mipInt.value=T-n;let x=this._sizeLods[r],y=3*x*(r>T-Mo?r-T+Mo:0),b=4*(this._cubeSize-x);gu(t,y,b,3*x,2*x),l.setRenderTarget(t),l.render(f,ah)}};function _2(i){let e=[],t=[],n=[],r=i,s=i-Mo+1+Wp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Mo?l=Wp[o-i+Mo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],m=6,v=6,_=3,g=2,h=1,M=new Float32Array(_*v*m),T=new Float32Array(g*v*m),x=new Float32Array(h*v*m);for(let b=0;b<m;b++){let C=b%3*2/3-1,E=b>2?0:-1,w=[C,E,0,C+2/3,E,0,C+2/3,E+1,0,C,E,0,C+2/3,E+1,0,C,E+1,0];M.set(w,_*v*b),T.set(d,g*v*b);let S=[b,b,b,b,b,b];x.set(S,h*v*b)}let y=new et;y.setAttribute("position",new nt(M,_)),y.setAttribute("uv",new nt(T,g)),y.setAttribute("faceIndex",new nt(x,h)),e.push(y),r>Mo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Yp(i,e,t){let n=new ci(i,e,t);return n.texture.mapping=Na,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function gu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function b2(i,e,t){let n=new Float32Array(xs),r=new W(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:bh(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Zp(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:bh(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Jp(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function bh(){return`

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
	`}function M2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===go||l===Pc,u=l===fs||l===hs;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new vu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let m=a.image;return c&&m&&m.height>0||u&&m&&r(m)?(t===null&&(t=new vu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function S2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&io("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function w2(i,e,t,n){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let v in d.attributes)e.remove(d.attributes[v]);d.removeEventListener("dispose",o),delete r[d.id];let m=s.get(d);m&&(e.remove(m),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let m in d)e.update(d[m],i.ARRAY_BUFFER)}function c(f){let d=[],m=f.index,v=f.attributes.position,_=0;if(m!==null){let M=m.array;_=m.version;for(let T=0,x=M.length;T<x;T+=3){let y=M[T+0],b=M[T+1],C=M[T+2];d.push(y,b,b,C,C,y)}}else if(v!==void 0){let M=v.array;_=v.version;for(let T=0,x=M.length/3-1;T<x;T+=3){let y=T+0,b=T+1,C=T+2;d.push(y,b,b,C,C,y)}}else return;let g=new(th(d)?_a:ya)(d,1);g.version=_;let h=s.get(f);h&&e.remove(h),s.set(f,g)}function u(f){let d=s.get(f);if(d){let m=f.index;m!==null&&d.version<m.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function T2(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,m){i.drawElements(n,m,s,d*o),t.update(m,n,1)}function c(d,m,v){v!==0&&(i.drawElementsInstanced(n,m,s,d*o,v),t.update(m,n,v))}function u(d,m,v){if(v===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,m,0,s,d,0,v);let g=0;for(let h=0;h<v;h++)g+=m[h];t.update(g,n,1)}function f(d,m,v,_){if(v===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<d.length;h++)c(d[h]/o,m[h],_[h]);else{g.multiDrawElementsInstancedWEBGL(n,m,0,s,d,0,_,0,v);let h=0;for(let M=0;M<v;M++)h+=m[M]*_[M];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function A2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function E2(i,e,t){let n=new WeakMap,r=new St;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let w=function(){C.dispose(),n.delete(a),a.removeEventListener("dispose",w)};d!==void 0&&d.texture.dispose();let m=a.morphAttributes.position!==void 0,v=a.morphAttributes.normal!==void 0,_=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],M=a.morphAttributes.color||[],T=0;m===!0&&(T=1),v===!0&&(T=2),_===!0&&(T=3);let x=a.attributes.position.count*T,y=1;x>e.maxTextureSize&&(y=Math.ceil(x/e.maxTextureSize),x=e.maxTextureSize);let b=new Float32Array(x*y*4*f),C=new xa(b,x,y,f);C.type=Ii,C.needsUpdate=!0;let E=T*4;for(let S=0;S<f;S++){let I=g[S],L=h[S],A=M[S],P=x*y*4*S;for(let k=0;k<I.count;k++){let G=k*E;m===!0&&(r.fromBufferAttribute(I,k),b[P+G+0]=r.x,b[P+G+1]=r.y,b[P+G+2]=r.z,b[P+G+3]=0),v===!0&&(r.fromBufferAttribute(L,k),b[P+G+4]=r.x,b[P+G+5]=r.y,b[P+G+6]=r.z,b[P+G+7]=0),_===!0&&(r.fromBufferAttribute(A,k),b[P+G+8]=r.x,b[P+G+9]=r.y,b[P+G+10]=r.z,b[P+G+11]=A.itemSize===4?r.w:1)}}d={count:f,texture:C,size:new Ne(x,y)},n.set(a,d),a.addEventListener("dispose",w)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let m=0;for(let _=0;_<c.length;_++)m+=c[_];let v=a.morphTargetsRelative?1:1-m;l.getUniforms().setValue(i,"morphTargetBaseInfluence",v),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function C2(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var p0=new Sn,Kp=new os(1,1),m0=new xa,g0=new $l,x0=new Ma,$p=[],jp=[],Qp=new Float32Array(16),e0=new Float32Array(9),t0=new Float32Array(4);function wo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=$p[r];if(s===void 0&&(s=new Float32Array(r),$p[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function tn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function nn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function yu(i,e){let t=jp[e];t===void 0&&(t=new Int32Array(e),jp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function R2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function I2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2fv(this.addr,e),nn(t,e)}}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(tn(t,e))return;i.uniform3fv(this.addr,e),nn(t,e)}}function D2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4fv(this.addr,e),nn(t,e)}}function L2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;t0.set(n),i.uniformMatrix2fv(this.addr,!1,t0),nn(t,n)}}function U2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;e0.set(n),i.uniformMatrix3fv(this.addr,!1,e0),nn(t,n)}}function F2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(tn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),nn(t,e)}else{if(tn(t,n))return;Qp.set(n),i.uniformMatrix4fv(this.addr,!1,Qp),nn(t,n)}}function N2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2iv(this.addr,e),nn(t,e)}}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3iv(this.addr,e),nn(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4iv(this.addr,e),nn(t,e)}}function k2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(tn(t,e))return;i.uniform2uiv(this.addr,e),nn(t,e)}}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(tn(t,e))return;i.uniform3uiv(this.addr,e),nn(t,e)}}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(tn(t,e))return;i.uniform4uiv(this.addr,e),nn(t,e)}}function W2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Kp.compareFunction=Qf,s=Kp):s=p0,t.setTexture2D(e||s,r)}function X2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||g0,r)}function q2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||x0,r)}function Y2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||m0,r)}function Z2(i){switch(i){case 5126:return R2;case 35664:return I2;case 35665:return P2;case 35666:return D2;case 35674:return L2;case 35675:return U2;case 35676:return F2;case 5124:case 35670:return N2;case 35667:case 35671:return B2;case 35668:case 35672:return O2;case 35669:case 35673:return z2;case 5125:return k2;case 36294:return V2;case 36295:return G2;case 36296:return H2;case 35678:case 36198:case 36298:case 36306:case 35682:return W2;case 35679:case 36299:case 36307:return X2;case 35680:case 36300:case 36308:case 36293:return q2;case 36289:case 36303:case 36311:case 36292:return Y2}}function J2(i,e){i.uniform1fv(this.addr,e)}function K2(i,e){let t=wo(e,this.size,2);i.uniform2fv(this.addr,t)}function $2(i,e){let t=wo(e,this.size,3);i.uniform3fv(this.addr,t)}function j2(i,e){let t=wo(e,this.size,4);i.uniform4fv(this.addr,t)}function Q2(i,e){let t=wo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function ev(i,e){let t=wo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function tv(i,e){let t=wo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function nv(i,e){i.uniform1iv(this.addr,e)}function iv(i,e){i.uniform2iv(this.addr,e)}function rv(i,e){i.uniform3iv(this.addr,e)}function sv(i,e){i.uniform4iv(this.addr,e)}function ov(i,e){i.uniform1uiv(this.addr,e)}function av(i,e){i.uniform2uiv(this.addr,e)}function lv(i,e){i.uniform3uiv(this.addr,e)}function cv(i,e){i.uniform4uiv(this.addr,e)}function uv(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||p0,s[o])}function fv(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||g0,s[o])}function hv(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||x0,s[o])}function dv(i,e,t){let n=this.cache,r=e.length,s=yu(t,r);tn(n,s)||(i.uniform1iv(this.addr,s),nn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||m0,s[o])}function pv(i){switch(i){case 5126:return J2;case 35664:return K2;case 35665:return $2;case 35666:return j2;case 35674:return Q2;case 35675:return ev;case 35676:return tv;case 5124:case 35670:return nv;case 35667:case 35671:return iv;case 35668:case 35672:return rv;case 35669:case 35673:return sv;case 5125:return ov;case 36294:return av;case 36295:return lv;case 36296:return cv;case 35678:case 36198:case 36298:case 36306:case 35682:return uv;case 35679:case 36299:case 36307:return fv;case 35680:case 36300:case 36308:case 36293:return hv;case 36289:case 36303:case 36311:case 36292:return dv}}var dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Z2(t.type)}},ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=pv(t.type)}},mh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},hh=/(\w+)(\])?(\[|\.)?/g;function n0(i,e){i.seq.push(e),i.map[e.id]=e}function mv(i,e,t){let n=i.name,r=n.length;for(hh.lastIndex=0;;){let s=hh.exec(n),o=hh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){n0(t,c===void 0?new dh(a,i,e):new ph(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new mh(a),n0(t,f)),t=f}}}var So=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);mv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function i0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var gv=37297,xv=0;function vv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var r0=new it;function yv(i){dt._getMatrix(r0,dt.workingColorSpace,i);let e=`mat3( ${r0.elements.map(t=>t.toFixed(4))} )`;switch(dt.getTransfer(i)){case ma:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function s0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+vv(i.getShaderSource(e),a)}else return s}function _v(i,e){let t=yv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function bv(i,e){let t;switch(e){case _p:t="Linear";break;case bp:t="Reinhard";break;case Mp:t="Cineon";break;case Sp:t="ACESFilmic";break;case Tp:t="AgX";break;case Ap:t="Neutral";break;case wp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var xu=new W;function Mv(){dt.getLuminanceCoefficients(xu);let i=xu.x.toFixed(4),e=xu.y.toFixed(4),t=xu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Sv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ga).join(`
`)}function wv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Tv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ga(i){return i!==""}function o0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function a0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Av=/^[ \t]*#include +<([\w\d./]+)>/gm;function gh(i){return i.replace(Av,Cv)}var Ev=new Map;function Cv(i,e){let t=rt[e];if(t===void 0){let n=Ev.get(e);if(n!==void 0)t=rt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return gh(t)}var Rv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function l0(i){return i.replace(Rv,Iv)}function Iv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function c0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Pv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===Qd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Dv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case hs:e="ENVMAP_TYPE_CUBE";break;case Na:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Lv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hs&&(e="ENVMAP_MODE_REFRACTION"),e}function Uv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Ic:e="ENVMAP_BLENDING_MULTIPLY";break;case vp:e="ENVMAP_BLENDING_MIX";break;case yp:e="ENVMAP_BLENDING_ADD";break}return e}function Fv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Nv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Pv(t),c=Dv(t),u=Lv(t),f=Uv(t),d=Fv(t),m=Sv(t),v=wv(s),_=r.createProgram(),g,h,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ga).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v].filter(Ga).join(`
`),h.length>0&&(h+=`
`)):(g=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ga).join(`
`),h=[c0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,v,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?rt.tonemapping_pars_fragment:"",t.toneMapping!==pr?bv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",rt.colorspace_pars_fragment,_v("linearToOutputTexel",t.outputColorSpace),Mv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ga).join(`
`)),o=gh(o),o=o0(o,t),o=a0(o,t),a=gh(a),a=o0(a,t),a=a0(a,t),o=l0(o),a=l0(a),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[m,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===eh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===eh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let T=M+g+o,x=M+h+a,y=i0(r,r.VERTEX_SHADER,T),b=i0(r,r.FRAGMENT_SHADER,x);r.attachShader(_,y),r.attachShader(_,b),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function C(I){if(i.debug.checkShaderErrors){let L=r.getProgramInfoLog(_)||"",A=r.getShaderInfoLog(y)||"",P=r.getShaderInfoLog(b)||"",k=L.trim(),G=A.trim(),ee=P.trim(),j=!0,ye=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,_,y,b);else{let $=s0(r,y,"vertex"),le=s0(r,b,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+k+`
`+$+`
`+le)}else k!==""?console.warn("THREE.WebGLProgram: Program Info Log:",k):(G===""||ee==="")&&(ye=!1);ye&&(I.diagnostics={runnable:j,programLog:k,vertexShader:{log:G,prefix:g},fragmentShader:{log:ee,prefix:h}})}r.deleteShader(y),r.deleteShader(b),E=new So(r,_),w=Tv(r,_)}let E;this.getUniforms=function(){return E===void 0&&C(this),E};let w;this.getAttributes=function(){return w===void 0&&C(this),w};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(_,gv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=xv++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=y,this.fragmentShader=b,this}var Bv=0,xh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new vh(e),t.set(e,n)),n}},vh=class{constructor(e){this.id=Bv++,this.code=e,this.usedTimes=0}};function Ov(i,e,t,n,r,s,o){let a=new va,l=new xh,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,m=r.precision,v={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(w){return c.add(w),w===0?"uv":`uv${w}`}function g(w,S,I,L,A){let P=L.fog,k=A.geometry,G=w.isMeshStandardMaterial?L.environment:null,ee=(w.isMeshStandardMaterial?t:e).get(w.envMap||G),j=ee&&ee.mapping===Na?ee.image.height:null,ye=v[w.type];w.precision!==null&&(m=r.getMaxPrecision(w.precision),m!==w.precision&&console.warn("THREE.WebGLProgram.getParameters:",w.precision,"not supported, using",m,"instead."));let $=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,le=$!==void 0?$.length:0,re=0;k.morphAttributes.position!==void 0&&(re=1),k.morphAttributes.normal!==void 0&&(re=2),k.morphAttributes.color!==void 0&&(re=3);let te,Me,ae,K;if(ye){let xt=Yi[ye];te=xt.vertexShader,Me=xt.fragmentShader}else te=w.vertexShader,Me=w.fragmentShader,l.update(w),ae=l.getVertexShaderID(w),K=l.getFragmentShaderID(w);let H=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ie=A.isInstancedMesh===!0,fe=A.isBatchedMesh===!0,De=!!w.map,xe=!!w.matcap,F=!!ee,ue=!!w.aoMap,de=!!w.lightMap,ve=!!w.bumpMap,_e=!!w.normalMap,Pe=!!w.displacementMap,Ce=!!w.emissiveMap,we=!!w.metalnessMap,He=!!w.roughnessMap,Ye=w.anisotropy>0,V=w.clearcoat>0,U=w.dispersion>0,R=w.iridescence>0,N=w.sheen>0,D=w.transmission>0,B=Ye&&!!w.anisotropyMap,X=V&&!!w.clearcoatMap,q=V&&!!w.clearcoatNormalMap,Q=V&&!!w.clearcoatRoughnessMap,O=R&&!!w.iridescenceMap,Y=R&&!!w.iridescenceThicknessMap,Z=N&&!!w.sheenColorMap,he=N&&!!w.sheenRoughnessMap,pe=!!w.specularMap,ne=!!w.specularColorMap,Te=!!w.specularIntensityMap,J=D&&!!w.transmissionMap,Le=D&&!!w.thicknessMap,Se=!!w.gradientMap,Ie=!!w.alphaMap,Ee=w.alphaTest>0,Ae=!!w.alphaHash,ke=!!w.extensions,je=pr;w.toneMapped&&(H===null||H.isXRRenderTarget===!0)&&(je=i.toneMapping);let At={shaderID:ye,shaderType:w.type,shaderName:w.name,vertexShader:te,fragmentShader:Me,defines:w.defines,customVertexShaderID:ae,customFragmentShaderID:K,isRawShaderMaterial:w.isRawShaderMaterial===!0,glslVersion:w.glslVersion,precision:m,batching:fe,batchingColor:fe&&A._colorsTexture!==null,instancing:ie,instancingColor:ie&&A.instanceColor!==null,instancingMorph:ie&&A.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:H===null?i.outputColorSpace:H.isXRRenderTarget===!0?H.texture.colorSpace:ss,alphaToCoverage:!!w.alphaToCoverage,map:De,matcap:xe,envMap:F,envMapMode:F&&ee.mapping,envMapCubeUVHeight:j,aoMap:ue,lightMap:de,bumpMap:ve,normalMap:_e,displacementMap:d&&Pe,emissiveMap:Ce,normalMapObjectSpace:_e&&w.normalMapType===Ip,normalMapTangentSpace:_e&&w.normalMapType===pu,metalnessMap:we,roughnessMap:He,anisotropy:Ye,anisotropyMap:B,clearcoat:V,clearcoatMap:X,clearcoatNormalMap:q,clearcoatRoughnessMap:Q,dispersion:U,iridescence:R,iridescenceMap:O,iridescenceThicknessMap:Y,sheen:N,sheenColorMap:Z,sheenRoughnessMap:he,specularMap:pe,specularColorMap:ne,specularIntensityMap:Te,transmission:D,transmissionMap:J,thicknessMap:Le,gradientMap:Se,opaque:w.transparent===!1&&w.blending===is&&w.alphaToCoverage===!1,alphaMap:Ie,alphaTest:Ee,alphaHash:Ae,combine:w.combine,mapUv:De&&_(w.map.channel),aoMapUv:ue&&_(w.aoMap.channel),lightMapUv:de&&_(w.lightMap.channel),bumpMapUv:ve&&_(w.bumpMap.channel),normalMapUv:_e&&_(w.normalMap.channel),displacementMapUv:Pe&&_(w.displacementMap.channel),emissiveMapUv:Ce&&_(w.emissiveMap.channel),metalnessMapUv:we&&_(w.metalnessMap.channel),roughnessMapUv:He&&_(w.roughnessMap.channel),anisotropyMapUv:B&&_(w.anisotropyMap.channel),clearcoatMapUv:X&&_(w.clearcoatMap.channel),clearcoatNormalMapUv:q&&_(w.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Q&&_(w.clearcoatRoughnessMap.channel),iridescenceMapUv:O&&_(w.iridescenceMap.channel),iridescenceThicknessMapUv:Y&&_(w.iridescenceThicknessMap.channel),sheenColorMapUv:Z&&_(w.sheenColorMap.channel),sheenRoughnessMapUv:he&&_(w.sheenRoughnessMap.channel),specularMapUv:pe&&_(w.specularMap.channel),specularColorMapUv:ne&&_(w.specularColorMap.channel),specularIntensityMapUv:Te&&_(w.specularIntensityMap.channel),transmissionMapUv:J&&_(w.transmissionMap.channel),thicknessMapUv:Le&&_(w.thicknessMap.channel),alphaMapUv:Ie&&_(w.alphaMap.channel),vertexTangents:!!k.attributes.tangent&&(_e||Ye),vertexColors:w.vertexColors,vertexAlphas:w.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,pointsUvs:A.isPoints===!0&&!!k.attributes.uv&&(De||Ie),fog:!!P,useFog:w.fog===!0,fogExp2:!!P&&P.isFogExp2,flatShading:w.flatShading===!0&&w.wireframe===!1,sizeAttenuation:w.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:A.isSkinnedMesh===!0,morphTargets:k.morphAttributes.position!==void 0,morphNormals:k.morphAttributes.normal!==void 0,morphColors:k.morphAttributes.color!==void 0,morphTargetsCount:le,morphTextureStride:re,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:w.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:je,decodeVideoTexture:De&&w.map.isVideoTexture===!0&&dt.getTransfer(w.map.colorSpace)===wt,decodeVideoTextureEmissive:Ce&&w.emissiveMap.isVideoTexture===!0&&dt.getTransfer(w.emissiveMap.colorSpace)===wt,premultipliedAlpha:w.premultipliedAlpha,doubleSided:w.side===mt,flipSided:w.side===gn,useDepthPacking:w.depthPacking>=0,depthPacking:w.depthPacking||0,index0AttributeName:w.index0AttributeName,extensionClipCullDistance:ke&&w.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ke&&w.extensions.multiDraw===!0||fe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:w.customProgramCacheKey()};return At.vertexUv1s=c.has(1),At.vertexUv2s=c.has(2),At.vertexUv3s=c.has(3),c.clear(),At}function h(w){let S=[];if(w.shaderID?S.push(w.shaderID):(S.push(w.customVertexShaderID),S.push(w.customFragmentShaderID)),w.defines!==void 0)for(let I in w.defines)S.push(I),S.push(w.defines[I]);return w.isRawShaderMaterial===!1&&(M(S,w),T(S,w),S.push(i.outputColorSpace)),S.push(w.customProgramCacheKey),S.join()}function M(w,S){w.push(S.precision),w.push(S.outputColorSpace),w.push(S.envMapMode),w.push(S.envMapCubeUVHeight),w.push(S.mapUv),w.push(S.alphaMapUv),w.push(S.lightMapUv),w.push(S.aoMapUv),w.push(S.bumpMapUv),w.push(S.normalMapUv),w.push(S.displacementMapUv),w.push(S.emissiveMapUv),w.push(S.metalnessMapUv),w.push(S.roughnessMapUv),w.push(S.anisotropyMapUv),w.push(S.clearcoatMapUv),w.push(S.clearcoatNormalMapUv),w.push(S.clearcoatRoughnessMapUv),w.push(S.iridescenceMapUv),w.push(S.iridescenceThicknessMapUv),w.push(S.sheenColorMapUv),w.push(S.sheenRoughnessMapUv),w.push(S.specularMapUv),w.push(S.specularColorMapUv),w.push(S.specularIntensityMapUv),w.push(S.transmissionMapUv),w.push(S.thicknessMapUv),w.push(S.combine),w.push(S.fogExp2),w.push(S.sizeAttenuation),w.push(S.morphTargetsCount),w.push(S.morphAttributeCount),w.push(S.numDirLights),w.push(S.numPointLights),w.push(S.numSpotLights),w.push(S.numSpotLightMaps),w.push(S.numHemiLights),w.push(S.numRectAreaLights),w.push(S.numDirLightShadows),w.push(S.numPointLightShadows),w.push(S.numSpotLightShadows),w.push(S.numSpotLightShadowsWithMaps),w.push(S.numLightProbes),w.push(S.shadowMapType),w.push(S.toneMapping),w.push(S.numClippingPlanes),w.push(S.numClipIntersection),w.push(S.depthPacking)}function T(w,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),w.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),w.push(a.mask)}function x(w){let S=v[w.type],I;if(S){let L=Yi[S];I=Vp.clone(L.uniforms)}else I=w.uniforms;return I}function y(w,S){let I;for(let L=0,A=u.length;L<A;L++){let P=u[L];if(P.cacheKey===S){I=P,++I.usedTimes;break}}return I===void 0&&(I=new Nv(i,S,w,s),u.push(I)),I}function b(w){if(--w.usedTimes===0){let S=u.indexOf(w);u[S]=u[u.length-1],u.pop(),w.destroy()}}function C(w){l.remove(w)}function E(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:x,acquireProgram:y,releaseProgram:b,releaseShaderCache:C,programs:u,dispose:E}}function zv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function kv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function u0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function f0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,m,v,_,g){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:m,groupOrder:v,renderOrder:f.renderOrder,z:_,group:g},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=m,h.groupOrder=v,h.renderOrder=f.renderOrder,h.z=_,h.group=g),e++,h}function a(f,d,m,v,_,g){let h=o(f,d,m,v,_,g);m.transmission>0?n.push(h):m.transparent===!0?r.push(h):t.push(h)}function l(f,d,m,v,_,g){let h=o(f,d,m,v,_,g);m.transmission>0?n.unshift(h):m.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||kv),n.length>1&&n.sort(d||u0),r.length>1&&r.sort(d||u0)}function u(){for(let f=e,d=i.length;f<d;f++){let m=i[f];if(m.id===null)break;m.id=null,m.object=null,m.geometry=null,m.material=null,m.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Vv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new f0,i.set(n,[o])):r>=s.length?(o=new f0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Ge};break;case"SpotLight":t={position:new W,direction:new W,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Wv=0;function Xv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function qv(i){let e=new Gv,t=Hv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new ct,o=new ct;function a(c){let u=0,f=0,d=0;for(let w=0;w<9;w++)n.probe[w].set(0,0,0);let m=0,v=0,_=0,g=0,h=0,M=0,T=0,x=0,y=0,b=0,C=0;c.sort(Xv);for(let w=0,S=c.length;w<S;w++){let I=c[w],L=I.color,A=I.intensity,P=I.distance,k=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=L.r*A,f+=L.g*A,d+=L.b*A;else if(I.isLightProbe){for(let G=0;G<9;G++)n.probe[G].addScaledVector(I.sh.coefficients[G],A);C++}else if(I.isDirectionalLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let ee=I.shadow,j=t.get(I);j.shadowIntensity=ee.intensity,j.shadowBias=ee.bias,j.shadowNormalBias=ee.normalBias,j.shadowRadius=ee.radius,j.shadowMapSize=ee.mapSize,n.directionalShadow[m]=j,n.directionalShadowMap[m]=k,n.directionalShadowMatrix[m]=I.shadow.matrix,M++}n.directional[m]=G,m++}else if(I.isSpotLight){let G=e.get(I);G.position.setFromMatrixPosition(I.matrixWorld),G.color.copy(L).multiplyScalar(A),G.distance=P,G.coneCos=Math.cos(I.angle),G.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),G.decay=I.decay,n.spot[_]=G;let ee=I.shadow;if(I.map&&(n.spotLightMap[y]=I.map,y++,ee.updateMatrices(I),I.castShadow&&b++),n.spotLightMatrix[_]=ee.matrix,I.castShadow){let j=t.get(I);j.shadowIntensity=ee.intensity,j.shadowBias=ee.bias,j.shadowNormalBias=ee.normalBias,j.shadowRadius=ee.radius,j.shadowMapSize=ee.mapSize,n.spotShadow[_]=j,n.spotShadowMap[_]=k,x++}_++}else if(I.isRectAreaLight){let G=e.get(I);G.color.copy(L).multiplyScalar(A),G.halfWidth.set(I.width*.5,0,0),G.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=G,g++}else if(I.isPointLight){let G=e.get(I);if(G.color.copy(I.color).multiplyScalar(I.intensity),G.distance=I.distance,G.decay=I.decay,I.castShadow){let ee=I.shadow,j=t.get(I);j.shadowIntensity=ee.intensity,j.shadowBias=ee.bias,j.shadowNormalBias=ee.normalBias,j.shadowRadius=ee.radius,j.shadowMapSize=ee.mapSize,j.shadowCameraNear=ee.camera.near,j.shadowCameraFar=ee.camera.far,n.pointShadow[v]=j,n.pointShadowMap[v]=k,n.pointShadowMatrix[v]=I.shadow.matrix,T++}n.point[v]=G,v++}else if(I.isHemisphereLight){let G=e.get(I);G.skyColor.copy(I.color).multiplyScalar(A),G.groundColor.copy(I.groundColor).multiplyScalar(A),n.hemi[h]=G,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let E=n.hash;(E.directionalLength!==m||E.pointLength!==v||E.spotLength!==_||E.rectAreaLength!==g||E.hemiLength!==h||E.numDirectionalShadows!==M||E.numPointShadows!==T||E.numSpotShadows!==x||E.numSpotMaps!==y||E.numLightProbes!==C)&&(n.directional.length=m,n.spot.length=_,n.rectArea.length=g,n.point.length=v,n.hemi.length=h,n.directionalShadow.length=M,n.directionalShadowMap.length=M,n.pointShadow.length=T,n.pointShadowMap.length=T,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=M,n.pointShadowMatrix.length=T,n.spotLightMatrix.length=x+y-b,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=b,n.numLightProbes=C,E.directionalLength=m,E.pointLength=v,E.spotLength=_,E.rectAreaLength=g,E.hemiLength=h,E.numDirectionalShadows=M,E.numPointShadows=T,E.numSpotShadows=x,E.numSpotMaps=y,E.numLightProbes=C,n.version=Wv++)}function l(c,u){let f=0,d=0,m=0,v=0,_=0,g=u.matrixWorldInverse;for(let h=0,M=c.length;h<M;h++){let T=c[h];if(T.isDirectionalLight){let x=n.directional[f];x.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),f++}else if(T.isSpotLight){let x=n.spot[m];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),x.direction.setFromMatrixPosition(T.matrixWorld),r.setFromMatrixPosition(T.target.matrixWorld),x.direction.sub(r),x.direction.transformDirection(g),m++}else if(T.isRectAreaLight){let x=n.rectArea[v];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),o.identity(),s.copy(T.matrixWorld),s.premultiply(g),o.extractRotation(s),x.halfWidth.set(T.width*.5,0,0),x.halfHeight.set(0,T.height*.5,0),x.halfWidth.applyMatrix4(o),x.halfHeight.applyMatrix4(o),v++}else if(T.isPointLight){let x=n.point[d];x.position.setFromMatrixPosition(T.matrixWorld),x.position.applyMatrix4(g),d++}else if(T.isHemisphereLight){let x=n.hemi[_];x.direction.setFromMatrixPosition(T.matrixWorld),x.direction.transformDirection(g),_++}}}return{setup:a,setupView:l,state:n}}function h0(i){let e=new qv(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Yv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new h0(i),e.set(r,[a])):s>=o.length?(a=new h0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Zv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Jv=`uniform sampler2D shadow_pass;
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
}`;function Kv(i,e,t){let n=new uo,r=new Ne,s=new Ne,o=new St,a=new uc({depthPacking:Rp}),l=new fc,c={},u=t.maxTextureSize,f={[Ei]:gn,[gn]:Ei,[mt]:mt},d=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:Zv,fragmentShader:Jv}),m=d.clone();m.defines.HORIZONTAL_PASS=1;let v=new et;v.setAttribute("position",new nt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let _=new tt(v,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fa;let h=this.type;this.render=function(b,C,E){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||b.length===0)return;let w=i.getRenderTarget(),S=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),L=i.state;L.setBlending(dr),L.buffers.depth.getReversed()===!0?L.buffers.color.setClear(0,0,0,0):L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let A=h!==Xi&&this.type===Xi,P=h===Xi&&this.type!==Xi;for(let k=0,G=b.length;k<G;k++){let ee=b[k],j=ee.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",ee,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let ye=j.getFrameExtents();if(r.multiply(ye),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,j.mapSize.y=s.y)),j.map===null||A===!0||P===!0){let le=this.type!==Xi?{minFilter:Vn,magFilter:Vn}:{};j.map!==null&&j.map.dispose(),j.map=new ci(r.x,r.y,le),j.map.texture.name=ee.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let $=j.getViewportCount();for(let le=0;le<$;le++){let re=j.getViewport(le);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),L.viewport(o),j.updateMatrices(ee,le),n=j.getFrustum(),x(C,E,j.camera,ee,this.type)}j.isPointLightShadow!==!0&&this.type===Xi&&M(j,E),j.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(w,S,I)};function M(b,C){let E=e.update(_);d.defines.VSM_SAMPLES!==b.blurSamples&&(d.defines.VSM_SAMPLES=b.blurSamples,m.defines.VSM_SAMPLES=b.blurSamples,d.needsUpdate=!0,m.needsUpdate=!0),b.mapPass===null&&(b.mapPass=new ci(r.x,r.y)),d.uniforms.shadow_pass.value=b.map.texture,d.uniforms.resolution.value=b.mapSize,d.uniforms.radius.value=b.radius,i.setRenderTarget(b.mapPass),i.clear(),i.renderBufferDirect(C,null,E,d,_,null),m.uniforms.shadow_pass.value=b.mapPass.texture,m.uniforms.resolution.value=b.mapSize,m.uniforms.radius.value=b.radius,i.setRenderTarget(b.map),i.clear(),i.renderBufferDirect(C,null,E,m,_,null)}function T(b,C,E,w){let S=null,I=E.isPointLight===!0?b.customDistanceMaterial:b.customDepthMaterial;if(I!==void 0)S=I;else if(S=E.isPointLight===!0?l:a,i.localClippingEnabled&&C.clipShadows===!0&&Array.isArray(C.clippingPlanes)&&C.clippingPlanes.length!==0||C.displacementMap&&C.displacementScale!==0||C.alphaMap&&C.alphaTest>0||C.map&&C.alphaTest>0||C.alphaToCoverage===!0){let L=S.uuid,A=C.uuid,P=c[L];P===void 0&&(P={},c[L]=P);let k=P[A];k===void 0&&(k=S.clone(),P[A]=k,C.addEventListener("dispose",y)),S=k}if(S.visible=C.visible,S.wireframe=C.wireframe,w===Xi?S.side=C.shadowSide!==null?C.shadowSide:C.side:S.side=C.shadowSide!==null?C.shadowSide:f[C.side],S.alphaMap=C.alphaMap,S.alphaTest=C.alphaToCoverage===!0?.5:C.alphaTest,S.map=C.map,S.clipShadows=C.clipShadows,S.clippingPlanes=C.clippingPlanes,S.clipIntersection=C.clipIntersection,S.displacementMap=C.displacementMap,S.displacementScale=C.displacementScale,S.displacementBias=C.displacementBias,S.wireframeLinewidth=C.wireframeLinewidth,S.linewidth=C.linewidth,E.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let L=i.properties.get(S);L.light=E}return S}function x(b,C,E,w,S){if(b.visible===!1)return;if(b.layers.test(C.layers)&&(b.isMesh||b.isLine||b.isPoints)&&(b.castShadow||b.receiveShadow&&S===Xi)&&(!b.frustumCulled||n.intersectsObject(b))){b.modelViewMatrix.multiplyMatrices(E.matrixWorldInverse,b.matrixWorld);let A=e.update(b),P=b.material;if(Array.isArray(P)){let k=A.groups;for(let G=0,ee=k.length;G<ee;G++){let j=k[G],ye=P[j.materialIndex];if(ye&&ye.visible){let $=T(b,ye,w,S);b.onBeforeShadow(i,b,C,E,A,$,j),i.renderBufferDirect(E,null,A,$,b,j),b.onAfterShadow(i,b,C,E,A,$,j)}}}else if(P.visible){let k=T(b,P,w,S);b.onBeforeShadow(i,b,C,E,A,k,null),i.renderBufferDirect(E,null,A,k,b,null),b.onAfterShadow(i,b,C,E,A,k,null)}}let L=b.children;for(let A=0,P=L.length;A<P;A++)x(L[A],C,E,w,S)}function y(b){b.target.removeEventListener("dispose",y);for(let E in c){let w=c[E],S=b.target.uuid;S in w&&(w[S].dispose(),delete w[S])}}}var $v={[Sc]:wc,[Tc]:Cc,[Ac]:Rc,[rs]:Ec,[wc]:Sc,[Cc]:Tc,[Rc]:Ac,[Ec]:rs};function jv(i,e){function t(){let J=!1,Le=new St,Se=null,Ie=new St(0,0,0,0);return{setMask:function(Ee){Se!==Ee&&!J&&(i.colorMask(Ee,Ee,Ee,Ee),Se=Ee)},setLocked:function(Ee){J=Ee},setClear:function(Ee,Ae,ke,je,At){At===!0&&(Ee*=je,Ae*=je,ke*=je),Le.set(Ee,Ae,ke,je),Ie.equals(Le)===!1&&(i.clearColor(Ee,Ae,ke,je),Ie.copy(Le))},reset:function(){J=!1,Se=null,Ie.set(-1,0,0,0)}}}function n(){let J=!1,Le=!1,Se=null,Ie=null,Ee=null;return{setReversed:function(Ae){if(Le!==Ae){let ke=e.get("EXT_clip_control");Ae?ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.ZERO_TO_ONE_EXT):ke.clipControlEXT(ke.LOWER_LEFT_EXT,ke.NEGATIVE_ONE_TO_ONE_EXT),Le=Ae;let je=Ee;Ee=null,this.setClear(je)}},getReversed:function(){return Le},setTest:function(Ae){Ae?H(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(Ae){Se!==Ae&&!J&&(i.depthMask(Ae),Se=Ae)},setFunc:function(Ae){if(Le&&(Ae=$v[Ae]),Ie!==Ae){switch(Ae){case Sc:i.depthFunc(i.NEVER);break;case wc:i.depthFunc(i.ALWAYS);break;case Tc:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Ac:i.depthFunc(i.EQUAL);break;case Ec:i.depthFunc(i.GEQUAL);break;case Cc:i.depthFunc(i.GREATER);break;case Rc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ie=Ae}},setLocked:function(Ae){J=Ae},setClear:function(Ae){Ee!==Ae&&(Le&&(Ae=1-Ae),i.clearDepth(Ae),Ee=Ae)},reset:function(){J=!1,Se=null,Ie=null,Ee=null,Le=!1}}}function r(){let J=!1,Le=null,Se=null,Ie=null,Ee=null,Ae=null,ke=null,je=null,At=null;return{setTest:function(xt){J||(xt?H(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(xt){Le!==xt&&!J&&(i.stencilMask(xt),Le=xt)},setFunc:function(xt,nr,Oi){(Se!==xt||Ie!==nr||Ee!==Oi)&&(i.stencilFunc(xt,nr,Oi),Se=xt,Ie=nr,Ee=Oi)},setOp:function(xt,nr,Oi){(Ae!==xt||ke!==nr||je!==Oi)&&(i.stencilOp(xt,nr,Oi),Ae=xt,ke=nr,je=Oi)},setLocked:function(xt){J=xt},setClear:function(xt){At!==xt&&(i.clearStencil(xt),At=xt)},reset:function(){J=!1,Le=null,Se=null,Ie=null,Ee=null,Ae=null,ke=null,je=null,At=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,m=[],v=null,_=!1,g=null,h=null,M=null,T=null,x=null,y=null,b=null,C=new Ge(0,0,0),E=0,w=!1,S=null,I=null,L=null,A=null,P=null,k=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),G=!1,ee=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(ee=parseFloat(/^WebGL (\d)/.exec(j)[1]),G=ee>=1):j.indexOf("OpenGL ES")!==-1&&(ee=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),G=ee>=2);let ye=null,$={},le=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),te=new St().fromArray(le),Me=new St().fromArray(re);function ae(J,Le,Se,Ie){let Ee=new Uint8Array(4),Ae=i.createTexture();i.bindTexture(J,Ae),i.texParameteri(J,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(J,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ke=0;ke<Se;ke++)J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?i.texImage3D(Le,0,i.RGBA,1,1,Ie,0,i.RGBA,i.UNSIGNED_BYTE,Ee):i.texImage2D(Le+ke,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ee);return Ae}let K={};K[i.TEXTURE_2D]=ae(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=ae(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=ae(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=ae(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),H(i.DEPTH_TEST),o.setFunc(rs),ve(!1),_e(Vf),H(i.CULL_FACE),ue(dr);function H(J){u[J]!==!0&&(i.enable(J),u[J]=!0)}function se(J){u[J]!==!1&&(i.disable(J),u[J]=!1)}function ie(J,Le){return f[J]!==Le?(i.bindFramebuffer(J,Le),f[J]=Le,J===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Le),J===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Le),!0):!1}function fe(J,Le){let Se=m,Ie=!1;if(J){Se=d.get(Le),Se===void 0&&(Se=[],d.set(Le,Se));let Ee=J.textures;if(Se.length!==Ee.length||Se[0]!==i.COLOR_ATTACHMENT0){for(let Ae=0,ke=Ee.length;Ae<ke;Ae++)Se[Ae]=i.COLOR_ATTACHMENT0+Ae;Se.length=Ee.length,Ie=!0}}else Se[0]!==i.BACK&&(Se[0]=i.BACK,Ie=!0);Ie&&i.drawBuffers(Se)}function De(J){return v!==J?(i.useProgram(J),v=J,!0):!1}let xe={[Lr]:i.FUNC_ADD,[tp]:i.FUNC_SUBTRACT,[np]:i.FUNC_REVERSE_SUBTRACT};xe[ip]=i.MIN,xe[rp]=i.MAX;let F={[sp]:i.ZERO,[op]:i.ONE,[ap]:i.SRC_COLOR,[Wl]:i.SRC_ALPHA,[dp]:i.SRC_ALPHA_SATURATE,[fp]:i.DST_COLOR,[cp]:i.DST_ALPHA,[lp]:i.ONE_MINUS_SRC_COLOR,[Xl]:i.ONE_MINUS_SRC_ALPHA,[hp]:i.ONE_MINUS_DST_COLOR,[up]:i.ONE_MINUS_DST_ALPHA,[pp]:i.CONSTANT_COLOR,[mp]:i.ONE_MINUS_CONSTANT_COLOR,[gp]:i.CONSTANT_ALPHA,[xp]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(J,Le,Se,Ie,Ee,Ae,ke,je,At,xt){if(J===dr){_===!0&&(se(i.BLEND),_=!1);return}if(_===!1&&(H(i.BLEND),_=!0),J!==ep){if(J!==g||xt!==w){if((h!==Lr||x!==Lr)&&(i.blendEquation(i.FUNC_ADD),h=Lr,x=Lr),xt)switch(J){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFunc(i.ONE,i.ONE);break;case Gf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Hf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}else switch(J){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Gn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Gf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Hf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",J);break}M=null,T=null,y=null,b=null,C.set(0,0,0),E=0,g=J,w=xt}return}Ee=Ee||Le,Ae=Ae||Se,ke=ke||Ie,(Le!==h||Ee!==x)&&(i.blendEquationSeparate(xe[Le],xe[Ee]),h=Le,x=Ee),(Se!==M||Ie!==T||Ae!==y||ke!==b)&&(i.blendFuncSeparate(F[Se],F[Ie],F[Ae],F[ke]),M=Se,T=Ie,y=Ae,b=ke),(je.equals(C)===!1||At!==E)&&(i.blendColor(je.r,je.g,je.b,At),C.copy(je),E=At),g=J,w=!1}function de(J,Le){J.side===mt?se(i.CULL_FACE):H(i.CULL_FACE);let Se=J.side===gn;Le&&(Se=!Se),ve(Se),J.blending===is&&J.transparent===!1?ue(dr):ue(J.blending,J.blendEquation,J.blendSrc,J.blendDst,J.blendEquationAlpha,J.blendSrcAlpha,J.blendDstAlpha,J.blendColor,J.blendAlpha,J.premultipliedAlpha),o.setFunc(J.depthFunc),o.setTest(J.depthTest),o.setMask(J.depthWrite),s.setMask(J.colorWrite);let Ie=J.stencilWrite;a.setTest(Ie),Ie&&(a.setMask(J.stencilWriteMask),a.setFunc(J.stencilFunc,J.stencilRef,J.stencilFuncMask),a.setOp(J.stencilFail,J.stencilZFail,J.stencilZPass)),Ce(J.polygonOffset,J.polygonOffsetFactor,J.polygonOffsetUnits),J.alphaToCoverage===!0?H(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(J){S!==J&&(J?i.frontFace(i.CW):i.frontFace(i.CCW),S=J)}function _e(J){J!==$d?(H(i.CULL_FACE),J!==I&&(J===Vf?i.cullFace(i.BACK):J===jd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),I=J}function Pe(J){J!==L&&(G&&i.lineWidth(J),L=J)}function Ce(J,Le,Se){J?(H(i.POLYGON_OFFSET_FILL),(A!==Le||P!==Se)&&(i.polygonOffset(Le,Se),A=Le,P=Se)):se(i.POLYGON_OFFSET_FILL)}function we(J){J?H(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function He(J){J===void 0&&(J=i.TEXTURE0+k-1),ye!==J&&(i.activeTexture(J),ye=J)}function Ye(J,Le,Se){Se===void 0&&(ye===null?Se=i.TEXTURE0+k-1:Se=ye);let Ie=$[Se];Ie===void 0&&(Ie={type:void 0,texture:void 0},$[Se]=Ie),(Ie.type!==J||Ie.texture!==Le)&&(ye!==Se&&(i.activeTexture(Se),ye=Se),i.bindTexture(J,Le||K[J]),Ie.type=J,Ie.texture=Le)}function V(){let J=$[ye];J!==void 0&&J.type!==void 0&&(i.bindTexture(J.type,null),J.type=void 0,J.texture=void 0)}function U(){try{i.compressedTexImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function R(){try{i.compressedTexImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function N(){try{i.texSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function D(){try{i.texSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function q(){try{i.texStorage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Q(){try{i.texStorage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function O(){try{i.texImage2D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Y(){try{i.texImage3D(...arguments)}catch(J){console.error("THREE.WebGLState:",J)}}function Z(J){te.equals(J)===!1&&(i.scissor(J.x,J.y,J.z,J.w),te.copy(J))}function he(J){Me.equals(J)===!1&&(i.viewport(J.x,J.y,J.z,J.w),Me.copy(J))}function pe(J,Le){let Se=c.get(Le);Se===void 0&&(Se=new WeakMap,c.set(Le,Se));let Ie=Se.get(J);Ie===void 0&&(Ie=i.getUniformBlockIndex(Le,J.name),Se.set(J,Ie))}function ne(J,Le){let Ie=c.get(Le).get(J);l.get(Le)!==Ie&&(i.uniformBlockBinding(Le,Ie,J.__bindingPointIndex),l.set(Le,Ie))}function Te(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ye=null,$={},f={},d=new WeakMap,m=[],v=null,_=!1,g=null,h=null,M=null,T=null,x=null,y=null,b=null,C=new Ge(0,0,0),E=0,w=!1,S=null,I=null,L=null,A=null,P=null,te.set(0,0,i.canvas.width,i.canvas.height),Me.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:H,disable:se,bindFramebuffer:ie,drawBuffers:fe,useProgram:De,setBlending:ue,setMaterial:de,setFlipSided:ve,setCullFace:_e,setLineWidth:Pe,setPolygonOffset:Ce,setScissorTest:we,activeTexture:He,bindTexture:Ye,unbindTexture:V,compressedTexImage2D:U,compressedTexImage3D:R,texImage2D:O,texImage3D:Y,updateUBOMapping:pe,uniformBlockBinding:ne,texStorage2D:q,texStorage3D:Q,texSubImage2D:N,texSubImage3D:D,compressedTexSubImage2D:B,compressedTexSubImage3D:X,scissor:Z,viewport:he,reset:Te}}function Qv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,f,d=new WeakMap,m=!1;try{m=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function v(V,U){return m?new OffscreenCanvas(V,U):no("canvas")}function _(V,U,R){let N=1,D=Ye(V);if((D.width>R||D.height>R)&&(N=R/Math.max(D.width,D.height)),N<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let B=Math.floor(N*D.width),X=Math.floor(N*D.height);f===void 0&&(f=v(B,X));let q=U?v(B,X):f;return q.width=B,q.height=X,q.getContext("2d").drawImage(V,0,0,B,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+B+"x"+X+")."),q}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),V;return V}function g(V){return V.generateMipmaps}function h(V){i.generateMipmap(V)}function M(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function T(V,U,R,N,D=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let B=U;if(U===i.RED&&(R===i.FLOAT&&(B=i.R32F),R===i.HALF_FLOAT&&(B=i.R16F),R===i.UNSIGNED_BYTE&&(B=i.R8)),U===i.RED_INTEGER&&(R===i.UNSIGNED_BYTE&&(B=i.R8UI),R===i.UNSIGNED_SHORT&&(B=i.R16UI),R===i.UNSIGNED_INT&&(B=i.R32UI),R===i.BYTE&&(B=i.R8I),R===i.SHORT&&(B=i.R16I),R===i.INT&&(B=i.R32I)),U===i.RG&&(R===i.FLOAT&&(B=i.RG32F),R===i.HALF_FLOAT&&(B=i.RG16F),R===i.UNSIGNED_BYTE&&(B=i.RG8)),U===i.RG_INTEGER&&(R===i.UNSIGNED_BYTE&&(B=i.RG8UI),R===i.UNSIGNED_SHORT&&(B=i.RG16UI),R===i.UNSIGNED_INT&&(B=i.RG32UI),R===i.BYTE&&(B=i.RG8I),R===i.SHORT&&(B=i.RG16I),R===i.INT&&(B=i.RG32I)),U===i.RGB_INTEGER&&(R===i.UNSIGNED_BYTE&&(B=i.RGB8UI),R===i.UNSIGNED_SHORT&&(B=i.RGB16UI),R===i.UNSIGNED_INT&&(B=i.RGB32UI),R===i.BYTE&&(B=i.RGB8I),R===i.SHORT&&(B=i.RGB16I),R===i.INT&&(B=i.RGB32I)),U===i.RGBA_INTEGER&&(R===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),R===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),R===i.UNSIGNED_INT&&(B=i.RGBA32UI),R===i.BYTE&&(B=i.RGBA8I),R===i.SHORT&&(B=i.RGBA16I),R===i.INT&&(B=i.RGBA32I)),U===i.RGB&&(R===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),R===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),U===i.RGBA){let X=D?ma:dt.getTransfer(N);R===i.FLOAT&&(B=i.RGBA32F),R===i.HALF_FLOAT&&(B=i.RGBA16F),R===i.UNSIGNED_BYTE&&(B=X===wt?i.SRGB8_ALPHA8:i.RGBA8),R===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),R===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function x(V,U){let R;return V?U===null||U===qi||U===yo?R=i.DEPTH24_STENCIL8:U===Ii?R=i.DEPTH32F_STENCIL8:U===xo&&(R=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):U===null||U===qi||U===yo?R=i.DEPTH_COMPONENT24:U===Ii?R=i.DEPTH_COMPONENT32F:U===xo&&(R=i.DEPTH_COMPONENT16),R}function y(V,U){return g(V)===!0||V.isFramebufferTexture&&V.minFilter!==Vn&&V.minFilter!==Xt?Math.log2(Math.max(U.width,U.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?U.mipmaps.length:1}function b(V){let U=V.target;U.removeEventListener("dispose",b),E(U),U.isVideoTexture&&u.delete(U)}function C(V){let U=V.target;U.removeEventListener("dispose",C),S(U)}function E(V){let U=n.get(V);if(U.__webglInit===void 0)return;let R=V.source,N=d.get(R);if(N){let D=N[U.__cacheKey];D.usedTimes--,D.usedTimes===0&&w(V),Object.keys(N).length===0&&d.delete(R)}n.remove(V)}function w(V){let U=n.get(V);i.deleteTexture(U.__webglTexture);let R=V.source,N=d.get(R);delete N[U.__cacheKey],o.memory.textures--}function S(V){let U=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let N=0;N<6;N++){if(Array.isArray(U.__webglFramebuffer[N]))for(let D=0;D<U.__webglFramebuffer[N].length;D++)i.deleteFramebuffer(U.__webglFramebuffer[N][D]);else i.deleteFramebuffer(U.__webglFramebuffer[N]);U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer[N])}else{if(Array.isArray(U.__webglFramebuffer))for(let N=0;N<U.__webglFramebuffer.length;N++)i.deleteFramebuffer(U.__webglFramebuffer[N]);else i.deleteFramebuffer(U.__webglFramebuffer);if(U.__webglDepthbuffer&&i.deleteRenderbuffer(U.__webglDepthbuffer),U.__webglMultisampledFramebuffer&&i.deleteFramebuffer(U.__webglMultisampledFramebuffer),U.__webglColorRenderbuffer)for(let N=0;N<U.__webglColorRenderbuffer.length;N++)U.__webglColorRenderbuffer[N]&&i.deleteRenderbuffer(U.__webglColorRenderbuffer[N]);U.__webglDepthRenderbuffer&&i.deleteRenderbuffer(U.__webglDepthRenderbuffer)}let R=V.textures;for(let N=0,D=R.length;N<D;N++){let B=n.get(R[N]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),o.memory.textures--),n.remove(R[N])}n.remove(V)}let I=0;function L(){I=0}function A(){let V=I;return V>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+r.maxTextures),I+=1,V}function P(V){let U=[];return U.push(V.wrapS),U.push(V.wrapT),U.push(V.wrapR||0),U.push(V.magFilter),U.push(V.minFilter),U.push(V.anisotropy),U.push(V.internalFormat),U.push(V.format),U.push(V.type),U.push(V.generateMipmaps),U.push(V.premultiplyAlpha),U.push(V.flipY),U.push(V.unpackAlignment),U.push(V.colorSpace),U.join()}function k(V,U){let R=n.get(V);if(V.isVideoTexture&&we(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&R.__version!==V.version){let N=V.image;if(N===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(N.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(R,V,U);return}}else V.isExternalTexture&&(R.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,R.__webglTexture,i.TEXTURE0+U)}function G(V,U){let R=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&R.__version!==V.version){K(R,V,U);return}t.bindTexture(i.TEXTURE_2D_ARRAY,R.__webglTexture,i.TEXTURE0+U)}function ee(V,U){let R=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&R.__version!==V.version){K(R,V,U);return}t.bindTexture(i.TEXTURE_3D,R.__webglTexture,i.TEXTURE0+U)}function j(V,U){let R=n.get(V);if(V.version>0&&R.__version!==V.version){H(R,V,U);return}t.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+U)}let ye={[Pn]:i.REPEAT,[Pr]:i.CLAMP_TO_EDGE,[Vi]:i.MIRRORED_REPEAT},$={[Vn]:i.NEAREST,[Ep]:i.NEAREST_MIPMAP_NEAREST,[Ba]:i.NEAREST_MIPMAP_LINEAR,[Xt]:i.LINEAR,[Dc]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},le={[Pp]:i.NEVER,[Bp]:i.ALWAYS,[Dp]:i.LESS,[Qf]:i.LEQUAL,[Lp]:i.EQUAL,[Np]:i.GEQUAL,[Up]:i.GREATER,[Fp]:i.NOTEQUAL};function re(V,U){if(U.type===Ii&&e.has("OES_texture_float_linear")===!1&&(U.magFilter===Xt||U.magFilter===Dc||U.magFilter===Ba||U.magFilter===xn||U.minFilter===Xt||U.minFilter===Dc||U.minFilter===Ba||U.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,ye[U.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,ye[U.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,ye[U.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,$[U.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,$[U.minFilter]),U.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,le[U.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(U.magFilter===Vn||U.minFilter!==Ba&&U.minFilter!==xn||U.type===Ii&&e.has("OES_texture_float_linear")===!1)return;if(U.anisotropy>1||n.get(U).__currentAnisotropy){let R=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,R.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(U.anisotropy,r.getMaxAnisotropy())),n.get(U).__currentAnisotropy=U.anisotropy}}}function te(V,U){let R=!1;V.__webglInit===void 0&&(V.__webglInit=!0,U.addEventListener("dispose",b));let N=U.source,D=d.get(N);D===void 0&&(D={},d.set(N,D));let B=P(U);if(B!==V.__cacheKey){D[B]===void 0&&(D[B]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,R=!0),D[B].usedTimes++;let X=D[V.__cacheKey];X!==void 0&&(D[V.__cacheKey].usedTimes--,X.usedTimes===0&&w(U)),V.__cacheKey=B,V.__webglTexture=D[B].texture}return R}function Me(V,U,R){return Math.floor(Math.floor(V/R)/U)}function ae(V,U,R,N){let B=V.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,U.width,U.height,R,N,U.data);else{B.sort((Y,Z)=>Y.start-Z.start);let X=0;for(let Y=1;Y<B.length;Y++){let Z=B[X],he=B[Y],pe=Z.start+Z.count,ne=Me(he.start,U.width,4),Te=Me(Z.start,U.width,4);he.start<=pe+1&&ne===Te&&Me(he.start+he.count-1,U.width,4)===ne?Z.count=Math.max(Z.count,he.start+he.count-Z.start):(++X,B[X]=he)}B.length=X+1;let q=i.getParameter(i.UNPACK_ROW_LENGTH),Q=i.getParameter(i.UNPACK_SKIP_PIXELS),O=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,U.width);for(let Y=0,Z=B.length;Y<Z;Y++){let he=B[Y],pe=Math.floor(he.start/4),ne=Math.ceil(he.count/4),Te=pe%U.width,J=Math.floor(pe/U.width),Le=ne,Se=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,Te),i.pixelStorei(i.UNPACK_SKIP_ROWS,J),t.texSubImage2D(i.TEXTURE_2D,0,Te,J,Le,Se,R,N,U.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,q),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Q),i.pixelStorei(i.UNPACK_SKIP_ROWS,O)}}function K(V,U,R){let N=i.TEXTURE_2D;(U.isDataArrayTexture||U.isCompressedArrayTexture)&&(N=i.TEXTURE_2D_ARRAY),U.isData3DTexture&&(N=i.TEXTURE_3D);let D=te(V,U),B=U.source;t.bindTexture(N,V.__webglTexture,i.TEXTURE0+R);let X=n.get(B);if(B.version!==X.__version||D===!0){t.activeTexture(i.TEXTURE0+R);let q=dt.getPrimaries(dt.workingColorSpace),Q=U.colorSpace===Pi?null:dt.getPrimaries(U.colorSpace),O=U.colorSpace===Pi||q===Q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,O);let Y=_(U.image,!1,r.maxTextureSize);Y=He(U,Y);let Z=s.convert(U.format,U.colorSpace),he=s.convert(U.type),pe=T(U.internalFormat,Z,he,U.colorSpace,U.isVideoTexture);re(N,U);let ne,Te=U.mipmaps,J=U.isVideoTexture!==!0,Le=X.__version===void 0||D===!0,Se=B.dataReady,Ie=y(U,Y);if(U.isDepthTexture)pe=x(U.format===_o,U.type),Le&&(J?t.texStorage2D(i.TEXTURE_2D,1,pe,Y.width,Y.height):t.texImage2D(i.TEXTURE_2D,0,pe,Y.width,Y.height,0,Z,he,null));else if(U.isDataTexture)if(Te.length>0){J&&Le&&t.texStorage2D(i.TEXTURE_2D,Ie,pe,Te[0].width,Te[0].height);for(let Ee=0,Ae=Te.length;Ee<Ae;Ee++)ne=Te[Ee],J?Se&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,ne.width,ne.height,Z,he,ne.data):t.texImage2D(i.TEXTURE_2D,Ee,pe,ne.width,ne.height,0,Z,he,ne.data);U.generateMipmaps=!1}else J?(Le&&t.texStorage2D(i.TEXTURE_2D,Ie,pe,Y.width,Y.height),Se&&ae(U,Y,Z,he)):t.texImage2D(i.TEXTURE_2D,0,pe,Y.width,Y.height,0,Z,he,Y.data);else if(U.isCompressedTexture)if(U.isCompressedArrayTexture){J&&Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,pe,Te[0].width,Te[0].height,Y.depth);for(let Ee=0,Ae=Te.length;Ee<Ae;Ee++)if(ne=Te[Ee],U.format!==Ln)if(Z!==null)if(J){if(Se)if(U.layerUpdates.size>0){let ke=oh(ne.width,ne.height,U.format,U.type);for(let je of U.layerUpdates){let At=ne.data.subarray(je*ke/ne.data.BYTES_PER_ELEMENT,(je+1)*ke/ne.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,je,ne.width,ne.height,1,Z,At)}U.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,ne.width,ne.height,Y.depth,Z,ne.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ee,pe,ne.width,ne.height,Y.depth,0,ne.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else J?Se&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ee,0,0,0,ne.width,ne.height,Y.depth,Z,he,ne.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ee,pe,ne.width,ne.height,Y.depth,0,Z,he,ne.data)}else{J&&Le&&t.texStorage2D(i.TEXTURE_2D,Ie,pe,Te[0].width,Te[0].height);for(let Ee=0,Ae=Te.length;Ee<Ae;Ee++)ne=Te[Ee],U.format!==Ln?Z!==null?J?Se&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ee,0,0,ne.width,ne.height,Z,ne.data):t.compressedTexImage2D(i.TEXTURE_2D,Ee,pe,ne.width,ne.height,0,ne.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):J?Se&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,ne.width,ne.height,Z,he,ne.data):t.texImage2D(i.TEXTURE_2D,Ee,pe,ne.width,ne.height,0,Z,he,ne.data)}else if(U.isDataArrayTexture)if(J){if(Le&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ie,pe,Y.width,Y.height,Y.depth),Se)if(U.layerUpdates.size>0){let Ee=oh(Y.width,Y.height,U.format,U.type);for(let Ae of U.layerUpdates){let ke=Y.data.subarray(Ae*Ee/Y.data.BYTES_PER_ELEMENT,(Ae+1)*Ee/Y.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ae,Y.width,Y.height,1,Z,he,ke)}U.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,Y.width,Y.height,Y.depth,Z,he,Y.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,pe,Y.width,Y.height,Y.depth,0,Z,he,Y.data);else if(U.isData3DTexture)J?(Le&&t.texStorage3D(i.TEXTURE_3D,Ie,pe,Y.width,Y.height,Y.depth),Se&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,Y.width,Y.height,Y.depth,Z,he,Y.data)):t.texImage3D(i.TEXTURE_3D,0,pe,Y.width,Y.height,Y.depth,0,Z,he,Y.data);else if(U.isFramebufferTexture){if(Le)if(J)t.texStorage2D(i.TEXTURE_2D,Ie,pe,Y.width,Y.height);else{let Ee=Y.width,Ae=Y.height;for(let ke=0;ke<Ie;ke++)t.texImage2D(i.TEXTURE_2D,ke,pe,Ee,Ae,0,Z,he,null),Ee>>=1,Ae>>=1}}else if(Te.length>0){if(J&&Le){let Ee=Ye(Te[0]);t.texStorage2D(i.TEXTURE_2D,Ie,pe,Ee.width,Ee.height)}for(let Ee=0,Ae=Te.length;Ee<Ae;Ee++)ne=Te[Ee],J?Se&&t.texSubImage2D(i.TEXTURE_2D,Ee,0,0,Z,he,ne):t.texImage2D(i.TEXTURE_2D,Ee,pe,Z,he,ne);U.generateMipmaps=!1}else if(J){if(Le){let Ee=Ye(Y);t.texStorage2D(i.TEXTURE_2D,Ie,pe,Ee.width,Ee.height)}Se&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Z,he,Y)}else t.texImage2D(i.TEXTURE_2D,0,pe,Z,he,Y);g(U)&&h(N),X.__version=B.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version}function H(V,U,R){if(U.image.length!==6)return;let N=te(V,U),D=U.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+R);let B=n.get(D);if(D.version!==B.__version||N===!0){t.activeTexture(i.TEXTURE0+R);let X=dt.getPrimaries(dt.workingColorSpace),q=U.colorSpace===Pi?null:dt.getPrimaries(U.colorSpace),Q=U.colorSpace===Pi||X===q?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,U.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,U.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Q);let O=U.isCompressedTexture||U.image[0].isCompressedTexture,Y=U.image[0]&&U.image[0].isDataTexture,Z=[];for(let Ae=0;Ae<6;Ae++)!O&&!Y?Z[Ae]=_(U.image[Ae],!0,r.maxCubemapSize):Z[Ae]=Y?U.image[Ae].image:U.image[Ae],Z[Ae]=He(U,Z[Ae]);let he=Z[0],pe=s.convert(U.format,U.colorSpace),ne=s.convert(U.type),Te=T(U.internalFormat,pe,ne,U.colorSpace),J=U.isVideoTexture!==!0,Le=B.__version===void 0||N===!0,Se=D.dataReady,Ie=y(U,he);re(i.TEXTURE_CUBE_MAP,U);let Ee;if(O){J&&Le&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Te,he.width,he.height);for(let Ae=0;Ae<6;Ae++){Ee=Z[Ae].mipmaps;for(let ke=0;ke<Ee.length;ke++){let je=Ee[ke];U.format!==Ln?pe!==null?J?Se&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,0,0,je.width,je.height,pe,je.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,Te,je.width,je.height,0,je.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,0,0,je.width,je.height,pe,ne,je.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke,Te,je.width,je.height,0,pe,ne,je.data)}}}else{if(Ee=U.mipmaps,J&&Le){Ee.length>0&&Ie++;let Ae=Ye(Z[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ie,Te,Ae.width,Ae.height)}for(let Ae=0;Ae<6;Ae++)if(Y){J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,Z[Ae].width,Z[Ae].height,pe,ne,Z[Ae].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,Z[Ae].width,Z[Ae].height,0,pe,ne,Z[Ae].data);for(let ke=0;ke<Ee.length;ke++){let At=Ee[ke].image[Ae].image;J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,0,0,At.width,At.height,pe,ne,At.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,Te,At.width,At.height,0,pe,ne,At.data)}}else{J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,0,0,pe,ne,Z[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,0,Te,pe,ne,Z[Ae]);for(let ke=0;ke<Ee.length;ke++){let je=Ee[ke];J?Se&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,0,0,pe,ne,je.image[Ae]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ae,ke+1,Te,pe,ne,je.image[Ae])}}}g(U)&&h(i.TEXTURE_CUBE_MAP),B.__version=D.version,U.onUpdate&&U.onUpdate(U)}V.__version=U.version}function se(V,U,R,N,D,B){let X=s.convert(R.format,R.colorSpace),q=s.convert(R.type),Q=T(R.internalFormat,X,q,R.colorSpace),O=n.get(U),Y=n.get(R);if(Y.__renderTarget=U,!O.__hasExternalTextures){let Z=Math.max(1,U.width>>B),he=Math.max(1,U.height>>B);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,B,Q,Z,he,U.depth,0,X,q,null):t.texImage2D(D,B,Q,Z,he,0,X,q,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Ce(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,N,D,Y.__webglTexture,0,Pe(U)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,N,D,Y.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ie(V,U,R){if(i.bindRenderbuffer(i.RENDERBUFFER,V),U.depthBuffer){let N=U.depthTexture,D=N&&N.isDepthTexture?N.type:null,B=x(U.stencilBuffer,D),X=U.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,q=Pe(U);Ce(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,q,B,U.width,U.height):R?i.renderbufferStorageMultisample(i.RENDERBUFFER,q,B,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,B,U.width,U.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,V)}else{let N=U.textures;for(let D=0;D<N.length;D++){let B=N[D],X=s.convert(B.format,B.colorSpace),q=s.convert(B.type),Q=T(B.internalFormat,X,q,B.colorSpace),O=Pe(U);R&&Ce(U)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,O,Q,U.width,U.height):Ce(U)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,O,Q,U.width,U.height):i.renderbufferStorage(i.RENDERBUFFER,Q,U.width,U.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function fe(V,U){if(U&&U.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(U.depthTexture&&U.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let N=n.get(U.depthTexture);N.__renderTarget=U,(!N.__webglTexture||U.depthTexture.image.width!==U.width||U.depthTexture.image.height!==U.height)&&(U.depthTexture.image.width=U.width,U.depthTexture.image.height=U.height,U.depthTexture.needsUpdate=!0),k(U.depthTexture,0);let D=N.__webglTexture,B=Pe(U);if(U.depthTexture.format===to)Ce(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0);else if(U.depthTexture.format===_o)Ce(U)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function De(V){let U=n.get(V),R=V.isWebGLCubeRenderTarget===!0;if(U.__boundDepthTexture!==V.depthTexture){let N=V.depthTexture;if(U.__depthDisposeCallback&&U.__depthDisposeCallback(),N){let D=()=>{delete U.__boundDepthTexture,delete U.__depthDisposeCallback,N.removeEventListener("dispose",D)};N.addEventListener("dispose",D),U.__depthDisposeCallback=D}U.__boundDepthTexture=N}if(V.depthTexture&&!U.__autoAllocateDepthBuffer){if(R)throw new Error("target.depthTexture not supported in Cube render targets");let N=V.texture.mipmaps;N&&N.length>0?fe(U.__webglFramebuffer[0],V):fe(U.__webglFramebuffer,V)}else if(R){U.__webglDepthbuffer=[];for(let N=0;N<6;N++)if(t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[N]),U.__webglDepthbuffer[N]===void 0)U.__webglDepthbuffer[N]=i.createRenderbuffer(),ie(U.__webglDepthbuffer[N],V,!1);else{let D=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=U.__webglDepthbuffer[N];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,B)}}else{let N=V.texture.mipmaps;if(N&&N.length>0?t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,U.__webglFramebuffer),U.__webglDepthbuffer===void 0)U.__webglDepthbuffer=i.createRenderbuffer(),ie(U.__webglDepthbuffer,V,!1);else{let D=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=U.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,B)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function xe(V,U,R){let N=n.get(V);U!==void 0&&se(N.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),R!==void 0&&De(V)}function F(V){let U=V.texture,R=n.get(V),N=n.get(U);V.addEventListener("dispose",C);let D=V.textures,B=V.isWebGLCubeRenderTarget===!0,X=D.length>1;if(X||(N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture()),N.__version=U.version,o.memory.textures++),B){R.__webglFramebuffer=[];for(let q=0;q<6;q++)if(U.mipmaps&&U.mipmaps.length>0){R.__webglFramebuffer[q]=[];for(let Q=0;Q<U.mipmaps.length;Q++)R.__webglFramebuffer[q][Q]=i.createFramebuffer()}else R.__webglFramebuffer[q]=i.createFramebuffer()}else{if(U.mipmaps&&U.mipmaps.length>0){R.__webglFramebuffer=[];for(let q=0;q<U.mipmaps.length;q++)R.__webglFramebuffer[q]=i.createFramebuffer()}else R.__webglFramebuffer=i.createFramebuffer();if(X)for(let q=0,Q=D.length;q<Q;q++){let O=n.get(D[q]);O.__webglTexture===void 0&&(O.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Ce(V)===!1){R.__webglMultisampledFramebuffer=i.createFramebuffer(),R.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,R.__webglMultisampledFramebuffer);for(let q=0;q<D.length;q++){let Q=D[q];R.__webglColorRenderbuffer[q]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,R.__webglColorRenderbuffer[q]);let O=s.convert(Q.format,Q.colorSpace),Y=s.convert(Q.type),Z=T(Q.internalFormat,O,Y,Q.colorSpace,V.isXRRenderTarget===!0),he=Pe(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,he,Z,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+q,i.RENDERBUFFER,R.__webglColorRenderbuffer[q])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(R.__webglDepthRenderbuffer=i.createRenderbuffer(),ie(R.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,N.__webglTexture),re(i.TEXTURE_CUBE_MAP,U);for(let q=0;q<6;q++)if(U.mipmaps&&U.mipmaps.length>0)for(let Q=0;Q<U.mipmaps.length;Q++)se(R.__webglFramebuffer[q][Q],V,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,Q);else se(R.__webglFramebuffer[q],V,U,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+q,0);g(U)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){for(let q=0,Q=D.length;q<Q;q++){let O=D[q],Y=n.get(O),Z=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Z=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Z,Y.__webglTexture),re(Z,O),se(R.__webglFramebuffer,V,O,i.COLOR_ATTACHMENT0+q,Z,0),g(O)&&h(Z)}t.unbindTexture()}else{let q=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(q=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,N.__webglTexture),re(q,U),U.mipmaps&&U.mipmaps.length>0)for(let Q=0;Q<U.mipmaps.length;Q++)se(R.__webglFramebuffer[Q],V,U,i.COLOR_ATTACHMENT0,q,Q);else se(R.__webglFramebuffer,V,U,i.COLOR_ATTACHMENT0,q,0);g(U)&&h(q),t.unbindTexture()}V.depthBuffer&&De(V)}function ue(V){let U=V.textures;for(let R=0,N=U.length;R<N;R++){let D=U[R];if(g(D)){let B=M(V),X=n.get(D).__webglTexture;t.bindTexture(B,X),h(B),t.unbindTexture()}}}let de=[],ve=[];function _e(V){if(V.samples>0){if(Ce(V)===!1){let U=V.textures,R=V.width,N=V.height,D=i.COLOR_BUFFER_BIT,B=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(V),q=U.length>1;if(q)for(let O=0;O<U.length;O++)t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);let Q=V.texture.mipmaps;Q&&Q.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let O=0;O<U.length;O++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),q){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[O]);let Y=n.get(U[O]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Y,0)}i.blitFramebuffer(0,0,R,N,0,0,R,N,D,i.NEAREST),l===!0&&(de.length=0,ve.length=0,de.push(i.COLOR_ATTACHMENT0+O),V.depthBuffer&&V.resolveDepthBuffer===!1&&(de.push(B),ve.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,de))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),q)for(let O=0;O<U.length;O++){t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.RENDERBUFFER,X.__webglColorRenderbuffer[O]);let Y=n.get(U[O]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+O,i.TEXTURE_2D,Y,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&l){let U=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[U])}}}function Pe(V){return Math.min(r.maxSamples,V.samples)}function Ce(V){let U=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&U.__useRenderToTexture!==!1}function we(V){let U=o.render.frame;u.get(V)!==U&&(u.set(V,U),V.update())}function He(V,U){let R=V.colorSpace,N=V.format,D=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||R!==ss&&R!==Pi&&(dt.getTransfer(R)===wt?(N!==Ln||D!==Ri)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",R)),U}function Ye(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=A,this.resetTextureUnits=L,this.setTexture2D=k,this.setTexture2DArray=G,this.setTexture3D=ee,this.setTextureCube=j,this.rebindTextures=xe,this.setupRenderTarget=F,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=_e,this.setupDepthRenderbuffer=De,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ce}function ey(i,e){function t(n,r=Pi){let s,o=dt.getTransfer(r);if(n===Ri)return i.UNSIGNED_BYTE;if(n===Uc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Fc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Zf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Jf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===qf)return i.BYTE;if(n===Yf)return i.SHORT;if(n===xo)return i.UNSIGNED_SHORT;if(n===Lc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Ii)return i.FLOAT;if(n===vo)return i.HALF_FLOAT;if(n===Kf)return i.ALPHA;if(n===$f)return i.RGB;if(n===Ln)return i.RGBA;if(n===to)return i.DEPTH_COMPONENT;if(n===_o)return i.DEPTH_STENCIL;if(n===Nc)return i.RED;if(n===Bc)return i.RED_INTEGER;if(n===jf)return i.RG;if(n===Oc)return i.RG_INTEGER;if(n===zc)return i.RGBA_INTEGER;if(n===Oa||n===za||n===ka||n===Va)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Oa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Oa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===kc||n===Vc||n===Gc||n===Hc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===kc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Vc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Gc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Wc||n===Xc||n===qc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Wc||n===Xc)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===qc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Yc||n===Zc||n===Jc||n===Kc||n===$c||n===jc||n===Qc||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===ou)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Yc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Zc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Jc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Kc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===$c)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===jc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Qc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===eu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===tu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===nu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===iu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===ru)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===su)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===ou)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===au||n===lu||n===cu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===au)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===lu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===uu||n===fu||n===hu||n===du)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===uu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===fu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===hu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===du)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===yo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ty=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ny=`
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

}`,yh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ea(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:ty,fragmentShader:ny,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new zt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_h=class extends fr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,m=null,v=null,_=typeof XRWebGLBinding<"u",g=new yh,h={},M=t.getContextAttributes(),T=null,x=null,y=[],b=[],C=new Ne,E=null,w=new mn;w.viewport=new St;let S=new mn;S.viewport=new St;let I=[w,S],L=new Mc,A=null,P=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let H=y[K];return H===void 0&&(H=new oo,y[K]=H),H.getTargetRaySpace()},this.getControllerGrip=function(K){let H=y[K];return H===void 0&&(H=new oo,y[K]=H),H.getGripSpace()},this.getHand=function(K){let H=y[K];return H===void 0&&(H=new oo,y[K]=H),H.getHandSpace()};function k(K){let H=b.indexOf(K.inputSource);if(H===-1)return;let se=y[H];se!==void 0&&(se.update(K.inputSource,K.frame,c||o),se.dispatchEvent({type:K.type,data:K.inputSource}))}function G(){r.removeEventListener("select",k),r.removeEventListener("selectstart",k),r.removeEventListener("selectend",k),r.removeEventListener("squeeze",k),r.removeEventListener("squeezestart",k),r.removeEventListener("squeezeend",k),r.removeEventListener("end",G),r.removeEventListener("inputsourceschange",ee);for(let K=0;K<y.length;K++){let H=b[K];H!==null&&(b[K]=null,y[K].disconnect(H))}A=null,P=null,g.reset();for(let K in h)delete h[K];e.setRenderTarget(T),m=null,d=null,f=null,r=null,x=null,ae.stop(),n.isPresenting=!1,e.setPixelRatio(E),e.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return d!==null?d:m},this.getBinding=function(){return f===null&&_&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return v},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(T=e.getRenderTarget(),r.addEventListener("select",k),r.addEventListener("selectstart",k),r.addEventListener("selectend",k),r.addEventListener("squeeze",k),r.addEventListener("squeezestart",k),r.addEventListener("squeezeend",k),r.addEventListener("end",G),r.addEventListener("inputsourceschange",ee),M.xrCompatible!==!0&&await t.makeXRCompatible(),E=e.getPixelRatio(),e.getSize(C),_&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ie=null,fe=null;M.depth&&(fe=M.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=M.stencil?_o:to,ie=M.stencil?yo:qi);let De={colorFormat:t.RGBA8,depthFormat:fe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(De),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),x=new ci(d.textureWidth,d.textureHeight,{format:Ln,type:Ri,depthTexture:new os(d.textureWidth,d.textureHeight,ie,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:M.stencil,colorSpace:e.outputColorSpace,samples:M.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:M.antialias,alpha:!0,depth:M.depth,stencil:M.stencil,framebufferScaleFactor:s};m=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:m}),e.setPixelRatio(1),e.setSize(m.framebufferWidth,m.framebufferHeight,!1),x=new ci(m.framebufferWidth,m.framebufferHeight,{format:Ln,type:Ri,colorSpace:e.outputColorSpace,stencilBuffer:M.stencil,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ae.setContext(r),ae.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function ee(K){for(let H=0;H<K.removed.length;H++){let se=K.removed[H],ie=b.indexOf(se);ie>=0&&(b[ie]=null,y[ie].disconnect(se))}for(let H=0;H<K.added.length;H++){let se=K.added[H],ie=b.indexOf(se);if(ie===-1){for(let De=0;De<y.length;De++)if(De>=b.length){b.push(se),ie=De;break}else if(b[De]===null){b[De]=se,ie=De;break}if(ie===-1)break}let fe=y[ie];fe&&fe.connect(se)}}let j=new W,ye=new W;function $(K,H,se){j.setFromMatrixPosition(H.matrixWorld),ye.setFromMatrixPosition(se.matrixWorld);let ie=j.distanceTo(ye),fe=H.projectionMatrix.elements,De=se.projectionMatrix.elements,xe=fe[14]/(fe[10]-1),F=fe[14]/(fe[10]+1),ue=(fe[9]+1)/fe[5],de=(fe[9]-1)/fe[5],ve=(fe[8]-1)/fe[0],_e=(De[8]+1)/De[0],Pe=xe*ve,Ce=xe*_e,we=ie/(-ve+_e),He=we*-ve;if(H.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(He),K.translateZ(we),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),fe[10]===-1)K.projectionMatrix.copy(H.projectionMatrix),K.projectionMatrixInverse.copy(H.projectionMatrixInverse);else{let Ye=xe+we,V=F+we,U=Pe-He,R=Ce+(ie-He),N=ue*F/V*Ye,D=de*F/V*Ye;K.projectionMatrix.makePerspective(U,R,N,D,Ye,V),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function le(K,H){H===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(H.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let H=K.near,se=K.far;g.texture!==null&&(g.depthNear>0&&(H=g.depthNear),g.depthFar>0&&(se=g.depthFar)),L.near=S.near=w.near=H,L.far=S.far=w.far=se,(A!==L.near||P!==L.far)&&(r.updateRenderState({depthNear:L.near,depthFar:L.far}),A=L.near,P=L.far),L.layers.mask=K.layers.mask|6,w.layers.mask=L.layers.mask&3,S.layers.mask=L.layers.mask&5;let ie=K.parent,fe=L.cameras;le(L,ie);for(let De=0;De<fe.length;De++)le(fe[De],ie);fe.length===2?$(L,w,S):L.projectionMatrix.copy(w.projectionMatrix),re(K,L,ie)};function re(K,H,se){se===null?K.matrix.copy(H.matrixWorld):(K.matrix.copy(se.matrixWorld),K.matrix.invert(),K.matrix.multiply(H.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(H.projectionMatrix),K.projectionMatrixInverse.copy(H.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Zl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return L},this.getFoveation=function(){if(!(d===null&&m===null))return l},this.setFoveation=function(K){l=K,d!==null&&(d.fixedFoveation=K),m!==null&&m.fixedFoveation!==void 0&&(m.fixedFoveation=K)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(L)},this.getCameraTexture=function(K){return h[K]};let te=null;function Me(K,H){if(u=H.getViewerPose(c||o),v=H,u!==null){let se=u.views;m!==null&&(e.setRenderTargetFramebuffer(x,m.framebuffer),e.setRenderTarget(x));let ie=!1;se.length!==L.cameras.length&&(L.cameras.length=0,ie=!0);for(let F=0;F<se.length;F++){let ue=se[F],de=null;if(m!==null)de=m.getViewport(ue);else{let _e=f.getViewSubImage(d,ue);de=_e.viewport,F===0&&(e.setRenderTargetTextures(x,_e.colorTexture,_e.depthStencilTexture),e.setRenderTarget(x))}let ve=I[F];ve===void 0&&(ve=new mn,ve.layers.enable(F),ve.viewport=new St,I[F]=ve),ve.matrix.fromArray(ue.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(ue.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(de.x,de.y,de.width,de.height),F===0&&(L.matrix.copy(ve.matrix),L.matrix.decompose(L.position,L.quaternion,L.scale)),ie===!0&&L.cameras.push(ve)}let fe=r.enabledFeatures;if(fe&&fe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&_){f=n.getBinding();let F=f.getDepthInformation(se[0]);F&&F.isValid&&F.texture&&g.init(F,r.renderState)}if(fe&&fe.includes("camera-access")&&_){e.state.unbindTexture(),f=n.getBinding();for(let F=0;F<se.length;F++){let ue=se[F].camera;if(ue){let de=h[ue];de||(de=new Ea,h[ue]=de);let ve=f.getCameraImage(ue);de.sourceTexture=ve}}}}for(let se=0;se<y.length;se++){let ie=b[se],fe=y[se];ie!==null&&fe!==void 0&&fe.update(ie,H,c||o)}te&&te(K,H),H.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:H}),v=null}let ae=new d0;ae.setAnimationLoop(Me),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},ms=new wn,iy=new ct;function ry(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,nh(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,M,T,x){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),f(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h)):h.isMeshStandardMaterial?(s(g,h),d(g,h),h.isMeshPhysicalMaterial&&m(g,h,x)):h.isMeshMatcapMaterial?(s(g,h),v(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),_(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,M,T):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===gn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===gn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let M=e.get(h),T=M.envMap,x=M.envMapRotation;T&&(g.envMap.value=T,ms.copy(x),ms.x*=-1,ms.y*=-1,ms.z*=-1,T.isCubeTexture&&T.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),g.envMapRotation.value.setFromMatrix4(iy.makeRotationFromEuler(ms)),g.flipEnvMap.value=T.isCubeTexture&&T.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,M,T){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*M,g.scale.value=T*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function d(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function m(g,h,M){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===gn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function v(g,h){h.matcap&&(g.matcap.value=h.matcap)}function _(g,h){let M=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function sy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,T){let x=T.program;n.uniformBlockBinding(M,x)}function c(M,T){let x=r[M.id];x===void 0&&(v(M),x=u(M),r[M.id]=x,M.addEventListener("dispose",g));let y=T.program;n.updateUBOMapping(M,y);let b=e.render.frame;s[M.id]!==b&&(d(M),s[M.id]=b)}function u(M){let T=f();M.__bindingPointIndex=T;let x=i.createBuffer(),y=M.__size,b=M.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,y,b),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,T,x),x}function f(){for(let M=0;M<a;M++)if(o.indexOf(M)===-1)return o.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(M){let T=r[M.id],x=M.uniforms,y=M.__cache;i.bindBuffer(i.UNIFORM_BUFFER,T);for(let b=0,C=x.length;b<C;b++){let E=Array.isArray(x[b])?x[b]:[x[b]];for(let w=0,S=E.length;w<S;w++){let I=E[w];if(m(I,b,w,y)===!0){let L=I.__offset,A=Array.isArray(I.value)?I.value:[I.value],P=0;for(let k=0;k<A.length;k++){let G=A[k],ee=_(G);typeof G=="number"||typeof G=="boolean"?(I.__data[0]=G,i.bufferSubData(i.UNIFORM_BUFFER,L+P,I.__data)):G.isMatrix3?(I.__data[0]=G.elements[0],I.__data[1]=G.elements[1],I.__data[2]=G.elements[2],I.__data[3]=0,I.__data[4]=G.elements[3],I.__data[5]=G.elements[4],I.__data[6]=G.elements[5],I.__data[7]=0,I.__data[8]=G.elements[6],I.__data[9]=G.elements[7],I.__data[10]=G.elements[8],I.__data[11]=0):(G.toArray(I.__data,P),P+=ee.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function m(M,T,x,y){let b=M.value,C=T+"_"+x;if(y[C]===void 0)return typeof b=="number"||typeof b=="boolean"?y[C]=b:y[C]=b.clone(),!0;{let E=y[C];if(typeof b=="number"||typeof b=="boolean"){if(E!==b)return y[C]=b,!0}else if(E.equals(b)===!1)return E.copy(b),!0}return!1}function v(M){let T=M.uniforms,x=0,y=16;for(let C=0,E=T.length;C<E;C++){let w=Array.isArray(T[C])?T[C]:[T[C]];for(let S=0,I=w.length;S<I;S++){let L=w[S],A=Array.isArray(L.value)?L.value:[L.value];for(let P=0,k=A.length;P<k;P++){let G=A[P],ee=_(G),j=x%y,ye=j%ee.boundary,$=j+ye;x+=ye,$!==0&&y-$<ee.storage&&(x+=y-$),L.__data=new Float32Array(ee.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=ee.storage}}}let b=x%y;return b>0&&(x+=y-b),M.__size=x,M.__cache={},this}function _(M){let T={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(T.boundary=4,T.storage=4):M.isVector2?(T.boundary=8,T.storage=8):M.isVector3||M.isColor?(T.boundary=16,T.storage=12):M.isVector4?(T.boundary=16,T.storage=16):M.isMatrix3?(T.boundary=48,T.storage=48):M.isMatrix4?(T.boundary=64,T.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),T}function g(M){let T=M.target;T.removeEventListener("dispose",g);let x=o.indexOf(T.__bindingPointIndex);o.splice(x,1),i.deleteBuffer(r[T.id]),delete r[T.id],delete s[T.id]}function h(){for(let M in r)i.deleteBuffer(r[M]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var Ha=class{constructor(e={}){let{canvas:t=Op(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let m;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");m=n.getContextAttributes().alpha}else m=o;let v=new Uint32Array(4),_=new Int32Array(4),g=null,h=null,M=[],T=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let x=this,y=!1;this._outputColorSpace=yt;let b=0,C=0,E=null,w=-1,S=null,I=new St,L=new St,A=null,P=new Ge(0),k=0,G=t.width,ee=t.height,j=1,ye=null,$=null,le=new St(0,0,G,ee),re=new St(0,0,G,ee),te=!1,Me=new uo,ae=!1,K=!1,H=new ct,se=new W,ie=new St,fe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},De=!1;function xe(){return E===null?j:1}let F=n;function ue(z,oe){return t.getContext(z,oe)}try{let z={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Se,!1),t.addEventListener("webglcontextrestored",Ie,!1),t.addEventListener("webglcontextcreationerror",Ee,!1),F===null){let oe="webgl2";if(F=ue(oe,z),F===null)throw ue(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(z){throw console.error("THREE.WebGLRenderer: "+z.message),z}let de,ve,_e,Pe,Ce,we,He,Ye,V,U,R,N,D,B,X,q,Q,O,Y,Z,he,pe,ne,Te;function J(){de=new S2(F),de.init(),pe=new ey(F,de),ve=new g2(F,de,e,pe),_e=new jv(F,de),ve.reversedDepthBuffer&&d&&_e.buffers.depth.setReversed(!0),Pe=new A2(F),Ce=new zv,we=new Qv(F,de,_e,Ce,ve,pe,Pe),He=new v2(x),Ye=new M2(x),V=new Dm(F),ne=new p2(F,V),U=new w2(F,V,Pe,ne),R=new C2(F,U,V,Pe),Y=new E2(F,ve,we),q=new x2(Ce),N=new Ov(x,He,Ye,de,ve,ne,q),D=new ry(x,Ce),B=new Vv,X=new Yv(de),O=new d2(x,He,Ye,_e,R,m,l),Q=new Kv(x,R,ve),Te=new sy(F,Pe,ve,_e),Z=new m2(F,de,Pe),he=new T2(F,de,Pe),Pe.programs=N.programs,x.capabilities=ve,x.extensions=de,x.properties=Ce,x.renderLists=B,x.shadowMap=Q,x.state=_e,x.info=Pe}J();let Le=new _h(x,F);this.xr=Le,this.getContext=function(){return F},this.getContextAttributes=function(){return F.getContextAttributes()},this.forceContextLoss=function(){let z=de.get("WEBGL_lose_context");z&&z.loseContext()},this.forceContextRestore=function(){let z=de.get("WEBGL_lose_context");z&&z.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(z){z!==void 0&&(j=z,this.setSize(G,ee,!1))},this.getSize=function(z){return z.set(G,ee)},this.setSize=function(z,oe,me=!0){if(Le.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}G=z,ee=oe,t.width=Math.floor(z*j),t.height=Math.floor(oe*j),me===!0&&(t.style.width=z+"px",t.style.height=oe+"px"),this.setViewport(0,0,z,oe)},this.getDrawingBufferSize=function(z){return z.set(G*j,ee*j).floor()},this.setDrawingBufferSize=function(z,oe,me){G=z,ee=oe,j=me,t.width=Math.floor(z*me),t.height=Math.floor(oe*me),this.setViewport(0,0,z,oe)},this.getCurrentViewport=function(z){return z.copy(I)},this.getViewport=function(z){return z.copy(le)},this.setViewport=function(z,oe,me,ge){z.isVector4?le.set(z.x,z.y,z.z,z.w):le.set(z,oe,me,ge),_e.viewport(I.copy(le).multiplyScalar(j).round())},this.getScissor=function(z){return z.copy(re)},this.setScissor=function(z,oe,me,ge){z.isVector4?re.set(z.x,z.y,z.z,z.w):re.set(z,oe,me,ge),_e.scissor(L.copy(re).multiplyScalar(j).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(z){_e.setScissorTest(te=z)},this.setOpaqueSort=function(z){ye=z},this.setTransparentSort=function(z){$=z},this.getClearColor=function(z){return z.copy(O.getClearColor())},this.setClearColor=function(){O.setClearColor(...arguments)},this.getClearAlpha=function(){return O.getClearAlpha()},this.setClearAlpha=function(){O.setClearAlpha(...arguments)},this.clear=function(z=!0,oe=!0,me=!0){let ge=0;if(z){let ce=!1;if(E!==null){let Ue=E.texture.format;ce=Ue===zc||Ue===Oc||Ue===Bc}if(ce){let Ue=E.texture.type,Oe=Ue===Ri||Ue===qi||Ue===xo||Ue===yo||Ue===Uc||Ue===Fc,Ve=O.getClearColor(),ze=O.getClearAlpha(),$e=Ve.r,Qe=Ve.g,Xe=Ve.b;Oe?(v[0]=$e,v[1]=Qe,v[2]=Xe,v[3]=ze,F.clearBufferuiv(F.COLOR,0,v)):(_[0]=$e,_[1]=Qe,_[2]=Xe,_[3]=ze,F.clearBufferiv(F.COLOR,0,_))}else ge|=F.COLOR_BUFFER_BIT}oe&&(ge|=F.DEPTH_BUFFER_BIT),me&&(ge|=F.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),F.clear(ge)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Se,!1),t.removeEventListener("webglcontextrestored",Ie,!1),t.removeEventListener("webglcontextcreationerror",Ee,!1),O.dispose(),B.dispose(),X.dispose(),Ce.dispose(),He.dispose(),Ye.dispose(),R.dispose(),ne.dispose(),Te.dispose(),N.dispose(),Le.dispose(),Le.removeEventListener("sessionstart",Oi),Le.removeEventListener("sessionend",sd),Zr.stop()};function Se(z){z.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Ie(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let z=Pe.autoReset,oe=Q.enabled,me=Q.autoUpdate,ge=Q.needsUpdate,ce=Q.type;J(),Pe.autoReset=z,Q.enabled=oe,Q.autoUpdate=me,Q.needsUpdate=ge,Q.type=ce}function Ee(z){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",z.statusMessage)}function Ae(z){let oe=z.target;oe.removeEventListener("dispose",Ae),ke(oe)}function ke(z){je(z),Ce.remove(z)}function je(z){let oe=Ce.get(z).programs;oe!==void 0&&(oe.forEach(function(me){N.releaseProgram(me)}),z.isShaderMaterial&&N.releaseShaderCache(z))}this.renderBufferDirect=function(z,oe,me,ge,ce,Ue){oe===null&&(oe=fe);let Oe=ce.isMesh&&ce.matrixWorld.determinant()<0,Ve=E1(z,oe,me,ge,ce);_e.setMaterial(ge,Oe);let ze=me.index,$e=1;if(ge.wireframe===!0){if(ze=U.getWireframeAttribute(me),ze===void 0)return;$e=2}let Qe=me.drawRange,Xe=me.attributes.position,lt=Qe.start*$e,Et=(Qe.start+Qe.count)*$e;Ue!==null&&(lt=Math.max(lt,Ue.start*$e),Et=Math.min(Et,(Ue.start+Ue.count)*$e)),ze!==null?(lt=Math.max(lt,0),Et=Math.min(Et,ze.count)):Xe!=null&&(lt=Math.max(lt,0),Et=Math.min(Et,Xe.count));let Ht=Et-lt;if(Ht<0||Ht===1/0)return;ne.setup(ce,ge,Ve,me,ze);let Bt,It=Z;if(ze!==null&&(Bt=V.get(ze),It=he,It.setIndex(Bt)),ce.isMesh)ge.wireframe===!0?(_e.setLineWidth(ge.wireframeLinewidth*xe()),It.setMode(F.LINES)):It.setMode(F.TRIANGLES);else if(ce.isLine){let Je=ge.linewidth;Je===void 0&&(Je=1),_e.setLineWidth(Je*xe()),ce.isLineSegments?It.setMode(F.LINES):ce.isLineLoop?It.setMode(F.LINE_LOOP):It.setMode(F.LINE_STRIP)}else ce.isPoints?It.setMode(F.POINTS):ce.isSprite&&It.setMode(F.TRIANGLES);if(ce.isBatchedMesh)if(ce._multiDrawInstances!==null)io("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),It.renderMultiDrawInstances(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount,ce._multiDrawInstances);else if(de.get("WEBGL_multi_draw"))It.renderMultiDraw(ce._multiDrawStarts,ce._multiDrawCounts,ce._multiDrawCount);else{let Je=ce._multiDrawStarts,Vt=ce._multiDrawCounts,pt=ce._multiDrawCount,Yn=ze?V.get(ze).bytesPerElement:1,Ds=Ce.get(ge).currentProgram.getUniforms();for(let Zn=0;Zn<pt;Zn++)Ds.setValue(F,"_gl_DrawID",Zn),It.render(Je[Zn]/Yn,Vt[Zn])}else if(ce.isInstancedMesh)It.renderInstances(lt,Ht,ce.count);else if(me.isInstancedBufferGeometry){let Je=me._maxInstanceCount!==void 0?me._maxInstanceCount:1/0,Vt=Math.min(me.instanceCount,Je);It.renderInstances(lt,Ht,Vt)}else It.render(lt,Ht)};function At(z,oe,me){z.transparent===!0&&z.side===mt&&z.forceSinglePass===!1?(z.side=gn,z.needsUpdate=!0,cl(z,oe,me),z.side=Ei,z.needsUpdate=!0,cl(z,oe,me),z.side=mt):cl(z,oe,me)}this.compile=function(z,oe,me=null){me===null&&(me=z),h=X.get(me),h.init(oe),T.push(h),me.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(h.pushLight(ce),ce.castShadow&&h.pushShadow(ce))}),z!==me&&z.traverseVisible(function(ce){ce.isLight&&ce.layers.test(oe.layers)&&(h.pushLight(ce),ce.castShadow&&h.pushShadow(ce))}),h.setupLights();let ge=new Set;return z.traverse(function(ce){if(!(ce.isMesh||ce.isPoints||ce.isLine||ce.isSprite))return;let Ue=ce.material;if(Ue)if(Array.isArray(Ue))for(let Oe=0;Oe<Ue.length;Oe++){let Ve=Ue[Oe];At(Ve,me,ce),ge.add(Ve)}else At(Ue,me,ce),ge.add(Ue)}),h=T.pop(),ge},this.compileAsync=function(z,oe,me=null){let ge=this.compile(z,oe,me);return new Promise(ce=>{function Ue(){if(ge.forEach(function(Oe){Ce.get(Oe).currentProgram.isReady()&&ge.delete(Oe)}),ge.size===0){ce(z);return}setTimeout(Ue,10)}de.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let xt=null;function nr(z){xt&&xt(z)}function Oi(){Zr.stop()}function sd(){Zr.start()}let Zr=new d0;Zr.setAnimationLoop(nr),typeof self<"u"&&Zr.setContext(self),this.setAnimationLoop=function(z){xt=z,Le.setAnimationLoop(z),z===null?Zr.stop():Zr.start()},Le.addEventListener("sessionstart",Oi),Le.addEventListener("sessionend",sd),this.render=function(z,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),Le.enabled===!0&&Le.isPresenting===!0&&(Le.cameraAutoUpdate===!0&&Le.updateCamera(oe),oe=Le.getCamera()),z.isScene===!0&&z.onBeforeRender(x,z,oe,E),h=X.get(z,T.length),h.init(oe),T.push(h),H.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),Me.setFromProjectionMatrix(H,Ai,oe.reversedDepth),K=this.localClippingEnabled,ae=q.init(this.clippingPlanes,K),g=B.get(z,M.length),g.init(),M.push(g),Le.enabled===!0&&Le.isPresenting===!0){let Ue=x.xr.getDepthSensingMesh();Ue!==null&&Ju(Ue,oe,-1/0,x.sortObjects)}Ju(z,oe,0,x.sortObjects),g.finish(),x.sortObjects===!0&&g.sort(ye,$),De=Le.enabled===!1||Le.isPresenting===!1||Le.hasDepthSensing()===!1,De&&O.addToRenderList(g,z),this.info.render.frame++,ae===!0&&q.beginShadows();let me=h.state.shadowsArray;Q.render(me,z,oe),ae===!0&&q.endShadows(),this.info.autoReset===!0&&this.info.reset();let ge=g.opaque,ce=g.transmissive;if(h.setupLights(),oe.isArrayCamera){let Ue=oe.cameras;if(ce.length>0)for(let Oe=0,Ve=Ue.length;Oe<Ve;Oe++){let ze=Ue[Oe];ad(ge,ce,z,ze)}De&&O.render(z);for(let Oe=0,Ve=Ue.length;Oe<Ve;Oe++){let ze=Ue[Oe];od(g,z,ze,ze.viewport)}}else ce.length>0&&ad(ge,ce,z,oe),De&&O.render(z),od(g,z,oe);E!==null&&C===0&&(we.updateMultisampleRenderTarget(E),we.updateRenderTargetMipmap(E)),z.isScene===!0&&z.onAfterRender(x,z,oe),ne.resetDefaultState(),w=-1,S=null,T.pop(),T.length>0?(h=T[T.length-1],ae===!0&&q.setGlobalState(x.clippingPlanes,h.state.camera)):h=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Ju(z,oe,me,ge){if(z.visible===!1)return;if(z.layers.test(oe.layers)){if(z.isGroup)me=z.renderOrder;else if(z.isLOD)z.autoUpdate===!0&&z.update(oe);else if(z.isLight)h.pushLight(z),z.castShadow&&h.pushShadow(z);else if(z.isSprite){if(!z.frustumCulled||Me.intersectsSprite(z)){ge&&ie.setFromMatrixPosition(z.matrixWorld).applyMatrix4(H);let Oe=R.update(z),Ve=z.material;Ve.visible&&g.push(z,Oe,Ve,me,ie.z,null)}}else if((z.isMesh||z.isLine||z.isPoints)&&(!z.frustumCulled||Me.intersectsObject(z))){let Oe=R.update(z),Ve=z.material;if(ge&&(z.boundingSphere!==void 0?(z.boundingSphere===null&&z.computeBoundingSphere(),ie.copy(z.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ie.copy(Oe.boundingSphere.center)),ie.applyMatrix4(z.matrixWorld).applyMatrix4(H)),Array.isArray(Ve)){let ze=Oe.groups;for(let $e=0,Qe=ze.length;$e<Qe;$e++){let Xe=ze[$e],lt=Ve[Xe.materialIndex];lt&&lt.visible&&g.push(z,Oe,lt,me,ie.z,Xe)}}else Ve.visible&&g.push(z,Oe,Ve,me,ie.z,null)}}let Ue=z.children;for(let Oe=0,Ve=Ue.length;Oe<Ve;Oe++)Ju(Ue[Oe],oe,me,ge)}function od(z,oe,me,ge){let ce=z.opaque,Ue=z.transmissive,Oe=z.transparent;h.setupLightsView(me),ae===!0&&q.setGlobalState(x.clippingPlanes,me),ge&&_e.viewport(I.copy(ge)),ce.length>0&&ll(ce,oe,me),Ue.length>0&&ll(Ue,oe,me),Oe.length>0&&ll(Oe,oe,me),_e.buffers.depth.setTest(!0),_e.buffers.depth.setMask(!0),_e.buffers.color.setMask(!0),_e.setPolygonOffset(!1)}function ad(z,oe,me,ge){if((me.isScene===!0?me.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[ge.id]===void 0&&(h.state.transmissionRenderTarget[ge.id]=new ci(1,1,{generateMipmaps:!0,type:de.has("EXT_color_buffer_half_float")||de.has("EXT_color_buffer_float")?vo:Ri,minFilter:xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:dt.workingColorSpace}));let Ue=h.state.transmissionRenderTarget[ge.id],Oe=ge.viewport||I;Ue.setSize(Oe.z*x.transmissionResolutionScale,Oe.w*x.transmissionResolutionScale);let Ve=x.getRenderTarget(),ze=x.getActiveCubeFace(),$e=x.getActiveMipmapLevel();x.setRenderTarget(Ue),x.getClearColor(P),k=x.getClearAlpha(),k<1&&x.setClearColor(16777215,.5),x.clear(),De&&O.render(me);let Qe=x.toneMapping;x.toneMapping=pr;let Xe=ge.viewport;if(ge.viewport!==void 0&&(ge.viewport=void 0),h.setupLightsView(ge),ae===!0&&q.setGlobalState(x.clippingPlanes,ge),ll(z,me,ge),we.updateMultisampleRenderTarget(Ue),we.updateRenderTargetMipmap(Ue),de.has("WEBGL_multisampled_render_to_texture")===!1){let lt=!1;for(let Et=0,Ht=oe.length;Et<Ht;Et++){let Bt=oe[Et],It=Bt.object,Je=Bt.geometry,Vt=Bt.material,pt=Bt.group;if(Vt.side===mt&&It.layers.test(ge.layers)){let Yn=Vt.side;Vt.side=gn,Vt.needsUpdate=!0,ld(It,me,ge,Je,Vt,pt),Vt.side=Yn,Vt.needsUpdate=!0,lt=!0}}lt===!0&&(we.updateMultisampleRenderTarget(Ue),we.updateRenderTargetMipmap(Ue))}x.setRenderTarget(Ve,ze,$e),x.setClearColor(P,k),Xe!==void 0&&(ge.viewport=Xe),x.toneMapping=Qe}function ll(z,oe,me){let ge=oe.isScene===!0?oe.overrideMaterial:null;for(let ce=0,Ue=z.length;ce<Ue;ce++){let Oe=z[ce],Ve=Oe.object,ze=Oe.geometry,$e=Oe.group,Qe=Oe.material;Qe.allowOverride===!0&&ge!==null&&(Qe=ge),Ve.layers.test(me.layers)&&ld(Ve,oe,me,ze,Qe,$e)}}function ld(z,oe,me,ge,ce,Ue){z.onBeforeRender(x,oe,me,ge,ce,Ue),z.modelViewMatrix.multiplyMatrices(me.matrixWorldInverse,z.matrixWorld),z.normalMatrix.getNormalMatrix(z.modelViewMatrix),ce.onBeforeRender(x,oe,me,ge,z,Ue),ce.transparent===!0&&ce.side===mt&&ce.forceSinglePass===!1?(ce.side=gn,ce.needsUpdate=!0,x.renderBufferDirect(me,oe,ge,ce,z,Ue),ce.side=Ei,ce.needsUpdate=!0,x.renderBufferDirect(me,oe,ge,ce,z,Ue),ce.side=mt):x.renderBufferDirect(me,oe,ge,ce,z,Ue),z.onAfterRender(x,oe,me,ge,ce,Ue)}function cl(z,oe,me){oe.isScene!==!0&&(oe=fe);let ge=Ce.get(z),ce=h.state.lights,Ue=h.state.shadowsArray,Oe=ce.state.version,Ve=N.getParameters(z,ce.state,Ue,oe,me),ze=N.getProgramCacheKey(Ve),$e=ge.programs;ge.environment=z.isMeshStandardMaterial?oe.environment:null,ge.fog=oe.fog,ge.envMap=(z.isMeshStandardMaterial?Ye:He).get(z.envMap||ge.environment),ge.envMapRotation=ge.environment!==null&&z.envMap===null?oe.environmentRotation:z.envMapRotation,$e===void 0&&(z.addEventListener("dispose",Ae),$e=new Map,ge.programs=$e);let Qe=$e.get(ze);if(Qe!==void 0){if(ge.currentProgram===Qe&&ge.lightsStateVersion===Oe)return ud(z,Ve),Qe}else Ve.uniforms=N.getUniforms(z),z.onBeforeCompile(Ve,x),Qe=N.acquireProgram(Ve,ze),$e.set(ze,Qe),ge.uniforms=Ve.uniforms;let Xe=ge.uniforms;return(!z.isShaderMaterial&&!z.isRawShaderMaterial||z.clipping===!0)&&(Xe.clippingPlanes=q.uniform),ud(z,Ve),ge.needsLights=R1(z),ge.lightsStateVersion=Oe,ge.needsLights&&(Xe.ambientLightColor.value=ce.state.ambient,Xe.lightProbe.value=ce.state.probe,Xe.directionalLights.value=ce.state.directional,Xe.directionalLightShadows.value=ce.state.directionalShadow,Xe.spotLights.value=ce.state.spot,Xe.spotLightShadows.value=ce.state.spotShadow,Xe.rectAreaLights.value=ce.state.rectArea,Xe.ltc_1.value=ce.state.rectAreaLTC1,Xe.ltc_2.value=ce.state.rectAreaLTC2,Xe.pointLights.value=ce.state.point,Xe.pointLightShadows.value=ce.state.pointShadow,Xe.hemisphereLights.value=ce.state.hemi,Xe.directionalShadowMap.value=ce.state.directionalShadowMap,Xe.directionalShadowMatrix.value=ce.state.directionalShadowMatrix,Xe.spotShadowMap.value=ce.state.spotShadowMap,Xe.spotLightMatrix.value=ce.state.spotLightMatrix,Xe.spotLightMap.value=ce.state.spotLightMap,Xe.pointShadowMap.value=ce.state.pointShadowMap,Xe.pointShadowMatrix.value=ce.state.pointShadowMatrix),ge.currentProgram=Qe,ge.uniformsList=null,Qe}function cd(z){if(z.uniformsList===null){let oe=z.currentProgram.getUniforms();z.uniformsList=So.seqWithValue(oe.seq,z.uniforms)}return z.uniformsList}function ud(z,oe){let me=Ce.get(z);me.outputColorSpace=oe.outputColorSpace,me.batching=oe.batching,me.batchingColor=oe.batchingColor,me.instancing=oe.instancing,me.instancingColor=oe.instancingColor,me.instancingMorph=oe.instancingMorph,me.skinning=oe.skinning,me.morphTargets=oe.morphTargets,me.morphNormals=oe.morphNormals,me.morphColors=oe.morphColors,me.morphTargetsCount=oe.morphTargetsCount,me.numClippingPlanes=oe.numClippingPlanes,me.numIntersection=oe.numClipIntersection,me.vertexAlphas=oe.vertexAlphas,me.vertexTangents=oe.vertexTangents,me.toneMapping=oe.toneMapping}function E1(z,oe,me,ge,ce){oe.isScene!==!0&&(oe=fe),we.resetTextureUnits();let Ue=oe.fog,Oe=ge.isMeshStandardMaterial?oe.environment:null,Ve=E===null?x.outputColorSpace:E.isXRRenderTarget===!0?E.texture.colorSpace:ss,ze=(ge.isMeshStandardMaterial?Ye:He).get(ge.envMap||Oe),$e=ge.vertexColors===!0&&!!me.attributes.color&&me.attributes.color.itemSize===4,Qe=!!me.attributes.tangent&&(!!ge.normalMap||ge.anisotropy>0),Xe=!!me.morphAttributes.position,lt=!!me.morphAttributes.normal,Et=!!me.morphAttributes.color,Ht=pr;ge.toneMapped&&(E===null||E.isXRRenderTarget===!0)&&(Ht=x.toneMapping);let Bt=me.morphAttributes.position||me.morphAttributes.normal||me.morphAttributes.color,It=Bt!==void 0?Bt.length:0,Je=Ce.get(ge),Vt=h.state.lights;if(ae===!0&&(K===!0||z!==S)){let Rn=z===S&&ge.id===w;q.setState(ge,z,Rn)}let pt=!1;ge.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Vt.state.version||Je.outputColorSpace!==Ve||ce.isBatchedMesh&&Je.batching===!1||!ce.isBatchedMesh&&Je.batching===!0||ce.isBatchedMesh&&Je.batchingColor===!0&&ce.colorTexture===null||ce.isBatchedMesh&&Je.batchingColor===!1&&ce.colorTexture!==null||ce.isInstancedMesh&&Je.instancing===!1||!ce.isInstancedMesh&&Je.instancing===!0||ce.isSkinnedMesh&&Je.skinning===!1||!ce.isSkinnedMesh&&Je.skinning===!0||ce.isInstancedMesh&&Je.instancingColor===!0&&ce.instanceColor===null||ce.isInstancedMesh&&Je.instancingColor===!1&&ce.instanceColor!==null||ce.isInstancedMesh&&Je.instancingMorph===!0&&ce.morphTexture===null||ce.isInstancedMesh&&Je.instancingMorph===!1&&ce.morphTexture!==null||Je.envMap!==ze||ge.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==q.numPlanes||Je.numIntersection!==q.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==Qe||Je.morphTargets!==Xe||Je.morphNormals!==lt||Je.morphColors!==Et||Je.toneMapping!==Ht||Je.morphTargetsCount!==It)&&(pt=!0):(pt=!0,Je.__version=ge.version);let Yn=Je.currentProgram;pt===!0&&(Yn=cl(ge,oe,ce));let Ds=!1,Zn=!1,Ko=!1,Gt=Yn.getUniforms(),ri=Je.uniforms;if(_e.useProgram(Yn.program)&&(Ds=!0,Zn=!0,Ko=!0),ge.id!==w&&(w=ge.id,Zn=!0),Ds||S!==z){_e.buffers.depth.getReversed()&&z.reversedDepth!==!0&&(z._reversedDepth=!0,z.updateProjectionMatrix()),Gt.setValue(F,"projectionMatrix",z.projectionMatrix),Gt.setValue(F,"viewMatrix",z.matrixWorldInverse);let kn=Gt.map.cameraPosition;kn!==void 0&&kn.setValue(F,se.setFromMatrixPosition(z.matrixWorld)),ve.logarithmicDepthBuffer&&Gt.setValue(F,"logDepthBufFC",2/(Math.log(z.far+1)/Math.LN2)),(ge.isMeshPhongMaterial||ge.isMeshToonMaterial||ge.isMeshLambertMaterial||ge.isMeshBasicMaterial||ge.isMeshStandardMaterial||ge.isShaderMaterial)&&Gt.setValue(F,"isOrthographic",z.isOrthographicCamera===!0),S!==z&&(S=z,Zn=!0,Ko=!0)}if(ce.isSkinnedMesh){Gt.setOptional(F,ce,"bindMatrix"),Gt.setOptional(F,ce,"bindMatrixInverse");let Rn=ce.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Gt.setValue(F,"boneTexture",Rn.boneTexture,we))}ce.isBatchedMesh&&(Gt.setOptional(F,ce,"batchingTexture"),Gt.setValue(F,"batchingTexture",ce._matricesTexture,we),Gt.setOptional(F,ce,"batchingIdTexture"),Gt.setValue(F,"batchingIdTexture",ce._indirectTexture,we),Gt.setOptional(F,ce,"batchingColorTexture"),ce._colorsTexture!==null&&Gt.setValue(F,"batchingColorTexture",ce._colorsTexture,we));let si=me.morphAttributes;if((si.position!==void 0||si.normal!==void 0||si.color!==void 0)&&Y.update(ce,me,Yn),(Zn||Je.receiveShadow!==ce.receiveShadow)&&(Je.receiveShadow=ce.receiveShadow,Gt.setValue(F,"receiveShadow",ce.receiveShadow)),ge.isMeshGouraudMaterial&&ge.envMap!==null&&(ri.envMap.value=ze,ri.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),ge.isMeshStandardMaterial&&ge.envMap===null&&oe.environment!==null&&(ri.envMapIntensity.value=oe.environmentIntensity),Zn&&(Gt.setValue(F,"toneMappingExposure",x.toneMappingExposure),Je.needsLights&&C1(ri,Ko),Ue&&ge.fog===!0&&D.refreshFogUniforms(ri,Ue),D.refreshMaterialUniforms(ri,ge,j,ee,h.state.transmissionRenderTarget[z.id]),So.upload(F,cd(Je),ri,we)),ge.isShaderMaterial&&ge.uniformsNeedUpdate===!0&&(So.upload(F,cd(Je),ri,we),ge.uniformsNeedUpdate=!1),ge.isSpriteMaterial&&Gt.setValue(F,"center",ce.center),Gt.setValue(F,"modelViewMatrix",ce.modelViewMatrix),Gt.setValue(F,"normalMatrix",ce.normalMatrix),Gt.setValue(F,"modelMatrix",ce.matrixWorld),ge.isShaderMaterial||ge.isRawShaderMaterial){let Rn=ge.uniformsGroups;for(let kn=0,Ku=Rn.length;kn<Ku;kn++){let Jr=Rn[kn];Te.update(Jr,Yn),Te.bind(Jr,Yn)}}return Yn}function C1(z,oe){z.ambientLightColor.needsUpdate=oe,z.lightProbe.needsUpdate=oe,z.directionalLights.needsUpdate=oe,z.directionalLightShadows.needsUpdate=oe,z.pointLights.needsUpdate=oe,z.pointLightShadows.needsUpdate=oe,z.spotLights.needsUpdate=oe,z.spotLightShadows.needsUpdate=oe,z.rectAreaLights.needsUpdate=oe,z.hemisphereLights.needsUpdate=oe}function R1(z){return z.isMeshLambertMaterial||z.isMeshToonMaterial||z.isMeshPhongMaterial||z.isMeshStandardMaterial||z.isShadowMaterial||z.isShaderMaterial&&z.lights===!0}this.getActiveCubeFace=function(){return b},this.getActiveMipmapLevel=function(){return C},this.getRenderTarget=function(){return E},this.setRenderTargetTextures=function(z,oe,me){let ge=Ce.get(z);ge.__autoAllocateDepthBuffer=z.resolveDepthBuffer===!1,ge.__autoAllocateDepthBuffer===!1&&(ge.__useRenderToTexture=!1),Ce.get(z.texture).__webglTexture=oe,Ce.get(z.depthTexture).__webglTexture=ge.__autoAllocateDepthBuffer?void 0:me,ge.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(z,oe){let me=Ce.get(z);me.__webglFramebuffer=oe,me.__useDefaultFramebuffer=oe===void 0};let I1=F.createFramebuffer();this.setRenderTarget=function(z,oe=0,me=0){E=z,b=oe,C=me;let ge=!0,ce=null,Ue=!1,Oe=!1;if(z){let ze=Ce.get(z);if(ze.__useDefaultFramebuffer!==void 0)_e.bindFramebuffer(F.FRAMEBUFFER,null),ge=!1;else if(ze.__webglFramebuffer===void 0)we.setupRenderTarget(z);else if(ze.__hasExternalTextures)we.rebindTextures(z,Ce.get(z.texture).__webglTexture,Ce.get(z.depthTexture).__webglTexture);else if(z.depthBuffer){let Xe=z.depthTexture;if(ze.__boundDepthTexture!==Xe){if(Xe!==null&&Ce.has(Xe)&&(z.width!==Xe.image.width||z.height!==Xe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(z)}}let $e=z.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Oe=!0);let Qe=Ce.get(z).__webglFramebuffer;z.isWebGLCubeRenderTarget?(Array.isArray(Qe[oe])?ce=Qe[oe][me]:ce=Qe[oe],Ue=!0):z.samples>0&&we.useMultisampledRTT(z)===!1?ce=Ce.get(z).__webglMultisampledFramebuffer:Array.isArray(Qe)?ce=Qe[me]:ce=Qe,I.copy(z.viewport),L.copy(z.scissor),A=z.scissorTest}else I.copy(le).multiplyScalar(j).floor(),L.copy(re).multiplyScalar(j).floor(),A=te;if(me!==0&&(ce=I1),_e.bindFramebuffer(F.FRAMEBUFFER,ce)&&ge&&_e.drawBuffers(z,ce),_e.viewport(I),_e.scissor(L),_e.setScissorTest(A),Ue){let ze=Ce.get(z.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_CUBE_MAP_POSITIVE_X+oe,ze.__webglTexture,me)}else if(Oe){let ze=oe;for(let $e=0;$e<z.textures.length;$e++){let Qe=Ce.get(z.textures[$e]);F.framebufferTextureLayer(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0+$e,Qe.__webglTexture,me,ze)}}else if(z!==null&&me!==0){let ze=Ce.get(z.texture);F.framebufferTexture2D(F.FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,ze.__webglTexture,me)}w=-1},this.readRenderTargetPixels=function(z,oe,me,ge,ce,Ue,Oe,Ve=0){if(!(z&&z.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze){_e.bindFramebuffer(F.FRAMEBUFFER,ze);try{let $e=z.textures[Ve],Qe=$e.format,Xe=$e.type;if(!ve.textureFormatReadable(Qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(Xe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=z.width-ge&&me>=0&&me<=z.height-ce&&(z.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve),F.readPixels(oe,me,ge,ce,pe.convert(Qe),pe.convert(Xe),Ue))}finally{let $e=E!==null?Ce.get(E).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(z,oe,me,ge,ce,Ue,Oe,Ve=0){if(!(z&&z.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ce.get(z).__webglFramebuffer;if(z.isWebGLCubeRenderTarget&&Oe!==void 0&&(ze=ze[Oe]),ze)if(oe>=0&&oe<=z.width-ge&&me>=0&&me<=z.height-ce){_e.bindFramebuffer(F.FRAMEBUFFER,ze);let $e=z.textures[Ve],Qe=$e.format,Xe=$e.type;if(!ve.textureFormatReadable(Qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(Xe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let lt=F.createBuffer();F.bindBuffer(F.PIXEL_PACK_BUFFER,lt),F.bufferData(F.PIXEL_PACK_BUFFER,Ue.byteLength,F.STREAM_READ),z.textures.length>1&&F.readBuffer(F.COLOR_ATTACHMENT0+Ve),F.readPixels(oe,me,ge,ce,pe.convert(Qe),pe.convert(Xe),0);let Et=E!==null?Ce.get(E).__webglFramebuffer:null;_e.bindFramebuffer(F.FRAMEBUFFER,Et);let Ht=F.fenceSync(F.SYNC_GPU_COMMANDS_COMPLETE,0);return F.flush(),await zp(F,Ht,4),F.bindBuffer(F.PIXEL_PACK_BUFFER,lt),F.getBufferSubData(F.PIXEL_PACK_BUFFER,0,Ue),F.deleteBuffer(lt),F.deleteSync(Ht),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(z,oe=null,me=0){let ge=Math.pow(2,-me),ce=Math.floor(z.image.width*ge),Ue=Math.floor(z.image.height*ge),Oe=oe!==null?oe.x:0,Ve=oe!==null?oe.y:0;we.setTexture2D(z,0),F.copyTexSubImage2D(F.TEXTURE_2D,me,0,0,Oe,Ve,ce,Ue),_e.unbindTexture()};let P1=F.createFramebuffer(),D1=F.createFramebuffer();this.copyTextureToTexture=function(z,oe,me=null,ge=null,ce=0,Ue=null){Ue===null&&(ce!==0?(io("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=ce,ce=0):Ue=0);let Oe,Ve,ze,$e,Qe,Xe,lt,Et,Ht,Bt=z.isCompressedTexture?z.mipmaps[Ue]:z.image;if(me!==null)Oe=me.max.x-me.min.x,Ve=me.max.y-me.min.y,ze=me.isBox3?me.max.z-me.min.z:1,$e=me.min.x,Qe=me.min.y,Xe=me.isBox3?me.min.z:0;else{let si=Math.pow(2,-ce);Oe=Math.floor(Bt.width*si),Ve=Math.floor(Bt.height*si),z.isDataArrayTexture?ze=Bt.depth:z.isData3DTexture?ze=Math.floor(Bt.depth*si):ze=1,$e=0,Qe=0,Xe=0}ge!==null?(lt=ge.x,Et=ge.y,Ht=ge.z):(lt=0,Et=0,Ht=0);let It=pe.convert(oe.format),Je=pe.convert(oe.type),Vt;oe.isData3DTexture?(we.setTexture3D(oe,0),Vt=F.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(we.setTexture2DArray(oe,0),Vt=F.TEXTURE_2D_ARRAY):(we.setTexture2D(oe,0),Vt=F.TEXTURE_2D),F.pixelStorei(F.UNPACK_FLIP_Y_WEBGL,oe.flipY),F.pixelStorei(F.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),F.pixelStorei(F.UNPACK_ALIGNMENT,oe.unpackAlignment);let pt=F.getParameter(F.UNPACK_ROW_LENGTH),Yn=F.getParameter(F.UNPACK_IMAGE_HEIGHT),Ds=F.getParameter(F.UNPACK_SKIP_PIXELS),Zn=F.getParameter(F.UNPACK_SKIP_ROWS),Ko=F.getParameter(F.UNPACK_SKIP_IMAGES);F.pixelStorei(F.UNPACK_ROW_LENGTH,Bt.width),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Bt.height),F.pixelStorei(F.UNPACK_SKIP_PIXELS,$e),F.pixelStorei(F.UNPACK_SKIP_ROWS,Qe),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Xe);let Gt=z.isDataArrayTexture||z.isData3DTexture,ri=oe.isDataArrayTexture||oe.isData3DTexture;if(z.isDepthTexture){let si=Ce.get(z),Rn=Ce.get(oe),kn=Ce.get(si.__renderTarget),Ku=Ce.get(Rn.__renderTarget);_e.bindFramebuffer(F.READ_FRAMEBUFFER,kn.__webglFramebuffer),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,Ku.__webglFramebuffer);for(let Jr=0;Jr<ze;Jr++)Gt&&(F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(z).__webglTexture,ce,Xe+Jr),F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Ce.get(oe).__webglTexture,Ue,Ht+Jr)),F.blitFramebuffer($e,Qe,Oe,Ve,lt,Et,Oe,Ve,F.DEPTH_BUFFER_BIT,F.NEAREST);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else if(ce!==0||z.isRenderTargetTexture||Ce.has(z)){let si=Ce.get(z),Rn=Ce.get(oe);_e.bindFramebuffer(F.READ_FRAMEBUFFER,P1),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,D1);for(let kn=0;kn<ze;kn++)Gt?F.framebufferTextureLayer(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,si.__webglTexture,ce,Xe+kn):F.framebufferTexture2D(F.READ_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,si.__webglTexture,ce),ri?F.framebufferTextureLayer(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,Rn.__webglTexture,Ue,Ht+kn):F.framebufferTexture2D(F.DRAW_FRAMEBUFFER,F.COLOR_ATTACHMENT0,F.TEXTURE_2D,Rn.__webglTexture,Ue),ce!==0?F.blitFramebuffer($e,Qe,Oe,Ve,lt,Et,Oe,Ve,F.COLOR_BUFFER_BIT,F.NEAREST):ri?F.copyTexSubImage3D(Vt,Ue,lt,Et,Ht+kn,$e,Qe,Oe,Ve):F.copyTexSubImage2D(Vt,Ue,lt,Et,$e,Qe,Oe,Ve);_e.bindFramebuffer(F.READ_FRAMEBUFFER,null),_e.bindFramebuffer(F.DRAW_FRAMEBUFFER,null)}else ri?z.isDataTexture||z.isData3DTexture?F.texSubImage3D(Vt,Ue,lt,Et,Ht,Oe,Ve,ze,It,Je,Bt.data):oe.isCompressedArrayTexture?F.compressedTexSubImage3D(Vt,Ue,lt,Et,Ht,Oe,Ve,ze,It,Bt.data):F.texSubImage3D(Vt,Ue,lt,Et,Ht,Oe,Ve,ze,It,Je,Bt):z.isDataTexture?F.texSubImage2D(F.TEXTURE_2D,Ue,lt,Et,Oe,Ve,It,Je,Bt.data):z.isCompressedTexture?F.compressedTexSubImage2D(F.TEXTURE_2D,Ue,lt,Et,Bt.width,Bt.height,It,Bt.data):F.texSubImage2D(F.TEXTURE_2D,Ue,lt,Et,Oe,Ve,It,Je,Bt);F.pixelStorei(F.UNPACK_ROW_LENGTH,pt),F.pixelStorei(F.UNPACK_IMAGE_HEIGHT,Yn),F.pixelStorei(F.UNPACK_SKIP_PIXELS,Ds),F.pixelStorei(F.UNPACK_SKIP_ROWS,Zn),F.pixelStorei(F.UNPACK_SKIP_IMAGES,Ko),Ue===0&&oe.generateMipmaps&&F.generateMipmap(Vt),_e.unbindTexture()},this.initRenderTarget=function(z){Ce.get(z).__webglFramebuffer===void 0&&we.setupRenderTarget(z)},this.initTexture=function(z){z.isCubeTexture?we.setTextureCube(z,0):z.isData3DTexture?we.setTexture3D(z,0):z.isDataArrayTexture||z.isCompressedArrayTexture?we.setTexture2DArray(z,0):we.setTexture2D(z,0),_e.unbindTexture()},this.resetState=function(){b=0,C=0,E=null,_e.reset(),ne.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ai}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=dt._getDrawingBufferColorSpace(e),t.unpackColorSpace=dt._getUnpackColorSpace()}};var To;function oy(){if(To)return To;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let d=0;d<8;d++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let m=n()*6.28,v=u+n()*8;e.moveTo(l+v*Math.cos(m),c+v*Math.sin(m)),e.lineTo(l+(v+5)*Math.cos(m),c+(v+3)*Math.sin(m)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return To=new fn(i),To.wrapS=To.wrapT=Pn,To}var Mh=new WeakMap;function ay(i,e,t){if(Mh.has(i))return Mh.get(i);let n=[i],r=oy();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Mh.set(i,n),n}var Ao;function ly(i){if(Ao)return Ao.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new et;f.setAttribute("position",new Ze([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Ao=e.finish(new ht({vertexColors:!0,side:mt,metalness:.51,roughness:.41})),Ao.castShadow=!0,Ao.name="Torn armor",Ao.clone()}function v0(i,e,t,n,r,s){let o=[];for(let d of i.children)!d.isMesh||d.material.map||o.push({node:d,slots:ay(d.material,d.material===r,d.material===s)});let a=ly(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(m,v,_){let g=m<=26?3:m<=53?2:m<=80?1:0;if(g!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[g];a.visible=g>=2,f=g}if(a.visible){let h=.037*Math.sin(v*18)+.059*Math.min(1,_/37)*Math.sin(v*33);a.rotation.set(-.16+h,.24+h,g===3?.92+h:.26+h)}}}var Wa=new W;function di(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Wa.copy(e),Wa[n]=0,Wa.normalize();let c=.5*o/(o+a),u=1-Wa.angleTo(i)/l;return Math.sign(Wa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Br=class i extends ln{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,u=new W(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,m=this.attributes.uv.array,v=f.length/6,_=new W,g=.5/o;for(let h=0,M=0;h<f.length;h+=3,M+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,d[h+0]=c.x,d[h+1]=c.y,d[h+2]=c.z,Math.floor(h/v)){case 0:_.set(1,0,0),m[M+0]=di(_,c,"z","y",s,n),m[M+1]=1-di(_,c,"y","z",s,t);break;case 1:_.set(-1,0,0),m[M+0]=1-di(_,c,"z","y",s,n),m[M+1]=1-di(_,c,"y","z",s,t);break;case 2:_.set(0,1,0),m[M+0]=1-di(_,c,"x","z",s,e),m[M+1]=di(_,c,"z","x",s,n);break;case 3:_.set(0,-1,0),m[M+0]=1-di(_,c,"x","z",s,e),m[M+1]=1-di(_,c,"z","x",s,n);break;case 4:_.set(0,0,1),m[M+0]=1-di(_,c,"x","y",s,e),m[M+1]=1-di(_,c,"y","x",s,t);break;case 5:_.set(0,0,-1),m[M+0]=di(_,c,"x","y",s,e),m[M+1]=1-di(_,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var vn=9015448,Un=4605511,Nn=1777704,Fn=593168,_u=14603185,y0=13997636,vs=16752147,Ro=14825238,{sin:Or,cos:ys,PI:Io}=Math,_0=Io*2,cy=new _t({vertexColors:!0,toneMapped:!1}),bu=(i,e)=>(i.castShadow=!0,i.name=e,i),Co=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Br(s,o,a,1,l),e,t,n,r),at=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Sh=new Map;function Eo(i,e){return Sh.has(i)||Sh.set(i,e()),Sh.get(i).clone()}function uy(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(Nn,u,o-.141,c,.093,.242,.101),s.box(vn,u,o-.051,c,.117,.044,.129),s.bar(_u,.023,[u,o,c],[u,o+.027,c],6)}s.box(Un,a*.251,o-.024,0,.112,.055,.64),s.bar(Un,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(vn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}Co(s,Nn,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,vn],[.19,.048,.085,Fn],[.212,.023,.118,Un]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*Or(a*Io/6),c=.181*ys(a*Io/6);s.bar(vn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(Nn,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(Un,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(Nn,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(vn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return bu(s.finish(e),"Hood cradle")}function fy(i,e){let t=i();Co(t,Un,0,0,.01,.34,.308,.656,.047),Co(t,Nn,0,.013,.327,.299,.23,.074),t.box(Fn,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?Ro:vn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(vn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(_u,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(Fn,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(Un,0,.195,n*.046,.208,.021,.024);Co(t,Nn,0,.226,.131,.121,.114,.192),at(t,Fn,.047,.234,.241,0,.226),at(t,Ro,.028,.241,.244,0,.226),Co(t,Nn,-.293,-.041,-.028,.224,.247,.445),t.box(vn,-.407,-.026,-.028,.016,.189,.329),t.box(Fn,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(vs,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*Or(Io*r);at(t,y0,.019,.105,-.072,s,o,.019,7),at(t,_u,.021,.103,.116,s,o,.021,7),at(t,Ro,.019,-.072,-.128,s,o,.002,7),t.box(Nn,s,o,.032,.034,.044,.029)}return t.box(Fn,.169,.012,-.135,.028,.101,.174),t.box(y0,.186,.014,-.123,.009,.029,.118),at(t,Fn,.179,-.286,-.419),at(t,vn,.191,-.355,-.377),at(t,Un,.175,-.41,-.523),bu(t.finish(e),"Heavy receiver")}function hy(i,e){let t=i();at(t,Fn,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*Or(n*_0/6),s=.098*ys(n*_0/6);at(t,vn,.035,-.494,-1.396,r,s,.035,10),at(t,Nn,.039,-1.309,-1.442,r,s,.039,10),at(t,vn,.041,-1.428,-1.453,r,s,.041,10),at(t,Fn,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])at(t,Nn,.164,n+.046,n-.036),at(t,n<-1?vs:Un,.17,n+.012,n-.019),at(t,vn,.16,n-.036,n-.044);return bu(t.finish(e),"Rotating barrels")}function dy(i,e){let t=i();at(t,Nn,.252,.324,-.932),at(t,Un,.26,.281,-.194),at(t,Fn,.223,.324,.339),at(t,vn,.189,.339,.348),at(t,Nn,.166,.348,.355);for(let n=0;n<5;n++)t.box(Un,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*Io/4;t.box(n%2===0?7695191:Un,-Or(r)*.247,ys(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(vn,.014,[-Or(r)*.261,ys(r)*.261,s],[-Or(r)*.282,ys(r)*.282,s],6)}for(let[n,r]of[[.241,vn],[.168,vs],[-.212,Fn],[-.83,Fn],[-.866,vs],[-.934,Un]])at(t,r,.279,n+.024,n-.024);at(t,vn,.258,-.955,-1.006),at(t,Fn,.224,-1.006,-1.009),at(t,Un,.193,-1.009,-1.011),at(t,Fn,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(Nn,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(vs,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);at(t,vn,.027,.257,-.926,n*.208,.203,.027,8)}return Co(t,Fn,0,.279,.024,.173,.146,.253),at(t,Un,.058,.151,.168,0,.282),at(t,Ro,.039,.168,.171,0,.282),t.box(_u,0,.275,-.537,.057,.018,.279),bu(t.finish(e),"Siege launcher")}function b0(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=Eo("base"+s+o,()=>uy(i,e,a,o,r));c.position.z=l;let u=r?Eo("launcher",()=>dy(i,e)):Eo("receiver",()=>fy(i,e)),f=r?Eo("nose",()=>{let d=i();return at(d,Ro,.141,-1.014,-1.075,0,0,.108),at(d,vs,.108,-1.075,-1.095,0,0,.093),at(d,Nn,.093,-1.095,-1.172,0,0,.026),d.finish(e)}):Eo("rotor",()=>hy(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var py=new W(0,0,-1);function M0(i,e,t,n){let r=Eo("missile",()=>{let f=e();at(f,Un,.136,1.09,.246),at(f,vs,.141,.459,.366),at(f,Ro,.137,.248,0,0,0,.012);for(let _=0;_<4;_++){let g=_*Io/2;f.box(Nn,-Or(g)*.145,ys(g)*.145,.927,.037,.228,.281,0,0,g)}let d=f.finish(t),m=e();at(m,16741152,.124,1.084,2.42,0,0,.012),at(m,16773038,.144,1.09,1.83,0,0,.032),d.add(m.finish(cy));let v=n.clone();return v.position.z=1.26,v.scale.setScalar(2.8),d.add(v),d});r.name="Rocket flight";let s=new et,o=new Float32Array(114);s.setAttribute("position",new nt(o,3).setUsage(Rt));let a=new hr(s,new ho({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new W,c=new W,u=new W;return{dispose(){s.dispose(),a.material.dispose()},update(f,d,m){let v=(d-f.rocketT)/.32;if(a.visible=!!f.round&&v>=0&&v<2,r.visible=a.visible&&v<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,v).applyQuaternion(m),r.quaternion.setFromUnitVectors(py,u.copy(c).normalize().applyQuaternion(m)),r.rotateZ(v*10)),a.material.opacity=.64*Math.min(1,2-v),a.material.size=1.17+v*.99;let _=Math.floor(Math.min(1,v)*38);s.setDrawRange(0,_);for(let g=0;g<_;g++){let h=v-g/38;u.copy(l).addScaledVector(c,g/38),u.x+=h*.42*Or(g*5),u.y+=h*(.43+.3*ys(g*41)),u.applyQuaternion(m).toArray(o,g*3)}s.attributes.position.needsUpdate=!0}}}var mr=W,Di=8947068,pi=1250583,Po=3290426,Th=13155755,Xa=14062910,S0=16767614,w0=.866,Mu=-.756,T0=[1.66,1.74,1.58,1.66],wh=new Map,qa,Ah,A0,Eh,E0;function my(i,e,t){if(!wh.has(t)){let n=i(),r=T0[t];for(let o of[-1,1]){let a=o*w0;n.box(Po,a,r-.137,Mu,.224,.068,.489),n.box(Di,a,r-.177,Mu,.209,.024,.472);for(let l of[-1,1]){let c=Mu+l*.16;n.bar(Po,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(pi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(Di,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(pi,a,r-.093,c,.211,.045,.055),n.bar(Th,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,wh.set(t,s)}return wh.get(t).clone()}function gy(i,e){if(qa)return;let t=i(),n=(f,d,m,v,_=12,g=d)=>t.bar(f,d,[0,0,m],[0,0,v],_,g);t.put(new Br(.193,.184,.623,1,.023),Po,0,0,-.046),t.box(pi,0,.088,-.059,.118,.043,.532),t.box(Di,0,.111,-.084,.07,.009,.452),t.box(pi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(pi,0,.011,.268,.139,.12,.045),t.box(Di,0,.015,.292,.11,.087,.012),t.box(pi,0,.013,.301,.073,.049,.008),t.box(Xa,0,.009,.306,.05,.013,.005),t.box(Di,.1,0,-.026,.019,.104,.238),t.box(pi,.112,.003,-.029,.01,.081,.19),t.box(Xa,.117,-.024,-.026,.006,.013,.139),t.box(Po,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let d=f*.051-.123;t.bar(Xa,.018,[-.137,.093,d],[-.068,.093,d],6),t.box(pi,-.117,.099,d,.023,.028,.027)}for(let f of[-1,1]){for(let d of[.187,-.252])t.bar(Th,.014,[f*.099,.025,d],[f*.108,.025,d],6);t.box(Di,f*.098,.063,-.052,.01,.013,.52),t.box(pi,f*.084,-.064,-.099,.037,.051,.448)}n(Di,.083,-.348,-.407),n(pi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?Di:Po,.087,-.429-.054*f,-.46-.054*f,10);n(Di,.087,-.866,-.93,10,.056),n(Po,.044,-.928,-1.361),n(Th,.049,-1.021,-1.059),n(pi,.066,-1.34,-1.539),n(Di,.07,-1.337,-1.374),n(Xa,.071,-1.38,-1.397),n(Di,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(pi,0,0,-1.418-f*.033,.137,.045,.018);qa=t.finish(e),qa.castShadow=!0,qa.name="Riot pod";let r=i();r.bar(Xa,.024,[0,-.059,0],[0,.051,0],8),r.bar(S0,.026,[0,-.063,0],[0,-.055,0],8),r.bar(S0,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Ah=r.finish(new ht({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let d=2.4*f,m=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[m*Math.cos(d),m*Math.sin(d),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),A0=s.finish(new _t({vertexColors:!0,transparent:!0,blending:Gn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,d]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,d);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new fn(o);c.colorSpace=yt,Eh=new Ta(new co({map:c,blending:Gn,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),E0=u.finish(new _t({vertexColors:!0,transparent:!0,blending:Gn,depthWrite:!1,toneMapped:!1,side:mt}))}function C0(i,e,t,n,r,s){gy(n,r);let o=ir(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?b0(n,r,t,s,a):null,u=a?M0(i,n,r,Eh):null,f=c?.muzzle||1.566;e.add(c?.base||my(n,r,t));let d=(c?[1]:[-1,1]).map(P=>{let k=new Pt,G=c?.gun||qa.clone(),ee=A0.clone(),j=Eh.clone();return c?k.position.set(0,c.y,c.z):k.position.set(P*w0,T0[t],Mu),k.rotation.order="YXZ",G.scale.x=P,k.add(G),e.add(k),G.add(ee,j),ee.position.z=-f,j.position.z=-f-.24,ee.visible=j.visible=!1,{d:P,pivot:k,gun:G,spark:ee,glow:j,age:5,gain:1}}),m=Array.from({length:14},()=>({life:0,p:new mr,v:new mr,spin:0})),v=new un(Ah.geometry,Ah.material,m.length);v.name="Spent brass",v.frustumCulled=!1,v.instanceMatrix.setUsage(Rt);let _=E0.clone(),g=new Tt,h=new mr(0,1,0);_.visible=v.visible=!1,i.add(v,_);let M=0,T=0,x=1,y=0,b=new Zt,C=new mr,E=new mr,w=new mr,S=new mr,I=new mr,L=new mr;function A(P,k,G){let ee=P.round||0,j=ee>M&&!P.out&&!P.reboot;if(ee<M||P.reboot||P.out){x=1;for(let $ of m)$.life=0;for(let $ of d)$.age=1}M=ee,x+=k,b.copy(i.quaternion).invert(),u&&(u.update(P,G,b),c.part.visible=!!P.ammo),j&&(x=0,a?w.set(P.ex,P.ey,-P.es):w.set(P.dx,1.91+P.dy,-P.beam).add(i.position),E.copy(w).sub(i.position).applyQuaternion(b).sub(e.position).applyQuaternion(g.quaternion.copy(e.quaternion).invert()));for(let $ of d){let{pivot:le,gun:re,d:te,glow:Me,spark:ae}=$;if($.age+=k,j){let H=I.copy(E).sub(le.position),se=Math.max(3,-H.z);le.rotation.y=Fe(-Math.atan2(H.x,se),-.2,.2),le.rotation.x=Fe(Math.atan2(H.y,se),-.107,.158)}else if(x>.19){let H=Math.exp(-k*10);le.rotation.y*=H,le.rotation.x*=H}if(j&&(c||te===(ee%2?1:-1))&&($.age=0,$.gain=.73+Math.random()*.59,ae.rotation.z=Math.random()*6.28,!a)){let H=m[T++%m.length];H.life=1,H.spin=14+Math.random()*26,H.p.set(l?.192:.15*te,.023,l?-.121:-.032).applyQuaternion(le.quaternion).add(le.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),H.v.set(te*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),H.v.x+=P.vx,H.v.z-=P.v*Math.cos(P.yaw),H.v.y+=P.vy,S.set(0,0,-f).applyQuaternion(le.quaternion).add(le.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),C.copy(w).sub(S),y=C.length(),C.normalize()}l&&(c.part.rotation.z+=k*[0,23,40,57][$o(P)]*Math.exp(-$.age*3.5)),re.position.z=(a?.16:l?.117:.081)*Math.exp(-$.age*(a?9:26));let K=Math.max(0,1-$.age*(a?8:16))*$.gain*(a?1.7:l?1.36:1);ae.visible=Me.visible=K>0,K>0&&(ae.scale.setScalar(K),Me.scale.setScalar(1.32*K))}let ye=Fe(x/.078,0,1);if(_.visible=ye<1&&y>.3,_.visible){let $=Math.min(y,.5+ye*y),le=Math.max(0,$-Math.min(4.15,y*.32));_.position.copy(S).addScaledVector(C,($+le)*.5).sub(i.position).applyQuaternion(b),_.scale.set(1,$-le,1),_.quaternion.setFromUnitVectors(h,L.copy(C).applyQuaternion(b))}v.count=0;for(let $ of m)if($.life>0){let le=j&&$===m[(T-1)%m.length]?0:k;if($.life-=le,$.p.addScaledVector($.v,le),$.v.multiplyScalar(Math.exp(-.44*le)),$.v.y-=9.81*le,$.p.y<=Re($.p.x,-$.p.z)){$.life=0;continue}g.position.copy($.p).sub(i.position).applyQuaternion(b),g.rotation.set($.life*$.spin,$.life*17,$.life*9),g.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*$.life))),g.updateMatrix(),v.setMatrixAt(v.count++,g.matrix)}v.visible=v.count>0,v.visible&&(v.instanceMatrix.needsUpdate=!0)}return{update:A,dispose(){v.dispose(),u?.dispose()}}}var{PI:Su,sin:Ya,cos:Fo,sqrt:I0,abs:xy,min:P0,max:wu}=Math,Do=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function No(i,e){let t=0;for(;t<Do.length-2&&Do[t+1][0]<i;)t++;let n=Do[t],r=Do[t+1],s=Do[t-1]||n,o=Do[t+2]||r,a=r[0]-n[0],l=wu(0,P0(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function R0(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new et;return o.setAttribute("position",new Ze(n,3)),o.setAttribute("uv",new Ze(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Hn(i,e,t,n=0){let r=No(e,2),s=No(e,3),o=t>0?s*(1-.112*t)*I0(wu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?No(e,1)-r:.746),e]}function Za(i,e,t=0){let n=Fo(e*Su/2),r=No(i,2);return[Math.sign(e)*No(i,3)*(1-.112*n)*I0(wu(0,1-n**5)),r+(No(i,1)-r)*n+t,i]}function ei(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function Qt(i,e,t,n,r=6){let s=new jn(n.map(o=>new W(...o)));i.put(new Ur(s,r,t,6,!1),e,0,0,0)}function gr(i,e,t,n,r,s,o,a,l=0){i.put(new jt(1,18,10).scale(s,o,a),e,t,n,r,l)}function Lo(i,e,t,n,r,s,o,a,l=0){let c=new Mt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var hn=12630706,xr=14868958,Bn=921619,Uo=2303272,Li=4802631,vy=[13555164,1053466,10790828,14248740,1255760],yy=[47103,16721184,16763648,16759884,16773071],_y=["526","71","13","27","88"];function D0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new Pt,c=e(),u=e(),f=e(),d=e(),m=e(),v=e(),_=vy[i],g=yy[i],h=i===1||i===4,M=i===1||i===3?1.37:1.327,T=(S,I,L,A,P)=>S.put(R0(L,A,P),I,0,0,0);T(c,_,32,54,(S,I)=>Za(-1.84+3.37*I,2*S-1));function x(S,I,L){T(m,1582127,I,L,S);for(let A of[P=>S(P,0),P=>S(P,1),P=>S(0,P),P=>S(1,P)]){let P=ei(12,A);Qt(f,Bn,.016,P,12),Qt(u,i===1?Li:hn,.007,P.map(([k,G,ee])=>[k*1.01,G+.011,ee*1.007]),12)}}for(let S of[-1,1]){let I=S>0;x((L,A)=>{let P=2*L-1,k=2*A-1,G=I?1.164+.191*k*(1-.23*P**6)-.077*P*P:-.578+.171*k*(1-.14*P**8)+.108*P*P;return Za(G,P*(I?.367:.418)*(1-.068*k**6),.014)},24,10)}for(let S=-16;S<=16;S++){let I=S/16;Qt(f,Bn,.009,ei(4,L=>Za(1.391-.063*I*I+.095*L,I*.37,.009)),4)}Qt(u,hn,.009,ei(14,S=>Za(-1.836+1.03*S,0,.007)),18),f.box(Bn,0,.606,-.071,1.08,.347,2.95),f.box(Uo,0,.993,.012,1.02,.477,2.87),u.box(Li,0,.419,-.12,.91,.053,2.86),T(c,_,20,6,(S,I)=>{let L=2*S-1;return[L*(.253+.112*I),.908-.068*I+.036*(1-L*L),-1.843+.048*L*L-.026*I]}),f.box(Bn,0,.869,-1.691,.73,.154,.281),u.bar(hn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(Bn,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(xr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),T(c,_,18,5,(S,I)=>{let L=Za(1.53,2*S-1);return[L[0],L[1]*(1-I)+I*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let b=y.getContext("2d");b.fillStyle=h?"#f7ebd5":"#10151b",b.translate(519,256),b.transform(1,-.035,-.09,1,0,0),b.textAlign="center",b.textBaseline="middle",b.font="900 484px Title, sans-serif",b.fillText(_y[i],0,13,972);let C=new fn(y);C.colorSpace=yt,C.anisotropy=8;let E=new ht({map:C,side:mt,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(T(c,_,40,10,(P,k)=>{let G=-1.84+3.37*P,ee=P0(1,wu(0,(xy(G)-.61)/.48)),j=Hn(S,G,-k*(1-.74*ee));return j[0]-=S*ee*k*.116,j}),f.box(Uo,S*.548,.773,-.126,.065,.504,2.456),Qt(f,Uo,.022,ei(10,P=>Hn(S,-.587+1.15*P,-.97,.003)),11),Qt(u,hn,.009,ei(10,P=>Hn(S,-.587+1.15*P,-.915,.003)),11),i===2||i===3||i===4)for(let P=0;P<4;P++){let k=.054*P;Qt(f,Bn,.021,ei(5,G=>Hn(S,.409+k+(.338-k)*G,-.083-1.66*k,.024)),7),Qt(u,Li,.008,ei(5,G=>Hn(S,.409+k+(.338-k)*G,-.055-1.66*k,.025)),7)}x((P,k)=>{let G=.045*(2*k-1)**6,ee=-.675+.882*P+(.319*k+G)*(1-P)-G*P;return Hn(S,ee,.064+.768*k-.025*(2*P-1)**8*(2*k-1),.013)},16,9),x((P,k)=>{let G=.067*(2*k-1)**6,ee=.276+.698*P+(.048*k+G)*(1-P)-(.212*k*k+G)*P;return Hn(S,ee,.069+.734*k-.07*P*P*k,.013)},16,9);let I=(P,k,G,ee,j,ye,$)=>T(d,P,24,2,(le,re)=>Hn(S,k+G*le,ee+(j-ee)*le+ye*(re-.5)*(.2+.8*le),$));I(h?12501951:Bn,-.61,1.42,-.895,-.122,.29,.006),I(g,-.62,1.465,-.94,-.31,.067,.009),I(h?Li:Uo,-.448,1.221,-.944,-.458,.086,.006);let L=new tt(R0(14,7,(P,k)=>Hn(S,-.21-S*(P-.5)*.63,-.525+k*.453,.012)),E);L.receiveShadow=!0,l.add(L);for(let P of[-.66,.236])Qt(f,1512730,.006,ei(9,k=>Hn(S,P,-.964*k,.012)),9);Qt(u,h?Li:hn,.009,ei(22,P=>Hn(S,-1.35+2.537*P,0,.005)),22),u.bar(xr,.018,Hn(S,.067,-.102,.034),Hn(S,.19,-.102,.04)),u.bar(hn,.014,Hn(S,-.51,.122),[.945*S,1.464,-.527]),gr(u,_,.971*S,1.48,-.527,.078,.061,.043),gr(m,7506578,.971*S,1.48,-.494,.066,.051,.012),u.bar(hn,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let P of[-1,1]){let k=(G,ee)=>{let j=(G-.5)*2.52,ye=.455+.523*ee-.083*(2*G-1)**4;return[S*ye,.665+(.646-.082*ee**4-.055*(1-ee)**4)*Fo(j),P*(M+.628*Ya(j))]};T(c,_,26,10,k),Qt(u,h?Li:hn,.012,ei(26,G=>k(G,1)),26),T(d,Bn,21,5,(G,ee)=>{let j=k(G,ee);return j[1]-=.021,j}),Qt(u,Li,.014,ei(18,G=>k(G,.993)).map(([G,ee,j])=>[G,ee-.017,j]),18),Qt(f,Bn,.023,ei(26,G=>k(G,.02)),26);for(let G of[0,1])Qt(u,Li,.014,ei(10,ee=>k(G,ee)),10);u.bar(Li,.032,[S*.5,.785,P*M],[S*.62,P<0?1.073:1.178,P*(M+.119)])}let A=.737*S;gr(f,Bn,A,1.015,-1.718,.14,.133,.158),gr(c,_,A,1.045,-1.802,.193,.193,.193),gr(u,xr,A,1.05,-1.916,.181,.181,.094,.18),gr(m,1382174,A,1.057,-1.955,.153,.153,.071,.18),Lo(u,hn,A,1.051,-1.98,.165,.165,.013,.18),Lo(v,16775393,A,1.064,-2.001,.122,.122,.012,.18),v.bar(16775919,.009,[A-.096,1.07,-2.028],[A+.096,1.07,-2.028]),gr(f,Bn,A,1.017,1.722,.129,.126,.154,-.45),gr(c,_,A,1.037,1.806,.141,.182,.149,-.45),gr(f,3671045,A,1.059,1.948,.103,.166,.046,-.45),Lo(v,16717576,A,1.077,1.987,.072,.117,.012,-.45),Lo(v,16740676,A,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)f.bar(Bn,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),u.bar(hn,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);Qt(u,hn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])Qt(u,hn,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);f.box(Uo,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)u.box(hn,S*.047,.632,1.751,.012,.305,.042);let w=(S,I,L,A,P,k=24)=>S.bar(I,L,[0,.99,A],[0,.99,A+P],k);w(u,Li,.284,1.47,.236),w(f,Bn,.257,1.694,.018),Lo(u,xr,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let I=2*Su*S/13;u.box(S%3?10392969:hn,.157*Fo(I),.99+.157*Ya(I),1.725,.19,.018,.055,.61,0,I+.165)}w(u,8749176,.094,1.705,.077),w(f,Uo,.068,1.776,.011),w(u,xr,.041,1.78,.03,8);for(let S of[-1,1]){let I=S*.389;for(let L=0;L<4;L++){let A=Su*(L+.5)/4;u.bar(xr,.013,[S*.269*Ya(A),.99+.269*Fo(A),1.707],[S*.269*Ya(A),.99+.269*Fo(A),1.734],6)}for(let L=0;L<2;L++){let A=I+S*.038*L;Qt(f,1315348,.013,[[A,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*L,1.511]],10)}for(let L=0;L<5;L++)u.box(9997182,.077*S,.427+L*.037,1.748,.138,.012,.088);u.box(5854548,I,.731,1.595,.226,.245,.22);for(let L=0;L<6;L++)u.box(hn,I,.624+L*.041,1.606,.262,.013,.236);f.bar(Bn,.104,[I,1.034,1.564],[I,1.211,1.564],16);for(let L=0;L<16;L++){let A=L*Su/8,P=I+.102*Ya(A),k=1.564+.102*Fo(A);u.bar(7893092,.008,[P,1.039,k],[P,1.215,k],5)}for(let L of[1.038,1.215])u.bar(xr,.115,[I,L,1.564],[I,L+.021,1.564],18);for(let L=0;L<2;L++){let A=S*(.427-.114*L);Qt(u,L?10583896:9926753,.04,[[A,.661,1.523],[A,.48,1.715],[A*.39,.453+.083*L,1.85],[A*.37,.645+.081*L,1.861],[I,.79,1.702],[I,.917,1.65]],22)}u.bar(7563614,.098,[I,.938,1.532],[S*.377,.937,1.877],20),Lo(u,xr,S*.377,.937,1.877,.092,.092,.012),f.bar(Bn,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),Qt(u,hn,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),u.bar(hn,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),Qt(u,xr,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),u.bar(Li,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let L=0;L<3;L++)u.bar(hn,.013,[S*.44,.505+L*.11,1.681],[S*.44,.515+L*.11,1.71],6)}for(let[S,I]of[[c,i===0?s:r],[u,t],[f,n],[d,r],[m,a],[v,o]]){let L=S.finish(I);L.castShadow=S!==v&&S!==d,l.add(L)}return l}function L0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new Pt,u=e(),f=e(),d=e(),m=e(),v=e(),_=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,M=9733752,T=1053207,x=461068,y=1976886,b=i===1||i===3?1.37:1.327,{cos:C,sin:E,PI:w,abs:S}=Math,I=(ae,K,H)=>ae+(K-ae)*H,L=(ae,K,H)=>ae.map((se,ie)=>I(se,K[ie],H));function A(ae,K,H,se,ie=7){for(let fe=1;fe<se.length;fe++)ae.bar(K,H,se[fe-1],se[fe],ie)}function P(ae,K,H,se=!1){let ie=H[0].length,fe=[];for(let xe=1;xe<H.length;xe++)for(let F=1;F<ie;F++){let ue=xe*ie+F,de=ue-ie;fe.push(de-1,ue-1,ue,de-1,ue,de)}let De=new et;De.setAttribute("position",new Ze(H.flat(2),3)),De.setIndex(se?fe.reverse():fe),De.computeVertexNormals(),ae.put(De,K,0,0,0)}function k(ae,K,...H){let se=new et,ie=[];for(let fe=2;fe<H.length;fe++)ie.push(...H[0],...H[fe-1],...H[fe]);se.setAttribute("position",new Ze(ie,3)),se.computeVertexNormals(),ae.put(se,K,0,0,0)}function G(ae,K,H,se,ie=!1){let fe=H[0].map((xe,F)=>new jn(H.map(ue=>new W(...ue[F])),!1,"catmullrom",.37)),De=Array.from({length:se+1},(xe,F)=>fe.map(ue=>ue.getPoint(F/se).toArray()));return P(ae,K,De,ie),De}function ee(ae,K,H,se,ie,fe=14){ae.bar(K,ie,H,se,fe)}function j(ae,K,H,se,ie,fe,De=8){ee(ae,K,[H,se,ie],[H,se,ie+Math.sign(ie)*.009],fe,De)}d.box(T,0,.696,.048,1.31,.418,3.38),d.box(2500394,0,.47,.015,1.19,.079,3.16),d.box(x,0,.975,.08,1.45,.31,1.88);let ye=ae=>1.984-.119*ae*ae,$=ae=>ae<.22?.931:ae<.43?.931-(ae-.22)*.46:.835+(ae-.43)*.24,le=ae=>1.218+.047*Math.exp(-110*(ae-.71)**2)-.126*Math.max(0,ae-.8)*3.8,re=e();for(let ae=-15;ae<=15;ae++){let K=ae*.059;for(let H=0;H<7;H++){let se=.825+.051*H,ie=K+.0295*(H%2);if(S(ie)>.949||se<$(S(ie))+.023||se>le(S(ie))-.018)continue;let fe=Array.from({length:7},(De,xe)=>{let F=(xe+.5)*w/3,ue=ie+.033*C(F);return[ue,se+.032*E(F),ye(ue)-.008]});A(re,5460307,.0029,fe.slice(0,4),4)}}let te=.133;for(let ae of[-1,1]){let De=function(O,Y,Z,he,pe,ne){return G(O,Y,fe.slice(Z,he+1).map(Te=>Te.slice(pe,ne+1)),(he-Z)*5,ae<0)},K=(O,Y,Z)=>[ae*O,Y,Z],H=(O,Y,...Z)=>k(O,Y,...Z.map(([he,pe,ne])=>K(he,pe,ne))),se=(O,Y,Z,he)=>G(O,Y,Z.map(pe=>pe.map(ne=>K(...ne))),he,ae<0),ie=(O,Y,Z,...he)=>A(O,Y,Z,he.map(pe=>K(...pe))),fe=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([O,Y,Z,he,pe,ne],Te)=>{let J=Te===0?.18:Te===14?-.06:0,Le=K(0,Y,O),Se=K(Z,he,O+J*.48),Ie=K(pe,ne,O+J),Ee=L(Le,Se,.61);Ee[1]+=.008;let Ae=L(Se,Ie,.43);return Ae[1]+=Te>4&&Te<12?.038:.008,[Le,Ee,Se,Ae,Ie]});De(u,_,0,4,0,2),De(u,_,0,4,2,4);let xe=De(v,y,4,7,0,4);De(u,_,7,10,0,2);let F=De(v,y,7,10,2,4);De(u,_,10,14,0,4),A(f,h,.011,[...xe,...F.slice(1)].map(O=>O.at(-1))),A(f,T,.018,fe[7].slice(2)),A(f,T,.025,fe.slice(7,11).map(O=>O[2])),A(f,g,.009,fe.slice(7,11).map(O=>O[2].map((Y,Z)=>Z===1?Y+.019:Y)));for(let O=0;O<3;O++){let Y=1.087+O*.026,Z=-1.47+O*.111;ie(d,T,.014,[.111,Y,Z],[.288,Y+.005,Z])}H(v,x,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let O=0;O<8;O++){let Y=.823+O*.101,Z=1.506-(Y-.823)*.259;ie(f,h,.014,[.126,Z,Y],[.343+O*.019,Z-.01,Y+.02])}let ue=se(u,_,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-b],[.914,1.299,-b],[1.116,1.244,-b]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,b],[.957,1.354,b],[1.128,1.255,b]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);P(u,_,ue.map(([O])=>{let Y=O[2],Z=fe.findIndex(Te=>Te[4][2]>=Y),he=Z<0?fe.length-1:Math.max(1,Z),pe=fe[he-1][4],ne=fe[he][4];return[L(pe,ne,(Y-pe[2])/(ne[2]-pe[2])),O]}),ae>0);let de=ue.map(O=>O[2]);A(f,g,.009,de),P(u,2499361,de.map(([O,Y,Z])=>[[O,Y,Z],[O-ae*.032,Y-.028,Z],[O-ae*.106,Y-.036,Z]]),ae<0);for(let O of[-1,1]){d.box(T,ae*.53,.748,O*b,.16,.363,.771),ie(f,h,.021,[.584,.87,O*b-.33],[.59,1.065,O*b],[.582,.87,O*b+.33]),ie(f,9010019,.021,[.597,.999,O*b],[.595,1.196,O*b]);for(let Y=0;Y<3;Y++)ie(f,i===2?M:14127647,.013,[.527,1.036+Y*.043,O*b],[.604,1.042+Y*.043,O*b+.059],[.665,1.05+Y*.043,O*b])}let ve=[.953,1.078,-.643],_e=[.964,1.144,.02],Pe=[.996,1.191,.677],Ce=[.885,.626,-.713],we=[.929,.689,.526],He=[.891,.572,.726],Ye=[.938,1.068,.24],V=[.922,.728,-.21];H(u,_,ve,_e,Ye,V,Ce),H(u,_,_e,Pe,Ye),H(u,_,Pe,He,we),H(u,2434086,Ce,V,we,He),H(u,_,ve,Ce,[.698,.615,-.729],[.679,1.101,-.714]),H(u,_,Pe,[.664,1.157,.745],[.644,.596,.698],He);let U=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],R=[Ye,Pe,we,V];for(let O=0;O<4;O++)H(u,O===3?3749945:2368553,R[O],R[(O+1)%4],U[(O+1)%4],U[O]);H(v,x,...U);for(let O=0;O<4;O++)ie(f,h,.009,[.777,.819+O*.048,.23+O*.023],[.775,.819+O*.048,.495+O*.021]);H(u,T,Ce,He,[.923,.45,.68],[.921,.458,-.692]),H(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ie(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(M,ae*.876,.494,0,.114,.091,1.346);for(let O=0;O<8;O++)f.bar(h,.014,K(.932,.498,-.611+O*.17),K(.946,.498,-.611+O*.17),6);ie(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let N=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let O=0;O<2;O++){let Y=O?i+1:0;for(let Z of["012345","12","01643","01623","5612","05623"][Y]){let[he,pe,ne,Te]=N[Z],J=(Le,Se)=>[.941+Se*.026,.833+.179*Se,-.425-ae*((O-.5)*.121+(Le-.5)*.078+.026*Se)];ie(d,i===1?16770232:x,.018,J(he,pe),J(ne,Te))}}let D=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let O=0;O<3;O++){let Y=D[O],Z=D[O+1];H(u,O===0?_:2368293,Y,Z,[Z[0],.668,Z[2]+.063],[Y[0],.668,Y[2]+.063]),ie(f,g,.008,Y,Z)}let B=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];H(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ie(d,T,.024,...B);for(let O=0;O<3;O++){let Y=L(B[0],B[1],O/3+.025),Z=L(B[0],B[1],(O+1)/3-.006);ie(m,16774623,.013,[Y[0],Y[1],Y[2]-.032],[Z[0],Z[1],Z[2]-.032])}ie(m,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),H(u,T,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),H(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ie(f,M,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let O=0;O<4;O++)ie(f,h,.012,[O*.081,.553,-1.953],[O*.081,.692,-2.046]);H(u,M,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),H(u,T,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let X=[];for(let O=0;O<=24;O++){let Y=O*.04,Z=ye(Y);X.push([K(Y,le(Y),Z-.021),K(Y,$(Y),Z-.021)])}P(v,x,X,ae<0),A(f,h,.022,X.map(O=>O[1])),A(f,g,.009,X.map(O=>O[0]));let q=Array.from({length:17},(O,Y)=>K(.052*Y,1.154+.003*E(Y*.18),ye(.052*Y)+.016));A(d,4196359,.029,q),A(m,16718603,.014,q.map(([O,Y,Z])=>[O,Y,Z+.022])),A(m,16738387,.005,q.map(([O,Y,Z])=>[O,Y,Z+.033]));let Q=K(.851,1.063,1.942);ee(f,T,K(.851,1.063,1.84),Q,.105,28),m.put(new Mt(.073,.009,7,32),16717830,Q[0],Q[1],Q[2]+.006),f.put(new Mt(.095,.009,7,32),h,...Q),j(d,x,Q[0],Q[1],Q[2],.063,28),H(u,T,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),H(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),H(u,T,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),ee(f,h,K(te,.805,1.813),K(te,.805,2.088),.104,28),ee(d,x,K(te,.805,2.088),K(te,.805,2.102),.091,28),f.put(new Mt(.097,.008,7,32),M,ae*te,.805,2.1),H(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ie(f,M,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),H(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let O of[.286,.476,.612]){let Y=1.981-O*.081;H(u,h,[O,.682,Y],[O,.417,Y-.12],[O,.408,1.486],[O,.612,1.65]),ie(f,M,.011,[O,.674,Y],[O,.412,Y-.127])}for(let O=0;O<3;O++)j(f,T,ae*(.079+O*.207),.687,1.999-.013*O,.012);H(u,M,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),j(f,h,ae*.205,.594,1.98,.019)}let Me=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let ae of[-1,1])G(u,_,Me.map(([K,H,se,ie])=>[[0,ie,K],[ae*(se-.028),ie-.005,K],[ae*se,ie-.024,K],[ae*(se+.022),H,K]]),12,ae<0),k(v,x,[0,1.581,0],[0,1.655,0],[ae*.14,1.65,0],[ae*.17,1.629,0],[ae*.188,1.581,0]);for(let ae=-4;ae<=4;ae++)f.box(h,ae*.029,1.61,-.003,.006,.037,.018);for(let[ae,K]of[[u,i===2?s:r],[f,t],[d,o],[re,n],[v,l],[m,a]]){let H=ae.finish(K);H.castShadow=K!==a&&ae!==re,c.add(H)}return c}var Ch=i=>[1.223,1.37,1.327,1.2295,1.327][i];function U0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new Pt,u=i===1||i===4,f=i===0,d=i===2,m=e(),v=e(),_=e(),g=e(),h=e(),M=e(),T=[5464426,1063218,16119803,13963809,14937846][i],x=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,b=1250841,C=4277066,E=395531,w=12105130,S=1253930,I=Ch(i),{sin:L,cos:A,PI:P}=Math,k=(re,te,Me)=>re.map((ae,K)=>ae+(te[K]-ae)*Me);function G(re,te,Me,...ae){for(let K=1;K<ae.length;K++)re.bar(te,Me,ae[K-1],ae[K],7)}function ee(re,te,Me,ae=!1){let K=[],H=Me[0].length;for(let ie=1;ie<Me.length;ie++)for(let fe=1;fe<H;fe++){let De=ie*H+fe;K.push(De-H-1,De-1,De,De-H-1,De,De-H)}let se=new et;se.setAttribute("position",new Ze(Me.flat(2),3)),se.setIndex(ae?K.reverse():K),se.computeVertexNormals(),re.put(se,te,0,0,0)}function j(re,te,Me,ae=!1,K=4){let H=Me[0].map((fe,De)=>new jn(Me.map(xe=>new W(...xe[De])),!1,"catmullrom",.42)),se=K*(Me.length-1),ie=Array.from({length:se+1},(fe,De)=>H.map(xe=>xe.getPoint(De/se).toArray()));return ee(re,te,ie,ae),ie}let ye=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(b,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(E,0,.937,.01,1.349,.344,1.676);let $=ye[0][0],le=ye[11][0];g.box(b,0,.851,$+.123,1.507,.45,.293),g.box(b,0,.91,le-.117,1.484,.572,.254),g.box(C,0,.582,$+.18,1.126,.088,.544,.18);for(let re of[-1,1]){let te=(N,D,B)=>[N*re,D,B],Me=(N,D,B,...X)=>G(N,D,B,...X.map(q=>te(...q))),ae=(N,D,B,X,q,Q)=>ee(N,D,[[te(...B),te(...X)],[te(...Q),te(...q)]],re<0),K=ye.map(([N,D,B,X,q,Q],O)=>{let Y=O===0?.031:O===11?-.043:0;return[te(0,D,N),te(B*.59,D*.72+X*.28+.006,N),te(B,X,N+Y*.46),te(B*.43+q*.57,X*.51+Q*.49+.015,N+Y*.76),te(q,Q,N+Y)]}),H=(N,D,B,X,q=0,Q=4)=>j(N,D,K.slice(B,X+1).map(O=>O.slice(q,Q+1)),re<0),se=H(m,T,0,3),ie=H(_,S,3,5),fe=H(m,u?b:T,5,8,0,2),De=H(_,659737,5,8,2,4),xe=H(_,S,8,10,0,2);H(m,u?b:T,8,10,2,4),H(m,T,10,11),G(g,b,.013,...K[3]),G(g,b,.016,...K[5].slice(0,3)),G(g,b,.012,...K[8].slice(0,3)),G(g,b,.012,...xe.map(N=>N[2])),G(g,b,.02,...ie.map(N=>N[2])),G(g,b,.02,...fe.map(N=>N[2])),G(g,b,.021,...De[De.length-1]),G(g,b,.016,...De[8]),G(g,b,.016,...De.map(N=>N[2])),G(g,C,.007,...se.map(N=>N[2]));let F=(N,D,B)=>ee(m,T,[N,N.map(([X,q,Q])=>[X,B,D])]);if(F(K[0],$-.013,1.016),F(K[11],le+.012,u?1.12:1.057),u){let N=[...ie,...fe.slice(1),...xe.slice(1)].map(D=>D[2]);G(g,C,.025,...N),G(M,x,.008,...N.map(([D,B,X])=>[D+re*.012,B+.02,X])),Me(g,C,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(b,re*.933,1.517,-.482,.117,.062,.101)}else Me(g,b,.025,[.727,1.268,-.126],[.883,1.339,-.182]),m.put(new jt(1,12,7).scale(.1,.056,.057),d?b:T,re*.905,1.349,-.19),v.box(w,re*.91,1.35,-.143,.136,.066,.012,0,-re*.16);let ue=u?.931:.847,de=u?1.32:1.17,_e=K.map(N=>N[4]).map(([N,D,B])=>{let X=Math.abs(B)<.793?ue:.635;return[[N,D,B],te(X,D-.06,B),te(X,.675,B),te(X-.054,.548,B)]});j(m,T,_e,re<0,3);for(let N of[-1,1]){let D=[],B=[],X=[],q=u?1.62:1.45;for(let Q=0;Q<=26;Q++){let O=q*(2*Q/26-1),Y=I*N+(.647+Math.max(0,1.327-I)*Math.max(0,N*L(O)))*L(O),Z=.62+.657*A(O),he=1.116+.046*A(O),pe=.642+.179*A(O),ne=.702+(u?.706:.604)*A(O);D.push([te(pe-.043,ne-.046,Y),te(pe+.015,ne,Y),te(.946,Z+.055,Y),te(he-.027,Z+.007,Y),te(he,Z-.024,Y)]),B.push([te(he,Z-.023,Y),te(he-.007,Z-.06,Y),te(he-.066,Z-.065,Y),te(.694,Z-.088,Y)]),X.push(te(he,Z-.024,Y))}if(ee(m,d?N<0?T:x:u?T:2106408,D,re<0),d&&N<0){let Q=D.slice(1,12).map((O,Y)=>{let Z=k(O[3],O[4],.11),he=k(O[2],O[3],.43+Y*.048);return[Z,he].map(([pe,ne,Te])=>[pe+.005*re,ne+.006,Te-.005])});ee(M,x,Q,re<0)}ee(m,E,B,re<0),G(g,b,.011,...X);for(let Q=3;Q<25;Q+=5){let[O,Y,Z]=X[Q];v.bar(w,.009,[O-.01*re,Y,Z],[O+.005*re,Y,Z],6)}}let Pe=(N,D,B=0)=>[ue+B+.025*(D-.646),D,N];ae(m,T,Pe(-.764,.645),Pe(.763,.645),Pe(.763,de),Pe(-.764,de));let Ce=(N,D,B,X,q,Q)=>{ae(M,N,Pe(D,B,.006),Pe(D+Q,B,.006),Pe(X+Q,q,.006),Pe(X,q,.006))};if(u){for(let N=0;N<3;N++){let D=-.353+.088*N;Ce(N===2?y:x,D,.686,D+.192,1.244,.057),Ce(N===0?y:x,D+.539,.774,D+.67,1.112,.054)}ae(M,x,Pe(-.255,.757,.009),Pe(.217,.907,.009),Pe(.245,1.007,.009),Pe(-.214,.866,.009)),ae(M,y,Pe(.218,1.013,.009),Pe(.742,1.187,.009),Pe(.742,1.234,.009),Pe(.216,1.068,.009)),Me(g,E,.013,Pe(-.524,1.304,.015),Pe(-.476,.671,.015),Pe(.614,.671,.015),Pe(.567,1.323,.015))}else if(d){ae(M,x,Pe(-.71,.658,.01),Pe(.72,.658,.01),Pe(.72,.974,.01),Pe(-.71,.775,.01)),Ce(x,.301,.793,.609,1.169,.149),Ce(6471423,.236,.819,.526,1.169,.022),Me(g,E,.007,Pe(.59,1.17,.013),Pe(.58,.676,.013),Pe(-.517,.676,.013),Pe(-.52,1.163,.013));for(let N=0;N<2;N++){let D=(X,q)=>Pe(-.23-re*(X+(N-.5)*.169+.024*q),1.003+q*.106,.018),B=(X,q)=>[[-X,-q*.67],[-X,q*.67],[-X*.53,q],[X*.53,q],[X,q*.67],[X,-q*.67],[X*.53,-q],[-X*.53,-q],[-X,-q*.67]].map(([Q,O])=>D(Q,N?.395+.606*O:O));ee(M,E,[B(.071,1),B(.04,N?.55:.734)].map(X=>X.map(q=>te(...q)))),N&&ae(M,E,D(.035,.171),D(.071,.171),D(.017,-1),D(-.022,-1))}g.box(E,re*.486,1.715,.176,.044,.121,.16),ae(M,x,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),ae(M,x,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ce(x,-.394,.659,-.067,1.172,.198),Ce(y,-.172,.659,.155,1.172,.039);for(let N=0;N<4;N++)Ce(E,-.702+N*.056,.73,-.643+N*.056,1.071,.036);Me(g,E,.01,Pe(.616,1.2,.014),Pe(.615,.67,.014),Pe(-.504,.67,.014))}g.box(b,re*(ue+.018),de-.063,.47,.026,.034,.153),Me(g,b,.049,[ue,.58,-.708],[ue,.58,.707]),Me(v,w,.014,[ue+.04,.574,-.695],[ue+.04,.574,.695]);let we=$-.047,He=u?1.102:1.056,Ye=u?.626:.884,V=u?.178:.135,R=(u?[[.042,He-.055],[.124,He],[.323,He-.013],[.388,He-.096],[.319,Ye+.054],[.226,Ye],[.078,Ye+.036]]:[[.028,He-.023],[.088,He],[.281,He-.014],[.294,He-.06],[.266,Ye+.016],[.106,Ye],[.031,Ye+.037]]).map(([N,D])=>te(N,D,we));R.push(R[0]),ee(m,E,[R,R.map(()=>te(V,(He+Ye)/2,we-.002))]),G(d?M:v,d?x:u?C:w,u||d?.02:.011,...R);for(let N=0;N<7;N++){let D=.07+N*(u?.041:.032);Me(g,u?b:C,.007,[D,Ye+.036,we-.006],[D,He-.025,we-.006])}if(u){Me(h,12124159,.016,[.433,1.092,we],[.78,1.122,$-.017],[.88,1.165,-1.886]),Me(h,x,.008,[.462,1.063,we],[.781,1.09,$-.017]),Me(g,b,.027,[.39,.668,we],[.725,.737,we],[.864,1.044,-1.928]);for(let N=0;N<3;N++)Me(g,C,.013,[.473,.766+N*.052,we],[.689,.824+N*.052,we])}else if(d){ae(M,E,[.313,.917,we-.012],[.715,.924,we+.006],[.796,1.084,we+.052],[.34,1.047,we-.01]),g.box(E,re*.529,.985,we,.378,.118,.036);for(let B of[.428,.588])v.bar(C,.043,te(B,.997,we-.022),te(B,.997,we-.027),20),g.bar(S,.032,te(B,.997,we-.028),te(B,.997,we-.031),16),h.bar(16773066,.012,te(B,.997,we-.032),te(B,.997,we-.033),12);for(let B of[.354,.515])Me(h,16755466,.014,[B,1.005,we-.036],[B+.04,.956,we-.036],[B+.112,.961,we-.036],[B+.166,1.024,we-.036]);Me(h,16759066,.009,[.34,1.017,we-.036],[.569,1.027,we-.036],[.732,1.041,we-.036]);let N=[[0,we-.056,.83,.584],[.46,we-.053,.849,.584],[.74,we-.029,.884,.598],[.87,we+.008,.922,.605],[1.013,we+.061,.979,.639],[1.12,we+.134,1.015,.703]],D=N.map(([B,X,q,Q])=>[te(B,q+.023,X+.084),te(B,q,X),te(B,q-.057,X-.016),te(B,q-.079,X+.014)]);j(m,T,D,re<0),j(m,T,N.slice(3).map(([B,X,q,Q])=>[te(B,q-.05,X-.006),te(B,Q+.041,X-.008),te(B,Q,X-.025)]),re<0),j(g,E,N.map(([B,X,q,Q])=>[te(B,Q+.035,X+.074),te(B,Q+.031,X-.056),te(B,Q,X-.055),te(B,Q,X+.13)]),re<0),ae(M,E,[.514,.6,we-.021],[.873,.628,we+.001],[.867,.865,we+.015],[.548,.796,we-.02]);for(let B=0;B<8;B++)g.box(b,re*(.589+.027*B),.713,we-.022,.01,.15,.012);Me(M,x,.017,[0,1.085,$-.012],[.29,1.084,$-.012],[.714,1.102,$+.028],[.88,1.149,$+.147]);for(let B of[.278,.578])v.bar(w,.017,te(B,1.161,-1.811),te(B,1.177,-1.811),14);m.box(T,re*.516,.701,$-.057,.058,.23,.099,0,0,re*.126),m.box(T,re*.851,.718,$-.057,.065,.246,.108,0,-re*.22,-re*.09),g.box(E,re*.245,.712,$-.051,.489,.166,.02);for(let B=0;B<4;B++)g.box(C,re*.249,.65+.033*B,$-.067,.391,.01,.014);Me(M,x,.024,[.713,.868,we-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{j(m,T,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([N,D])=>{let B=$+.317-D;return[te(N,.903,B+.031),te(N,.88,B),te(N,.853,B+.01),te(N,.848,B+.067)]}),re<0),g.box(E,re*.525,.985,$-.036,.395,.157,.073);for(let N of[.444,.596])g.bar(C,.067,te(N,.989,we),te(N,.989,we-.034),18),h.put(new Mt(.048,.008,5,22),16773070,re*N,.989,we-.037),h.bar(16774374,.022,te(N,.989,we-.034),te(N,.989,we-.039),12);h.box(16756524,re*.697,.984,we-.027,.025,.082,.014),Me(g,b,.024,[.133,.675,we],[.733,.7,we]);for(let N=0;N<3;N++)Me(g,C,.008,[.13,.75+N*.036,we],[.666,.75+N*.036,we])}if(d||Me(v,w,.023,[.498,.533,$+.386],[.599,.634,$-.044],[.764,.684,$-.038]),u){g.box(E,re*.558,.704,2.006,.228,.109,.065);for(let N of[.684,.715])Me(v,w,.006,[.47,N,2.041],[.646,N,2.041]);h.box(11726591,re*.558,.739,2.041,.17,.008,.007)}else if(d)for(let N of[.487,.629])g.bar(E,.069,te(N,.714,1.858),te(N,.714,2.016),24),v.bar(w,.065,te(N,.714,2.015),te(N,.714,2.035),24),g.bar(E,.052,te(N,.714,2.035),te(N,.714,2.041),24);else Me(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),Me(v,w,.088,[.558,.714,1.931],[.558,.714,2.035]),Me(g,E,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new Mt(.052,.014,6,14),16007439,re*.331,.55,1.974);for(let N of[.074,.224,.369])g.box(b,N*re,.528,1.819,.027,.133,.342,-.15);if(u){let N=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];Me(g,b,.066,...N),Me(h,16720392,.019,...N.map(([D,B,X])=>[D,B,X+.065])),Me(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let D=0;D<5;D++)Me(g,C,.015,[.084,.792+D*.063,2.014],[.603,.815+D*.063,2.014]);Me(v,x,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),Me(g,b,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(d)g.box(E,re*.566,1.081,1.93,.468,.159,.037),ae(M,E,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),Me(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),Me(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),Me(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),Me(m,T,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),Me(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(b,re*.422,1.707,.107,.052,.112,.094);else if(g.bar(E,.121,te(.63,1.075,1.83),te(.63,1.075,1.934),24),h.put(new Mt(.088,.019,6,24),16718089,re*.63,1.075,1.943),h.box(16760183,re*.63,1.074,1.947,.104,.017,.013),!f){for(let D=0;D<4;D++)g.box(C,re*.214,.809+.046*D,1.924,.419,.012,.021);Me(m,T,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(Me(g,C,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(b,re*.913,1.554,1.881,.032,.145,.21,-.095),Me(g,C,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){Me(g,C,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),Me(g,C,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let D of[.189,.784])Me(g,C,.031,[.467,1.659,D],[.467,1.795,D]);for(let D of[1.79,1.931])Me(g,b,.02,[.642,D,.061],[.642,D,.944]);for(let D of[.061,.33,.65,.944])Me(g,b,.017,[.642,1.794,D],[.642,1.932,D]);g.box(6119492,.295*re,1.977,.521,.542,.342,.664),g.box(3159597,.295*re,2.086,.521,.558,.035,.688);for(let D of[.103,.263,.423])g.box(b,D*re,1.972,.521,.04,.367,.682);for(let D of[.241,.74])g.box(b,.298*re,1.974,D,.555,.37,.038);for(let D of[.324,.63])g.box(w,.581*re,2.078,D,.017,.074,.051)}}}if(d){g.box(E,0,1.79,.108,1.198,.114,.139);for(let re=-6;re<=6;re++)v.bar(w,.042,[re*.086,1.79,.03],[re*.086,1.79,.041],10),h.bar(14809087,.033,[re*.086,1.79,.021],[re*.086,1.79,.031],10);g.box(b,0,1.256,-.86,.667,.095,.611,.127),g.box(E,0,1.308,-1.168,.59,.065,.022),m.box(x,0,1.007,1.908,.683,.267,.058),g.box(E,0,.995,1.956,.598,.164,.034);for(let re=-1;re<=1;re++)v.box(C,0,.995+re*.041,1.978,.559,.009,.009)}if(u||(g.box(b,0,1.564,1.886,1.821,.045,.202,-.1),m.box(d?x:T,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let re=l(3355444,!1,1,0);re.rotation.y=-P/2,re.position.set(0,1.004,2.028),c.add(re);for(let te of[1.79,1.931])for(let Me of[.061,.944])g.bar(b,.019,[-.649,te,Me],[.649,te,Me]);g.box(b,0,1.853,.027,1.236,.098,.059);for(let te=-10;te<=10;te++)h.box(16772286,te*.054,1.858,-.004,.041,.053,.014)}for(let[re,te]of[[g,n],[m,r],[v,t],[_,a],[h,o],[M,r]]){let Me=re.finish(te);Me.castShadow=te!==o,Me.receiveShadow=te!==o,d&&(Me.scale.y=.927),c.add(Me)}return c}var{sin:_s,cos:Tu,PI:F0,min:oS,max:Zi}=Math,Au=W,by=new Au(0,1,0);function My(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(by,n.normalize())}var N0=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function B0(i,e,t){let n=new Au,r=new Au,s=new Au,o=0,a=0,l=0,c=0,u=0,f=0,d,m=0,v=0,_=0;return(g,h)=>{if(!h&&d!==void 0)return;let M=N0[g.suspension]||N0[0],T=d===void 0||g.s<d-4||g.s>d+22;T&&(o=a=l=c=u=f=_=0,m=g.v,v=g.vy);let x=Fe(h,0,.075),y=_s(g.yaw),b=Tu(g.yaw),C=_s(g.pitch),E=Tu(g.pitch),w=_s(g.roll),S=Tu(g.roll),I=Fe((g.v-m)/Math.max(.001,x),-29,23),L=Fe((g.vy-v)/Zi(.001,x),-10,24);m=g.v,v=g.vy,d=g.s;let A=S*b-w*C*y,P=-w*C*b-S*y,k=w*E,G=-w*b-S*C*y,ee=-S*C*b+w*y,j=S*E,ye=0,$=0,le=0;for(let xe of e){let F=xe.d*.931,ue=xe.z;xe.baseX=g.x-ue*E*y,xe.baseS=g.s-ue*E*b;let de=xe.baseX+F*A+t*G,ve=xe.baseS+F*P+t*ee,_e=(Re(de+.22,ve)-Re(de-.22,ve))/.44,Pe=(Re(de,ve+.22)-Re(de,ve-.22))/.44;xe.radiusY=t/Math.sqrt(1+_e*_e+Pe*Pe),xe.baseX+=_e*xe.radiusY,xe.baseS+=Pe*xe.radiusY;let Ce=Re(de+_e*xe.radiusY,ve+Pe*xe.radiusY);xe.axisY=Zi(.55,j-_e*G-Pe*ee),xe.axisX=k-_e*A-Pe*P,xe.ground=(Ce-g.y+xe.radiusY+ue*C-F*k-t*j)/xe.axisY,xe.bump=ue<0?M.front:M.rear,xe.contact??={x:0,s:0,y:0,gap:0,load:0};let we=Fe(g.v/14,0,1)*(.019*_s(ve*.438+de*.63)+.012*_s(ve*.882-de*1.27)),He=xe.ground+we;ue<0?ye+=He*.5:$+=He*.5,le+=He*xe.d*.25}let re=Fe(1-g.air*9,0,1),Me=Fe((ye-$)*.32,-.155,.155)*re+I*.00164*re,ae=Fe(le*.8+g.steer*Fe(g.v*.003,0,.103),-.16,.16)*re,K=Fe((ye+$)*.47-L*.00275,-.071,.105)*re;!T&&g.land>_+.06&&(a-=g.land*(5.25+7*M.ride),c+=Fe(ye-$,-.3,.3)*g.land*3),_=g.land;let H=Math.max(1,Math.ceil(x*180)),se=x/H;for(let xe=0;xe<H;xe++)a+=((K-o)*M.rate-a*M.damping)*se,o+=a*se,c+=((Me-l)*205-c*(14+M.damping*.42))*se,l+=c*se,f+=((ae-u)*146-f*(10+M.damping*.39))*se,u+=f*se;let ie=-.3,fe=-.3;for(let xe of e){xe.bias=xe.d*.93*_s(u)*Tu(l)-xe.z*_s(l);let F=xe.ground-xe.bias-xe.bump;xe.z<0?ie=Zi(ie,F):fe=Zi(fe,F)}let De=Zi(ie,fe);if(o<De&&(o=Math.min(.33,De),a<0)){let xe=Fe((fe-ie)/.14,-1,1);c+=a*xe*.56/Math.abs(e[0].z),a*=.62*Math.abs(xe)-.13}i.position.y=o+M.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let xe of e){let{w:F,d:ue,z:de,lower:ve,upper:_e,spring:Pe,sleeve:Ce,blade:we}=xe,He=o+xe.bias,Ye=Fe(xe.ground-He,-M.drop,xe.bump)-M.ride,V=Math.sqrt(Zi(.18,.682**2+.068**2-(Ye-.068)**2)),U=ue*(V-.682)*xe.axisX/xe.axisY,R=Fe(xe.ground-He-U,-M.drop,xe.bump);T&&(xe.stroke=R,xe.rate=0,xe.spin=0);let N=xe.stroke;for(let pe=0;pe<H;pe++)if(xe.rate+=((-M.drop-xe.stroke)*404-xe.rate*M.shock)*se,xe.stroke+=se*xe.rate,xe.stroke<=R){xe.stroke=R,xe.rate=Fe((R-N)/Zi(.001,x),-3,0);break}let D=xe.stroke-M.ride,B=ue*(.931+Math.sqrt(Zi(.18,.682**2+.068**2-(D-.068)**2))-.682),X=t+He+xe.stroke,q=xe.contact;q.x=xe.baseX+B*A+X*G,q.s=xe.baseS+B*P+X*ee,q.y=Re(q.x,q.s),q.gap=Zi(0,g.y+B*k+X*j-de*C-xe.radiusY-q.y);let Q=(xe.stroke-N)/Zi(.001,x),O=1+xe.stroke*2.6+Q*.124;q.load=Fe(O,.03,2.15)*Fe(1-q.gap/.018,0,1),xe.spin=(xe.spin-ue*g.v*x/t)%(2*F0),F.position.set(B,X,de),F.rotation.set(xe.spin,(ue<0?F0:0)+(de<0?-g.steer*.37:0),ue*D*.196,"ZYX");let Y=(pe,ne,Te,J,Le,Se,Ie,Ee=!1)=>{n.set(ue*ne,Te,J).applyMatrix4(i.matrix),r.set(B-ue*Le,X+Se,de+Ie),My(pe,n,r,s,Ee)};Y(ve,.159,.462,de,.09,-.054,0),Y(_e,.291,.646,de,.128,.083,0),we&&Y(we,.555,.497,.417,.119,-.066,.048);let Z=de<0?-1:1,he=de<0?1.043:1.167;Y(Pe,.596,he,de+Z*.136,.194,-.036,Z*.114),Y(Ce,.596,he,de+Z*.136,.194,-.036,Z*.114,!0)}}}function Bo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new et,c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let m in f.attributes){if(!n.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+m+'" attribute exists among all geometries, or in none of them.'),null;s[m]===void 0&&(s[m]=[]),s[m].push(f.attributes[m]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let m in f.morphAttributes){if(!r.has(m))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[m]===void 0&&(o[m]=[]),o[m].push(f.morphAttributes[m])}if(e){let m;if(t)m=f.index.count;else if(f.attributes.position!==void 0)m=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,m,u),c+=m}}if(t){let u=0,f=[];for(let d=0;d<i.length;++d){let m=i[d].index;for(let v=0;v<m.count;++v)f.push(m.getX(v)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=O0(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let m=[];for(let _=0;_<o[u].length;++_)m.push(o[u][_][d]);let v=O0(m);if(!v)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(v)}}return l}function O0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new nt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,m=u.count;d<m;d++)for(let v=0;v<t;v++){let _=u.getComponent(d,v);a.setComponent(d+f,v,_)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var st=2106155,Ut=1053979,Ja=10266030,zr=16774607,kr=W,Ka=new ht({vertexColors:!0,roughness:.58,metalness:.13}),Eu=new _t({vertexColors:!0});function kt(){let i=[];function e(s,o,a,l,c,u=0,f=0,d=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(d),s.translate(a,l,c);let m=new Ge(o),v=new Float32Array(s.attributes.position.count*3);for(let _=0;_<v.length;_+=3)m.toArray(v,_);s.setAttribute("color",new nt(v,3)),i.push(s)}function t(s,o,a,l,c,u,f,...d){e(new ln(c,u,f),s,o,a,l,...d)}function n(s,o,a,l,c=7,u=o){let f=new kr(...l).sub(new kr(...a));e(new Wi(u,o,f.length(),c),s,...a.map((d,m)=>(d+l[m])/2),new Zt().setFromUnitVectors(new kr(0,1,0),f.normalize()))}function r(s=Ka){let o=new tt(Bo(i),s);return o.castShadow=s===Ka,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Rh=new Map,Ih=new Map,V0=["07","21","46","13","88"],Ji=new ht({vertexColors:!0,metalness:.72,roughness:.243}),G0=new ht({vertexColors:!0,side:mt,roughness:.208,metalness:.28}),Fh=new ht({vertexColors:!0,roughness:.94});var rn=2369322,We=4933961,zo=1184535,Ft=12105391,{PI:ft,sin:Nt,cos:dn}=Math,Oo={value:null};function Sy(i){if(Oo.value&&(!i||Oo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Cu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=Vi,n.colorSpace=Pi,Oo.value?.dispose(),Oo.value=n}function ko(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Ji.onBeforeCompile=i=>ko(i,".95");function ja(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=Oo,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===G0||i===Ji||i===Ka)&&ko(n,(i===Ka?".39":i===Ji?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Nh=ja(Ka,.76),H0=ja(Ji,.58),W0=ja(G0,.69),wy=ja(Ji,.93),$a=ja(new ht({vertexColors:!0,side:mt,metalness:.83,roughness:.187}),.24),Ty=$a.onBeforeCompile;$a.onBeforeCompile=i=>{Ty(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Uh=new ht({vertexColors:!0,metalness:.21,roughness:.24});Uh.onBeforeCompile=i=>{ko(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function bs(i,e,t){let n=e.finish(t);return n.castShadow=t!==Eu,i.add(n),n}function ut(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new et;r.setAttribute("position",new Ze(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Cu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new fn(n);return r.colorSpace=yt,r.anisotropy=4,r}function z0(i,e,t,n,r,s,o,a=0,l=0){let c=new tt(new zt(s,o),new ht({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>ko(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Ay(i,e){let t="#"+e.toString(16).padStart(6,"0");return Cu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,d,m,v,_,g=_)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,d),n.lineTo(f+m,d-v),n.lineTo(f+m+g,d-v),n.lineTo(f+_,d),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(V0[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText($r[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*ft),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*ft),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,d=a()*s;n.beginPath(),n.moveTo(f,d),n.lineTo(f+a()**4*133,d-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Ph,X0=Fh.clone();X0.onBeforeCompile=i=>{Ph||(Ph=Cu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(ft)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(ft/36)})),i.uniforms.tireArtwork={value:Ph},i.uniforms.raidWearMap=Oo,i.vertexShader=`varying vec3 vTire;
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
 `)};function Ey(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(_,g)=>i.put(new Ci(g.map(([h,M])=>new Ne(M,h)),o),_,0,0,0,0,0,-ft/2),f=(_,g,h,M,T=0,x=0,y=8)=>{let b=x*dn(T),C=x*Nt(T);i.bar(_,g,[h,b,C],[M,b,C],y)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let d=e?5:t?12:8,m=e?12302512:t?11118498:1579292,v=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let _=0;_<d;_++){let g=_*ft*2/d,h=dn(g),M=Nt(g),T=(x,y,b)=>[y,x*h-b*M,x*M+b*h];for(let x=1;x<v.length;x++){let[y,b,C]=v[x-1],[E,w,S]=v[x];if(ut(i,m,T(y,b,-C),T(E,w,-S),T(E,w,S),T(y,b,C)),!!n)for(let I of[-1,1]){let L=[T(y,b,C*I),T(E,w,S*I),T(E,w-.008,(S+.006)*I),T(y,b-.008,(C+.006)*I)],A=[L[3],L[2],T(E,w-.039,S*I),T(y,b-.039,C*I)];ut(i,e?a:t?13420997:l,...I>0?L:L.reverse()),ut(i,l,...I>0?A:A.reverse())}}n&&e&&ut(i,l,T(.094,.114,-.005),T(.18,.146,-.004),T(.219,.147,0),T(.18,.146,.004),T(.094,.114,.005))}if(f(m,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let _=e?5:6;for(let g=0;g<_;g++){let h=(g+.5)*2*ft/_;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let g=0;g<24;g++){let h=g*ft/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!e)for(let _=0;_<(n?24:12);_++){let g=_*2*ft/(n?24:12);f(l,.008,.151,.156,g,.19,6),n&&f(a,.0055,.156,.161,g,.19,6)}}function Bh(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Rh.has(o))return Rh.get(o).clone();let a=new Pt,l=kt(),c=kt(),u=kt(),f=r?.244:.196,d=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Ci(d.map(y=>new Ne(...y)),e?48:24),2697001,0,0,0,0,0,-ft/2);let m=(y,b,C)=>{let E=[],w=y.length;for(let A of[0,1])for(let[P,k]of y){let G=A?.87:1.04;P=b+(P-b)*G,k=C+(k-C)*G;let ee=.448-.86*Math.max(0,Math.abs(P)-.027)**2-5*Math.max(0,P-.109)**2-.041*(1-A);E.push(P,ee*dn(k/.44),ee*Nt(k/.44))}let S=new et,I=[];for(let A=0;A<w;A++){let P=(A+1)%w;I.push(A,P,w+P,A,w+P,w+A),A>1&&I.push(w,w+A-1,w+A)}S.setAttribute("position",new Ze(E,3)),S.setIndex(I);let L=S.toNonIndexed();return L.computeVertexNormals(),L},v=m(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),_=m(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=m([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let y=0;y<h;y++){let b=y*2*ft/h;for(let C of[-1,1]){let E=b+(C===1?0:ft/h),w=(S,I,L)=>{let A=new Zt().setFromEuler(new wn(L,C<0?ft:0,0));u.put(S.clone(),I,0,0,0,A)};w(v,y%4===1?5260859:4340791,E),w(_,4209462,E+.058*C),e&&!(y%2)&&w(g,3617325,E-.035*C),(e||!(y%3))&&u.box(3552047,.153*C,.362*dn(E),.362*Nt(E),.018,t===1?.092:.068,t===1?.046:.032,E)}}if(t)Ey(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new Mt(.161,.009,6,36),1578777,.122,0,0,0,ft/2),c.put(new Mt(.183,.013,6,36),3486258,.138,0,0,0,ft/2),c.put(new Mt(.202,.006,6,44),Ft,.152,0,0,0,ft/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(zo,.094,[.096,0,0],[.125,0,0],16),c.bar(Ft,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let b=y*ft/5;if(c.box(4472376,.124,.13*dn(b),.13*Nt(b),.043,.134,.033,b),!!e){c.box(10062969,.147,.12*dn(b),.12*Nt(b),.007,.111,.009,b),c.bar(zo,.01,[.097,.121*dn(b+.29),.121*Nt(b+.29)],[.102,.121*dn(b+.29),.121*Nt(b+.29)],7);for(let C of[0,.5]){let E=b+C*ft/5;c.bar(14931911,.007,[.151,.196*dn(E),.196*Nt(E)],[.164,.196*dn(E),.196*Nt(E)],5)}}}if(c.put(new Mt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,ft/2),e){l.put(new Mt(.26,.006,4,36),6641740,.149,0,0,0,ft/2),l.put(new Mt(.32,.005,4,36),5984840,.155,0,0,0,ft/2);for(let y=0;y<6;y++){let b=y*ft/3;c.bar(14538185,.011,[.126,.071*dn(b),.071*Nt(b)],[.151,.071*dn(b),.071*Nt(b)],6)}}}let M=bs(a,l,X0),T=u.finish(Fh),x=M.geometry;return M.geometry=Bo([x,T.geometry]),x.dispose(),T.geometry.dispose(),bs(a,c,Ji),Rh.set(o,a),a.clone()}function k0(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[v,_,g,h,M,T]of u){let x=(S,I)=>[S*r,I,v],y=l?(v-.574)/1.153:-v-.753,b=(S,I)=>x(h+(_-h)*S,M+(g-M)*S+I),C=.27+.32*y,E=.11-.083*y,w=[x(h,M),b(C-E,.023),b(C,.028),b(C+.036,.033),b(.721,.033),x(_-.044,g+.008),x(_-.016,g-.006),x(_+.002,g-.033),x(_+.006,T+.036),x(_+.003,T),x(_-.036,T-.012),x(h-.015,T-.014)];if(f){let S=[s,st,o===2?We:16378313,s,s,s,s,rn,Ut,st,Ut,st];for(let I=0;I<w.length;I++){let L=(I+1)%w.length;ut(i,S[I],f[I],w[I],w[L],f[L])}e.bar(We,.011,f[9],w[9],6),e.bar(o===2?Ft:16444624,.005,f[7],w[7],5),(l||y<.87)&&e.bar(We,.007,f[4],w[4],6)}else ut(i,rn,...w);if(e.bar(Ft,.01,x(_-.006,T+.032),x(_+.012,T+.032),6),y>.16&&y<.94){let[S,I,L]=w[4];e.bar(zo,.016,[S,I-.004,L],[S,I+.003,L],9),e.bar(Ft,.009,[S,I+.002,L],[S,I+.009,L],6)}f=w}if(ut(i,s,...f),!l){ut(i,Ut,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let d=1.754;ut(i,st,[r*.462,1.209,d],[r*.77,1.253,d],[r*.961,1.231,d],[r*.922,1.092,d],[r*.682,1.029,d],[r*.46,1.107,d]),t.box(Ut,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let m=(v,_,g,h,M=.014,T=16720138)=>n.bar(T,M,[v*r,_,d+.01],[g*r,h,d+.01],7);if(m(.542,1.169,.898,1.202,.019),m(.898,1.202,.881,1.129,.018),a)m(.881,1.128,.716,1.077);else for(let v=0;v<4;v++)m(.65+.054*v,1.106+.005*v,.69+.054*v,1.11+.005*v,.011);for(let v=0;v<9;v++)n.box(16756096,r*(.566+.038*v),1.171+.00355*v,d+.03,.028,.009,.006,0,0,r*.096);m(.929,1.203,.912,1.149,.009,16747560),e.bar(We,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(We,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function q0(i){if(Ih.has(i))return Ih.get(i).clone();let e=new Pt,t=kt(),n=kt(),r=kt(),s=kt(),o=i===2?15857147:$r[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,d=a?.774:.752,m=Ay(i,o);t.box(Ut,0,.56,-.127,1.13,.25,2.64),t.box(We,0,.424,-.12,.94,.04,2.74),t.box(rn,0,.823,.14,1.39,.446,1.53),t.box(st,0,.965,-.713,1.32,.22,.39),t.box(zo,0,.837,.985,.891,.498,.83),t.bar(We,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(We,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(We,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(We,0,.579,1.447,.53,.367,.43),t.box(zo,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let x of[-1,1]){let y=x*d,b=x*c;k0(r,n,t,s,x,o,i,a,!1),i!==2&&k0(r,n,t,s,x,o,i,a,!0),ut(r,9998985,[0,.391,-1.327],[x*.46,.409,-1.344],[x*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Ft,.014,[x*.371,.618,-1.882],[0,.618,-1.908],8);for(let A=0;A<3;A++){let P=x*(.056+.112*A);n.bar(We,.014,[P,.597,-1.85],[P,.59,-1.871],6),n.bar(Ja,.01,[P,.59,-1.87],[P,.582,-1.879],6),t.bar(Ut,.02,[P,.568,-1.785],[P,.506,-1.642],7)}for(let A=0;A<7;A++)n.box(7829881,x*(.021+A*.045),.798,-1.794,.008,.226,.008);ut(r,We,[0,.384,1.351],[x*.384,.414,1.26],[x*.273,.521,1.796],[0,.508,1.808]),ut(r,rn,[0,.508,1.808],[x*.273,.521,1.796],[x*.406,.641,1.776],[0,.692,1.796]),ut(r,8682608,[0,.478,1.811],[x*.243,.497,1.81],[x*.34,.588,1.828],[0,.591,1.836]);for(let A=0;A<3;A++){let P=x*(.047+A*.081);n.bar(Ut,.024,[P,.541,1.811],[P,.548,1.832],8),n.bar(14538690,.012,[P,.541,1.832],[P,.545,1.838],6)}n.bar(We,.033,[x*.396,.61,1.843],[x*.58,.785,1.716],10),n.bar(We,.033,[x*.578,.782,1.72],[x*.578,.877,1.407],10),t.box(zo,x*.217,.601,1.85,.089,.097,.072),n.bar(Ft,.019,[x*.157,.604,1.895],[x*.281,.604,1.895],8),t.put(new Mt(.054,.013,6,16),i===2?15832074:14233612,x*.219,.551,1.892,.111);for(let A=0;A<3;A++)t.box(Ut,.111*x,.677+.021*A,1.809,.195,.012,.023);n.bar(We,.034,[.799*x,.502,-.714],[.799*x,.502,.718],8);for(let A of[-.737,.737])n.bar(We,.031,[.802*x,.503,A],[.613*x,.527,A*1.103],8);t.bar(st,.045,[y*.77,.52,-.882],[y,.53,.869]),t.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),t.bar(st,.035,[y,1.09,-.957],[b,l,u]),t.bar(st,.033,[b,l,u],[b,l,f]),t.bar(st,.035,[b,l,f],[y,.78,.76]),t.bar(st,.032,[b,l,f],[y*.84,1.11,1.415]),t.bar(st,.026,[b,l,f],[-b,1.017,.582]),t.bar(st,.021,[y,1.017,-.76],[y,1.15,.602]),t.bar(st,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),ut(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),ut(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),ut(r,st,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),ut(r,rn,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),z0(e,m,y+x*.004,.876,-.029,1.129,.469,x*ft/2);for(let A=0;A<4;A++)n.bar(Ja,.012,[y,.623,A*.335-.58],[y+x*.018,.623,A*.335-.58],6);let C=(A,P)=>{let k=c+(d-c)*P,G=u+(f-u)*A;return[k*x,l-.006-(l-1.071-A*.123)*P,G+(A*.732+(1-A)*-.915-G)*P]};for(let A=1;A<8;A++)t.bar(2500136,.01,C(A/8,0),C(A/8,1),5);for(let A=1;A<5;A++)t.bar(2434087,.011,C(0,A/5),C(1,A/5),5);t.bar(st,.025,[y,1.204,.713],[y*.896,l-.018,f]),t.bar(st,.032,[y,1.07,-.92],[y,1.084,-.756]),t.bar(st,.023,[y*.862,.869,1.152],[y,1.193,.591]),ut(r,rn,[y,.673,.561],[x*.795,1.22,.691],[x*.886,1.18,.928],[x*.807,.94,.861]);for(let A=0;A<4;A++)n.bar(We,.015,[x*(.776+A*.006),.919+A*.065,.638],[x*(.812+A*.021),.983+A*.065,.841],5);let E=a?.882:1.002;ut(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,E+.036,-1.72],[0,E,-1.79]),ut(r,o,[y*.85,1.152,-.898],[y*.91,E+.036,-1.72],[.594*x,E+.055,-1.709],[.595*x,1.17,-.911]),ut(r,st,[0,1.124,-.903],[x*.235,1.143,-.9],[x*.163,E+.033,-1.71],[0,E+.022,-1.8]),ut(r,st,[y*.91,E+.036,-1.72],[0,E,-1.79],[0,E-.158,-1.783],[y*.91,E-.121,-1.741]),t.bar(st,.023,[0,1.103,-.909],[y,1.132,-.9]),ut(r,rn,[y*.845,1.152,-.898],[x,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),ut(r,rn,[y*.92,E+.036,-1.72],[x*.36,E,-1.795],[x*.31,.658,-1.789],[x*.685,.867,-1.747]);let w=(A,P)=>[A*x,E+P,-1.855+.095*A];ut(r,Ut,w(.368,-.046),w(.81,.069),w(.761,-.038),w(.484,-.154)),n.bar(We,.015,w(.368,-.046),w(.81,.069),7),t.box(Ut,.591*x,E-.043,-1.729,.39,.124,.113,0,.109*x,.27*x),n.bar(We,.018,[.396*x,E-.139,-1.825],[.793*x,E-.037,-1.786],9);for(let A=0;A<3;A++){let P=.555+A*.084;t.bar(6314326,.03,[x*P,E-.073+A*.022,-1.764],[x*P,E-.073+A*.022,-1.803+.009*A],10),s.bar(16774874,.019,[x*P,E-.072+A*.022,-1.803+.009*A],[x*P,E-.072+A*.022,-1.812+.009*A],9)}let S=Math.atan((1.113-E)/.896),I=(A,P,k)=>[x*A,1.112-(1.113-E)*P+k,-.896-.894*P];t.bar(We,.014,I(.572,.03,.042),I(.591,.936,.037),7);for(let A of[.13,.802])n.bar(Ft,.028,I(.498,A,.027),I(.498,A,.037),12),t.bar(Ut,.017,I(.498,A,.036),I(.498,A,.042),10);t.box(st,...I(.372,.456,.025),.184,.029,.319,-S);for(let A=0;A<5;A++)n.box(We,...I(.372,.323+.066*A,.048),.16,.012,.041,-S-.358);if(s.bar(zr,.011,w(.41,-.05),w(.758,.04),7),s.bar(zr,.009,w(.759,.04),w(.724,-.027),7),s.bar(zr,.009,w(.424,-.056),w(.489,-.124),7),ut(r,st,I(.537,.1,.057),I(.554,.83,.055),I(.272,.96,.045)),ut(r,zr,I(.497,.742,.057),I(.527,.794,.058),I(.281,.96,.047)),t.bar(We,.037,[x*.529,.636,-1.816],[x*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?zr:We,.043,[x*.62,.59,-1.79],[x*.44,.93,-1.95],9),n.bar(i===2?zr:We,.043,[x*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Mt(.054,.014,6,13),15216141,x*.271,.59,-1.91,-.12)),i===1)for(let A=0;A<5;A++){let P=.425+.077*A;n.bar(We,.014,[x*P,E-.186+.027*A,-1.846],[x*(P+.05),E+.012+.026*A,-1.838],5)}i===3&&(ut(r,16775391,[x*.04,1.138,-.903],[x*.17,1.153,-.9],[x*.129,E+.049,-1.71],[x*.033,E+.034,-1.791]),n.bar(Ft,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),t.bar(Ut,.021,[0,1.148,-.913],[d*x,1.148,-.913]),n.bar(We,.012,[x*.54,1.15,-.938],[x*.33,1.224,-.887]),t.bar(Ut,.013,[x*.063,1.172,-.915],[x*.64,1.273,-.845],6),t.bar(st,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),t.box(Ut,y*1.226,1.292,-.71,.161,.106,.09,0,-x*.214),n.box(Ja,y*1.226,1.292,-.661,.125,.08,.01,0,-x*.214),t.box(1448734,.361*x,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*x,1.32,.384,.272,.456,.025,-.15),t.box(st,.365*x,1.131,.047,.42,.423,.311),t.put(new jt(.166,16,12),x>0?We:rn,.345*x,1.407,.031),t.put(new jt(.168,16,3,0,ft*2,.89,.184),o,.345*x,1.407,.031),n.put(new jt(.169,16,3,0,ft*2,1.87,.087),Ft,.345*x,1.407,.031),t.box(rn,.345*x,1.329,-.088,.179,.067,.114,.14),n.put(new jt(.17,16,5,-.16,ft+.32,1.12,.67),2699835,.345*x,1.407,.031,0,ft,0);for(let A of[-1,1])t.bar(A===1?o:rn,.048,[x*.347+A*.16,1.274,.017],[x*.347+A*.137,1.141,-.382]);let L=new jn([new kr(x*.321,.773,1.633),new kr(x*.539,.811,1.691),new kr(x*.62,1.16,1.412),new kr(x*.568,1.321,1.104)]);t.put(new Ur(L,14,.017,5,!1),2632493,0,0,0);for(let A=0;A<3;A++){let P=L.getPoint(A*.27+.24),k=L.getTangent(A*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,P.clone().sub(k).toArray(),P.clone().add(k).toArray(),6)}t.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let A of[-.64,.59]){n.box(We,y+x*.008,.813,A,.032,.171,.073);for(let P of[.762,.867])n.bar(Ft,.011,[y,P,A],[y+.029*x,P,A],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*x,1.121,.568],14),t.bar(1645596,.043,[y+.016*x,1.121,.568],[y+.022*x,1.121,.568],12),n.box(8750212,y+.026*x,1.121,.568,.018,.013,.058);for(let A=0;A<6;A++){let P=A*.052;n.bar(A%2?11707281:7362629,.083,[x*(.336+P*.1),.87+P*.155,1.445+P],[x*(.338+P*.1),.873+P*.155,1.464+P],12)}for(let A=0;A<4;A++){let P=A*ft/2+.785;n.bar(15720647,.007,[x*.375+.078*dn(P),.931+.077*Nt(P),1.856],[x*.377+.078*dn(P),.934+.077*Nt(P),1.883],5)}n.bar(We,.061,[x*.414,.497,.417],[x*.62,.497,.417],10),n.bar(Ft,.024,[x*.616,.497,.417],[x*.65,.497,.417],6);for(let A of[-1,1]){let P=A*(a?1.37:1.327),k=P+A*.136,G=A<0?1.043:1.167;t.bar(st,.053,[x*.424,.666,P],[x*.538,G,k],8),n.bar(We,.036,[x*.53,G,k],[x*.675,G,k],9),n.bar(Ft,.022,[x*.676,G,k],[x*.703,G,k],6);for(let ee of[-1,1])n.bar(We,.041,[x*.177,.462,P+.173*ee],[x*.378,.685,P+.174*ee],7)}n.bar(12956826,.046,[x*.563,.907,1.146],[x*.555,1.403,1.083],10);for(let A of[.965,1.35])t.box(st,.558*x,A,1.114,.122,.04,.13);t.bar(2697516,.03,[x*.53,.636,1.592],[x*.48,1.192,1.799]),t.bar(2697516,.03,[x*.421,1.162,1.807],[x*.413,1.36,1.04]),t.bar(st,.026,[x*.45,1.156,1.397],[x*.48,1.155,1.79]),n.bar(We,.03,[x*.223,.587,1.708],[x*.46,1.18,1.831]),n.bar(10718064,.079,[x*.327,.855,1.358],[x*.377,.934,1.862],14),n.bar(Ja,.084,[x*.372,.929,1.826],[x*.377,.935,1.874],14),n.put(new Mt(.078,.01,7,22),13351330,.377*x,.936,1.877,-.143,.077*x),t.bar(197638,.07,[x*.376,.935,1.871],[x*.378,.937,1.88],22)}let v=kt();ut(v,7574687,[-d,1.135,-.928],[d,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let _=v.finish(new ht({vertexColors:!0,side:mt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));_.material.forceSinglePass=!0,_.material.onBeforeCompile=x=>{ko(x,"3.8"),x.fragmentShader=x.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(_),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(Ut,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Mt(.156,.017,7,24),We,-.356,1.184,-.39,-.395),t.bar(We,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(rn,0,1.203,-.715,1.323,.127,.163,-.247);for(let x of[-1,1])t.bar(11352092,.026,[x*.327,1.338,.349],[x*.327,1.105,.577]),t.box(o,x*.259,.668,-1.877,.103,.037,.062),t.box(st,x*.259,.661,-1.902,.047,.022,.031);t.box(Ut,0,.796,-1.724,.756,.304,.126);for(let x=0;x<5;x++)n.box(We,0,.695+.052*x,-1.795,.671,.016,.022);t.bar(st,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(st,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(st,.035,[-c,l,u],[c,l,u]),t.bar(st,.032,[-c,l,f],[c,l,f]),t.bar(st,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(st,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let x of[-1,1]){n.put(new Mt(.179,.012,5,22),8880765,x*.245,1.365,.812);for(let y=0;y<8;y++){let b=y*ft/4;t.box(We,x*.245+.105*dn(b),1.365+.105*Nt(b),.801,.131,.052,.023,0,0,b+.29)}n.bar(2960946,.05,[x*.245,1.365,.81],[x*.245,1.365,.837],9)}t.box(rn,0,1.362,.659,1.012,.556,.192,.104);for(let x=-8;x<=8;x++)n.box(We,x*.057,1.356,.77,.01,.478,.018,.104);for(let x=-4;x<=4;x++)t.box(Ut,0,1.36+.051*x,.784+.005*x,.956,.018,.014);t.box(st,0,l-.115,.701,1.285,.102,.061);for(let x of[-1,1])t.bar(st,.026,[c*x,l,f],[.593*x,l-.106,.701]),n.bar(We,.016,[c*x,l,f],[.591*x,l-.233,.692]);t.box(rn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let x=-8;x<=8;x++)n.box(We,.065*x,l-.043,.715,.049,.014,.026);if(i===2&&t.box(st,0,l-.209,.711,1.129,.128,.036),a)for(let x of[-1,1])s.box(16719893,.489*x,l-.11,.737,.214,.065,.021),s.box(16759393,.283*x,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let x=-9;x<=9;x++)s.box(16747888,x*.059,l-.121,.752,.042,.017,.009)}let g=Bh(o),h=a?.521:.239,M=a?1.51:1.659;g.rotation.set(h,0,ft/2),g.position.set(0,1.363,M),e.add(g);for(let x of[-1,1]){let y=i===0?14907172:i===2?15247927:o,b=(w,S,I)=>[w*x,1.363+S*dn(h)-I*Nt(h),M+S*Nt(h)+I*dn(h)],C=[x*.188,1.197,M-.464];for(let w of[b(.185,.118,-.422),b(.185,.168,-.352),b(.185,.168,.351),b(.185,.089,.414),b(.185,-.106,.415),[.185*x,.956,1.806]]){let[S,I,L]=C,[A,P,k]=w;n.box(y,S,(I+P)*.5,(L+k)*.5,.053,.012,Math.hypot(P-I,k-L)+.005,Math.atan2(I-P,k-L)),t.box(2631204,S+x*.013,(I+P)*.5,(L+k)*.5,.006,.014,Math.hypot(P-I,k-L)+.005,Math.atan2(I-P,k-L)),C=w}let E=b(.183,.183,.221);n.box(We,...E,.077,.028,.097,h);for(let w of[.179,.255])n.box(Ft,...b(.183,.208,w),.087,.015,.019,h);n.box(14140075,...b(.183,.215,.217),.036,.015,.057,h),n.bar(We,.026,[.277*x,1.151,M-.217],[.277*x,1.171,M+.221],8),n.bar(We,.022,[.277*x,1.171,M+.221],[x*.144,.942,1.791],8)}let T=Cu(512,214,(x,y,b)=>{x.fillStyle="#191c1c",x.fillRect(0,0,y,b),x.fillStyle="#f7f1dc",x.font="italic 1000 195px sans-serif",x.textAlign="center",x.fillText("T"+V0[i],y/2,178,459);let C=x.createLinearGradient(0,37,0,b);C.addColorStop(0,"#9b6b3e00"),C.addColorStop(1,"#8e5831ac"),x.fillStyle=C,x.fillRect(0,0,y,b),x.fillStyle="#dfab6c80";let E=191;for(let w=0;w<1985;w++)E=E*16807%2147483647,x.fillRect(E%y,b-(E%186)**2/187,1+w%4,2);for(let w of[17,y-17])for(let S of[17,b-17])x.fillStyle="#b8b1a7",x.beginPath(),x.arc(w,S,8,0,2*ft),x.fill()});t.box(st,0,.853,1.787,.495,.223,.085),z0(e,T,0,.857,1.834,.472,.197),t.box(Ut,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let x of[-1,1]){let y=[x*(c+.016),l+.049,u-.074],b=[x*(c+.016),l+.049,f+.074],C=[x*(c+.045),l+.011,u-.068],E=[x*(c+.045),l+.011,f+.068];ut(r,o,y,b,E,C),n.bar(We,.01,C,E,7);for(let w=0;w<4;w++){let S=u+w*(f-u)/3;n.bar(Ft,.01,[x*(c-.014),l+.049,S],[x*(c-.014),l+.055,S],6)}}for(let x of[-1,1])t.box(rn,x*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,x*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),ut(r,st,[x*.41,l+.053,.453],[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[x*.385,l+.054,-.341]),ut(r,We,[x*.29,l+.154,.518],[x*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(Ut,x*.49,l-.141,.71,.262,.153,.044);t.box(Ut,0,l+.064,.161,.58,.083,.744),t.box(Ut,0,l+.084,.557,.536,.098,.078);for(let x=0;x<4;x++)n.box(We,0,l+.061+x*.023,.598,.506,.011,.023,.412);t.box(st,0,l+.104,-.285,.492,.07,.157);for(let x of[-1,1]){n.bar(We,.043,[x*.122,l+.124,.038],[x*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(Ft,.048,[x*.122,l+.124,y],[x*.122,l+.124,y+.031],8);t.bar(Ut,.033,[x*.122,l+.124,-.635],[x*.122,l+.124,-.641],8)}t.box(Ut,0,l-.042,u-.114,1.083,.123,.127),n.bar(We,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let x=0;x<6;x++){let y=(x-2.5)*.176;n.box(We,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let b=-1;b<=1;b++)s.box(i===0?16770197:zr,y+b*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(Ut,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let b=0;b<4;b++){let C=(b-1.5)*.268;t.bar(Ut,.131,[C,l+.149,u+.048],[C,l+.149,u-.128],16),n.bar(zr,.129,[C,l+.149,u-.129],[C,l+.149,u-.148],16),s.bar(16772036,.108,[C,l+.149,u-.148],[C,l+.149,u-.157],16)}let x=kt(),y=15199730;for(let b of[-1,1]){ut(x,y,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.965,1.22,1.667],[b*.752,1.34,1.601],[b*.481,1.315,1.63]),ut(x,12306386,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.811,1.38,.796],[b*.693,1.43,1.01],[b*.752,1.34,1.601]),ut(x,y,[b*.965,1.22,1.667],[b*.988,1.258,1.095],[b*.823,1.147,.826],[b*.9,1.081,1.533],[b*.882,1.075,1.718]),ut(x,Ft,[b*.477,1.165,1.761],[b*.882,1.075,1.718],[b*.763,1.022,1.65],[b*.524,1.047,1.691]),t.box(Ut,b*.699,1.216,1.748,.353,.115,.053,0,0,-b*.103),s.box(12000013,b*.699,1.216,1.778,.32,.062,.025,0,0,-b*.103);for(let C=-3;C<=3;C++){let E=.699+.043*C;s.box(16738120,b*E,1.216-.0044*C,1.795,.033,.037,.011,0,0,-b*.103)}for(let C of[1.078,1.337,1.587])n.bar(We,.012,[b*.937,1.196,C],[b*.991,1.196,C],6);x.bar(y,.035,[b*.476,1.16,1.787],[b*.33,.641,1.798],10),x.bar(y,.037,[b*.332,.628,1.811],[b*.493,.717,1.794],10),x.bar(y,.033,[b*.49,.714,1.793],[b*.78,1.112,1.717],10),x.bar(y,.028,[b*.684,l-.083,.71],[b*.541,1.297,1.561],10),x.bar(y,.034,[b*.692,l+.024,u],[b*.66,l+.036,f+.11],10),t.box(16757248,b*.244,.579,1.845,.083,.134,.037);for(let C of[-1,1])x.bar(y,.021,[b*.809,.561,C*.698],[b*.798,1.071,C*.718],8)}x.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),x.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),x.box(y,0,l+.018,.649,1.379,.061,.161),bs(e,x,$a)}if(i===4){for(let x of[-1,1])n.bar(We,.026,[x*.554,1.212,1.131],[x*.643,1.899,1.533],8),n.bar(We,.021,[x*.552,1.302,1.582],[x*.643,1.887,1.533],7),t.box(rn,x*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,x*.974,1.944,1.571,.031,.029,.298,-.176);t.box(rn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return bs(e,t,Nh),bs(e,n,H0),bs(e,r,i===2?$a:W0),bs(e,s,Eu),Ih.set(i,e),e.clone()}var Dh=new Map;function Cy(i,e){let t=i+(e?16777216:0);if(Dh.has(t))return Dh.get(t);let n=kt(),r=kt(),s=kt(),o=kt(),a=kt(),l=[],c=e?144:72,u=9;for(let v=0;v<=c;v++){let _=v/c,g=_+.036*Nt(_*ft)-.012*Nt(2*ft*_),h=_*u*2*ft;l.push(new kr(.069*dn(h),.117+.737*g,.069*Nt(h)))}let f=new Ge(i).multiplyScalar(1.47);n.put(new Ur(new jn(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let v of[.075,.846])n.bar(2631722,.088,[0,v,0],[0,v+.047,0],10),n.bar(16768170,.089,[0,v+.015,0],[0,v+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let v of[.059,.274,.321])a.bar(3882049,.055,[0,v,0],[0,v+.019,0],10);a.bar(Ft,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let d=(v,_,g,h)=>a.bar(h,g,[.12,v,0],[.12,v+_,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),d(.038,.293,.038,f),d(.072,.036,.041,rn),d(.131,.124,.0395,15984335),d(.173,.019,.041,Ft),d(.292,.034,.042,rn),d(.331,.014,.031,Ft),d(.345,.021,.015,i),a.bar(Ft,.014,[0,.033,0],[.12,.033,0],8);for(let v of[-1,1])r.bar(8618627,.036,[0,0,v*.184],[0,1,0],7),r.bar(Ft,.039,[0,0,v*.184],[0,.135,v*.159],7),s.bar(10197134,.027,[0,0,v*.156],[0,1,0],7),s.bar(f,.034,[0,.72,v*.044],[0,.91,v*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let v=0;v<5;v++)r.bar(2630954,.069,[0,.515+v*.061,0],[0,.569+v*.061,0],8,.045);r.bar(Ft,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(We,.042,[0,.84,-.128],[0,.84,.128],8);for(let v of[-1,1])r.bar(Ft,.026,[0,.84,.115*v],[0,.975,.012*v],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Ft,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(We,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let v of[-1,1])o.box(f,.036*v,.59,0,.004,.46,.036);for(let v of[-1,1])o.box(8815225,0,.502,.052*v,.093,.876,.014);for(let v of[.045,.944])o.bar(We,.064,[-.056,v,0],[.056,v,0],8);let m=[r.finish(Ji),s.finish(Ji),n.finish(Uh),a.finish(Uh),o.finish(H0)];for(let v of m)v.castShadow=!0;return Dh.set(t,m),m}function Ry(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Wi(.282,.282,2.52,16).rotateX(ft/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new nt(f,1)),u}),o=Bo(s);for(let c of s)c.dispose();let a=new bt({transparent:!0,side:Ei,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new tt(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Iy(){let e=new Float32Array(57),t=new Float32Array(19),n=new et;n.setAttribute("position",new nt(e,3).setUsage(Rt)),n.setAttribute("phase",new nt(t,1).setUsage(Rt));let r=new bt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new hr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Fe((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let d=t[f]=(o*1.12+f/19)%1,m=.39+Nt(12.39*f)*(.021+d*.35);e[f*3]=m+Nt(o*3)*d*.25,e[f*3+1]=1.08+d*(1.67+.48*Nt(f*35.81)),e[f*3+2]=1.85+d*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var Oh=new ht({vertexColors:!0,metalness:.4,roughness:.136,side:mt});Oh.onBeforeCompile=i=>ko(i,".65");var Py=[q0,D0,L0,U0],Lh=new Map;function Dy(i,e){if(!i)return q0(e);let t=i*5+e;if(!Lh.has(t)){let n=Py[i](e,{kit:kt,metal:Ji,paint:Nh,lacquer:W0,nickel:$a,rubber:Fh,bulb:Eu,glass:Oh,tire:Bh});Lh.set(t,n)}return Lh.get(t).clone()}function Y0(i,e=!1,t=null,n=0,r=!1){let s=Ls.includes(t)?t:Ls[ul[n][i]];Sy(e);let o=new Pt,a=Dy(n,i),l=[],c=[],u=.448,f=i===2?15857147:$r[i].color,d=n===3?Ch(i):i===1||i===3?1.37:1.327;o.add(a);let m=v0(a,n,i,kt,Oh,Eu);for(let w of[-1,1]){for(let P of[-d,d]){let k=Bh(f,e,n,i),G=Cy(s,e),[ee,j,ye,$,le]=G.slice(0,P<0?4:5).map(re=>re.clone());$.scale.x=w,k.position.set(w*.93,u,P),k.rotation.y=w<0?ft:0,k.name=(P<0?"front":"rear")+(w<0?"-left":"-right"),ye.name=k.name+"-spring",l.push({w:k,d:w,z:P,lower:ee,upper:j,spring:ye,sleeve:$,blade:le}),o.add(k,ee,j,ye,$),le&&o.add(le)}let S=kt();S.box(6579558,0,0,0,.082,.137,1.199),S.box(11247245,.046*w,-.066,0,.048,.033,1.187);for(let P of[-1,1])for(let k of[.16,.35,.547])S.bar(Ft,.012,[.053*w,.048,P*k],[.071*w,.048,P*k],6);for(let P=-1;P<=1;P++)S.box(We,.035*w,0,P*.508,.054,.139,.086);S.box(n?s:f,.051*w,0,0,.027,.037,.85);let I=S.finish(wy),L=kt();I.castShadow=!0;for(let P of[-1,1])L.bar(Ja,.027,[0,0,.38*P],[w,0,.38*P]);let A=L.finish(Ji);I.position.set(w*.791,.633,0),A.position.set(w*.544,.635,0),A.scale.x=.25,c.push({head:I,shaft:A,d:w}),a.add(I,A)}let v=r?{update(){},dispose(){}}:C0(o,a,n,kt,Nh,i),_=Ry(e,n);n===3&&i===2&&(_.position.y=.714*(.927-1)),a.add(_),_.visible=!1;let g=Iy();o.add(g.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,M=kt();for(let w of[-1,1])M.bar(16777215,.014,[w*.719,.629,1.59],[w*.719,1.202,1.55]),M.bar(16777215,.018,[w*.738,1.245,.709],[w*.671,h-.038,.605]),M.box(16777215,.859*w,.62,0,.011,.025,1.002);M.box(16777215,0,h-.028,.728,1.305,.033,.016);let T=M.finish(new _t({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Gn}));n===2&&T.scale.set(1.1,.88,1.12),T.visible=!1,a.add(T);let x=B0(a,l,u),y=0,b=!1,C=1.8,E=0;return{group:o,tires:l,dispose(){for(let{head:w,shaft:S}of c)w.geometry.dispose(),S.geometry.dispose();v.dispose();for(let w of[_,g.points,T])w.geometry.dispose(),w.material.dispose();o.clear()},update(w,S,I){o.position.set(w.x,w.y,-w.s),o.rotation.set(w.pitch,-w.yaw,w.roll,"YXZ"),y+=S,w.shield>1&&!w.out&&(b=!0),(!w.shield||w.out)&&(b=!1),w.ram>E+.01&&(C=w.fury?.72:1.8),E=w.ram,T.visible=!!(b||w.fury||w.hit>.28)&&!w.out,T.visible&&(T.material.color.setHex(w.hit>.28?16751927:w.fury&&(!b||Nt(y*5)>0)?16724e3:2018047),T.material.opacity=.76+.21*Nt(y*9.5)),m(w.hp,y,w.v),g.update(w,S),x(w,S);for(let{head:L,shaft:A,d:P}of c){let k=w.dir===P&&w.ram>C-.46?2.6*Nt((C-w.ram)*6.82):0;L.position.x=P*(.791+k),A.scale.x=.251+k}if(_.visible=!!w.boost&&!w.out,_.visible){let L=_.material.uniforms;L.time.value=y,L.thrust.value=.86+.26*Fe(w.v/78,0,1)+(w.nitro>0?.12:0)}v.update(w,S,I)}}}var{sin:Vr,cos:Ms,PI:zh,max:wS,min:Ly}=Math,Ru=2*zh;function Uy(i){let e=kt(),t=2499110,n=16747275,r=9865850;e.put(new jt(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new Mt(.198,.023,6,16),n,0,a*.155,0,zh/2);for(let l=0;l<10;l++){let c=l*Ru/10;e.box(l%2?n:13127692,.235*Vr(c),.069*a,.235*Ms(c),.126,.113,.039,0,c,0)}}e.put(new Mt(.248,.012,6,16),16771968,0,0,0,zh/2);let s=new ht({vertexColors:!0,roughness:.36,metalness:.32}),o=new un(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Rt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function Fy(i){let e=new hi().copy(new zt(2,2)),t=2600,n=d=>{let m=new cn(new Float32Array(t*4),4);return m.setUsage(Rt),e.setAttribute(d,m),m},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new bt({transparent:!0,depthWrite:!1,side:mt,vertexShader:`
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
   }`}),l=new tt(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(d,m,v,_,g,h,M,T,x){c>=t||T<.01||(r.setXYZW(c,d,m,v,M),s.setXYZW(c,_,g,h,T),o.setXYZW(c++,x.r,x.g,x.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let d of[r,s,o])d.clearUpdateRanges(),d.addUpdateRange(0,c*4),d.needsUpdate=!0;c=0}return{segment:u,flush:f}}function Z0(i){let e=Uy(i),t=new Tt,{segment:n,flush:r}=Fy(i),s=new Ge(16738568),o=new Ge(16760103),a=new Ge(8659455),l=new Ge(11953663);function c(v,_){let g=v.tx-v.ox,h=v.ty-v.oy,M=v.ts-v.os,T=v.ox+_*g,x=v.oy+_*h+20*_*(1-_),y=-v.os-_*M;t.position.set(T,x,y),t.rotation.set(13*_,7*_+v.i,9*_),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let b=T,C=x,E=y;for(let S=1;S<=15;S++){let I=_-S*.009;if(I<0)break;let L=v.ox+I*g,A=v.oy+I*h+20*I*(1-I),P=-v.os-I*M;if(n(b,C,E,L,A,P,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let k=I*54+v.i;n(L,A,P,L+Vr(k)*.2,A+.22*Ms(k),P+.27,.048,1-S/16,o)}b=L,C=A,E=P}let w=1.24+2*(1-_);for(let S=0;S<=36;S++){let I=Ru*(S/36+_*.19),L=v.tx+w*Vr(I),A=-v.ts+w*Ms(I),P=Re(L,-A)+.13;S%9>0&&n(b,C,E,L,P,A,.12,.66+.24*Vr(_*35),s),b=L,C=P,E=A}}function u(v,_){let g=25*(1-(1-_)**2),h=1-_*_,M,T,x;for(let y=0;y<=88;y++){let b=Ru*y/88,C=v.ox+g*Vr(b),E=-v.os+g*Ms(b),w=Re(C,-E)+.43+.21*Ms(23*b+_*39)+.12*Vr(33*b-_*27);y&&(n(M,T,x,C,w,E,.44,h,a),n(M,T+.18,x,C,w+.18,E,1.79,h*.21,l)),M=C,T=w,x=E}}function f(v,_,g){let h=Math.floor(_*21)+v.i*107;for(let M=0;M<3;M++){let T,x,y;for(let b=0;b<=10;b++){let C=h*19+b*9+M*8,E=1.37+.21*Ms(C*5.54),w=b/10*2.74+M*Ru/3+h,S=v.x+Vr(w)*E,I=-v.s+Ms(w)*E*1.46,L=v.y+1.27+.69*Vr(C*4.31);b&&n(T,x,y,S,L,I,.116,g,M===2?l:a),T=S,x=L,y=I}}}function d(){e.visible=!1,e.count=0,r()}function m(v,_,g){e.count=0;for(let h of v.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,v.t,Ly(1,h.jam*4)),!h.used)continue;let M=v.t-h.useT;M>=0&&M<.8&&(h.used===1&&e.count<10&&c(h,Fe(M/.8,0,1)),h.used===2&&M<.6&&u(h,M/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return d(),{update:m,reset:d}}var{sin:Qa,cos:kh,max:J0,min:Ny,exp:By}=Math;function Oy(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+J0(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*Qa(c),.55*kh(c)-.36+l,a+(o===12?Qa(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*Qa(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new et;return r.setAttribute("position",new Ze(e,3)),r.setAttribute("color",new Ze(t,3)),r.computeVertexNormals(),r}function K0(i){let e=new ht({vertexColors:!0,side:mt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((d,m)=>{let v=new un(Oy(m),e,d*6);v.instanceMatrix.setUsage(Rt),v.frustumCulled=!1,v.visible=!1,v.castShadow=m<2,i.add(v);let _=Array.from({length:v.count},()=>({life:0,axis:new W,quat:new Zt,color:new Ge}));return{mesh:v,pool:_,count:d,kind:m}}),n=new Zt,r=new W(0,1,0),s=new W,o=new W,a=new Tt,l=0;function c(){l=0;for(let{mesh:d,pool:m}of t){d.visible=!1,d.count=0;for(let v of m)v.life=0}}function u(d,m,v,_,g,h,M){let T=M|0,x=0,y=()=>((T=Math.imul(T,1664525)+1013904223|0)>>>0)/4294967296,b=l++%6,C=y()*6.28;for(let{kind:E,count:w,pool:S}of t)for(let I=0;I<w;I++){let L=S[b*w+I],A=E<2,P=C+x++*2.4+y()*.35,k=(A?7+4*y():6+17*y())*g;L.x=d+kh(P)*.82*g,L.z=v+Qa(P)*.82*g,L.y=m+y()*.57,L.dx=k*kh(P),L.dz=k*Qa(P)-_*(A?.58:.2+.57*y()),L.dy=(A?7.5+y()*5:1.6+y()*17)*g,L.span=g*(E===0?1:E===1?.79+.38*y():E===2?.24+.28*y():.072+.17*y()),L.drag=A?.49:.87+y()*.68,L.spin=A?6+y()*6:10+24*y(),L.quat.setFromAxisAngle(r,P),L.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),L.age=0,L.life=(A?5:3)+y()*1.2,L.rest=!1,L.color.setHex(E===0?6511958:x%3===0?h:[3552313,6445651,10065554,2498332][I%4])}}function f(d){for(let{kind:m,mesh:v,pool:_}of t){let g=0;for(let h of _){if(!h.life||(h.age+=d)>=h.life)continue;if(!h.rest&&d>0){let T=By(-h.drag*d),x=(1-T)/h.drag;h.x+=h.dx*x,h.z+=h.dz*x,h.y+=h.dy*x-4.905*d*d,h.dx*=T,h.dz*=T,h.dy=h.dy*T-9.81*d,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*d));let y=Re(h.x,-h.z);if(h.y<y+.61*h.span){s.set(Re(h.x-.5,-h.z)-Re(h.x+.5,-h.z),1,Re(h.x,-h.z+.5)-Re(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let b=s.dot(o),C=m===1?.205:m===0?.049:.069,E=y+h.span*(C+.38*Math.sqrt(J0(0,1-b*b)));if(h.y<=E){h.y=E;let w=h.dx*s.x+h.dy*s.y+h.dz*s.z;w<0&&(h.dx=(h.dx-1.39*w*s.x)*.56,h.dz=(h.dz-1.39*w*s.z)*.56,h.dy=(h.dy-1.39*w*s.y)*.65,h.spin*=-.52,w>-1.55&&(b<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=y+h.span*C,h.rest=!0))}}}let M=h.span*Ny(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(M),a.quaternion.copy(h.quat),a.updateMatrix(),v.setMatrixAt(g,a.matrix),v.setColorAt(g++,h.color)}v.count=g,v.visible=g>0,g&&(v.instanceMatrix.needsUpdate=v.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:vr,cos:yr,exp:Vh,min:Gr,max:el,PI:Gh}=Math;function zy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,d=u|0,m=f|0,v=(d+1)%o,_=(m+1)%o;u-=d,f-=m,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*m+d]+u*l[o*m+v])+f*((1-u)*l[o*_+d]+u*l[o*_+v]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=Gr(255,e[o]*255),t[4*o+1]=Gr(255,el(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=Gr(255,el(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=Gr(255,el(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new Dn(t,512,512);return s.wrapS=s.wrapT=Pn,s.generateMipmaps=!0,s.magFilter=Xt,s.minFilter=xn,s.needsUpdate=!0,s}function ky(i){let t=new hi().copy(new zt(2,2)),n=new cn(new Float32Array(640*4),4).setUsage(Rt),r=new cn(new Float32Array(640*4),4).setUsage(Rt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new bt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new tt(t,s),position:n,data:r,capacity:640}}function Vy(){let e=new hi().copy(new zt(1,1)),t=new cn(new Float32Array(1500*4),4).setUsage(Rt),n=new cn(new Float32Array(1500*4),4).setUsage(Rt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new bt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Gn,vertexShader:`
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
   }`});return{mesh:new tt(e,s),capacity:1500,start:t,velocity:n,clock:r}}function $0(i){let e=zy(),t=ky(e),n=Vy(),r=t.mesh,s=n.mesh,o=K0(i),a=new un(new zt(1,1).rotateX(-Gh/2),new bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let w of l)w.frustumCulled=!1,i.add(w);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=w=>Array.from({length:w},()=>({life:0})),u=c(t.capacity),f=c(16),d=[],m=new Ge,v=new ct,_=0,g=0,h=0,M=0,T=0,x=!1,y=0;function b(){o.reset(),_=g=h=M=T=y=0,x=!1;for(let w of[u,f])for(let S of w)S.life=0;for(let w of l)w.visible=!1}b();function C(w,S,I,L=0,A="wreck",P=1,k=6645609){let G=-I,ee=A==="wreck",j=ee||A==="drum",ye=A==="sand",$=A==="crash",le=ee?1:j?.66:$?.51:.21,re=P*93211+w*91+I*357|0,te=()=>((re=Math.imul(re,1664525)+1013904223|0)>>>0)/4294967296,Me=Gr(72,el(0,L));function ae(K,H,se,ie,fe,De,xe,F,ue,de=0,ve=0){let _e=u[ue===4?480+T++%160:g++%480];_e.x=K,_e.y=H,_e.z=se,_e.dx=ie,_e.dy=fe,_e.dz=De,_e.r=xe,_e.life=F,_e.jet=ve,_e.heat=ue,_e.t=_+de,_e.seed=te()}if(A==="smoke"){for(let K=0;K<16;K++){let H=K*2.4,se=K<5?.32:1.53,ie=K<8?0:(K-7)*.155;ae(w+yr(H)*se,S+te()*1.52,G+vr(H)*se,yr(H)*5.3,.26+te()*.44,vr(H)*4,2.25+te()*.83,4-ie,4,ie)}return}if(j){let K=Re(w,I),H=f[M++%f.length];H.x=w,H.y=K+.047,H.z=G,H.t=_,H.life=10,H.size=le*13,H.dx=Re(w+.5,I)-Re(w-.5,I),H.dz=Re(w,I-.5)-Re(w,I+.5),o.burst(w,S,G,Me,le,k,P);for(let se=0;se<17;se++){let ie=se*2*Gh/17,fe=le*(18+te()*13);ae(w,K+.3,G,yr(ie)*fe,te()*1.69,vr(ie)*fe,1.62+te()*1.59,1.24+te()*.74,-1)}for(let se=0;se<19;se++){let ie=se*2.4,fe=se>6,De=le*(fe?.68:.28),xe=2.2+te()*5,F=(fe?6:2)+te()*4;ae(w+yr(ie)*De,S+te()*.37,G+vr(ie)*De,yr(ie)*F*le,xe,vr(ie)*F*le-Me*.26,le*(1.83+1.36*te()),3.2+te()*1.84,(fe?.99:1.51)+te()*.54-.084*xe,te()*.131)}for(let se=0;se<(ee?9:5);se++){let ie=se*2.4,fe=le*(13+te()*16),De=7+te()*15;for(let xe=0;xe<9;xe++){let F=.5+xe*.069,ue=fe*F;ae(w,S,G,yr(ie)*ue,De*F,vr(ie)*ue-Me*.32,le*(1.12-.085*xe+te()*.19),.81+te()*.96,.18+te()*.63,.018+te()*.016,1)}}for(let se=0;se<13;se++){let ie=se*2.4;ae(w+yr(ie)*le,K+.27,G+vr(ie)*le,yr(ie)*3,1.97+te()*2,vr(ie)*3-1,le*(.87+.77*te()),2.2,.88+.49*te(),.125*se)}ae(w,S,G,0,1,-Me*.28,8.9*le,.36,3)}else{for(let K=0;K<($?4:2);K++)ae(w,S,G,(te()-.5)*6,1+te()*2,(te()-.5)*6-Me*.28,le*(1.9+te()),.38+te()*.34,ye?-.1:$?.43:.19);ye||ae(w,S,G,0,0,-Me*.54,$?1.6:.77,.104,3)}for(let K=0;K<(j?176:$?40:ye?0:10);K++){let H=te()*2*Gh,se=(j?9:3)+te()*(j?29:13),ie=h++%n.capacity;n.start.setXYZW(ie,w,S,G,_);let fe=j&&K%4===0;n.velocity.setXYZW(ie,yr(H)*se*(fe?.31:1),(te()-.13)*(fe?10:j?24:10),(vr(H)*se-Me*.44)*(fe?.31:1),fe?1.5+te()*1.4:(j?.37:.14)+te()*(j?.93:.27)),x=!0,y=el(y,_+(j?2.91:.42))}}function E(w,S){_+=w,n.clock.value=_;let I=S.position;d.length=0;for(let A of u){let P=_-A.t;if(!A.life||P<0||P>=A.life)continue;let k=(1-Vh(-3.6*P))*.278;A.px=A.x+A.dx*k+P*P*(A.heat===4?.047:.42),A.pz=A.z+A.dz*k,A.py=A.y+A.dy*(A.heat<0||A.jet?k:P*.71+.29*k),A.jet&&(A.py+=.51*P-.24*P*P),A.distance=(I.x-A.px)**2+(I.y-A.py)**2+(I.z-A.pz)**2,d.push(A)}d.sort((A,P)=>P.distance-A.distance);let L=0;for(let A of d){let P=_-A.t,k=P/A.life,G=A.heat===3,ee=A.r*(G?.82+k:.21+.66*(1-Vh(-12*P))+.54*k),j=G?(1-k)**2:A.heat===4?.86*(1-k**6):.96*(1-k*k)*(A.heat<0?.79:1),ye=A.heat>=3||A.heat<0?A.heat:A.heat*(1-Gr(1,P*(A.jet?1.71:.827)))**1.15;t.position.setXYZW(L,A.px,A.py,A.pz,ee),t.data.setXYZW(L++,ye,P,A.seed,j)}r.geometry.instanceCount=L,r.visible=L>0,L&&(t.position.needsUpdate=t.data.needsUpdate=!0),x&&(s.geometry.instanceCount=Gr(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,x=!1),s.visible=_<y,L=0,o.update(w);for(let A of f){let P=_-A.t;if(!A.life||P>=A.life)continue;let k=A.size;v.set(k,0,0,A.x,k*A.dx,1,k*A.dz,A.y,0,0,k,A.z,0,0,0,1),a.setMatrixAt(L,v),a.setColorAt(L++,m.setRGB(Vh(-P*3.4),Gr(1,A.life-P),0))}a.count=L,a.visible=L>0,L&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:b,burst:C,update:E}}var An=W,nl=1/120,Vo=2567477,mi=1053206,Go=1841945,Iu=12039341,Ss=5264481,Ki=16737552,Hh=16772038,Gy=332580,e1=[];function qh(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new Ge(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new nt(a,3)),e1.push(s)}function Kt(i,e,t,n,r,s,o){qh(new jt(1,12,8).scale(r,s,o),i,e,t,n)}function $i(i,e,t,n,r,s,o,a=0){qh(new ln(r,s,o).rotateZ(a),i,e,t,n)}function sn(i,e,t,n,r,s=1,o=1){qh(new Wi(t,n,r,12).scale(s,1,o),i,0,e,0)}function Ho(){return Bo(e1.splice(0))}function Hy(){sn(Vo,.05,.221,.162,.48,1,.755),Kt(Vo,0,.211,0,.223,.139,.158),Kt(mi,0,-.185,0,.192,.146,.139),sn(Go,-.11,.187,.194,.088,1,.78),sn(Ss,.276,.186,.219,.083,1,.75),sn(mi,.343,.116,.154,.105,1,.94),$i(Go,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)$i(Ss,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Kt(Ki,.202*o,.256,.006,.114,.101,.127),Kt(mi,.208*o,.231,.012,.114,.085,.128),$i(Ki,o*.105,.1,-.147,.056,.41,.031,-o*.257),$i(Ki,o*.102,.117,.151,.053,.396,.036,-o*.275),$i(Iu,o*.106,.067,-.17,.072,.055,.014),$i(Iu,o*.145,.26,.168,.044,.038,.011),$i(mi,o*.169,-.131,0,.065,.12,.158);$i(Iu,0,-.107,-.145,.083,.075,.025);let i=Ho();Kt(Hh,0,.005,0,.156,.173,.17),Kt(mi,0,-.112,0,.131,.056,.148),Kt(Ki,0,-.081,-.046,.156,.07,.167),Kt(Gy,0,.012,-.066,.164,.088,.147),Kt(4093333,0,.048,-.109,.138,.018,.101),Kt(mi,0,.064,-.056,.171,.028,.163),$i(mi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Kt(mi,o*.151,.008,-.035,.025,.044,.041),Kt(Iu,o*.164,.008,-.035,.018,.025,.023),Kt(Ki,o*.069,.011,.071,.043,.16,.094);let e=Ho();sn(Vo,0,.093,.074,.304),sn(Ki,.082,.099,.096,.095),sn(Hh,.02,.089,.087,.021),Kt(Go,0,-.15,0,.087,.086,.085);let t=Ho();sn(Vo,0,.081,.058,.294),sn(Ss,.038,.086,.076,.149),sn(Ki,-.063,.076,.073,.038),sn(mi,-.105,.069,.071,.05),Kt(mi,0,-.196,0,.071,.096,.067),Kt(Ki,0,-.178,.036,.063,.066,.036),Kt(mi,0,-.197,-.053,.05,.049,.039);let n=Ho();sn(Vo,0,.119,.092,.43,1,1.055),sn(Ss,.038,.12,.109,.143),sn(Ki,-.063,.108,.105,.031),Kt(Go,0,-.206,0,.1,.108,.106),Kt(Ss,0,-.203,-.067,.096,.107,.065);let r=Ho();sn(Vo,0,.093,.065,.42),sn(Go,-.061,.096,.071,.302),sn(Hh,.081,.101,.099,.029),sn(Ki,.042,.099,.098,.035);for(let o of[-.02,-.092])sn(Ss,o,.092,.088,.023);Kt(Go,0,-.215,-.053,.087,.082,.155),$i(mi,0,-.265,-.053,.157,.046,.284),Kt(Ss,0,-.211,-.152,.082,.054,.069);let s=Ho();return[i,e,t,n,r,s,t,n,r,s]}var br=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],t1=[];function ti(i,e,t,n=t){t1.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)ti(i,e,new An(...br[i]).distanceTo(new An(...br[e])));for(let i=0;i<2;i++){ti(i,4,.312,.325),ti(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new An(s,o,a).setLength(l).add(new An(...br[r]));ti(r,br.length,l),br.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),ti(i,t+1,.235,.586),ti(i+2,t+3,.33,.849),ti(1-i,t,.398,.751),ti(i,t+2,.537,.918),ti(3-i,t+2,.36,.687),ti(4,t+1,.219,2),ti(4,t,.218,2)}ti(7,11,.211,1.19);ti(8,12,.196,1.91);var Wy=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Pu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],yn=new An,Wo=new An,Xo=new An;function Xy(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];yn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(yn),r.y-=18.8*nl*nl}for(let n=0;n<6;n++){for(let[r,s,o,a]of t1){let l=e[r],c=e[s],u=yn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Fe(u,o,a)/u-1)/(Pu[r]+Pu[s]);l.addScaledVector(yn,f*Pu[r]),c.addScaledVector(yn,-f*Pu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Re(o,a),c=l+Wy[r]-s.y;if(c<=0)continue;Xo.set(l-Re(o+.08,a),.08,l-Re(o,a-.08)).normalize(),yn.subVectors(s,t[r]);let u=Math.min(0,yn.dot(Xo));s.addScaledVector(Xo,Math.min(c,.24)*Xo.y),yn.addScaledVector(Xo,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(yn).addScaledVector(Xo,u*.24)}}}var tl=new An,_r=new An,Du=new An,Wh=new An,Xh=new An,j0=new ct;function Q0(i){let{p:e,group:t}=i,n=t.children;Wh.lerpVectors(e[0],e[1],.5),Xh.lerpVectors(e[2],e[3],.5),tl.subVectors(e[1],e[0]).normalize(),_r.subVectors(Wh,Xh).normalize(),Du.crossVectors(tl,_r).normalize(),tl.crossVectors(_r,Du).normalize(),n[0].position.lerpVectors(Wh,Xh,.542),n[0].quaternion.setFromRotationMatrix(j0.makeBasis(tl,_r,Du)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){_r.subVectors(e[o],e[a]).normalize(),Wo.crossVectors(_r,Du),Wo.lengthSq()<.01&&Wo.crossVectors(_r,tl),Wo.normalize(),yn.crossVectors(Wo,_r),n[s].quaternion.setFromRotationMatrix(j0.makeBasis(Wo,_r,yn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function n1(i){let e,t=[];function n(){e??=Hy();let a=new Pt;a.name="Rally driver";let l=new ht({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new tt(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:br.map(()=>new An),old:br.map(()=>new An)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,d,m){let v=t.find(M=>!M.group.visible);v||(t.length<10?(v=n(),t.push(v)):v=t.reduce((M,T)=>M.age>T.age?M:T)),v.age=v.acc=0,v.group.visible=!0,v.material.opacity=1,v.material.color.setHex(m??16777215).lerp(new Ge(16777215),.81);let _=d&1?1:-1,g=new An((d&4?-1:1)*(5.8+d%11*.127),_*2.9,-_*4.71),h=new An(_*9.4+Fe(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let M=0;M<br.length;M++){let T=v.p[M].fromArray(br[M]);yn.crossVectors(g,T).add(h),(M===6||M===10)&&(yn.y+=3,yn.x+=(M===6?-1:1)*1.48),(M===8||M===12)&&(yn.y-=1.33,yn.z+=M===8?-2:2),T.x+=a+_*.426,T.y+=l+1.65,T.z-=c,v.old[M].copy(T).addScaledVector(yn,-nl)}Q0(v)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Fe((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=nl;)Xy(l),l.acc-=nl;Q0(l)}}}return{launch:s,update:o,reset:r}}function i1(i){let e=$0(i),t=n1(i),n=Z0(i),r=new cs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Zt,u=new W;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function d(h,M,T,x,y){let b=y/(1+.05*x);b>r.intensity&&(r.position.set(h,M,-T),r.intensity=b),l=Math.max(l,Math.min(1,b/310)/(1+x*.06))}function m(h,M,T,x){for(s=h,r.intensity*=Math.exp(-x*6),l*=Math.exp(-x*6.5);a<h.spent.length;a++){let y=_n[h.spent[a]],b=Math.hypot(y.x-M.x,y.s-M.s);if(b>112)continue;let C=Re(y.x,y.s)+.74;e.burst(y.x,C,y.s,0,"drum",y.id+207,14498067),d(y.x,C+1.1,y.s,b,224)}for(let y of h.list){let b=o[y.i]??={round:0,wreck:0,hit:0},C=T[y.i],E=Math.hypot(y.x-M.x,y.s-M.s),w=gd[h.series||0][y.model].color;if(y.det&&(b.det||0)<y.det&&Math.hypot(y.tx-M.x,y.ts-M.s)<115&&(e.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),d(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-M.x,y.ts-M.s),346)),b.det=y.det,y.exploded>(b.exploded||0)){let S=Math.hypot(y.ex-M.x,y.es-M.s);S<120&&(e.burst(y.ex,y.ey,y.es,0,"wreck",y.i*137+y.exploded,16742935),d(y.ex,y.ey+1.4,y.es,S,330))}if(b.exploded=y.exploded,y.fogT>=0&&y.fogT!==b.fog&&E<110&&h.t-y.fogT<4&&e.burst(y.fx,Re(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),b.fog=y.fogT,b.round<y.round&&E<100&&ir(y.model)==="rocket")d(y.rx,y.ry,y.rs,E,39);else if(b.round<y.round&&E<100){let S=y.target>=0?h.list[y.target]:null;if(S){let I=S.x+Math.sin(y.round*14)*.56,L=S.s-1.82;e.burst(I,S.y+1.07+.23*Math.sin(y.round*2),L,S.v,"hit",y.round,w)}else if(y.target===-1){let I=y.x+y.dx,L=y.s+y.beam,A=Re(I,L);y.y+1.91+y.dy<A+.25&&e.burst(I,A+.08,L,0,"sand",y.round,w)}E<18&&d(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,E,7)}if(b.wreck<y.wreck&&E<160&&(y.reboot||y.out)){let S=113*y.i+244*y.wreck+Math.round(y.s*3);C.update(y,0,h.t);let I=S&1?1:-1;b.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:I,base:C.group.quaternion.clone()},e.burst(y.x,y.y+1,y.s,y.launchV,"wreck",S,w),t.launch(y.x,y.y,y.s,y.launchV,y.launchX,S,w),d(y.x,y.y+1.85,y.s,E,462)}else y.hit>b.hit+.22&&E<80&&!y.out&&!y.reboot&&y.event!==3&&e.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(h.t*16),w);b.hit=y.hit,b.wreck=y.wreck,b.round=y.round,!y.out&&!y.reboot&&(b.toss=null)}}function v(h,M,T){let x=o[h.i].toss;if(!x||x.age>=3.5)return!1;let y=x.age=Math.min(3.5,x.age+T),b=(1-Math.exp(-y*1.78))*.39,C=x.x+b*(x.vx-9*x.sign),E=x.s+b*x.v,w=Re(C,E),S=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,I=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),L=w+Math.max(0,x.y-w)*(1-Fe(y*2,0,1))+S+.92+.27*Math.abs(Math.sin(I));return c.setFromEuler(M.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-x.sign*b*2,x.sign*I,"YXZ")),M.group.quaternion.copy(x.base).multiply(c),u.set(0,.92,0).applyQuaternion(M.group.quaternion),M.group.position.set(C,L,-E).sub(u),M.group.visible=M.shade.visible=!0,M.shade.position.set(C,w+.06,-E),M.shade.material.opacity=.63/(1+S),y>=1.16&&!x.contact&&(x.contact=!0,e.burst(C,w+.42,E,0,"crash",h.i,7957847)),x.cx=C,x.cy=L,x.cs=E,!0}function _(h,M,T){let x=o[h.i]?.toss;if(!x)return!1;let y=x.age,b=Fe(y*1.6,0,1),C=x.cx+x.sign*(6.5+b*8.5),E=x.cs-12.8+b*17+Math.min(y,1.9)*2.6;return M.position.set(C,Math.max(Re(C,E)+1.4,x.cy+3.4),-E),T.set(x.cx+x.sign*Math.min(y*5,3.5),x.cy+.94,-x.cs-1.4),!0}function g(h,M){n.update(s,h,M),e.update(h,M),t.update(h)}return{reset:f,step:m,tumble:v,follow:_,update:g,get shake(){return l}}}function qy(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Ci(e.map(s=>new Ne(...s)),32),n=new bt({uniforms:i,vertexShader:`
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
   }`}),r=new un(t,n,48);return r.castShadow=!0,r}function Yy(i){let e=new hi().copy(new zt(1,1)),t=1392;e.setAttribute("source",new cn(new Float32Array(t*4),4)),e.setAttribute("kind",new cn(new Float32Array(t),1));let n=new bt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new tt(e,n);return r.renderOrder=3,r}function Zy(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,d=u+1&c-1,m=f+1&c-1,v=a-u,_=l-f;return v*=v*(3-2*v),_*=_*(3-2*_),(n[f*t+u]*(1-v)+n[f*t+d]*v)*(1-_)+(n[m*t+u]*(1-v)+n[m*t+d]*v)*_}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Dn(r,t,t);return o.wrapS=o.wrapT=Pn,o.generateMipmaps=!0,o.magFilter=Xt,o.minFilter=xn,o.needsUpdate=!0,o}function Jy(i){let e=new bt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new un(new zt(4,4).rotateX(-Math.PI/2),e,48)}function r1(i){let e={clock:{value:0},noiseMap:{value:Zy()}},t=qy(e),n=Yy(e),r=Jy(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let f=0;f<u;f++){let d=l+(f===2?-.82:f===1?.91:0),m=vt(d)+c*(Wt(d)+.5+(f===1?.37:f===2?.72:0)),v=Re(m,d),_=3.85*Math.sin(m*17.3+d*.8),g=new ct().makeRotationY(_).setPosition(m,v,-d),h=Re(m+.5,d)-Re(m-.5,d),M=Re(m,d-.5)-Re(m,d+.5),T=new ct().set(1,0,0,m,h,1,M,v+.055,0,0,1,-d,0,0,0,1);s.push({x:m,y:v,s:d,seed:_,drum:g,spill:T})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<pn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=pn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let f=0,d=0,{source:m,kind:v}=n.geometry.attributes;for(let _ of s){let{x:g,y:h,s:M,seed:T,drum:x,spill:y}=_;if(!(M<c.s-46)){if(M>c.s+168)break;t.setMatrixAt(f,x),r.setMatrixAt(f,y),f++;for(let b=-12;b<=16;b++)m.setXYZW(d,g,h+.99,-M,T),v.setX(d++,b)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=d,m.needsUpdate=v.needsUpdate=!0}}var{sin:Sr,cos:Hr,PI:xi,abs:Ky,max:WS,min:s1}=Math,gi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},$y={4:gi.nitro,5:gi.repair,6:gi.shield,7:gi.fury,11:gi.bomb,12:gi.emp,13:gi.smoke},En=1712163,jy=2301983,Qy=3222569,Mr=9407875,ws=4999235,il=8799273,Lu=16759316;function Uu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new fn(n);return r.colorSpace=yt,r.anisotropy=4,r}function e_(){let i=Uu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,xi*2),e.fill())}});return i.wrapS=i.wrapT=Pn,new ht({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function t_(i,e){let t=kt(),{box:n,bar:r,put:s}=t;function o(f,d,m,v){n(En,f,d,m,v,.22,.046);for(let _=0;_<5;_++)n(Lu,f+v*(_-2)*.188,d,m+.027,v*.091,.236,.013,0,0,-.48)}function a(f,d,m,v,_,g,h=0,M=0){s(new Mt(v,_,6,24),g,f,d,m,h,M)}if(i==="tires"){for(let f=0;f<3;f++){let d=f===2?.07:f===0?-.52:.53,m=f===2?.83:.23,v=f===2?.04:-.11,_=f===2?.57:xi*.5;a(d,m,v,.374,.156,jy,_);for(let g=0;g<20;g++){let h=2*xi*g/20,M=Hr(h)*.52,T=Sr(h)*.52,x=new Zt().setFromEuler(new wn(_,0,h));s(new ln(.057,.111,.225),Qy,d+M,m+T*Hr(_),v+T*Sr(_),x)}a(d,m-.102*Sr(_),v+.102*Hr(_),.295,.019,ws,_)}o(0,.29,.473,1.86);for(let f of[-1,1])n(il,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let d=f===0?-.48:.46,m=f===0?-.17:.09,v=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[d,0,m],[d,v,m],24);for(let _ of[.04,v*.31,v*.68,v-.02])a(d,_,m,.42,.023,ws,xi*.5);r(16768925,.422,[d,v*.38,m],[d,v*.61,m],24),r(En,.083,[d+.21,v,m],[d+.21,v+.036,m],10),n(En,d,.49*v,m+.428,.212,.212,.02,0,0,xi*.25),n(Lu,d,.49*v,m+.442,.162,.162,.015,0,0,xi*.25),n(En,d,.51*v,m+.455,.042,.11,.012),n(En,d,.423*v,m+.455,.04,.034,.012);for(let _=0;_<12;_++)n(_%2?il:ws,d+.36*Sr(_*.21),v*.21+.024*_,m+.415*Hr(_*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(il,0,.46,0,1.48,.71,1.02,.04,0,.03),n(En,0,.19,.04,1.78,.23,1.13),n(ws,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(En,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let d=0;d<4;d++){let m=d*.25-.39;r(Mr,.074,[.57*f,1.03,m],[.96*f,.69,m],8),r(ws,.077,[.96*f,.69,m],[.92*f,.41,m],8),r(En,.053,[.34*f,.78,m],[.34*f,1.18,m],8),r(il,.109,[.34*f,1.18,m],[.34*f,1.21,m],8)}for(let d=0;d<6;d++)n(d%2?Mr:En,.52*f,.75+d*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,d,m]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,m,[f,d,.51],[f,d,.646],16),a(f,d,.655,m-.021,.018,Mr),r(Mr,m*.32,[f,d,.66],[f,d,.705],8);r(il,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(ws,0,2,0,.08,4.28,.083),n(En,0,.27,0,.18,.61,.18),n(Lu,0,.55,0,.19,.102,.19),n(Mr,0,4.17,0,1.23,.045,.075);else{let f=gi[i],d=i==="smoke"||i==="emp"||i==="bomb";if(n(En,0,.54,0,1.48,.94,1.11),d){n(3490643,0,.574,0,1.46,.612,1.192);for(let m of[-1,1]){r(Mr,.027,[.352*m,1.09,0],[.352*m,1.24,0]);for(let v=0;v<3;v++)n(f,.66*m,.429+v*.093,.627,.134,.05,.025,0,0,m*.25);for(let v of[.253,.848])n(f,0,v,.614*m,1.068,.039,.026)}r(En,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(ws,0,1.06,0,1.55,.124,1.14);for(let m of[-1,1]){n(En,0,.55,.586*m,.94,.538,.042),n(En,.767*m,.548,0,.09,.56,.68);for(let v of[-1,1])n(En,.65*m,.556,.5*v,.242,1.11,.24),n(Mr,.65*m,.873,.607*v,.146,.21,.054),r(Mr,.039,[m*.637,.238,.6*v],[m*.637,.238,.646*v],6);for(let v=-2;v<=2;v++)n(Mr,.627*m,1.15,v*.17,.165,.068,.112);n(En,0,.545+.484*m,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new nt(u,2)),l}function n_(i){let e="#"+(gi[i]??Lu).toString(16).padStart(6,"0");return Uu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*xi),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*xi),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?xi:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*xi),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function i_(i,e,t,n=!1){let r=new un(e,t,64);return r.instanceMatrix.setUsage(Rt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function r_(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new et;o.setAttribute("position",new nt(t,3)),o.setAttribute("color",new nt(n,3));let a=new Aa(o,new fo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Gn}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let m of c.list){let v=s.get(m.i)||[0,0],_=m.flash||0,g=m.hit||0;if(!c.test&&Ky(m.s-u.s)<70&&(_>v[0]+.15||g>v[1]+.08)){let h=_>v[0]&&$y[m.event]||16747044;for(let M=0;M<42&&r.length<210;M++){let T=M%2?1:-1,x=Math.random;r.push({x:m.x+T*.92,y:m.y+.47+x()*.8,z:-m.s-.53,dx:T*(1+x()*10)+m.vx,dy:1+x()*9,dz:-m.v*(.32+x()*.81)+x()*6,life:.2+x()*.4,c:new Ge(M%4?h:16776416)})}}s.set(m.i,[_,g])}let d=0;for(let m=0;m<r.length;m++){let v=r[m];if(v.life-=f,v.dy-=f*20,v.life<=0)continue;r[d]=v;let _=.006+.009*s1(1,v.life*5);v.x+=v.dx*f,v.y+=v.dy*f,v.z+=v.dz*f;let g=s1(1,v.life*5);t.set([v.x,v.y,v.z,v.x-v.dx*_,v.y-v.dy*_,v.z-v.dz*_],d*6),n.set([v.c.r*g*3,v.c.g*g*3,v.c.b*g*3,v.c.r*g*.1,v.c.g*g*.1,v.c.b*g*.1],d*6),d++}r.length=d,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function o1(i){let e={},t={},n=[],r=e_(),s=new zt(1,1),o=(h,M,T=!1)=>{let x=i_(i,h,M,T);return n.push(x),x};for(let h of["tires","barrel","wreck","jump",...Object.keys(gi)])e[h]=o(t_(h,r),r,!0);for(let h of["jump","danger",...Object.keys(gi)])t[h]=o(s,new _t({map:n_(h),alphaTest:.37,side:mt}));let a=Uu((h,M)=>{let T=h.createLinearGradient(0,0,M,0);for(let[y,b]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])T.addColorStop(y,"rgba(255,255,255,"+b+")");h.fillStyle=T,h.fillRect(0,0,M,M),h.globalCompositeOperation="destination-in";let x=h.createLinearGradient(0,0,0,M);x.addColorStop(0,"#fff0"),x.addColorStop(1,"#ffff"),h.fillStyle=x,h.fillRect(0,0,M,M)}),l=Uu((h,M)=>{let T=h.createRadialGradient(M/2,M/2,0,M/2,M/2,M/2);T.addColorStop(0,"#fff"),T.addColorStop(.39,"#ffffff6b"),T.addColorStop(.65,"#ffffff21"),T.addColorStop(1,"#ffffff00"),h.fillStyle=T,h.fillRect(0,0,M,M)});function c(h,M){return o(s,new _t({map:h,transparent:!0,opacity:M,blending:Gn,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),d=o(s,new _t({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),m=new Tt,v=new Ge,_=r_(i);function g(h,M,T,x,y,b=1,C=1,E=0,w=0,S){m.position.set(M,T,x),m.rotation.set(E,y,w,"YXZ"),m.scale.set(b,C,1),m.updateMatrix(),S!==void 0&&h.setColorAt(h.count,v.setHex(S)),h.setMatrixAt(h.count++,m.matrix)}return(h,M,T)=>{for(let x of n)x.count=0;if(_(h,M,T),!h.test){for(let x=M.cursor||0;x<_n.length;x++){let{x:y,s:b,kind:C}=_n[x],E=b-M.s;if(E>196)break;if(E<0||C==="barrel"&&h.spent.includes(x))continue;let w=Re(y,b),S=-Math.atan(Mi(b)),I=gi[C],L=-b,A=Hr(S),P=Sr(S),k=Math.atan(Re(y-P*.5,b+A*.5)-Re(y+P*.5,b-A*.5)),G=Math.atan(Re(y+A*.5,b+P*.5)-Re(y-A*.5,b-P*.5));g(e[C],y,w,L,S,1,1,k,G),g(d,y,w+.048,L,S,3.65,2.72,-xi*.5+k,G);let ee=Math.atan2(M.x-y,E+9),j=Fe((E-30)/95,0,1),ye=Fe(E/9,.035,1);if(I){let $=1+.09*Sr(h.t*6.3+x),le=2.61+j*1.16,re=(1.44+j*1.5)*ye;g(f,y,w+1.05+3.6*ye,L,ee,1.62*$*ye,7.2*ye,0,0,I),g(u,y,w+le,L,ee,re*2.9*$,re*2.9*$,0,0,I),g(t[C],y+.15*Sr(ee),w+le,L+.15*Hr(ee),ee,re,re),g(u,y,w+.075,L,S,4.5,4,-xi*.5+k,G,I),g(t[C],y+.654*Sr(S),w+.547,L+.654*Hr(S),S,.522,.522)}else{let $=(.92+1.32*j)*ye;g(t.danger,y,w+1.98+j*.78,L,ee,$,$)}}for(let[x,,y]of ai){let b=x-y*.57;if(!(b<M.s-12||b>M.s+212))for(let C of[-1,1]){let E=vt(b)+C*(Wt(b)+.38),w=Re(E,b),S=-Math.atan(Mi(b-27))-.18*C;g(e.jump,E,w,-b,S),g(t.jump,E+.068*Sr(S),w+2.82,-b+.068*Hr(S),S,1.32,2.64)}}}for(let x of n)x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0,x.instanceColor&&(x.instanceColor.needsUpdate=!0))}}var{min:s_,max:Zo,abs:ni,sin:qt,cos:Fi,PI:Nu}=Math,vi=i=>(i=Fe(i,0,1),i*i*(3-2*i)),qo=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function o_(){let e=qo(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=vi(o-c),d=vi(a-u),m=l-1,v=c&m,_=c+1&m,g=(u&m)*32,h=(u+1&m)*32;return(n[g+v]*(1-f)+n[g+_]*f)*(1-d)+(n[h+v]*(1-f)+n[h+_]*f)*d}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),d=(o*22+a*4)*Nu*2/512+c*14+u*1.3+f*.62,m=(o*19+a*7)*Nu*2/512+c*11+u*2.2,v=d+.31*Fi(d)+.33*qt(m-d);t[l]=e()*255,t[l+1]=Fe(125+qt(v)*83+Fi(2*v+.7)*25+qt(m)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new Dn(t,512,512,Ln);return s.wrapT=s.wrapS=Pn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Xt,s.minFilter=xn,s.needsUpdate=!0,s}var a_=[.963,.963,1.036,.906,.897];function l_(i){let e=1.42*qt(.039*i)+.47*qt(.102*i);return[-2.65+e+.84*qt(.061*i),2.65+e-.76*qt(.084*i),-6.02+1.82*qt(.026*i+.9)+.63*qt(.124*i+.21),6.13+1.78*qt(.043*i+2.45)+.74*Fi(.112*i),3.6*qt(.031*i+.17)+.56*Fi(.106*i)]}function c_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Fe(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),d=4*((a-1&r)*e+l),m=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(m,d,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(m,d,3,.72)}let o=new Dn(n,e,e,Ln);return o.wrapS=o.wrapT=Pn,o.anisotropy=4,o.minFilter=xn,o.magFilter=Xt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function u_(i){let e=new ht({roughness:.97,vertexColors:!0}),t={value:0},n=c_(i),r=new ls().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=Vi,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function a1(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,d,m=1){let v=i.length/3,_=n.get(d);return _||(_=new Ge(d),n.set(d,_)),i.push(c,u,f),e.push(_.r*m,_.g*m,_.b*m),v}function s(c,u,f,d){t.push(c,u,f,c,f,d)}function o(c,u,f,d,m,v=1,_=1){s(r(...c,m,v),r(...u,m,v),r(...f,m,_),r(...d,m,_))}function a(c,u,f,d,m,v,_){let g=c-d/2,h=c+d/2,M=f-v/2,T=f+v/2,x=u+m;o([g,u,T],[h,u,T],[h,x,T],[g,x,T],_,.77),o([h,u,T],[h,u,M],[h,x,M],[h,x,T],_,.77),o([h,u,M],[g,u,M],[g,x,M],[h,x,M],_,.77),o([g,u,M],[g,u,T],[g,x,T],[g,x,M],_,.77),o([g,x,T],[h,x,T],[h,x,M],[g,x,M],_)}function l(c){let u=new et;u.setAttribute("position",new Ze(i,3)),u.setAttribute("color",new Ze(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new tt(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var Qi=[0];for(let i=1;i<=40;i++)Qi.push(i*.3);for(let i=1;i<=7;i++)Qi.push(12+i*6/7);for(let i=1;i<=72;i++)Qi.push(18+i*1.75);for(let i=1;i<=31;i++)Qi.push(144+i*2.4);for(let i=1;i<=6;i++)Qi.push(218.4+i*3.6);for(let i=1;i<=12;i++)Qi.push(240+8*2**i);Qi.unshift(...Qi.slice(1).reverse().map(i=>-i));function*f_(i,e,t){let n=Qi.length,r=e/2,s=new et,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),d=new Uint16Array(r*(n-1)*6),m=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let h=i+g*2,M=vt(h),T=Wt(h),x=bi(h),y=l_(h),b=h<500?46:1e3*Math.round(h/1e3),C=ni(h-b)<2.5&&b<=pn;for(let E=0;E<n;E++){let w=Qi[E],S=ni(w),I=M+w,L=Re(I,h);if(S<T){let k=0;for(let G=0;G<5;G++){let ee=ni(ni(w-y[G])-a_[G]);k=Zo(k,vi(1-ee/.48)*(G<2?1:.66))}L-=.019*k*vi(T-S)}let A=g*n+E;for(let k=0;k<4;k++)c[A*4+k]=y[k];u[A]=y[4],a[3*A]=I,a[3*A+1]=L,a[3*A+2]=-h,l[2*A]=w,l[2*A+1]=T;let P=.962+(1-vi((S-156)/84))*(.052*Fi(I*.19+h*.1)+.079*qt(L*.32+I*.04));if(S>16&&S<178&&x<.95){let k=0;for(let G of[7,17,29]){let ee=I+G*.786,j=h+G*.618,ye=Re(ee,j)-L;k=Zo(k,vi((ye/G-.411)/.215))}P*=1-.44*k*vi((S-16)/12)*vi((178-S)/60)}if(C){let k=ni(I-vt(b))-Wt(b)-1.38;P*=1-.64*vi(1-Math.hypot(k*.57,(h-b)*.48))}if(f[3*A]=(.887-.076*x)*P,f[3*A+1]=(.484+.226*x)*P,f[3*A+2]=(.219+.328*x)*P,g&&E){let k=A-n-1,G=A-n,ee=A-1,j=!1;if(S>13&&S<240){let ye=a[k*3+1]+L,$=a[G*3+1]+a[ee*3+1];if(ni(ye-$)>.01){let le=2*Re((I+a[k*3])*.5,h-1);j=ni(ye-le)>ni($-le)}}j?(d[m++]=k,d[m++]=G,d[m++]=ee,d[m++]=G,d[m++]=A,d[m++]=ee):(d[m++]=k,d[m++]=G,d[m++]=A,d[m++]=k,d[m++]=A,d[m++]=ee)}}}yield,s.setAttribute("position",new nt(a,3)),s.setAttribute("uv",new nt(l,2)),s.setAttribute("color",new nt(f,3)),s.setAttribute("grooves",new nt(c,4)),s.setAttribute("skid",new nt(u,1)),s.setIndex(new nt(d,1)),s.computeVertexNormals();for(let g of[0,r]){let h=i+g*2;for(let M=0;M<n;M++){let T=g*n+M,x=a[T*3],y=Re(x-.65,h)-Re(x+.65,h),b=Re(x,h+.65)-Re(x,h-.65),C=1/Math.hypot(y,1.3,b);s.attributes.normal.setXYZ(T,C*y,C*1.3,C*b)}}let v=s.attributes.normal.array;for(let g=0;g<v.length;g+=3){let h=.69*v[g]+.48*v[g+1]-.54*v[g+2],M=vi((.43-h)/.48);f[g]*=1-.42*M,f[g+1]*=1-.43*M,f[g+2]*=1-.21*M}let _=new tt(s,t);return _.receiveShadow=!0,_}function h_(i){let e=new Pa({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function d_(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let M=a+2*Nu*(h+.34*e())/34,T=e()**4,x=.93+.078*qt(5*M)+.058*Fi(7*M)+e()*.1-.17*T,y=.012*qt(M*3)+.03*e()-.08*T-f*vi((.46+qt(M))*.9);l.push([Fi(M)*x,qt(M)*x*u,y,.91+.15*e()-.51*T])}let d=.43+.19*e(),m=qo(t*713+n*831|0),v=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],_;for(let h=0;h<v.length;h++){let[M,T,x]=v[h],y=[],b=h>=2&&h<=6?m:e;for(let C=0;C<34;C++){let[E,w,S,I]=l[C],L=T*(1+Zo(0,M)*(c-.66))*(.96+.08*b())*s,A=r*(M+Zo(0,M)**2*S)+.34*(m()-.5);y.push(i.pt(t+E*L,A,n+w*L,x,I*(.84+m()*.32)))}if(h)for(let C=0;C<34;C++){let E=(C+1)%34;i.quad(_[E],_[C],y[C],y[E])}_=y}let g=i.pt(t,r*(.998-f*.2),n,13074515);for(let h=0;h<34;h++)i.tri(_[h],g,_[(h+1)%34])}function l1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let d=0;d<5;d++){let m=l+d*2*Nu/5,v=s*(.69+e()*.52),_=Fi(m)*v,g=qt(m)*v,h=i.pt(t+_,n-.31*s,r+g,o,.39);d||(f=h),i.pt(t+.61*_,n+c*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let d=0;d<5;d++){let m=f+d*2,v=f+(d+1)%5*2;i.quad(v,m,m+1,v+1),i.tri(v+1,m+1,u)}}function p_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=Fi(a)*c,d=qt(a)*c,m=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+d*.16,m,.3),i.pt(t+f*.16+u,n-.09,r+d*.16+u,m,.42),i.pt(t+f+.18*l,n+l,r+d,m,1.55))}}var Ui=1384744,Yo=16774104,ji=16733964,Fu=6709849;function m_(i,e,t){let n=vt(e)+t*(Wt(e)+.3),r=Re(n,e),s=-e,o=(Mi(e+16)-Mi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,Yo),i.post(n,r+.79,s,.118,.31,.103,ji),i.post(n,r+.68,s,.111,.11,.105,Ui),ni(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,Fu);let a=Math.atan(Mi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*Fi(a)-f*qt(a),r+u,s+c*qt(a)+f*Fi(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),Yo),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),Ui);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,Ui);let a=(u,f)=>{let d=Fe((u-3.52)*1.42,0,1),m=Fe((u-1.21)/3,0,1);return[n+t*(f?.85-d*d*.8:.018),r+u,s+.11*qt(4*m+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[Ui,Yo,Ui,ji,Yo,ji,ji,ji,ji,ji];for(let u=1;u<l.length;u++){let f=l[u-1],d=l[u];i.panel(a(f,0),a(f,1),a(d,1),a(d,0),c[u-1])}}}function g_(i,e,t){let n=vt(e),r=Re(n,e),s=Wt(e)+1.38,o=Zo(r,Re(n-s,e),Re(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Re(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,Ui),i.post(u,f-.94,a,1.39,1.19,1.19,Ui),i.post(u,f-.94,a,1.13,1.38,.86,Fu),i.post(u,f+.44,a,1.11,.84,.85,ji);for(let d=0;d<3;d++){let m=f+1.54+d*.66;i.panel([u-.51,m,a+.41],[u+.51,m+.41,a+.41],[u+.51,m+.72,a+.41],[u-.51,m+.31,a+.41],Yo)}for(let d of[-1,1])i.post(u+d*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let d of[-1,1]){let m=u+c*d*1.39;i.post(m,Re(m,e)-.7,a,.056,o-Re(m,e)+3.4,.056,Fu),i.post(m,Re(m,e)-.7,a,.161,.884,.161,Ui),i.panel([m,o+1.41,a],[m+c*1.53,o+1.16,a-.43],[m+c*1.53,o+2.11,a-.43],[m,o+2.7,a],d>0?ji:Ui)}}i.post(n,o,a,2*s+1.05,1.91,1.04,Ui),i.post(n,o-.11,a,2*s+1.05,.12,1.04,ji),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Fu),i.post(n,o-.17,a,2*s+.25,.07,.77,Ui);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,Yo);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===pn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new fn(c);f.colorSpace=yt,f.anisotropy=4,t.set(e,new _t({map:f}))}let l=new tt(new zt(s_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function Yh(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],d;for(let m=0;m<=o;m++){let v=e+m*s,_=Wt(v)+r+.48*qt(m*.87),g=vt(v)+t*_,h=-v,M=Re(g,v),T=m===u||m===o,x=.92-.36*n()-(T?.83:0),y=t*(.21*n()+(T?.57:0)),b=f.map(([C,E])=>[g+y*E-t*(C+.08),M+x+E,h+.18*E]);if(T||(i.post(g,M-.81,h,.143,x+1.23,.171,a),i.post(g,M+x+.306,h,.167,.095,.197,c),i.post(g-t*.134,M+x-.034,h,.142,.068,.072,2696997)),m&&m!==u+1){let C=n()>.5;for(let E=1;E<b.length;E++){let w=E===9||E===4?a:C&&E>5?c:l;i.panel(d[E-1],b[E-1],b[E],d[E],w,.64+.31*n(),.75+.33*n())}}d=b}}function x_(i){let e=new ht({vertexColors:!0,roughness:.92,side:mt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*v_(i,e,t,n,r){let s=a1(),o=qo(38708+i),a=!1,l=a1(),c=qo(i+9476),u=qo(8517+i),f=[],d=bi(i),m=i<2e3||i>5900&&i<8100,v=qo(11689+i*23);i>=0&&i<pn&&d<.65&&(i===0?(Yh(l,19,1,v),Yh(l,74,-1,v)):v()<(m?.67:.32)&&Yh(l,i+7+v()*67,v()>.5?1:-1,v));for(let _ of[-1,1]){for(let g=0;g<e;g+=12){let h=i+g;h>=0&&h<=pn&&ni(h-46)>4&&ni(h-1e3*Math.round(h/1e3))>3&&m_(l,h,_)}if(yield,d<.5&&o()<(m?.81:.24)){let g=i+o()*e,h=vt(g)+_*(m?164+o()*51:184+o()*65),M=m?41+o()*44:22+o()*26,T=m?2+Math.floor(o()*3):2;for(let x=0;x<T;x++){let y=h+_*o()*25,b=-g+o()*90-45,C=x===0?34+o()*19:14+o()*19;d_(s,o,y,b,M*(1-x*.17)+o()*3,C),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let h=i+c()*e,M=Wt(h)+.78+c()**2*19,T=vt(h)+M*_,x=.11+c()**2*(M<Wt(h)+4?.29:.76);if(g%3===0&&d<.8){let y=2+c()*3;for(let b=0;b<y;b++){let C=T+c()-.5,E=h+c()-.5;p_(l,c,C,Re(C,E)-.045,-E,.15+c()*.77)}}else if(d<.5||c()>.57){let y=1+c()*2.3;for(let b=0;b<y;b++){let C=T+c()-.5,E=h+c()-.5;l1(l,c,C,Re(C,E)-x*.21,-E,x,c()>.42?10049332:12748883),x*=.47}}}}if(d<.7)for(let _=0;_<28;_++){_===14&&(yield);let g=i+u()*e,h=(u()>.5?-1:1)*(Wt(g)-1.73+u()*5.26),M=.047+u()**2*.102,T=5+u()*12;for(let x=0;x<T;x++){let y=g+(u()-.5)*4.3,b=vt(y)+h+u()+u()-1,C=M*(.21+.81*u()**2);l1(l,u,b,Re(b,y)-C*.34,-y,C,u()>.41?9133888:11501914)}}for(let _=Math.ceil(i/1e3)*1e3;_<i+e;_+=1e3)_>=0&&_<=pn&&f.push(g_(l,_===0?46:_,n));if(yield,a){let _=s.finish(r);_.castShadow=_.receiveShadow=!1,f.push(_),yield}return f.push(l.finish(t)),f}function c1(i){let e=o_(),t=u_(e),n=h_(e),r=x_(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let f=u*s,d=yield*f_(f,s,t),m=yield*v_(f,s,r,a,n);return[d,...m]}return(u,f=vt(u))=>{let d=Math.floor(u/s);for(let[_,g]of o)if(_<d-1||_>d+5){for(let h of g)i.remove(h),h.geometry.dispose();o.delete(_)}for(let _ of l.keys())(_<d-1||_>d+5)&&l.delete(_);for(let _=d-1;_<=d+5;_++)if(!o.has(_)){l.has(_)||l.set(_,c(_));let g=l.get(_),h=g.next();if(_<=d+2)for(;!h.done;)h=g.next();if(h.done&&(o.set(_,h.value),i.add(...h.value),l.delete(_)),_>d+2)break}let m=f-vt(u),v=Math.sign(m)*Zo(0,ni(m)-20)*vi((ni(m)-20)/20);for(let _ of o.values())for(let g of _)g.material===n&&(g.position.x=v)}}var{min:rl,max:y_,abs:Zh,sin:Bu,cos:__,hypot:b_,random:Wn}=Math;function M_(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),d=l-u,m=c-f;d=d*d*(3-2*d),m=m*m*(3-2*m);let v=u&255,_=u+1&255,g=(f&255)*256,h=(f+1&255)*256;return(s[g+v]*(1-d)+s[g+_]*d)*(1-m)+(s[h+v]*(1-d)+s[h+_]*d)*m}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,d=0,m=.77,v=2*u+o(u*3,f*3)*.62,_=2*f+o(f*3,u*3)*.62;for(let M=0;M<6;M++){d+=m*(o(v+23,_+16)-.5),m*=.57;let T=v;v=v*1.61-_*1.23,_=T*1.23+_*1.61}let g=u*u+f*f,h=y_(0,1-g);t[l*256+c]=Fe((h+d*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Fe(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Fe(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new Dn(e,256,256);return a.magFilter=Xt,a.minFilter=xn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function u1(i,e,t){let n=t?9e3:1900,r=t?new et:new hi,s=t?nt:cn,o=new s(new Float32Array(n*4),4).setUsage(Rt),a=new s(new Float32Array(n*4),4).setUsage(Rt),l=new s(new Float32Array(n*4),4).setUsage(Rt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new nt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new Ze([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new bt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new hr(r,c):new tt(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,d=0;return{add(m,v,_,g,h,M,T,x,y,b,C){let E=f++%n;o.setXYZW(E,m,v,-_,e.clock.value-C),a.setXYZW(E,g,h,M,T),l.setXYZW(E,t?Wn()**.68:Wn(),x,y,b),d++},update(){if(!d)return;let m=rl(n,f);t?r.setDrawRange(0,m):r.instanceCount=m;for(let v of[o,a,l])v.needsUpdate=!0;d=0},clear(){f=d=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function S_(i,e){let n=new et,r=new Uint16Array(2200*6),s=new nt(new Float32Array(2200*12),3).setUsage(Rt),o=new nt(new Float32Array(2200*16),4).setUsage(Rt);for(let d=0;d<2200;d++){let m=d*4;r.set([m,m+1,m+2,m+2,m+1,m+3],d*6)}n.setIndex(new nt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new bt({transparent:!0,uniforms:e,depthWrite:!1,side:mt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new tt(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(d,m,v,_){let g=m.x+v*.302*m.cy,h=m.s-v*.302*m.sy;s.setXYZ(d,g,Re(g,h)+.023,-h),o.setXYZW(d,v,m.travel,e.clock.value,_)}return{add(d,m,v){let _=c++%2200*4;f(_,d,-1,v),f(_+1,d,1,v),f(_+2,m,-1,v),f(_+3,m,1,v),u=!0},update(){u&&(n.setDrawRange(0,rl(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function f1(i){let e={cloud:{value:M_()},clock:{value:0},px:{value:720},pace:{value:new W},sun:{value:new W(42,29,-33).normalize()}},t=u1(i,e,!1),n=u1(i,e,!0),r=S_(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,d,m,v,_=f.i===0){if(d<=0)return;let g=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=Bu(f.yaw),M=__(f.yaw),T=f.model===1||f.model===3?1.37:1.327;_&&e.pace.value.set(f.vx,f.vy,-f.v*M);let x=Fe((Zh(f.x-vt(f.s))-Wt(f.s)+2)/4,0,1),y=Fe((f.vx-f.v*h)/6,-1,1),b=Fe(Zh(y)+Zh(f.steer)*.42,0,1.35),E=Fe(f.v/46,0,1.19)*(.86+x*.64+f.boost*.33+b*.44)*(1-bi(f.s)*.66);for(let w=0;w<4;w++){let S=v?.[w],I=f.i*4+w,L=S?.d??(w<2?-1:1),A=S?.z??(w%2?T:-T),P=A>0,k=S?.contact,G=k?.x??f.x+L*.93*M-A*h,ee=k?.s??f.s-A*M-L*.93*h,j=k?.y??Re(G,ee),ye=k?.load??1;if((k?k.gap>.052||ye<=0:f.y-A*Bu(f.pitch)+L*.93*Bu(f.roll)-j>.237)||f.v<1.6&&!g){s[I]=null;continue}let le=s[I],re=le?b_(ee-le.s,G-le.x):0;(re>9||le&&ee<le.s)&&(le=null);let te=le?le.travel+re:0,Me=(g||!le&&(f.land>.135||ye>1.48))&&e.clock.value-(a[I]??-1)>.16;Me&&(a[I]=e.clock.value);let ae=s[I]={x:G,s:ee,sy:h,cy:M,travel:te,y:j},K=Fe(.42+.58*ye+.21*L*y,.33,1.38);le&&re>.002&&r.add(le,ae,(P?.84:.34)*(.78+x*.29+b*.21)*K);let H=(le?re:rl(f.v*d,.6))*K,se=rl(1.65,(P?1:.56)*E*K),ie=Math.floor(Wn()+H*(_?7.6:m?2.9:1.17)*(P?1:.42)+(Me?_?18:m?9:4:0)),fe=m?Math.floor(Wn()+H*(_?68:7)*(P?1:.24)*(1+b*.33)+(Me?_?138:39:0)):0;for(let De=0;De<ie+fe;De++){let xe=De>=ie,F=xe||Wn()<(_?.71:P?.52:.37),ue=le&&!Me?Wn():0,de=(Wn()-.5)*.36,ve=G+(le?(le.x-G)*ue:0)+de*M,_e=ee+(le?(le.s-ee)*ue:0)-de*h,Pe=j+(le?(le.y-j)*ue:0),Ce=Wn(),we=(Me?1.85:.5+se)*(.32+.68*Ce),He=F?(.17+.38*Ce)*f.v:0,Ye=(L*(P?3.2:3.85)+(Wn()-.5)*4.2+y*2.9)*we,V=(P?Wn()*6:Wn()*4-6)*we-He,U=Ye*M-V*h,R=Ye*h+V*M,N=(xe?5.14:F?4.2:3.25)*we+He*Bu(f.pitch),D=xe?.23+.39*Ce:F?.29+.31*Ce:1.28+Wn()*.84,B=xe?.007+.025*Wn()**3:(F?.62:1.27)*(.64+Wn()*.66)*(Me?1.38:1),X=xe?.91:(F?.81:_?.263:.323)*rl(1.2,se+.14)*(m?1:1.18);(xe?n:t).add(ve,Pe+.095,_e,U,N,R,D,B,X,+F,(Me?0:ue-1)*d)}}}return{emit:u,clear:c,update(f,d){l||(l=i.children.find(m=>m.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=d,t.update(),n.update(),r.update()}}}var{PI:Jh,sin:Wr,cos:sl,abs:Jo,random:w_,max:er,min:Ts}=Math,h1=W;function T_(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new fn(t);return n.colorSpace=yt,n}function A_(i){let e=new ls().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new fn(s);c.mapping=go,c.colorSpace=yt,i.environmentIntensity=.24,i.environment=c});e.colorSpace=yt,e.wrapS=Vi;let t=new bt({side:gn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new tt(new jt(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function E_(i){let e=new os(1,1,qi),t=new ci(1,1,{depthTexture:e,samples:0,colorSpace:yt}),n=new ao,r=new us(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Ne},focal:{value:0},motion:{value:0},seed:{value:0}},o=new bt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new tt(new zt(2,2),o)),(a,l,c,u)=>{let{width:f,height:d}=i.domElement,m=f*d>36e5?0:Ts(2,i.capabilities?.maxSamples||0);t.samples!==m&&(t.dispose(),t.samples=m),t.setSize(f,d),s.px.value.set(1/f,1/d),s.focal.value=.5*d*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function d1(i,e,t=null){let n=new ao,r=new mn(63,1,.14,1500),s=A_(n),o=c1(n),a=o1(n),l=f1(n),c=r1(n);n.fog=new Sa(16766629,.00345);let u=new Ua(16771271,3.2);n.add(u,u.target,new La(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Fa,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let f=T_(64,L=>{let A=L.createRadialGradient(32,32,1,32,32,32);A.addColorStop(0,"#fff"),A.addColorStop(.55,"#ffffffb0"),A.addColorStop(1,"#ffffff00"),L.fillStyle=A,L.fillRect(0,0,64,64)}),d=new un(new zt(1,1).rotateX(-Jh/2),new _t({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),m=new Tt;d.frustumCulled=!1,d.instanceMatrix.setUsage(Rt),d.renderOrder=-1,n.add(d);let v=E_(e),_=i1(n),g=[],h=0,M=0,T=0,x=0,y=1,b=!1,C=0;function E(L,A=0,P=!1){y=1,x=0,C=0,P!==b&&(b=P,u.shadow.mapSize.setScalar(Ts(e.capabilities.maxTextureSize,P?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null);for(let k of g)n.remove(k.group,k.shade),k.shade.geometry.dispose(),k.shade.material.dispose(),k.dispose?.();_.reset(),l.clear(),T=M=h=0,g=L.list.map(k=>{let G=Y0(k.model,k.i===A,k.i===A?k.shockColor:null,L.series||0,!!t&&k.i===A);return G.shade=new tt(new zt(3.8,5.85,5,8).rotateX(-Jh/2),new _t({color:4661526,map:f,depthWrite:!1,transparent:!0})),n.add(G.group,G.shade),G})}let w=new h1,S=new h1;function I(L,A,P,k,G=null){let ee=innerWidth,j=innerHeight,ye=Ts(3840/ee,2160/j,(e.capabilities.maxTextureSize||4096)/er(ee,j)),$=b||G?.capture?ye:Ts(er(1,devicePixelRatio),ye)*y;(e.domElement.width!==Math.floor(ee*$)||e.domElement.height!==Math.floor(j*$))&&e.setDrawingBufferSize(ee,j,$),o(A.s,A.x),t||a(L,A,P),c(L,A,P);let le=A.y,re=A.s,te=A.x;u.position.set(te+42,le+29,-re-33),u.target.position.set(te,le,-re),_.step(L,A,g,P),d.count=0;for(let ie of L.list){let fe=g[ie.i];if(fe.group.visible=fe.shade.visible=!ie.out&&Jo(ie.s-re)<290&&Jo(ie.x-te)<290&&(!ie.done||ie===A),ie.reboot||ie.out){fe.group.visible=fe.shade.visible=!1,_.tumble(ie,fe,P);continue}if(!fe.group.visible)continue;fe.update(ie,P,L.t);let De=Re(ie.x,ie.s),xe=fe.shade.geometry.attributes.position,F=Wr(ie.yaw),ue=sl(ie.yaw);for(let de=0;de<xe.count;de++){let ve=xe.getX(de),_e=xe.getZ(de);xe.setY(de,Re(ie.x+ve*ue-_e*F,ie.s-ve*F-_e*ue)-De)}if(xe.needsUpdate=!0,fe.shade.position.set(ie.x,De+.048,-ie.s),fe.shade.rotation.y=-ie.yaw,fe.shade.material.opacity=.73/(1+er(0,ie.y-De)*2.5),Jo(ie.s-re)<50)for(let de of fe.tires){let ve=de.contact;if(!ve||ve.gap>.22)continue;let _e=Math.sqrt(1-ve.gap/.22)*(.86+.14*Ts(ve.load,1.6));m.position.set(ve.x,ve.y+.035,-ve.s);let Pe=Math.atan2(Re(ve.x,ve.s+.38)-Re(ve.x,ve.s-.38),.76),Ce=Math.atan2(Re(ve.x+.27,ve.s)-Re(ve.x-.27,ve.s),.54);m.rotation.set(Pe,-ie.yaw-(de.z<0?ie.steer*.37:0),Ce,"XZY"),m.scale.set(.69*_e,1,.91*_e),m.updateMatrix(),d.setMatrixAt(d.count++,m.matrix)}Jo(ie.s-re)<130&&Jo(ie.x-te)<130&&l.emit(ie,P,Jo(ie.s-re)<24,fe.tires,ie===A)}d.instanceMatrix.needsUpdate=!0,l.update(P,j*$*.89);let Me=1-Math.exp(-P*7);T+=(A.yaw*.78+Math.atan2(A.vx,Math.max(A.v,4))*.13-T)*Me;let ae=Fe((A.v-10)/55,0,1);h+=(A.boost-h)*Me;let K=k===1?13.1:k===4?7.35+.49*ae+.4*h:10.36+.48*ae+.29*h,H=k===1?6.07:k===4?2.83+.25*ae:3.98+.32*ae,se=.091*_.shake+.049*A.hit+.034*A.land;if(G){let ie=G.angle-A.yaw,fe=G.dist*Math.cos(G.elev),De=te+fe*Wr(ie),xe=re-fe*sl(ie);r.position.set(De,er(le+1.05+G.dist*Wr(G.elev),Re(De,xe)+.22),-xe),w.set(te,le+1.03,-re)}else if(k===2)r.position.set(te+8.93,le+1.33,-re+3.2+2.8*Wr(L.t*1.12)),r.position.y=er(r.position.y,Re(r.position.x,-r.position.z)+.32),w.set(te,le+1.03,-re+.55);else if(k===3){let ie=Fe(L.t/5.8,0,1),fe=12+Wr(Jh*ie)*4;r.position.set(te-fe,er(Re(te-fe,re+18-35*ie)+1.5,le+1.45),-re-18+35*ie),w.set(te,le+1.02,-re-.47)}else{let ie=te-K*Wr(T),fe=re-K*sl(T),De=er(le+H+.16*h,Re(ie,fe)+1.34);for(let F=2;F<6;F++){let ue=F/6,de=Re(te+ue*(ie-te),re+ue*(fe-re));De=er(De,le+1+(de+.48-le-1)/ue)}r.position.set(ie,De,-fe);let xe=Re(te+Wr(T)*14,re+14*sl(T))-Re(te,re);M+=(Fe(xe*.52,-1.12,1.07)-M)*Me,w.set(te+Wr(T)*11,le+1.28+M-er(0,De-le-H-.16*h)*11/K,-re-11*sl(T))}G||_.follow(A,r,w),G||(r.position.y+=se*(w_()-.5)*4),r.fov=G?34:k===3?23:k===2?40:(k===1?64:k===4?54:58)+ae*8.5+h*5.5,t&&(r.aspect=ee/j,t.view(r,w,g[0].group,P)),r.aspect=ee/j,r.updateProjectionMatrix(),r.lookAt(w),!G&&!t&&r.rotateZ(-A.steer*.022),s.position.copy(r.position),_.update(P,r),G||y>.72?v(n,r,G||k===2||k===3?0:ae*ae*.009+h*.024,L.t):e.render(n,r),!b&&!G&&P>.001&&(x=x*.95+Ts(.08,P)*.05,C++,C>42&&x>.031&&y>.53&&(y=er(.53,y*.84),C=0,x=.019),C>220&&x<.018&&y<1&&(y=Ts(1,y/.84),C=0,x=.021))}return{quality:!0,reset:E,replay(){T=M=h=0,_.reset(),l.clear()},draw:I,project(L){return S.set(L.x,L.y+3,-L.s).project(r),S.z<1&&S.z>0?[(S.x+1)*innerWidth/2,(1-S.y)*innerHeight/2]:null}}}function p1(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=Jn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),d=Math.sin(e.pitch);function m(M,T){M-=e.x,T-=e.z;let x=u*M+c*T,y=c*M-u*T+.065,b=.51+e.bob,C=y*f+b*d;return[o*.5*C+l*x,a*.5*C+l*(b*f-y*d),0,C]}let v=m(-1.215,-2.16),_=(M,T)=>m(M-1.215,T-2.16).map((x,y)=>x-v[y]),g=[..._(.0025,0),..._(0,.0025),0,0,1,0,...v];t.style.transform="matrix3d("+g.join(",")+")",e.marks=Jn.map(([M,T],x)=>{r[x].className=e.fix[x]===3?"fixed":x===e.target?"hot":"";let[y,b,,C]=m(M,T);return[100*y/C/o,100*b/C/a,C<.01?2:.5]});let h=Math.round(e.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{abs:As,cos:m1,sin:Cn,min:Ni,max:Xn,PI:Es,random:yi,floor:On}=Math,qe="#10171d",on="#37404a",Dt="#a6b0ac",_i="#fff4d4",Xr="#ff4917",g1=$r.map(i=>"#"+i.color.toString(16).padStart(6,"0")),tr=i=>{let e=Cn(i*834.127)*6173.54;return e-On(e)},x1=["07","21","46","13","88"];function v1(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=R=>"#"+(R.shockColor??Ls[ul[n][R.model]]).toString(16).padStart(6,"0");function o(R,N){let D=N?1.06:1.23;l.drawImage(t,480*(n-1),280*(R.model+(N?5:0)),480,280,-2.4*D,-2.65*D,4.8*D,2.8*D)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let c,u,f,d,m,v,_,g=0,h=!1,M,T,x,y=(R,N,D,B,X)=>{l.fillStyle=R,l.fillRect(N,D,B,X)};function b(R,...N){l.beginPath(),l.moveTo(N[0],N[1]);for(let D=2;D<N.length;D+=2)l.lineTo(N[D],N[D+1]);l.closePath(),l.fillStyle=R,l.fill()}function C(R,N,...D){l.beginPath(),l.moveTo(D[0],D[1]);for(let B=2;B<D.length;B+=2)l.lineTo(D[B],D[B+1]);l.lineWidth=N,l.strokeStyle=R,l.stroke()}function E(R,N,D,B,X=B){l.fillStyle=R,l.beginPath(),l.ellipse(N,D,B,X,0,0,2*Es),l.fill()}function w(R,N,D,B,X){l.save(),l.translate(N,D),l.scale(B/64,B/64),l.fillStyle=X,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(R,0,0),l.restore()}function S(R,N,...D){let B=l.createLinearGradient(0,R,0,N);return D.forEach((X,q)=>B.addColorStop(q/(D.length-1),X)),B}function I(){let R=document.createElement("canvas");R.width=R.height=96;let N=R.getContext("2d");for(let D=0;D<44;D++){let B=27+yi()*42,X=27+yi()*42,q=6+yi()*21,Q=N.createRadialGradient(B,X,0,B,X,q);Q.addColorStop(0,"#ffedc048"),Q.addColorStop(.6,"#ffcf8a20"),Q.addColorStop(1,"#ee994400"),N.fillStyle=Q,N.fillRect(B-q,X-q,q*2,q*2)}return R}let L=I(),A=new Image;A.src="sky.webp";let P=new Image,k;P.onload=()=>{let R=document.createElement("canvas");R.width=R.height=512;let N=R.getContext("2d");N.drawImage(P,0,0,512,512);let D=N.getImageData(0,0,512,512);for(let B=0;B<D.data.length;B+=4){let X=127+(D.data[B+1]-174)*2;D.data[B]=D.data[B+1]=D.data[B+2]=X}N.putImageData(D,0,0),k=l.createPattern(R,"repeat")},P.src="sand.webp";function G(){if(y(S(-u*.07,_+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,u),A.naturalWidth){let R=Xn(c*1.62,u*2.9),N=R*A.naturalHeight/A.naturalWidth,D=h?.1+.04*Cn(M.s*.007):Fe(.08+g*.32,-.46,.46);l.drawImage(A,(c-R)*(.5+D),_-.844*N,R,N)}for(let R=0;R<3;R++){l.beginPath(),l.moveTo(0,u);for(let N=0;N<c+32;N+=32){let D=N/u+g*.83+(h?M.s*.007:M.x*.003);l.lineTo(N,_+u*(.024*R+.023+.023*Cn(D*6+R*5)+.013*Cn(D*17+1.3*R)))}l.lineTo(c,u),l.fillStyle=["#da985e","#c18149","#e6a35c"][R],l.fill()}y(S(_-.13*u,_+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,_-.13*u,c,.23*u)}function ee(R,N,D){if(h)return[c*.51+(D-M.s)*T,x+(M.y-N)*T,T];let B=D-m;if(B<=.28)return null;let X=f/B;return[c*.5+(R-d)*X-f*g,_+(v-N)*X,X]}function j(R){return!M||R.s<M.s-2||R.s>M.s+240?null:ee(R.x,R.y+2.91,R.s)?.slice(0,2)||null}function ye(R){let N=vt(R),D=Wt(R);for(let B of[-1,1]){let X=N+B*D,[q,Q,O]=ee(X,Re(X,R),R);q<-O||q>c+O||(y(qe,q-.072*O,Q-1.8*O,.144*O,1.8*O),y(_i,q-.085*O,Q-1.56*O,.17*O,.38*O),y(Xr,q-.085*O,Q-1.84*O,.17*O,.31*O),R%48===0&&(y(qe,q-.04*O,Q-4.9*O,.08*O,3.46*O),b(Xr,q,Q-4.9*O,q+B*O,Q-4.75*O,q+B*O,Q-2.5*O,q,Q-2.72*O),b(_i,q,Q-4.26*O,q+B*O,Q-4.11*O,q+B*O,Q-3.46*O,q,Q-3.61*O)))}}function $(R){let N=vt(R),D=Wt(R)+1,[B,X,q]=ee(N,Re(N,R),R);l.save(),l.translate(B,X),l.scale(q,q),y(qe,-D-.48,-9.8,D*2+.96,2.19),y(Xr,-D-.48,-7.76,D*2+.96,.18);for(let Q of[-1,1]){y(qe,Q*D-.48,-9.8,.96,11);for(let O=0;O<5;O++)y(Xr,Q*D-.48,-7+O*1.54,.96,.66);for(let O=0;O<7;O++)for(let Y=0;Y<4;Y++)(O+Y)%2&&y(_i,Q*(D-.5*O)-.25,-9.8+Y*.51,.51,.51)}w(R===46?"DUST  RIOT":R===pn?"FINISH":R/1e3+" KM",0,-8.12,1.71,_i),l.restore()}let le=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],re=!1;function te(R){let N=vt(R),D=Wt(R),B=[],X=As(M.x-N);for(let q of le){let Q=As(q)<=16?q*D/16:q+Math.sign(q)*(D-16),O=N+(As(q)===450?Math.sign(q)*Xn(450,X+460):Q);B.push(ee(O,Re(O,R),R))}if(re){let q=B[22],Q=B[0],O=[];for(let Y of[-1,1]){let Z=[B[11+Y*5]];for(let he=14;he<=246;he+=8){let pe=N+Y*he;Z.push(ee(pe,Re(pe,R),R))}Z.push(Y<0?Q:q),O.push(Z)}B.bands=O}return B}function Me(R,N,D,B,X,q){let[Q,O,Y]=R[D],[Z,he,pe]=N[D];b(q,Q+Y*B,O,Q+Y*(B+X),O,Z+pe*(B+X),he+.65,Z+pe*B,he+.65)}function ae(R,N,D){let B=bi(R),X=vt(R),q=Re(X,R+1)-Re(X,R),Q=Fe((R-M.s)/270,0,.79);for(let O of N.bands?[-1,0,1]:[-1]){let Y=O<0?N:N.bands[O],Z=O<0?D:D.bands[O];for(let he=O<0&&N.bands?6:0;he<(O<0&&N.bands?16:Y.length-1);he++){let[pe,ne]=Y[he],[Te,J]=Y[he+1],[Le,Se]=Z[he],[Ie,Ee]=Z[he+1];if(Xn(pe,Te,Le,Ie)<0||Ni(pe,Te,Le,Ie)>c||Ni(ne,J,Se,Ee)>u)continue;let Ae=O<0&&he>=6&&he<16,ke=Te===pe?0:(J-ne)/(Te-pe),je=Fe(q*-.54+ke*.31+(Ae?-.135:.003)+.032*Cn(he*.83+R*.034)+.03*tr(R),-.3,.17),At="rgb("+On(236+je*121+B*3)+","+On(166+je*144+B*51+Q*24)+","+On(93+je*106+B*84+Q*40)+")";b(At,pe-.75,ne-.35,Te+.75,J-.35,Ie+.75,Ee+1,Le-.75,Se+1)}}if(k&&R-M.s<28&&N[11][1]<u&&D[11][1]>0){let O=(N[11][2]+D[11][2])*.5,Y=Xn(.2,D[11][1]-N[11][1]);l.save(),l.beginPath();for(let[Te,J]of N)l.lineTo(Te,J);for(let Te=D.length-1;Te>=0;Te--)l.lineTo(D[Te][0],D[Te][1]);l.clip(),l.globalCompositeOperation="overlay",l.globalAlpha=.52*(1-Fe((R-M.s)/28,0,1));let Z=c*.5-f*g-d%7*O,he=D[11][1]+R%7*Y,pe=O*7/512,ne=Y*7/512;l.translate(Z,he),l.scale(pe,ne),y(k,-Z/pe,-he/ne,c/pe,u/ne),l.restore()}if(R-M.s<95){for(let O of[8,11,14])for(let Y of[-1,1]){let Z=1.02*Y+Cn(R*.023+O*.61)*.54;Me(N,D,O,Z,.42,"#64371f37"),Me(N,D,O,Z+.42,.081,"#ffe4a33f")}for(let O=0;O<(R-M.s<25?18:2);O++){let Y=7+On(tr(R*3+O)*9),[Z,he,pe]=N[Y],ne=tr(R+11*O)*3-.6;y(O%2?"#793c2833":"#ffe1a659",Z+ne*pe,he,.11*pe+.1,.022*pe+.35)}}if(R%5===0){let O=tr(R+3)>.5?1:-1,Y=X+O*(Wt(R)+1+tr(R+2)*18),[Z,he,pe]=ee(Y,Re(Y,R),R),ne=pe*(.22+tr(R)*1.25);Z>-ne&&Z<c+ne&&(E("#9f542a8c",Z-ne*.5,he,ne*1.29,ne*.18),b("#794736",Z-ne,he,Z-.5*ne,he-ne*.71,Z+ne*.4,he-ne*.82,Z+ne,he-.11*ne,Z+.47*ne,he+ne*.09),b("#c77d4f",Z-.5*ne,he-ne*.71,Z+.41*ne,he-ne*.83,Z+ne,he-.1*ne,Z-.03*ne,he-.29*ne))}R%16===0&&ye(R),(R===46||R>0&&R<=pn&&R%1e3===0)&&$(R)}let K=[],H=[],se=0;function ie(R){for(let N of R.list){let D=K[N.i]??={};N.round>0&&D.round!==N.round&&(D.fired=R.t),D.round=N.round,D.age=N.round&&!N.reboot&&!N.out?Xn(0,R.t-D.fired):1/0}}function fe(R,N,D,B){if(!e||N<8)return;let X=ir(R.model),q=X==="rocket",Q=X==="twin",O=K[R.i].age,Y=$o(R),Z=R.ammo?Y===3?"#ffe955":Y===2?"#ff9222":"#a2edff":Xr,he=!q&&O<.068?ee(R.x+R.dx,R.y+1.91+R.dy,R.s+R.beam):null;for(let pe of Q&&!h?[-1,1]:[0]){let ne=!pe||pe===(R.round%2?1:-1),Te=ne?Xn(0,1-O/.103):0,J=h?1.04:D*.76+pe*.99,Le=h?[-1.68,-1.56,-1.47,-1.48][n]:B+(Q?.1:0);if(l.save(),l.translate(J,Le),h){if(C(qe,.09,-.19,.32,.03,-.06,.49,.22),C(Dt,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Te*.12,0),q){y(qe,-.21,-.227,1.4,.455),y(S(-.21,.2,Dt,on,qe),-.18,-.21,1.42,.42);for(let Se of[-.19,.16,.83,1.16])y(qe,Se,-.25,.11,.5);for(let Se=0;Se<3;Se++)C("#ff9c22",.05,.39+Se*.14,.081,.5+Se*.14,-.081);y(Dt,1.2,-.24,.09,.48)}else{let Se=Q?.12:.19;y(qe,-.22,-Se,.71,Se*2),y(Dt,-.19,-Se,.67,.036),y(qe,.46,-Se*.42,.94,Se*.84),y(Dt,.59,-Se*.36,.8,.025);for(let Ie=0;Ie<5;Ie++)y(on,.52+.086*Ie,-Se*.65,.05,Se*1.3);y(on,1.29,-Se*.6,.19,Se*1.2);for(let Ie=0;Ie<4;Ie++)y("#c7934e",-.15+Ie*.069,-Se*.6,.042,Se)}y(Z,.19,-.054,.057,.07),l.translate(q?1.31:1.49,0)}else{let Se=Q?-.57*pe:0;for(let Ie of[-1,1])C(qe,.074,Ie*.063,0,Se+Ie*.086,.68),C(Dt,.021,Ie*.063,0,Se+Ie*.086,.68);if(l.translate(0,Te*.082),q){y(qe,-.32,-.28,.64,.42),E(qe,0,-.31,.24,.2),E(Dt,0,-.31,.203,.17),E(qe,0,-.31,.165,.136),E(on,0,-.11,.35,.31),E(Dt,0,-.11,.29,.265),E(qe,0,-.11,.26,.233),E("#452621",0,-.11,.21,.179);for(let Ie=0;Ie<8;Ie++)E("#f6bd60",m1(Ie*Es/4)*.309,-.11+Cn(Ie*Es/4)*.273,.02);y(Z,-.1,.071,.2,.039)}else{let Ie=Q?.124:.22;if(y(qe,-.084,-.38,.168,.39),y(on,-.11,-.43,.22,.118),y(Dt,-.108,-.43,.216,.025),y(qe,-Ie,-.24,2*Ie,.41),y(on,-Ie+.02,-.215,2*Ie-.04,.33),y(Dt,-Ie+.03,-.195,2*Ie-.06,.03),y(Z,-Ie*.54,-.098,Ie*1.08,.046),!Q)for(let Ee=0;Ee<4;Ee++)y("#ddb45d",Ie+.01,-.15+Ee*.065,.101,.046)}l.translate(0,q?-.51:-.435)}if(ne&&O<.068){if(he){let Ie=l.getTransform(),Ee=a.width/c;l.save(),l.setTransform(Ee,0,0,Ee,0,0),C("#ff7829c2",Q?3:5,Ie.e/Ee,Ie.f/Ee,he[0],he[1]),C("#fff9be",Q?1:2,Ie.e/Ee,Ie.f/Ee,he[0],he[1]),l.restore()}let Se=(q?.44:Q?.19:.28)*(.66+Te*.42);E("#ff862886",0,0,Se*1.32),E("#ffe05a",0,0,Se*.75),E(_i,0,0,Se*.46)}if(!q&&ne&&O<.28){let Se=O,Ie=pe||1;l.translate(Ie*(.22+3*Se)*(h?-1:1),.4-3*Se+9*Se*Se),l.rotate(Se*29),y("#f1b954",-.069,-.027,.138,.054),y(_i,-.06,-.021,.1,.012)}l.restore()}}function De(R,N){let D=Z=>ee(R.rx+(R.ex-R.rx)*Z,R.ry+(R.ey-R.ry)*Z,R.rs+(R.es-R.rs)*Z),B=D(N),X=D(Xn(0,N-.07));if(!B||!X)return;let[q,Q,O]=B;if(q<-3*O||q>c+3*O||Q<-3*O||Q>u+3*O)return;l.save();for(let Z=10;Z>0;Z--){if(N<Z*.025)continue;let he=D(N-Z*.025);if(!he||he[2]>u*.32)continue;let pe=he[2]*(.21+Z*.065);l.globalAlpha=(11-Z)*.066,l.drawImage(L,he[0]-pe,he[1]-pe,2*pe,2*pe)}l.globalAlpha=1,C("#ff622baf",Xn(2,O*.18),X[0],X[1],q,Q),C("#fff496",Xn(1,O*.077),X[0],X[1],q,Q),l.translate(q,Q),l.rotate(Math.atan2(Q-X[1],q-X[0]));let Y=Xn(O,10);l.scale(Y,Y),b(qe,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),y(Dt,-.21,-.08,.33,.057),E("#ff782195",-.2,0,.25),E(_i,-.2,0,.105),l.restore()}function xe(R,N){for(;se<R.spent.length;){let D=_n[R.spent[se++]];H.push({x:D.x,s:D.s,y:Re(D.x,D.s),t:0})}for(let D of R.list){let B=K[D.i]??={};if(D.round&&D.rocketT>=0&&D.exploded!==D.round){let X=(R.t-D.rocketT)/.32;X>=0&&X<=1&&De(D,X)}if(D.exploded&&D.exploded!==B.exploded&&H.push({x:D.ex,y:D.ey,s:D.es,t:0}),B.exploded=D.exploded,D.wreck&&B.wreck!==D.wreck&&H.push({x:D.x,s:D.s,y:D.y,t:0,driver:!0}),D.det&&B.det!==D.det&&H.push({x:D.tx,s:D.ts,y:D.ty,t:0}),D.use&&B.use!==D.use&&D.used!==1&&H.push({x:D.ox,s:D.os,y:D.oy,t:0,kind:D.used}),D.used===1&&R.t-D.useT<.8){let X=Fe((R.t-D.useT)/.8,0,1),q=ee(D.ox+X*(D.tx-D.ox),D.oy+X*(D.ty-D.oy)+20*X*(1-X),D.os+X*(D.ts-D.os));q&&(E(qe,q[0],q[1],q[2]*.24),E("#ff7821",q[0],q[1],q[2]*.17))}B.wreck=D.wreck,B.det=D.det,B.use=D.use}for(let D=H.length-1;D>=0;D--){let B=H[D],X=B.t+=N,q=B.kind===3?4:B.kind===2?.65:2.2;if(X>q){H.splice(D,1);continue}let Q=ee(B.x,B.y,B.s);if(!Q)continue;let[O,Y,Z]=Q;if(!(O<-6*Z||O>c+6*Z||Z>u*.5)){if(l.save(),l.translate(O,Y),l.scale(Z,Z),l.globalAlpha=Fe((q-X)*1.7,0,1),B.kind===2)l.beginPath(),l.ellipse(0,0,22*X,4*X,0,0,Es*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let he=0;he<16;he++){let pe=(1+tr(23*he))*Ni(1,.2+4*X),ne=m1(he*2.4)*pe*1.2,Te=-pe*(1+.6*Cn(he))-X*2,J=l.createRadialGradient(ne,Te,0,ne,Te,pe*1.8);!B.kind&&X<.5+.18*tr(he)?(J.addColorStop(0,"#fffadc"),J.addColorStop(.38,"#ffb911"),J.addColorStop(.72,"#fc4300bd")):(J.addColorStop(0,"#26242bd9"),J.addColorStop(.51,"#504b49b3")),J.addColorStop(1,"#52453700"),E(J,ne,Te,pe*1.8)}if(B.driver){l.translate(6*X,-1.3-Xn(0,X*(10-6*X))),l.rotate(X*6),C(qe,.36,0,-.3,0,.37),E(Dt,0,-.57,.22);for(let he of[-1,1])C(qe,.145,0,-.21,he*.52,-.36,he*.73,.06),C(on,.18,0,.27,he*.32,.61,he*.46,1.02)}}l.restore()}}}function F(R){let[N,D,B]=ee(R.x,R.y,R.s),X=g1[R.model],q=Re(R.x,R.s),Q=ee(R.x,q,R.s);if(N<-4*B||N>c+4*B||D<0||D>u+4*B)return;l.save(),l.translate(...Q.slice(0,2)),l.scale(B,B),l.globalAlpha=Fe(.71-(R.y-q)*.11,.1,.7),E("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(N,D),l.scale(B,B);let O=Fe(R.roll,-.28,.28),Y=R.model===2?.21:R.model===1||R.model===3?-.12:0,Z=Fe((R.vx/Xn(8,R.v)-g)*.58,-.33,.33),he=.27*R.land*Cn(R.land*14)+.025*Cn(R.s*1.9)-Ni(.13,R.air*.7);for(let ne of[-1,1]){l.save(),l.translate(ne*1.24,-.53-O*ne),l.rotate(-O*.55),y(qe,-.34,-.45,.68,.96),y(on,-.24,-.47,.49,.95);for(let Te=0;Te<10;Te++){let J=-.46+(R.s*.78+Te*.1)%.98;b("#1a1a1e",-.35,J,0,J+.06,.35,J,.35,J+.064,0,J+.117,-.35,J+.064),C("#5f554a",.012,-.3,J,0,J+.06,.3,J)}y("#c8995d6b",.26,-.41,.035,.82),l.restore(),C(qe,.083,ne*.35,-.45,ne*1.29,-.51-O*ne,ne*.67,-1.05),C(Dt,.033,ne*.35,-.47,ne*1.29,-.53-O*ne),C(qe,.118,ne*1.2,-.58-O*ne,ne*.76,-1.25+he);for(let Te=0;Te<7;Te++){let J=Te/7;C(Te%3?s(R):Dt,.044,ne*(1.14-.44*J),-.58-O*ne*(1-J)-J*(.65-he),ne*(1.25-.44*J),-.65-O*ne*(1-J)-J*(.65-he))}}if(l.translate(0,he),l.rotate(-O),n&&r){fe(R,B,Z,n===1?-2.49:n===2?-2.02:R.model===0?-2.67:-2.31),o(R,!1);for(let ne of[-1,1]){let Te=ne*(n===1?.46:n===2?.164:.68);if(R.boost&&(b("#51e9ff",Te-.09,-.81,Te,.04+Cn(R.s)*.08,Te+.09,-.81),b(_i,Te-.05,-.81,Te,-.32,Te+.05,-.81)),R.ram>1.34&&R.dir===ne){let J=ne*(1+2.6*Cn((1.8-R.ram)*6.82));y(on,0,-.89,J,.16),y(X,J-.19,-1.1,.38,.62)}}l.restore();return}let pe=-1.88-Y;fe(R,B,Z,pe-.07),y(qe,-.88,-1.17,1.76,.74),b(X,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),b("#112934",-.83,-1.27,Z-.69,pe,Z+.69,pe,.83,-1.27),b("#275063",Z-.67,pe,Z+.4,pe,-.78,-1.28);for(let ne of[-1,1])if(C(qe,.1,.86*ne,-1.13,Z+ne*.68,pe),C(qe,.065,-.66*ne,-1.25,Z+ne*.62,pe),C(Dt,.019,.89*ne,-1.21,Z+.71*ne,pe),y(qe,ne*.83-.2,-1.15,.4,.22),y("#ff2312",ne*.83-.16,-1.11,.32,.105),y("#ffc477",ne*.83-.14,-1.1,.25,.026),E(Dt,ne*.6,-.71,.133),E(qe,ne*.6,-.71,.097),R.boost&&(b("#51e9ff",ne*.69,-.7,ne*.6,-.12+Cn(R.s)*.08,ne*.49,-.7),b(_i,ne*.65,-.7,ne*.6,-.32,ne*.55,-.7)),R.ram>1.34&&R.dir===ne){let Te=ne*(1+2.6*Cn((1.8-R.ram)*6.82));y(on,0,-.89,Te,.16),y(X,Te-.19,-1.1,.38,.62)}y(qe,-.54,-1.23,1.08,.39);for(let ne=-4;ne<=4;ne++)y(Dt,ne*.107-.014,-1.17,.029,.27);if(y(on,-.84,-.61,1.68,.102),y(Dt,-.84,-.62,1.68,.028),y(qe,Z-.82,pe-.12,1.64,.17),y(X,Z-.8,pe-.099,1.6,.084),[1,3,4].includes(R.model)){for(let ne of[-1,1])y(ne===1?on:qe,ne*.72,-1.64,.084,.33);y(qe,-1.18,-1.76,2.36,.17),y(X,-1.16,-1.75,2.32,.064)}y("#142535",-.28,-1.62,.56,.34),w(x1[R.model],0,-1.33,.33,_i),C(Dt,.018,-.86,-1.37,-.22,-1.37),C("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let ne of[-1,1]){C(qe,.032,ne*.49,-.48,ne*.79,-.78,ne*1.11,-.78),C(Dt,.025,ne*.53,-.48,ne*.83,-.78),y("#e13a09",ne*.84-.15,-1.04,.29,.032),y(on,Z+ne*.72-.06,pe-.17,.12,.088);for(let Te=0;Te<4;Te++)E(Dt,ne*(.31+.08*Te),-.53,.017)}if(C(qe,.022,.82,-1.29,.97,-2.72),b(Xr,.97,-2.72,1.51+Cn(R.s*.54)*.07,-2.49,.94,-2.38),R.model===0||R.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let ne=S(-.5,.46,"#4f4842","#18181c","#352f2b");E(ne,0,0,.49);for(let Te=0;Te<24;Te++)l.rotate(Es/12),y(Te%2?"#242429":"#393736",-.047,-.507,.093,.075);E(on,0,0,.31),E(qe,0,0,.253);for(let Te=0;Te<8;Te++)l.rotate(Es/4),C(Dt,.023,0,0,0,.227);E("#676157",0,0,.112),E(qe,0,0,.059);for(let Te of[-1,1])C("#a0804e",.04,-.42,Te*.41,.42,-Te*.41);l.restore()}R.hit>.29&&(l.globalAlpha=.3,y("#ff5d0a",-.91,-1.26,1.82,.61)),l.restore()}function ue(R){let[N,D,B]=ee(R.x,R.y,R.s),X=g1[R.model];l.save(),l.translate(N,D),l.scale(B,B),l.rotate(-R.pitch);let q=.42*R.land*Cn(R.land*14);for(let Q of[-1,1]){let O=1.45*Q;C(qe,.12,O,-.58,Q*.62,-1.29+q);for(let Y=0;Y<7;Y++)C(Y%3?s(R):Dt,.06,O-Q*(Y*.11),-.66-Y*(.1-q/7),O-Q*(Y*.11+.11),-.51-Y*(.1-q/7))}l.save(),l.translate(0,q),n&&r?o(R,!0):(b(qe,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),b("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),C(qe,.07,-.59,-1.96,.24,-1.34),b(X,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),b(qe,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),C(Dt,.06,-.91,-.69,.83,-.69),y(X,-.86,-2.09,1.38,.092),y(_i,1.93,-1.2,.209,.122),y(Xr,-1.91,-1.28,.14,.12),C(qe,.026,-1.41,-1.14,-1.55,-2.93),b(Xr,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),w(x1[R.model],-.21,-.94,.41,_i)),fe(R,B,0,0),l.restore();for(let Q of[-1,1]){l.save(),l.translate(Q*1.45,-.56+Ni(.1,R.air)),l.rotate(R.s*1.7),E(qe,0,0,.58),E(on,0,0,.47),E(qe,0,0,.41),E(X,0,0,.32),E(qe,0,0,.27);for(let O=0;O<18;O++)l.rotate(Es/9),y("#363338",-.079,-.61,.164,.08),O%2===0&&C(Dt,.028,0,0,0,.26);E(X,0,0,.088),l.restore()}l.restore()}let de=[],ve=[];function _e(R,N){let D=R.land>.19&&R.land>(ve[R.i]||0)+.035;if(ve[R.i]=R.land,!N||R.v<2||R.air>.06)return;let B=As(R.s-M.s)<16,X=(1-bi(R.s)*.52)*(.23+R.v/43+As(R.steer)*.6),q=D?B?95:13:On(yi()+N*(B?122:25)*X);for(let Q=0;Q<q;Q++){let O=yi()>.5?1:-1,Y=B&&yi()<.69,Z=(D?8.8:4.2*X)*yi(),he=R.x+O*1.23,pe=R.s-1.38+yi()*.39;de.push({x:he,s:pe,y:Re(he,pe)+.15,vx:R.vx*.37+O*(1+Z),vy:Z*(Y?1:.38),vs:h?R.v*(D?.54:.34)-yi()*5:-yi()*3,t:0,r:Y?.014+yi()*.045:.72+yi()*.66,grit:Y})}}function Pe(R){let N=[];for(let D of de){if(D.t+=R,D.t>1.24||D.s<M.s-36||D.grit&&D.y<Re(D.x,D.s))continue;D.x+=D.vx*R,D.y+=D.vy*R,D.s+=D.vs*R,D.vy-=R*(D.grit?9.81:1.25);let B=ee(D.x,D.y,D.s);if(!B||D.s>M.s+164)continue;N.push(D);let[X,q,Q]=B,O=Q*(D.r+(D.grit?0:D.t*2.51));q-O>u||X+O<0||X-O>c||(D.grit?(l.globalAlpha=.8*(1-D.t/1.24),E("#8a441e",X,q,Ni(2.2,O*.47),Ni(1.5,O*.3))):(l.globalAlpha=(1-D.t/1.24)**2*(h?.57:.42),l.drawImage(L,X-O,q-O,2*O,2*O)))}de=N,l.globalAlpha=1}function Ce(R){let N=Xn(0,R.y-Re(R.x,R.s));T=Ni(c/10.6,u/(7.25+.8*N)),x=u*(.68-.36*Fe(N/8,0,1)),_=u*.49-N*T*.29,G();let D=c/T;for(let B=On(R.s-D);B<=R.s+D;B++){let X=ee(R.x,Re(R.x,B),B),q=ee(R.x,Re(R.x,B+1),B+1),Q=(X[1]-q[1])/T,O=Fe(Q*1.9,-.75,.75);b("rgb("+On(232+22*O)+","+On(156+38*O)+","+On(75+31*O)+")",X[0]-.6,X[1],q[0]+.6,q[1],q[0]+.6,u,X[0]-.6,u),C("#ffdb8d",2,X[0],X[1],q[0],q[1]);for(let Y=1;Y<16;Y++){let Z=tr(B+Y*2.16);y(Y%2?"#893d272c":"#ffcd7888",X[0]+Z*T,X[1]+(q[1]-X[1])*Z+tr(B*Y*.06)*u*.44,T*.062,1.6)}}if(k){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let B=T*8/512,X=R.s%8*T;l.translate(-X,x),l.scale(B,B*.43),y(k,X/B,0,c/B,(u-x)/(B*.43)),l.restore()}E("#59311d6e",c*.51,x+N*T,T*2.4,T*.092),ue(R)}function we(R){let N=ee(R.x,Re(R.x,R.s),R.s);if(!N)return;let[D,B,X]=N;if(D<-X*3||D>c+X*3||B<-X*4)return;let q={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[R.kind],Q=Fe((R.s-M.s)*.014,1,2.5);if(l.save(),l.translate(D,B),l.scale(X,X),E("#491c1088",0,.04,1.45,.22),q){y(q+"33",-.49,-6,.98,5),y(qe,-.8,-1.35,1.6,1.35);for(let O of[-1,1])y(on,O*.66-.07,-1.33,.14,1.28),y(q,O*.49-.035,-1.27,.07,1.16);y(q,-.81,-1.3,1.62,.14),E(qe,0,-2.4*Q,.75*Q),E(q,0,-2.4*Q,.68*Q),w({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[R.kind],0,-2.09*Q,.87*Q,qe)}else{if(R.kind==="tires")for(let O=0;O<3;O++)y(O===1?"#38373a":qe,-.85,-.36*(O+1),1.7,.33),E(on,0,-.36*(O+1),.85,.079);else if(R.kind==="barrel"){y("#a44129",-.56,-1.24,1.12,1.24),E(on,0,-1.24,.56,.1);for(let O of[.3,.93])y(Dt,-.58,-O,1.16,.09)}else{y("#42342f",-1,-.94,2,.94),y(on,-.66,-1.22,1,.42);for(let O=-3;O<=3;O++)y(Dt,O*.19,-.87,.06,.74)}b("#ffc756",0,-2.83*Q,.73*Q,-1.53*Q,-.73*Q,-1.53*Q),w("!",0,-1.71*Q,.91*Q,qe)}l.restore()}function He(R){for(let N of[-1,1]){let D=vt(R.s)+N*Wt(R.s),B=ee(D,Re(D,R.s),R.s);if(!B)continue;let[X,q,Q]=B;y(qe,X-.12*Q,q-4*Q,.24*Q,4*Q),y("#ffbb26",X-.65*Q,q-4*Q,1.3*Q,2.3*Q);for(let O of[3.8,3])C(qe,Q*.24,X-.54*Q,q-(O-.52)*Q,X,q-O*Q),C(qe,Q*.24,X,q-O*Q,X+.54*Q,q-(O-.52)*Q)}}function Ye(R,N,D){let B=D===3?18:D===1?13.8:D===4?7.8:10.25,X=D===3?2.68:D===1?6.18:D===4?3.13:4.15;f=D===3?Ni(c*1.66,u*2.18):Ni(c*.89,u*.93)*(1-N.v*.00155-N.boost*.041),d=N.x-B*g,m=N.s-B;let q=Fe(N.pitch,-.25,.24)*.56;v=Xn(N.y+X-q*B,Re(d,m)+1.6),_=u*(D===3?.75:.787)-(v-N.y)*f/B,G();let Q=R.list.filter(Z=>!Z.out&&!Z.reboot&&Z.s>m+2.4&&Z.s<M.s+278&&(!Z.done||Z===N)).sort((Z,he)=>Z.s-he.s);if(!R.test){for(let Z=N.cursor;Z<_n.length&&_n[Z].s-N.s<210;Z++)R.spent.includes(Z)||Q.push(_n[Z]);for(let[Z,,he]of ai){let pe=Z-he*.57;pe>N.s-5&&pe<N.s+212&&Q.push({kind:"jump",s:pe})}Q.sort((Z,he)=>Z.s-he.s)}re=As(N.x-vt(N.s))>12;let O=On(N.s+280),Y=te(O);for(let Z=O-1;Z>m+.29;Z--){let he=Z-N.s,pe=he>130?8:he>60?4:he>24?2:1;if(Z%pe&&Z!==46)continue;let ne=te(Z);for(ae(Z,Y,ne),Y=ne;Q.length&&Q[Q.length-1].s>=Z;){let Te=Q.pop();Te.kind==="jump"?He(Te):Te.kind?we(Te):F(Te)}}}function V(R,N,D,B){n=R.series||0,c=innerWidth,u=innerHeight;let X=Ni(devicePixelRatio,1.6,2048/c);(a.width!==On(c*X)||a.height!==On(u*X))&&(a.width=On(c*X),a.height=On(u*X)),l.setTransform(X,0,0,X,0,0),M=N,h=B===2,g+=(Math.tan(N.yaw*.89)-g)*(1-Math.exp(-D*7.2)),f=u*.91,l.save(),e&&ie(R),h?Ce(N):Ye(R,N,B);for(let Q of R.list)!Q.out&&!Q.reboot&&(!h||Q===N)&&As(Q.s-N.s)<125&&_e(Q,D);Pe(D),e&&xe(R,D);let q=l.createRadialGradient(c*.5,u*.48,u*.25,c*.5,u*.48,Math.hypot(c,u)*.55);q.addColorStop(0,"#06101d00"),q.addColorStop(1,"#07101c55"),y(q,0,0,c,u),l.restore()}function U(){K.length=H.length=se=0,g=0,de=[],ve=[],M=null}return{draw:V,project:j,reset:U}}var Kh={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function y1(i,e){let t=v1(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let v of Object.keys(Kh)){let _=s[v]=new Image;_.src=v+".webp?v=15"}let o=[],a=0;function l(){if(!o.length)for(let w=0;w<6;w++){let S=new Image;S.src="crawl-"+w+".webp",o.push(S)}let v=r.idx,_=r.time%1.4,g=_<.14||_>.24&&_<.35,h=0;r.deployed&&(r.done&&r.cheer>.05?h=61+Math.floor(r.time*11)%5:r.done?h=65:r.moving?h=[1,23,41][v]+Math.floor(r.travel*(v?10:14)):h=15+18*v+(r.hit>.02?1+Math.round(r.hit*6):g?0:1)),o[Math.floor(h/12)]?.naturalWidth||(h=a);let M=o[Math.floor(h/12)];if(!M?.naturalWidth)return;a=h;let T=innerWidth,x=innerHeight,y=Math.min(Math.max(x,T*9/16),T*1.22),b=y*16/9,C=(T-b)*.5,E=x-y+Math.sin(p.s*.47)*x*.003;n.save(),n.setTransform(n.canvas.width/T,0,0,n.canvas.height/x,0,0),n.drawImage(M,h%3*864,Math.floor(h%12/3)*486,864,486,C,E,b,y),n.restore()}let c=p1(i,r),u=e.sim.list.slice(1),f=null,d=1;function m(v,_,g){let h=r.mode==="eyes",M=r.mode==="drive";if(t.draw({...v,test:!0,list:M?v.list:u},_,g,M?0:4),c()){f=null;return}if(r.crew){r.marks=[],f=null,l();return}if(M){r.marks=[],f=null;return}let T=(h?"visor":"unit")+r.idx,x=s[T],y=innerWidth,b=innerHeight,C=Math.max(b,y*9/16),E=C*16/9,w=(y-E)*.5-(h?r.turn*y*.1:0),S=(b-C)*.5+Math.sin(_.s*.47)*b*.003+(h?r.look*b*.9:0);if(r.marks=Kh[T].map(([L,A,P])=>[(w+E*L*.01)*100/y,(S+C*A*.01)*100/b,P]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/y,0,0,n.canvas.height/b,0,0),!x.naturalWidth){n.fillStyle="#101820",n.fillRect(y*.34,b*.4,y*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",y/2,b*.4+29),n.restore();return}let I=Math.round(r.hit*5);f!==T&&(d=0,f=T),d=Math.min(1,d+g*9),n.drawImage(x,I%2*800,Math.floor(I/2)*450,800,450,w,S+b*(1-d)*.028,E,C);for(let[L,[A,P]]of r.marks.entries())r.fix[L]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(A*y/100,P*b/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",A*y/100,P*b/100+6));n.restore()}return{draw:m,replay:t.reset,reset:t.reset}}function _1(){let i,e,t,n,r,s=!1,o=0,a=1;function l(g){s=!!g,e&&e.gain.setTargetAtTime(s?0:.69,i.currentTime,.012)}function c(){let g=globalThis.AudioContext||globalThis.webkitAudioContext;if(g){if(!i)try{i=new g({latencyHint:"interactive"});let h=i.createDynamicsCompressor();h.threshold.value=-13,h.knee.value=7,h.ratio.value=7,h.attack.value=.002,h.release.value=.095,e=i.createGain(),e.gain.value=0,e.connect(h).connect(i.destination);let M=(x,y)=>{let b=i.createBuffer(1,Math.round(x*i.sampleRate),i.sampleRate),C=b.getChannelData(0);for(let E=0;E<C.length;E++)C[E]=y(E/C.length);return b};r=M(2,()=>2*Math.random()-1);let T=(x,y)=>{let b=i.createBufferSource(),C=i.createBiquadFilter(),E=i.createGain();return E.gain.value=0,C.frequency.value=y,b.buffer=x,b.loop=!0,b.connect(C).connect(E).connect(e),b.start(),{gain:E.gain,rate:b.playbackRate,cut:C.frequency}};t=T(M(.32,x=>{let y=2*Math.PI*32*x+.105*Math.sin(x*16*Math.PI);return Math.tanh(Math.sin(y)+.6*Math.sin(.5*y)+.32*Math.sin(2*y)+.21*Math.sin(3.5*y))}),480),n=T(r,830),l(s)}catch{i?.close().catch(()=>{}),i=e=null;return}i.state!=="running"&&i.resume().catch(()=>{})}}function u(g,h,M,T,x,y=0,b=0){if(!i||s||i.state!=="running")return;let C=i.currentTime+b,E=g==="bandpass",w=E?i.createBufferSource():i.createOscillator(),S=E?i.createBiquadFilter():w;E&&(w.buffer=r,w.connect(S)),S.type=g,S.frequency.setValueAtTime(h,C),S.frequency.exponentialRampToValueAtTime(M,C+x);let I=i.createGain(),L=i.createStereoPanner();L.pan.value=y,I.gain.setValueAtTime(0,C),I.gain.linearRampToValueAtTime(T,C+.002),I.gain.exponentialRampToValueAtTime(1e-4,C+x),S.connect(I).connect(L).connect(e),E?w.start(C,Math.random()):w.start(C),w.stop(C+x+.005)}function f(g,h,M,T,x=0,y=0,b=.084){if(!i||s||i.state!=="running")return;let C=i.currentTime+y,E=.965+Math.random()*.07,w=i.createGain(),S=i.createStereoPanner();w.connect(S).connect(e),S.pan.value=x,w.gain.setValueAtTime(1e-4,C),w.gain.linearRampToValueAtTime(b,C+.014),w.gain.exponentialRampToValueAtTime(b*.44,C+T*.68),w.gain.exponentialRampToValueAtTime(1e-4,C+T);for(let I of[1,2.06]){let L=i.createOscillator(),A=i.createGain();A.gain.value=I===1?1:.19,L.type=I===1?"sine":"triangle";let P=L.frequency;P.setValueAtTime(g*I*E,C),P.exponentialRampToValueAtTime(h*I*E,C+.38*T),P.exponentialRampToValueAtTime(M*I*E,C+T),L.connect(A).connect(w),L.start(C),L.stop(C+T+.01)}}function d(g){g==="out"?(u("bandpass",2200,420,.45,.13),f(490,1520,1190,.19,-.14,.042),f(1270,813,1880,.24,.15,.23)):g==="home"?f(1520,760,280,.35,.2):f(570,1040,640,.12,-.22,0,.054)}function m(g=0,h=0){if(!i||i.state!=="running")return;let M=i.currentTime,T=Math.min(1,Math.abs(g)/54),x=.54+1.29*T+.014*Math.sin(21*M)+.009*Math.sin(13*M);if(t.rate.setTargetAtTime(x,M,.06),t.cut.setTargetAtTime(205+T*610,M,.08),t.gain.setTargetAtTime(.069+.066*T,M,.05),n.cut.setTargetAtTime(460+T*1250,M,.12),n.gain.setTargetAtTime(.019+.245*T,M,.1),h>.025&&M>=o){o=M+.28-.12*h,a*=-1;let y=.32*a,b=.38+.62*h;a>0&&f(620,920+Math.random()*440,490,.142,y,.014,.031*b),u("triangle",380+42*a,1130,.034*b,.175,y),u("bandpass",1220,3300,.094*b,.136,y),u("sine",413,191,.078*b,.088,y,.098),u("bandpass",3800,1840,.17*b,.074,y,.098)}}function v(){let g=.95+.1*Math.random();u("sine",157*g,47,.56,.174),u("bandpass",954,260,.48,.135),u("bandpass",2580,1080,.18,.068,.15);for(let[h,M,T,x]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])u("sine",h*g,h*g*.987,M,T,x);u("bandpass",3900,1560,.094,.079,-.22,.045),f(340,665,420,.1,.16,.073,.037)}function _(){f(890,1320,880,.112,-.17,.08),f(1080,1980,1680,.218,.15,.19)}return{start:c,update:m,hammer:v,success:_,mute:l,call:d}}var zu=W,{sin:zn,cos:wr,PI:Ou}=Math,b1=new zu(0,1,0);function M1(){let i=new Pt;i.name="42";function e(F,ue=.55,de=.34){return new ht({color:F,metalness:ue,roughness:de})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new _t({color:5303551}),f=new _t({color:16121855}),d=new _t({color:16731672}),m=new Map;function v(F,ue=0,de=0,ve=0){let _e=new Pt;return _e.position.set(ue,de,ve),F.add(_e),_e}function _(F,ue,de,ve,_e,Pe){let Ce=new tt(ue,de);return Ce.position.set(ve,_e,Pe),F.add(Ce),Ce.castShadow=!de.isMeshBasicMaterial,Ce.receiveShadow=!0,Ce}function g(F,ue){return m.has(F)||m.set(F,ue()),m.get(F)}function h(F,ue,de,ve,_e,Pe,Ce,we,He=0){let Ye=He?g([Pe,Ce,we,He].join(),()=>new Br(Pe,Ce,we,2,He)):g("cube",()=>new ln),V=_(F,Ye,ue,de,ve,_e);return He||V.scale.set(Pe,Ce,we),V}function M(F,ue,de,ve,_e,Pe,Ce,we="y",He=16){let Ye=_(F,g("tube"+He,()=>new Wi(1,1,1,He)),ue,de,ve,_e);return Ye.scale.set(Pe,Ce,Pe),we==="x"&&(Ye.rotation.z=Ou/2),we==="z"&&(Ye.rotation.x=Ou/2),Ye}function T(F,ue,de,ve,_e,Pe){let Ce=_(F,g("sphere",()=>new jt(1,18,12)),ue,de,ve,_e);return Ce.scale.setScalar(Pe),Ce}function x(F,ue,de){F.position.copy(ue),F.scale.y=F.position.distanceTo(de),F.quaternion.setFromUnitVectors(b1,y.subVectors(de,ue).normalize())}let y=new zu;function b(F,ue,de=t){let ve=v(F);return M(ve,s,0,.5,0,ue*.65,1),M(ve,r,0,.42,0,ue,.67),M(ve,de,0,.36,0,ue*1.08,.42),M(ve,l,0,.68,0,ue*1.09,.065),ve}let C=v(i),E=v(C),w=v(E,0,.148,-.028);M(E,r,0,-.101,0,.077,.081),M(E,s,0,-.114,0,.083,.015),h(E,o,0,0,0,.202,.185,.161,.042),h(E,t,0,.009,-.027,.211,.153,.148,.035),h(E,r,0,-.061,-.099,.092,.021,.016,.005);for(let F=0;F<4;F++)h(E,F===3?n:u,-.029+.019*F,-.061,-.109,.011,.015,.003);h(E,r,0,.015,.081,.16,.14,.056,.012);for(let F=-2;F<=2;F++)h(E,s,0,.019+F*.018,.109,.113,.007,.013);for(let F of[-1,1])M(E,l,F*.076,.01,.084,.019,.143),M(E,o,F*.076,.054,.084,.022,.019),M(E,s,F*.112,.025,0,.039,.048,"x"),M(E,r,F*.14,.025,0,.035,.012,"x");M(E,r,0,.102,-.025,.058,.071),M(E,l,0,.105,-.025,.062,.016),h(w,r,0,.035,0,.291,.145,.143,.036),h(w,t,0,.059,.013,.31,.141,.142,.038),h(w,n,0,.108,-.041,.311,.026,.114,.012),h(w,r,0,.074,.083,.195,.052,.012,.005);for(let F=-3;F<=3;F++)h(w,F===-3?d:F===3?u:o,F*.023,.073,.09,.012,.026,.004);let S=[];for(let F of[-1,1]){let ue=v(w,F*.073,.032,-.066);M(ue,r,0,0,0,.072,.065,"z",32),M(ue,s,0,0,-.028,.065,.018,"z",32),M(ue,o,0,0,-.039,.059,.009,"z",32),M(ue,c,0,0,-.044,.053,.009,"z",32);let de=v(ue,0,0,-.049);S.push(de),M(de,u,0,0,0,.034,.006,"z",32),M(de,r,0,0,-.004,.026,.005,"z",32),M(de,c,0,0,-.007,.018,.005,"z"),T(de,f,-.011,.014,-.011,.008),T(de,f,.007,-.004,-.011,.003),h(ue,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=F*.089,M(w,o,F*.155,.038,.009,.042,.025,"x"),M(w,s,F*.17,.038,.009,.028,.013,"x"),M(w,r,F*.18,.038,.009,.012,.013,"x",6)}let I=v(E,-.095,.069,.108);M(I,s,0,.034,0,.018,.042);for(let F=0;F<6;F++)M(I,r,0,.061+F*.009,0,.013,.006);M(I,s,0,.202,0,.004,.222),M(I,r,0,.313,0,.012,.031);let L=new _t({color:16729606}),A=T(I,L,0,.34,0,.019),P=T(I,new _t({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),k=["101101111001001","111001111100111"];function G(F,ue,de,ve,_e){for(let Pe=0;Pe<2;Pe++)for(let Ce=0;Ce<15;Ce++)k[Pe][Ce]==="1"&&h(F,f,ue-(Pe*4+Ce%3-3)*_e,de+(2-Math.floor(Ce/3))*_e,ve,_e*1.02,_e*1.02,.002)}h(E,n,0,.021,-.102,.113,.091,.012,.004),G(E,0,.021,-.11,.012),h(w,n,0,.114,-.1,.081,.049,.009,.004),G(w,0,.114,-.106,.008);let ee=[];for(let F of[-1,1])for(let ue of[-1,1]){let de=v(C);h(de,a,0,.011,0,.083,.022,.103,.008),h(de,t,0,.027,0,.08,.028,.091,.009);for(let _e of[-1,1])h(de,s,.023*_e,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;T(de,r,0,.049,0,.023);let ve=v(C);M(ve,o,0,0,0,.033,.054,"x"),M(ve,s,F*.028,0,0,.022,.013,"x"),M(ve,r,F*.037,0,0,.011,.006,"x",6),ee.push({s:F,front:ue,foot:de,knee:ve,upper:b(C,.019,o),lower:b(C,.021)})}let j=v(i),ye=e(1645342,.025,.76),$=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];_(j,new Ci($.map(([F,ue])=>new Ne(F,ue)),48),ye,0,0,0);let le=e(16777215,.02,.53),re=256,te=512,Me=new Uint8Array(re*te*4);for(let F=0;F<te;F++)for(let ue=0;ue<re;ue++){let de=ue/re*Ou*2,ve=(F*re+ue)*4,_e=de*17+.74*zn(F*.021+2*de)+.12*wr(F*.013+6*de),Pe=9*zn(_e)+5*zn(_e*3+.38)+2*zn(_e*6)+4*wr(de*32+F*.014)+5*wr(de*87+F*.07);Me.set([196+Pe,135+Pe,72+Pe,255],ve)}le.map=new Dn(Me,re,te),le.map.colorSpace=yt,le.map.magFilter=Xt,le.map.minFilter=Xf,le.map.generateMipmaps=!0,le.map.needsUpdate=!0;let ae=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];_(j,new Ci(ae.map(([F,ue])=>new Ne(F,ue)),32),le,0,0,0).rotation.x=Ou/2;let K=[];for(let F of[-1,1]){let ue=v(i),de=v(i);M(de,o,0,0,0,.032,.054,"x"),M(de,l,F*.03,0,0,.024,.012,"x"),h(ue,r,0,0,0,.069,.054,.061,.014);for(let ve=-1;ve<=1;ve++)h(ue,s,-F*.014,.011,ve*.023,.056,.031,.019,.005),h(ue,o,-F*.041,-.004,ve*.023,.018,.027,.019,.005);h(ue,t,F*.029,0,0,.025,.05,.06,.009),h(ue,n,0,.034,0,.069,.02,.073,.009);for(let ve=-1;ve<=1;ve++)h(ue,t,-F*.024,.03,ve*.023,.033,.014,.019,.004),M(ue,r,F*.031,.016,.021*ve,.006,.016,"x",8);h(ue,u,F*.018,.045,0,.006,.003,.05),M(de,n,F*.025,0,0,.034,.013,"x"),M(de,s,F*.036,0,0,.017,.008,"x",8),K.push({hand:ue,elbow:de,s:F,upper:b(i,.022,o),fore:b(i,.024)})}let H=[];for(let F=0;F<18;F++){let ue=h(i,F%3?n:f,0,0,0,.003,.025,.003);ue.material=F%3?d:f,ue.castShadow=!1,H.push(ue)}let se=new cs(16752949,0,.73,2);se.position.set(.037,.075,-.36),i.add(se);let ie=new zu,fe=new zu;function De(F,ue,de,ve,_e=0){let Pe=F*15,Ce=zn(Pe),we=Ce*ve;C.visible=!de,E.position.set(.014*we,.342-.044*ue+.012*ve*wr(Pe*2)+.003*zn(F*4),-.05*ue),E.rotation.set(-.13*ue-.08*ve,.12*we,.058*we),w.rotation.set(-.18-.24*ue+.038*zn(F*5),.16*zn(F*3.4),-.07*we+.047*zn(F*3));let He=F%1.4,Ye=He<.14||He>.24&&He<.35||_e>0;L.color.setHex(Ye?16736272:7673607),P.visible=Ye,A.scale.setScalar(Ye?.021:.017),_e&&(E.position.y+=.038*_e,E.rotation.z+=.21*zn(F*13)*_e,w.rotation.y+=.27*wr(F*13)*_e),I.rotation.set(.22+.21*ve+.16*zn(F*17),0,.15*zn(F*12));for(let U of S)U.position.x=.009*zn(F*3.4),U.position.y=-.005-.006*ue,U.scale.y=1-.92*Math.pow(Math.max(0,wr(F*2.6)),170);for(let{s:U,front:R,foot:N,knee:D,upper:B,lower:X}of ee){let q=U*R*ve,Q=.057*xe(Ce*q);N.position.set(.153*U,Q,.117*R+.061*wr(Pe)*q),D.position.set(.195*U,.169+.51*Q-.023*ue,.092*R+.042*wr(Pe)*q),ie.set(.048*U,-.105,.05*R).applyQuaternion(E.quaternion).add(E.position),x(B,ie,D.position),fe.copy(N.position),fe.y+=.049,x(X,D.position,fe)}j.position.set(.038+.087*(1-ue),.109+.286*(1-ue)+.008*we+.17*_e,-.364+.089*(1-ue)),j.rotation.set(.96-1.04*ue+.59*_e,.41,0,"YXZ");for(let{s:U,elbow:R,hand:N,upper:D,fore:B}of K)ie.set(U*.126,.025,0).applyQuaternion(E.quaternion).add(E.position),U===1?(N.position.set(.013,0,.215).applyQuaternion(j.quaternion).add(j.position),N.quaternion.copy(j.quaternion),R.position.set(.231,.239-.091*ue,-.039+.024*we)):(N.position.set(-.148,.058+.054*(1-ue)+.023*we,-.241+.048*we),N.rotation.set(-.24+.09*we,.4,.76),R.position.set(-.235,.216-.057*ue,-.071+.025*we)),x(D,ie,R.position),x(B,R.position,N.position);let V=Math.max(0,ue*10-9);se.intensity=.19*V;for(let U=0;U<H.length;U++){let R=H[U],N=(F*7+.378*U)%1,D=U*2.4;R.visible=V>.005,R.visible&&(y.set(wr(D),.5+zn(U*21)*.4,zn(D)),R.position.copy(y).multiplyScalar(N*.19).add(ie.set(.038,.018-.049*N*N,-.365)),R.quaternion.setFromUnitVectors(b1,y.normalize()),R.scale.set(.003,.028,.003).multiplyScalar(V*(1-N)))}}function xe(F){return Math.max(0,F)}return De(0,0,!1,0),{group:i,update:De}}var{sin:ii,cos:td,atan:$h,hypot:R_,exp:ku,max:jh,min:Qh}=Math,qn=i=>i<=0?0:i>=1?1:i*i*(3-2*i),ed=W;function I_(i){let e=new Pt,[t,n]=Jn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,d,m,v,_,g){let h=new tt(new ln(f,d,m),new ht({color:u,metalness:.62,roughness:.38}));return h.position.set(v,_,g),h.castShadow=h.receiveShadow=!0,e.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new _t({color:16740373,transparent:!0,depthWrite:!1}),l=new tt(new Ia(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,d){l.visible=d&&f<3,l.scale.setScalar(1+.056*ii(u*7)),a.color.setHex(f===3?5701083:d?16757270:16726018),a.opacity=d?.88+.12*td(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((m,v)=>{m.rotation.y=ii(v*4)*(3-f)*.067,m.position.y=.047+.007*(3-f)})}}}function S1(i){let e=xd([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=M1(),r=Jn.map(($,le)=>I_(le)),s=new Pt;s.add(n.group,...r.map($=>$.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,d=0,m=0,v=0,_=-1,g=0,h=0,M=0,T=!1,x=-1,y=0,b=0,C=0,E=0,w=0,S=yd(o,t,i),I=[0,2,1];function L($=!0){b=0,a=e.t=0,l=c=-10,_=-1,u=f=h=g=w=M=0,T=!1,S.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:$,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),C=-.11,E=-.675,t.s=38,t.hp=19,t.v=25,A(0)}function A($){$<0||$>2||(b=0,_=-1,o.idx=$,m=C,v=E,d=a,f=.32+R_(Jn[$][0]-.11-C,Jn[$][1]+.36-E)*.71,g=a+f,o.turn=o.look=0)}function P($){if($==="demo"){L(!0);return}if($==="restart"){L(!1);return}if($==="standby"){L(!1),o.crew=!0,o.loop=1,u=0;return}if($==="deploy"){if((o.demo||o.done)&&P("standby"),o.crew&&o.deployed){o.deployed=!1,b=0,_=-1,u=0,i.call?.("home");return}o.pilot&&(S.stop(),T=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,x=-1,o.look=o.turn=0,u=1,C=-.13,E=-.34,n.group.rotation.y=0,A(o.fix.findIndex(re=>re<3)),f=1.52,g=a+f,y=a,i.call?.("out");return}if(o.crew&&$!=="pilot"&&$!=="drive")return;if($==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,S.init(),o.x=C,o.z=E,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&L(!1),o.pilot||S.init(),b=0,_=-1,u=1,S.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){$==="drive"?(S.stop(),o.mode="drive",n.group.visible=!1):$==="camera"?o.mode="eyes":$==="center"?S.center():$==="strike"&&o.mode==="eyes"&&S.strike();return}if($==="strike"||$==="repair"){if(o.demo&&o.done&&L(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let re=o.fix.findIndex(te=>te<3);if(re<0)return;A(re)}b=Qh(3-o.fix[o.idx],$==="repair"?3:b+1);return}if($==="drive"){o.crew&&(o.pilot=!0,S.init(),S.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,b=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let le=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}le&&$!=="camera"&&(o.mode="eyes"),$==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),($==="left"||$==="right")&&A((o.idx+($==="left"?2:1))%3),typeof $=="number"&&o.idx!==$&&A($)}L();function k($,le={}){a+=$,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?L(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",M=qn((a-4.15)/.6)*(1-qn((a-5.25)/.6)),(w===0&&a>5.72||w===1&&a>8.64)&&(w++,A(I[w]))):M=0;let re=o.mode==="drive",te=0;if(o.pilot)re||(te=S.walk($,le,a,n));else{let H=o.crew&&o.deployed;H&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(A(o.fix.findIndex(ve=>ve<3)),f=1.06,g=a+f,i.call?.("move")),o.look+=((o.crew?0:le.look||M||0)-o.look)*(1-ku(-$*9)),o.turn+=((o.crew?0:le.turn||0)-o.turn)*(1-ku(-$*8)),u=Fe(u+(re?-$:$)*1.38,0,1);let se=Jn[o.idx],ie=qn((a-d)/f);C=m+(se[0]-.038-m)*ie,E=v+(se[1]+.36-v)*ie;let fe=(!o.crew||H)&&!re&&ie===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,De=H?a>g+.24:o.demo?a>1.79&&a>g+.24:le.hit||b>0;fe||(_=-1),fe&&De&&a-l>(H?.62:.354)&&o.fix[o.idx]<3&&_<0&&(_=a),_>=0&&a-_>=.127&&(_=-1,c=l=a,i.hammer(),b=jh(0,b-1),o.fix[o.idx]++,t.hp=Qh(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(T=!0,x=a));let xe=_>=0?.88*qn((a-_)/.127):1-qn((a-c)/.276);o.busy=b>0||_>=0,o.hit=xe,o.done=T,o.moving=ie<1||u<1,o.label=se[2],te=o.moving?1:0;let F=qn(u),ue=-.31+(E+.31)*F,de=.102*(1-qn((Math.abs(C)-.26)/.13))*(1-qn((-ue-1.03)/.22));if(n.group.position.set(C*F,1.133+.063*(ue+1.5)+de+.012*te*ii(24*a),ue),o.travel=ie,o.cheer=H&&o.done?qn((a-x-.28)*3)*(1-qn((a-x-1.72)*2)):0,o.crew){let ve=1-qn((a-y)/1.38);n.group.position.y+=.135*ve+.018*ii(a*15)*te,n.group.rotation.y=.1*ii(14*a)*te-.44*o.cheer,n.group.rotation.x=-.2*te,H||(te=0)}else n.group.rotation.x=0;n.group.visible=u>.015&&(!o.crew||H),n.group.scale.setScalar(jh(.01,F)),n.update(a,xe,o.mode==="eyes"&&u>.8,te,o.cheer)}r.forEach((H,se)=>H.update(a,o.fix[se],se===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,re&&!o.demo?(h=Fe(h+(le.steer||0)*$*7,-6.3,6.3),t.v=Fe(t.v+(le.gas?10:le.brake?-14:0)*$,12,39)):(h*=ku(-$*1.5),t.v+=(25+2*ii(a*.85)-t.v)*(1-ku(-$*1.5))),t.s+=$*t.v,o.distance=Qh(900,t.s-38);let Me=a%36,ae=[h,-4.8,4.8,-4.4],K=[0,-35+Me*6,46-Me*4,28+Me*2];for(let H of e.list){let se=H.i;H.s=t.s+K[se],se&&(H.v=t.v+[0,6,-4,2][se]),H.x=vt(H.s)+ae[se]+(se?.36*ii(a+se):0),H.y=Re(H.x,H.s),H.yaw=$h(Mi(H.s))+(se||!re?0:(le.steer||0)*.113),H.pitch=$h((Re(H.x,H.s+1)-Re(H.x,H.s-1))*.5),H.roll=$h((Re(H.x+.9,H.s)-Re(H.x-.9,H.s))*.556),H.vx=H.v*ii(H.yaw),H.steer=Fe(Mi(H.s+6)-Mi(H.s-6),-.5,.5)}i.update(t.v,te*(re?0:1))}let G=new ed,ee=new ed,j=new ed;function ye($,le,re){let te=re.children[0];if(s.parent!==te&&te.add(s),te.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let ae=n.group.position;if(o.pilot){let K=ii(o.yaw),H=td(o.yaw),se=td(o.pitch);G.set(ae.x-.065*K,ae.y+.51,ae.z+.065*H),ee.set(G.x+K*se,G.y-ii(o.pitch),G.z-H*se)}else G.set(ae.x,ae.y+.51+.004*ii(a*19),ae.z+.065),ee.set(ae.x+.032+.6*o.turn,ae.y+.113+.455*o.look,ae.z-.382);$.fov=70,$.near=.026}else if(o.crew){let ae=o.deployed?qn((a-y)/1.37):0,K=n.group.position,H=jh(0,.94-$.aspect)*1.85,se=K.x*ae,ie=-1.06+(K.z+1.1)*ae;G.set(se-1.43+.38*ae+.15*ii(a*.71),2.39-.37*ae+H*.39,ie-3.18+1.4*ae-H),ee.set(se*.89,1.43+ae*.023,ie-.062),$.fov=35+H*7,$.near=.056}else if(o.mode==="drive")G.set(0,3.54,7.4),ee.set(0,1.16,-7.8),$.fov=57,$.near=.14;else{let ae=o.demo?1-qn((a-.22)/2.04)+qn((a-12.1)/2.6):.105,K=ii(a*.43)*.27;G.set(-1.71-1.7*ae+K,2.03+.58*ae,-3.33-2.72*ae),ee.set(-.075,1.395-.32*ae,-1.03+.96*ae),$.fov=37,$.near=.074}$.position.copy(te.localToWorld(G)),le.copy(te.localToWorld(ee)),$.lookAt(le),$.updateProjectionMatrix(),$.updateMatrixWorld(),o.marks=r.map(({part:ae})=>(j.set(0,.104,0),ae.localToWorld(j).project($),[(1+j.x)*50,(1-j.y)*50,j.z]))}return{sim:e,p:t,state:o,view:ye,update:k,act:P,bot:n}}var Ke=i=>document.getElementById(i),qu=[...document.querySelectorAll(".mark")],w1=[...document.querySelectorAll(".panelButton")],ol=new Set,Cs=i=>ol.has(i),Zu=_1(),Lt=S1(Zu),be=Lt.state,Gu=["Left intake","Nose plate","Right intake"],qr=!1,id=!1,rd=!1,Is=!1,Yr=!1,Hu=new URLSearchParams(location.search),P_=fd(),Bi=hd(Ke,be,al,Hu),Ps,Wu,Yu=!1,nd=0,Xu=0,gt=(i,e)=>{Ke(i).textContent!==String(e)&&(Ke(i).textContent=e)};function al(){if(!id){id=!0,qr=!0;try{Zu.start()}catch{qr=!1}gt("sound",qr?"Sound on":"Sound off")}}function Rs(){Yu||(Yu=!0,Ps=y1(Ke("road"),Lt),Ps.reset(),Wu?.dispose(),Ke("quality").hidden=!0,gt("renderer","Lite"))}function D_(){if(new URLSearchParams(location.search).has("lite"))return Rs();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return Rs();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return Rs();i.addEventListener("webglcontextlost",Rs),Wu=new Ha({canvas:i,context:e,antialias:!1,alpha:!1}),Wu.setSize(innerWidth,innerHeight,!1),Ps=d1(Ke("road"),Wu,Lt),Ps.reset(Lt.sim)}catch{Rs()}}function Yt(i){al(),Yr=!1,be.crew&&i==="reset"?Lt.act("standby"):be.crew&&i==="cycle"?Lt.act("drive"):be.pilot&&i==="reset"?(Lt.act("restart"),Lt.act("pilot")):be.pilot&&typeof i=="number"?Lt.act("strike"):i==="try"||i==="reset"?(Lt.act("restart"),Lt.act("camera"),i==="try"&&Lt.act("repair")):i==="cycle"?Lt.act(be.mode==="drive"?"camera":"drive"):typeof i=="number"?(be.mode==="drive"&&Lt.act("camera"),Lt.act(i),Lt.act("repair")):Lt.act(i),gt("status",i==="demo"?"Replaying demo":i==="cycle"&&be.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+Gu[be.idx]:"Switching view")}Ke("sound").onclick=()=>{if(!id){al();return}qr=!qr,Zu.mute(!qr),gt("sound",qr?"Sound on":"Sound off")};Ke("deploy").onclick=()=>Yt("deploy");Ke("pilot").onclick=()=>Yt("pilot");Ke("replay").onclick=()=>Yt("demo");Ke("reset").onclick=()=>Yt("reset");Ke("eye").onclick=()=>Yt("camera");Ke("exit").onclick=()=>Yt("cycle");Ke("look").onclick=()=>{if(be.pilot)return Yt("center");al(),Yr=!Yr};var T1=-1/0;Ke("primary").onpointerdown=i=>{i.pointerType!=="touch"||!be.pilot||be.mode!=="eyes"||be.done||(i.preventDefault(),T1=performance.now(),Yt("strike"))};Ke("primary").onclick=i=>{i.detail&&performance.now()-T1<650||(be.crew?Yt(be.done?"standby":"deploy"):be.pilot?Yt(be.mode==="drive"?"pilot":be.done?"drive":"strike"):be.demo||be.mode==="drive"&&be.done?Yt("try"):be.mode==="drive"?Yt("camera"):be.done?Yt("drive"):Yt("repair"))};for(let i of[qu,w1])i.forEach((e,t)=>e.onclick=()=>Yt(t));Ke("road").onclick=i=>{if(be.pilot||be.crew)return;if(be.demo){Yt("try");return}if(be.mode==="drive"||be.done)return;if(Yr){Yr=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=be.idx;for(let[s,[o,a,l]]of(be.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?Yt(r):Yt("strike")};var Vu={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!Vu[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(ol.add(e),al(),be.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&Yt(t);return}if(be.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&Yt(t);return}be.mode==="drive"&&["left","right"].includes(Vu[e])||Vu[e]&&Yt(Vu[e])}});addEventListener("keyup",i=>ol.delete(i.code));addEventListener("blur",()=>{ol.clear(),Bi.reset()});document.addEventListener("visibilitychange",()=>{rd=document.hidden,Zu.mute(rd||!qr),ol.clear(),Bi.reset(),Xu=0});function L_(){let i;try{i=navigator.getGamepads?.()}catch{}let e=P_(i,be,Yt),t=Bi.axes;Is=e.connected;let n=(l,c)=>Number(Cs(l))-Number(Cs(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:Cs("Space")||e.hit,look:Cs("KeyW")||Cs("ArrowUp")||e.up||Yr?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||Cs("ArrowUp")||e.gas,brake:s>.23||Cs("ArrowDown")||e.brake}}function U_(i){let e=Bi.enabled;gt("mode",i?"Manual drive":"Autodrive  /  "+(Is?"Pad online":e?"Touch":"Manual bot")),gt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=be.target>=0,n=i?"You have the wheel":be.done?"Armor restored":be.notice>0?be.feedback:be.label+"  \xB7  "+(t?be.fix[be.idx]+"/3  \xB7  In reach":be.pitch<=.32?"Look down":be.range<.45?"Step closer":"Follow the orange dots");gt("status",n),gt("help",i?e?"Move stick up for gas, down to brake":Is?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":be.done?"Take the wheel or reset to practice again":e?(Bi.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":Is?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),gt("primary",i?"Pilot 42":be.done?"Drive":"Hammer"),Ke("primary").disabled=!1,Ke("primary").classList.toggle("armed",t&&!be.done&&!i),Ke("primary").classList.toggle("swing",be.hit>.48),Ke("eye").hidden=Ke("stations").hidden=!0,Ke("look").hidden=i,Ke("exit").hidden=i||be.done,gt("look","Center");let r=Ke("pointer").style;r.left=50+be.x*53+"%",r.top=50+be.z*23+"%",r.transform="translate(-50%,-50%) rotate("+be.yaw+"rad)",Jn.forEach(([s,o],a)=>{let l=Ke("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=be.fix[a]===3?"fixed":a===be.target?"hot":""}),Ke("scope").hidden=i}function F_(){Ke("scope").hidden=Ke("stations").hidden=Ke("eye").hidden=Ke("look").hidden=!0,Ke("exit").hidden=Ke("reset").hidden=!1,Ke("primary").disabled=!1;for(let i of qu)i.hidden=!0;gt("primary",be.done?"Reset track":be.deployed?"Recall 42":"Deploy 42"),gt("exit","Drive"),gt("view","42   /   Exterior"),gt("mode","Autodrive  /  "+(be.deployed?be.done?"All clear":"Repairing":"Standby")),gt("status",be.done?"42  /  Armor restored":be.deployed?be.label+"  \xB7  "+(be.moving?"Crawling":be.fix[be.idx]===3?"Repaired":be.fix[be.idx]+" / 3 hits"):"42 ready  /  "+(3-be.fix.filter(i=>i===3).length)+" panels left"),gt("help",be.done?"Drive or reset the repair loop":Is?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function N_(){let i=be.mode==="drive",e=be.mode==="eyes",t=be.fix.filter(r=>r===3).length;if(Bi.refresh(),document.body.classList.toggle("crew",be.crew),Ke("deploy").hidden=be.crew||be.done&&be.pilot,gt("pilot","Pilot 42"),gt("reset","Reset"),Ke("pilot").hidden=be.pilot,Ke("layout").hidden=!(be.pilot&&Bi.enabled),Ke("quality").href=be.pilot?"?lite=1&pilot=1"+(Bi.enabled?"&layout="+Bi.layout:""):be.crew?"?lite=1&crew=1":"?lite=1",gt("hp",Lt.p.hp),gt("repaired",t+" / 3 repaired"),Ke("bar").firstElementChild.style.cssText="width:"+Lt.p.hp+"%;background:"+(be.done?"var(--mint)":"var(--orange)"),gt("mph",Math.round(Lt.p.v*2.237)),gt("lap","Loop "+String(be.loop).padStart(2,"0")+"  \xB7  "+Math.floor(be.distance)+" / 900 m"),be.crew){F_();return}if(be.pilot){Ke("reset").hidden=!1,gt("exit","Drive");for(let r of qu)r.hidden=!0;U_(i);return}Ke("scope").hidden=!0;let n=be.fix[be.idx]<3?be.idx:be.fix.findIndex(r=>r<3);gt("mode",be.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),gt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),gt("status",be.done?"Armor restored":i?"You have the wheel":be.look>.55?"Road ahead":be.label+"   /   "+(be.moving?"Moving":be.fix[be.idx]===3?"Repaired":be.fix[be.idx]+" of 3 strikes")),gt("help",be.demo?"Click Start repair to fix the first panel.":i?Is?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":be.done?"All panels repaired. Take the wheel or reset.":Is?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),gt("primary",be.demo||i&&be.done?"Start repair":i?"Pilot 42":be.done?"Drive":be.busy?"Repairing\u2026":"Repair "+Gu[n]),Ke("primary").disabled=!!(be.busy&&!be.demo&&!i&&!be.done),Ke("eye").hidden=i||be.demo,Ke("look").hidden=!e||be.demo,Ke("exit").hidden=i||be.done||be.demo,Ke("reset").hidden=be.demo,Ke("stations").hidden=be.demo||i||be.done,gt("look",Yr?"Look down":"Look up"),gt("eye",e?"Exterior":"Bot view"),gt("exit","Drive"),Ke("primary").classList.remove("armed","swing"),w1.forEach((r,s)=>{r.textContent=Gu[s]+"  "+(be.fix[s]===3?"\u2713":be.fix[s]+"/3"),r.className="panelButton "+(be.fix[s]===3?"fixed":s===be.idx?"active":""),r.disabled=be.fix[s]===3}),qu.forEach((r,s)=>{let[o,a,l]=be.marks?.[s]||[0,0,2];r.hidden=i||be.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||be.fix[s]===3||be.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===be.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+be.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+Gu[s]))})}function A1(i){let e=Xu?(i-Xu)*.001:.016;if(Xu=i,!rd){Yu||(nd=e>.18?nd+1:0,(nd>=3||e>1.5)&&Rs());let t=L_(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);Lt.update(r,t),n-=r,(be.wrapped||be.time<.07)&&(Yr=!1,Ps.replay())}while(n>1e-5);try{Ps.draw(Lt.sim,Lt.p,Math.min(e,.064),0)}catch(r){if(Yu)throw r;Rs(),Ps.draw(Lt.sim,Lt.p,.016,0)}N_(),Ke("load").hidden=!0}requestAnimationFrame(A1)}Hu.has("pilot")||Hu.has("layout")?Lt.act("pilot"):Hu.has("crew")&&Lt.act("standby");Ke("load").querySelector("a").href=be.pilot?"?lite=1&pilot=1"+(Bi.enabled?"&layout="+Bi.layout:""):be.crew?"?lite=1&crew=1":"?lite=1";D_();requestAnimationFrame(A1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
