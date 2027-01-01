(()=>{function ud(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=t(a?.axes[0]),d=t(a?.axes[1]),p=t(a?.axes[2]),x=t(a?.axes[3]),y=c[14]?-1:c[15]?1:f,m=c[12]?-1:c[13]?1:d;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=y<-.65,c[18]=y>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:y,dy:m,pan:p,tilt:x,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function fd(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let m of u)m();a=null}for(let[m,h,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let _=function(){v=null,c[h]=c[b]=0,g.style.transform=""},E=function(A){if(v!==A.pointerId)return;let S=w.getBoundingClientRect(),M=S.width*.36,R=A.clientX-S.left-S.width/2,D=A.clientY-S.top-S.height/2,T=M/Math.max(M,Math.hypot(R,D));c[h]=R*T/M,c[b]=D*T/M,g.style.transform="translate("+R*T+"px,"+D*T+"px)"},w=i(m),g=w.firstElementChild,v;u.push(_),w.onpointerdown=A=>{v==null&&(A.preventDefault(),t(),v=A.pointerId,w.setPointerCapture?.(v),E(A))},w.onpointermove=E,w.onpointerup=w.onpointercancel=w.onlostpointercapture=A=>{A.pointerId===v&&_()}}let d=i("road");d.onpointerdown=m=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:m.pointerId,x:m.clientX,y:m.clientY},d.setPointerCapture?.(m.pointerId))},d.onpointermove=m=>{if(a?.id!==m.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(m.clientX-a.x)*h,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(m.clientY-a.y)*h)),a.x=m.clientX,a.y=m.clientY},d.onpointerup=d.onpointercancel=d.onlostpointercapture=m=>{a?.id===m.pointerId&&(a=null)};function p(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],p();try{localStorage.setItem("dust.repair.layout",o)}catch{}},p();let x="";function y(){let m=e.pilot?e.mode:"guided";x!==m&&(f(),x=m,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",m==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=m==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:y,reset:f,enabled:l,get layout(){return o}}}var D1=["twin","heavy","rocket","twin","heavy"],nr=i=>D1[i]||"twin";var hd=i=>nr(i.model)==="rocket"?1:36;function Ko(i){return nr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var cl=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var L1=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function dd(i){return[i,...L1.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Ds=[16735235,40959,16759809,16716581,13511935,63642];var Kr=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],md=dd(Kr),dn=12e3;var{sin:Qt,cos:Ls,abs:jo,atan:J_,exp:K_,max:U1,min:Ku}=Math,Ue=(i,e,t)=>U1(e,Ku(i,t));function Us(i){return i=Ue(i,0,1),i*i*(3-2*i)}var _i=i=>Us(Ku((i-3920)/260,(6110-i)/260)),Ht=i=>9.64+.55*Qt(i/131)+.32*Qt(i/64)+_i(i)*1.2-.79*Us(Ku((i-6e3)/250,(8050-i)/240)),Jr=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],fl=new Float32Array(dn+1);function pd(i){if(!i||i===Jr.length-1)return 0;let[e,t]=Jr[i],[n,r]=Jr[i-1],[s,o]=Jr[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Jr.length;i++){let[e,t]=Jr[i-1],[n,r]=Jr[i],s=n-e,o=pd(i-1)*s,a=pd(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;fl[l]=t+(r-t)*Us(c)+c*(1-c)*(o*(1-c)-a*c)}}function xt(i){if(i<=0||i>=dn)return 0;let e=Math.floor(i);return fl[e]+(i-e)*(fl[e+1]-fl[e])}var bi=i=>(xt(i+2)-xt(i-2))*.25,oi=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],ul=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],yn=[];function si(i,e,t){yn.push({s:i,x:xt(i)+e,kind:t})}si(65,-2.65,"nitro");si(65,2.65,"shield");for(let i=0;i<oi.length;i++){let[e]=oi[i],t=i%2?1:-1,n=oi[i+1]?.[0]??dn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(si(e+25,s,ul[i%3]),i%4===2&&si(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);si(o,-a,ul[(i+1)%3]),si(o,a,ul[3+[2,3,1,0,1,3][i%6]])}i+1<oi.length&&r>270&&si(n-76,-t*(i%4===1?.25:2.8),ul[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;yn.every(t=>jo(t.s-e)>14)&&oi.every(t=>jo(t[0]-e)>22)&&si(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(yn.some(r=>jo(r.s-n)<14)||oi.some(r=>n>=r[0]-13&&n<r[0]+48))){si(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}si(87,-1.2,"fury");si(245,0,"fury");var $o=yn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<$o.length;i++){let e=Math.round(($o[i]+$o[i-1])/2);if(!($o[i]-$o[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(yn.some(r=>jo(r.s-n)<18)||oi.some(r=>n>=r[0]-15&&n<r[0]+70))){si(n,0,"fury");break}}}yn.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var hl=new Float32Array(dn+1);for(let[i,e,t]of oi)for(let n=-t;n<=t;n++)hl[i+n]=e*.5*(1+Ls(n*Math.PI/t));function F1(i){let e=Math.floor(i);return(i>0&&i<dn?hl[e]+(i-e)*(hl[e+1]-hl[e]):0)+(1-_i(i))*(3.5*Qt(i*.011)+1.3*Qt(i*.023)+.28*Qt(i*.047))+.19*Qt(i*.031)}function Ce(i,e){let t=i-xt(e),n=jo(t);if(n>=240)return 0;let r=1-_i(e),s=0;if(n<84){s=F1(e)+r*(t*.019*Qt(e*.026)+.067*Qt(e*.095+i*.22)+.028*Ls(e*.159-i*.16));let x=Us((n-Ht(e)+1.1)/51);if(x&&(s+=x*(13+8*Qt(e/48+i/26)+3*Qt(i/11+e/17)+6*Ls(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*Qt(.024*e-.013*i)+.15*Qt(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Ls(e*.052+i*.017),l=.058*i-.019*e+.81*Qt(.018*i+.027*e),c=Qt(o+.24*Ls(2*o)+.065*Qt(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=Qt(l*.73+Qt(o)*1.23),d=1.1-1.09*Math.sqrt(f*f+.018),p=1.7+(.09+.91*r)*(u*(16.8+6.5*Ls(a))+5.2*Qt(a*.73)+2.3*Qt(.041*i+.023*e)+d*(2.3+2.8*u));return n<84?s+Us((n-20)/64)*(p-s):p*(1-Us((n-120)/120))}var N1=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function B1(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||N1[i],model:n,bot:!e.name,x:s,s:r,y:Ce(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:hd({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function gd(i=[],e=!1){let t=e?1:Ue(i.length,2,10),n=Array.from({length:t},(r,s)=>B1(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var{sin:$u,cos:O1,hypot:ju,abs:xd,min:Qo,max:ef}=Math,Zn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],Qu=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function z1(i,e){let t=Qu.findIndex(l=>l[0]>=e),[n,r]=Qu[t-1],[s,o]=Qu[t],a=Ue((.39-xd(i))*10,0,1)*Ue(Qo(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*ef(0,1-xd(e-.11)*6)}function vd(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=Qo(2,r+1))}function c(u,f,d,p){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Ue(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let x=$u(i.yaw),y=O1(i.yaw),m=f.dx||0,h=f.dy||0,b=.78*u/ef(1,ju(m,h)),w=Ue(i.z+b*(x*m+y*h),-1.66,1.52),g=.58-.16*Ue(Qo(w+.44,1.53-w)*3,0,1),v=Ue(i.x+b*(y*m-x*h),-g,g),_=Qo(1,ju(v-i.x,w-i.z)/b);i.x=v,i.z=w,i.moving=_>.03,i.notice-=u;let E=v+x*.364+y*.038,A=w-y*.364+x*.038,S=1/0;for(let[M,[R,D]]of Zn.entries()){let T=ju(R-E,D-A);i.fix[M]<3&&T<S&&(S=T,i.idx=M)}return i.target=S<=.198&&i.pitch>.32?i.idx:-1,i.label=Zn[i.idx][2],i.range=S,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=Qo(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:ef(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*_*$u(24*d)+.003*$u(d*19),p.group.position.set(v,z1(v,w)+i.bob,w),p.group.rotation.y=-i.yaw,p.group.scale.setScalar(1),p.group.visible=!0,p.update(d,i.hit,!0,_),_}return{init:o,stop:a,center:s,strike:l,walk:c}}var Kd=0,kf=1,$d=2;var Ua=1,jd=2,Wi=3,Ai=0,mn=1,pt=2,hr=0,ns=1,Vn=2,Vf=3,Gf=4,Qd=5,Dr=100,ep=101,tp=102,np=103,ip=104,rp=200,sp=201,op=202,ap=203,Hl=204,Wl=205,lp=206,cp=207,up=208,fp=209,hp=210,dp=211,pp=212,mp=213,gp=214,Mc=0,Sc=1,wc=2,is=3,Tc=4,Ac=5,Ec=6,Cc=7,Rc=0,xp=1,vp=2,dr=0,yp=1,_p=2,bp=3,Mp=4,Sp=5,wp=6,Tp=7;var Hf=300,us=301,fs=302,mo=303,Ic=304,Fa=306,In=1e3,Ir=1001,ki=1002,kn=1003,Ap=1004;var Na=1005;var Wt=1006,Pc=1007;var gn=1008,Wf=1008,Ci=1009,Xf=1010,qf=1011,go=1012,Dc=1013,Xi=1014,Ri=1015,xo=1016,Lc=1017,Uc=1018,vo=1020,Yf=35902,Zf=35899,Jf=1021,Kf=1022,Dn=1023,eo=1026,yo=1027,Fc=1028,Nc=1029,$f=1030,Bc=1031;var Oc=1033,Ba=33776,Oa=33777,za=33778,ka=33779,zc=35840,kc=35841,Vc=35842,Gc=35843,Hc=36196,Wc=37492,Xc=37496,qc=37808,Yc=37809,Zc=37810,Jc=37811,Kc=37812,$c=37813,jc=37814,Qc=37815,eu=37816,tu=37817,nu=37818,iu=37819,ru=37820,su=37821,ou=36492,au=36494,lu=36495,cu=36283,uu=36284,fu=36285,hu=36286;var da=2300,Xl=2301,Vl=2302,Df=2400,Lf=2401,Uf=2402;var Ep=3200,Cp=3201;var du=0,Rp=1,Ii="",vt="srgb",rs="srgb-linear",pa="linear",St="srgb";var ts=7680;var Ff=519,Ip=512,Pp=513,Dp=514,jf=515,Lp=516,Up=517,Fp=518,Np=519,ql=35044,Ct=35048;var Qf="300 es",Ti=2e3,ma=2001;var ur=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},_n=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var tf=Math.PI/180,Yl=180/Math.PI;function Pr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(_n[i&255]+_n[i>>8&255]+_n[i>>16&255]+_n[i>>24&255]+"-"+_n[e&255]+_n[e>>8&255]+"-"+_n[e>>16&15|64]+_n[e>>24&255]+"-"+_n[t&63|128]+_n[t>>8&255]+"-"+_n[t>>16&255]+_n[t>>24&255]+_n[n&255]+_n[n>>8&255]+_n[n>>16&255]+_n[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function k1(i,e){return(i%e+e)%e}function nf(i,e,t){return(1-t)*i+t*e}function zi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],p=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==d||c!==p||u!==x){let m=1-a,h=l*d+c*p+u*x+f*y,b=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let v=Math.sqrt(w),_=Math.atan2(v,h*b);m=Math.sin(m*_)/v,a=Math.sin(a*_)/v}let g=a*b;if(l=l*m+d*g,c=c*m+p*g,u=u*m+x*g,f=f*m+y*g,m===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*p-c*d,e[t+1]=l*x+u*d+c*f-a*p,e[t+2]=c*x+u*p+a*d-l*f,e[t+3]=u*x-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},H=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(yd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(yd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return rf.copy(this).projectOnVector(e),this.sub(rf)}reflect(e){return this.sub(rf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},rf=new H,yd=new Yt,nt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],x=n[8],y=r[0],m=r[3],h=r[6],b=r[1],w=r[4],g=r[7],v=r[2],_=r[5],E=r[8];return s[0]=o*y+a*b+l*v,s[3]=o*m+a*w+l*_,s[6]=o*h+a*g+l*E,s[1]=c*y+u*b+f*v,s[4]=c*m+u*w+f*_,s[7]=c*h+u*g+f*E,s[2]=d*y+p*b+x*v,s[5]=d*m+p*w+x*_,s[8]=d*h+p*g+x*E,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=t*f+n*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=d*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(sf.makeScale(e,t)),this}rotate(e){return this.premultiply(sf.makeRotation(-e)),this}translate(e,t){return this.premultiply(sf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},sf=new nt;function eh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function to(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Bp(){let i=to("canvas");return i.style.display="block",i}var _d={};function no(i){i in _d||(_d[i]=!0,console.warn(i))}function Op(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var bd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Md=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function V1(){let i={enabled:!0,workingColorSpace:rs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===St&&(r.r=cr(r.r),r.g=cr(r.g),r.b=cr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===St&&(r.r=Qs(r.r),r.g=Qs(r.g),r.b=Qs(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ii?pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return no("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return no("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[rs]:{primaries:e,whitePoint:n,transfer:pa,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:vt},outputColorSpaceConfig:{drawingBufferColorSpace:vt}},[vt]:{primaries:e,whitePoint:n,transfer:St,toXYZ:bd,fromXYZ:Md,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:vt}}}),i}var ht=V1();function cr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Qs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Fs,Zl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Fs===void 0&&(Fs=to("canvas")),Fs.width=e.width,Fs.height=e.height;let r=Fs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Fs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=to("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=cr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(cr(t[n]/255)*255):t[n]=cr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},G1=0,io=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:G1++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(of(r[o].image)):s.push(of(r[o]))}else s=of(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function of(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Zl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var H1=0,af=new H,Mn=class i extends ur{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ir,r=Ir,s=Wt,o=gn,a=Dn,l=Ci,c=i.DEFAULT_ANISOTROPY,u=Ii){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:H1++}),this.uuid=Pr(),this.name="",this.source=new io(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(af).x}get height(){return this.source.getSize(af).y}get depth(){return this.source.getSize(af).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Hf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case In:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case ki:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case In:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case ki:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Mn.DEFAULT_IMAGE=null;Mn.DEFAULT_MAPPING=Hf;Mn.DEFAULT_ANISOTROPY=1;var Mt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,g=(p+1)/2,v=(h+1)/2,_=(u+d)/4,E=(f+y)/4,A=(x+m)/4;return w>g&&w>v?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=_/n,s=E/n):g>v?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=_/r,s=A/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=E/s,r=A/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-x)*(m-x)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(f-y)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Jl=class extends ur{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Mt(0,0,e,t),this.scissorTest=!1,this.viewport=new Mt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Mn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new io(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},li=class extends Jl{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},ga=class extends Mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var Kl=class extends Mn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Vi=class{constructor(e=new H(1/0,1/0,1/0),t=new H(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Mi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Mi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Mi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Mi):Mi.fromBufferAttribute(s,o),Mi.applyMatrix4(e.matrixWorld),this.expandByPoint(Mi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),pl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),pl.copy(n.boundingBox)),pl.applyMatrix4(e.matrixWorld),this.union(pl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Mi),Mi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ea),ml.subVectors(this.max,ea),Ns.subVectors(e.a,ea),Bs.subVectors(e.b,ea),Os.subVectors(e.c,ea),wr.subVectors(Bs,Ns),Tr.subVectors(Os,Bs),$r.subVectors(Ns,Os);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-$r.z,$r.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,$r.z,0,-$r.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-$r.y,$r.x,0];return!lf(t,Ns,Bs,Os,ml)||(t=[1,0,0,0,1,0,0,0,1],!lf(t,Ns,Bs,Os,ml))?!1:(gl.crossVectors(wr,Tr),t=[gl.x,gl.y,gl.z],lf(t,Ns,Bs,Os,ml))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Mi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Mi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(ir[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),ir[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),ir[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),ir[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),ir[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),ir[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),ir[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),ir[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(ir),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},ir=[new H,new H,new H,new H,new H,new H,new H,new H],Mi=new H,pl=new Vi,Ns=new H,Bs=new H,Os=new H,wr=new H,Tr=new H,$r=new H,ea=new H,ml=new H,gl=new H,jr=new H;function lf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){jr.fromArray(i,s);let a=r.x*Math.abs(jr.x)+r.y*Math.abs(jr.y)+r.z*Math.abs(jr.z),l=e.dot(jr),c=t.dot(jr),u=n.dot(jr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var W1=new Vi,ta=new H,cf=new H,Gi=class{constructor(e=new H,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):W1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ta.subVectors(e,this.center);let t=ta.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ta,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(cf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ta.copy(e.center).add(cf)),this.expandByPoint(ta.copy(e.center).sub(cf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},rr=new H,uf=new H,xl=new H,Ar=new H,ff=new H,vl=new H,hf=new H,ro=class{constructor(e=new H,t=new H(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,rr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=rr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(rr.copy(this.origin).addScaledVector(this.direction,t),rr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){uf.copy(e).add(t).multiplyScalar(.5),xl.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(uf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(xl),a=Ar.dot(this.direction),l=-Ar.dot(xl),c=Ar.lengthSq(),u=Math.abs(1-o*o),f,d,p,x;if(u>0)if(f=o*l-a,d=o*a-l,x=s*u,f>=0)if(d>=-x)if(d<=x){let y=1/u;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(uf).addScaledVector(xl,d),p}intersectSphere(e,t){rr.subVectors(e.center,this.origin);let n=rr.dot(this.direction),r=rr.dot(rr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,rr)!==null}intersectTriangle(e,t,n,r,s){ff.subVectors(t,e),vl.subVectors(n,e),hf.crossVectors(ff,vl);let o=this.direction.dot(hf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ar.subVectors(this.origin,e);let l=a*this.direction.dot(vl.crossVectors(Ar,vl));if(l<0)return null;let c=a*this.direction.dot(ff.cross(Ar));if(c<0||l+c>o)return null;let u=-a*Ar.dot(hf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,m)}set(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=x,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/zs.setFromMatrixColumn(e,0).length(),s=1/zs.setFromMatrixColumn(e,1).length(),o=1/zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,x=c*u,y=c*f;t[0]=d+y*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,x=c*u,y=c*f;t[0]=d-y*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-d*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+x,t[10]=d-y*f}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+y,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(X1,e,q1)}lookAt(e,t,n){let r=this.elements;return Jn.subVectors(e,t),Jn.lengthSq()===0&&(Jn.z=1),Jn.normalize(),Er.crossVectors(n,Jn),Er.lengthSq()===0&&(Math.abs(n.z)===1?Jn.x+=1e-4:Jn.z+=1e-4,Jn.normalize(),Er.crossVectors(n,Jn)),Er.normalize(),yl.crossVectors(Jn,Er),r[0]=Er.x,r[4]=yl.x,r[8]=Jn.x,r[1]=Er.y,r[5]=yl.y,r[9]=Jn.y,r[2]=Er.z,r[6]=yl.z,r[10]=Jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],x=n[2],y=n[6],m=n[10],h=n[14],b=n[3],w=n[7],g=n[11],v=n[15],_=r[0],E=r[4],A=r[8],S=r[12],M=r[1],R=r[5],D=r[9],T=r[13],I=r[2],z=r[6],V=r[10],Q=r[14],$=r[3],ve=r[7],K=r[11],ae=r[15];return s[0]=o*_+a*M+l*I+c*$,s[4]=o*E+a*R+l*z+c*ve,s[8]=o*A+a*D+l*V+c*K,s[12]=o*S+a*T+l*Q+c*ae,s[1]=u*_+f*M+d*I+p*$,s[5]=u*E+f*R+d*z+p*ve,s[9]=u*A+f*D+d*V+p*K,s[13]=u*S+f*T+d*Q+p*ae,s[2]=x*_+y*M+m*I+h*$,s[6]=x*E+y*R+m*z+h*ve,s[10]=x*A+y*D+m*V+h*K,s[14]=x*S+y*T+m*Q+h*ae,s[3]=b*_+w*M+g*I+v*$,s[7]=b*E+w*R+g*z+v*ve,s[11]=b*A+w*D+g*V+v*K,s[15]=b*S+w*T+g*Q+v*ae,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],x=e[3],y=e[7],m=e[11],h=e[15];return x*(+s*l*f-r*c*f-s*a*d+n*c*d+r*a*p-n*l*p)+y*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+m*(+t*c*f-t*a*p-s*o*f+n*o*p+s*a*u-n*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],x=e[12],y=e[13],m=e[14],h=e[15],b=f*m*c-y*d*c+y*l*p-a*m*p-f*l*h+a*d*h,w=x*d*c-u*m*c-x*l*p+o*m*p+u*l*h-o*d*h,g=u*y*c-x*f*c+x*a*p-o*y*p-u*a*h+o*f*h,v=x*f*l-u*y*l-x*a*d+o*y*d+u*a*m-o*f*m,_=t*b+n*w+r*g+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/_;return e[0]=b*E,e[1]=(y*d*s-f*m*s-y*r*p+n*m*p+f*r*h-n*d*h)*E,e[2]=(a*m*s-y*l*s+y*r*c-n*m*c-a*r*h+n*l*h)*E,e[3]=(f*l*s-a*d*s-f*r*c+n*d*c+a*r*p-n*l*p)*E,e[4]=w*E,e[5]=(u*m*s-x*d*s+x*r*p-t*m*p-u*r*h+t*d*h)*E,e[6]=(x*l*s-o*m*s-x*r*c+t*m*c+o*r*h-t*l*h)*E,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*E,e[8]=g*E,e[9]=(x*f*s-u*y*s-x*n*p+t*y*p+u*n*h-t*f*h)*E,e[10]=(o*y*s-x*a*s+x*n*c-t*y*c-o*n*h+t*a*h)*E,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*p-t*a*p)*E,e[12]=v*E,e[13]=(u*y*r-x*f*r+x*n*d-t*y*d-u*n*m+t*f*m)*E,e[14]=(x*a*r-o*y*r-x*n*l+t*y*l+o*n*m-t*a*m)*E,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*d+t*a*d)*E,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,x=s*f,y=o*u,m=o*f,h=a*f,b=l*c,w=l*u,g=l*f,v=n.x,_=n.y,E=n.z;return r[0]=(1-(y+h))*v,r[1]=(p+g)*v,r[2]=(x-w)*v,r[3]=0,r[4]=(p-g)*_,r[5]=(1-(d+h))*_,r[6]=(m+b)*_,r[7]=0,r[8]=(x+w)*E,r[9]=(m-b)*E,r[10]=(1-(d+y))*E,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=zs.set(r[0],r[1],r[2]).length(),o=zs.set(r[4],r[5],r[6]).length(),a=zs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Si.copy(this);let c=1/s,u=1/o,f=1/a;return Si.elements[0]*=c,Si.elements[1]*=c,Si.elements[2]*=c,Si.elements[4]*=u,Si.elements[5]*=u,Si.elements[6]*=u,Si.elements[8]*=f,Si.elements[9]*=f,Si.elements[10]*=f,t.setFromRotationMatrix(Si),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ti,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),x,y;if(l)x=s/(o-s),y=o*s/(o-s);else if(a===Ti)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===ma)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ti,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),x,y;if(l)x=1/(o-s),y=o/(o-s);else if(a===Ti)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===ma)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},zs=new H,Si=new lt,X1=new H(0,0,0),q1=new H(1,1,1),Er=new H,yl=new H,Jn=new H,Sd=new lt,wd=new Yt,Sn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Sd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Sd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return wd.setFromEuler(this),this.setFromQuaternion(wd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Sn.DEFAULT_ORDER="XYZ";var xa=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},Y1=0,Td=new H,ks=new Yt,sr=new lt,_l=new H,na=new H,Z1=new H,J1=new Yt,Ad=new H(1,0,0),Ed=new H(0,1,0),Cd=new H(0,0,1),Rd={type:"added"},K1={type:"removed"},Vs={type:"childadded",child:null},df={type:"childremoved",child:null},wt=class i extends ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new H,t=new Sn,n=new Yt,r=new H(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new nt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xa,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.multiply(ks),this}rotateOnWorldAxis(e,t){return ks.setFromAxisAngle(e,t),this.quaternion.premultiply(ks),this}rotateX(e){return this.rotateOnAxis(Ad,e)}rotateY(e){return this.rotateOnAxis(Ed,e)}rotateZ(e){return this.rotateOnAxis(Cd,e)}translateOnAxis(e,t){return Td.copy(e).applyQuaternion(this.quaternion),this.position.add(Td.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Ad,e)}translateY(e){return this.translateOnAxis(Ed,e)}translateZ(e){return this.translateOnAxis(Cd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(sr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?_l.copy(e):_l.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),na.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?sr.lookAt(na,_l,this.up):sr.lookAt(_l,na,this.up),this.quaternion.setFromRotationMatrix(sr),r&&(sr.extractRotation(r.matrixWorld),ks.setFromRotationMatrix(sr),this.quaternion.premultiply(ks.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Rd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(K1),df.child=e,this.dispatchEvent(df),df.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),sr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),sr.multiply(e.parent.matrixWorld)),e.applyMatrix4(sr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Rd),Vs.child=e,this.dispatchEvent(Vs),Vs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,e,Z1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(na,J1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};wt.DEFAULT_UP=new H(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wi=new H,or=new H,pf=new H,ar=new H,Gs=new H,Hs=new H,Id=new H,mf=new H,gf=new H,xf=new H,vf=new Mt,yf=new Mt,_f=new Mt,lr=class i{constructor(e=new H,t=new H,n=new H){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),wi.subVectors(e,t),r.cross(wi);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){wi.subVectors(r,t),or.subVectors(n,t),pf.subVectors(e,t);let o=wi.dot(wi),a=wi.dot(or),l=wi.dot(pf),c=or.dot(or),u=or.dot(pf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ar)===null?!1:ar.x>=0&&ar.y>=0&&ar.x+ar.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,ar)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ar.x),l.addScaledVector(o,ar.y),l.addScaledVector(a,ar.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return vf.setScalar(0),yf.setScalar(0),_f.setScalar(0),vf.fromBufferAttribute(e,t),yf.fromBufferAttribute(e,n),_f.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(vf,s.x),o.addScaledVector(yf,s.y),o.addScaledVector(_f,s.z),o}static isFrontFacing(e,t,n,r){return wi.subVectors(n,t),or.subVectors(e,t),wi.cross(or).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return wi.subVectors(this.c,this.b),or.subVectors(this.a,this.b),wi.cross(or).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Gs.subVectors(r,n),Hs.subVectors(s,n),mf.subVectors(e,n);let l=Gs.dot(mf),c=Hs.dot(mf);if(l<=0&&c<=0)return t.copy(n);gf.subVectors(e,r);let u=Gs.dot(gf),f=Hs.dot(gf);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Gs,o);xf.subVectors(e,s);let p=Gs.dot(xf),x=Hs.dot(xf);if(x>=0&&p<=x)return t.copy(s);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Hs,a);let m=u*x-p*f;if(m<=0&&f-u>=0&&p-x>=0)return Id.subVectors(s,r),a=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(Id,a);let h=1/(m+y+d);return o=y*h,a=d*h,t.copy(n).addScaledVector(Gs,o).addScaledVector(Hs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},zp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},bl={h:0,s:0,l:0};function bf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=vt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=k1(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=bf(o,s,e+1/3),this.g=bf(o,s,e),this.b=bf(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=vt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=vt){let n=zp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=cr(e.r),this.g=cr(e.g),this.b=cr(e.b),this}copyLinearToSRGB(e){return this.r=Qs(e.r),this.g=Qs(e.g),this.b=Qs(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=vt){return ht.workingToColorSpace(bn.copy(this),e),Math.round(st(bn.r*255,0,255))*65536+Math.round(st(bn.g*255,0,255))*256+Math.round(st(bn.b*255,0,255))}getHexString(e=vt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(bn.copy(this),t);let n=bn.r,r=bn.g,s=bn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(bn.copy(this),t),e.r=bn.r,e.g=bn.g,e.b=bn.b,e}getStyle(e=vt){ht.workingToColorSpace(bn.copy(this),e);let t=bn.r,n=bn.g,r=bn.b;return e!==vt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(bl);let n=nf(Cr.h,bl.h,t),r=nf(Cr.s,bl.s,t),s=nf(Cr.l,bl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},bn=new Ve;Ve.NAMES=zp;var $1=0,ci=class extends ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:$1++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=ns,this.side=Ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Hl,this.blendDst=Wl,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=is,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ff,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ts,this.stencilZFail=ts,this.stencilZPass=ts,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ns&&(n.blending=this.blending),this.side!==Ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Hl&&(n.blendSrc=this.blendSrc),this.blendDst!==Wl&&(n.blendDst=this.blendDst),this.blendEquation!==Dr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==is&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ff&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ts&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ts&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ts&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},yt=class extends ci{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new H,Ml=new Fe,j1=0,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:j1++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=ql,this.updateRanges=[],this.gpuType=Ri,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ml.fromBufferAttribute(this,t),Ml.applyMatrix3(e),this.setXY(t,Ml.x,Ml.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=zi(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=zi(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=zi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=zi(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==ql&&(e.usage=this.usage),e}};var va=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ya=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},Q1=0,ai=new lt,Mf=new wt,Ws=new H,Kn=new Vi,ia=new Vi,on=new H,Qe=class i extends ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(eh(e)?ya:va)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return ai.makeRotationFromQuaternion(e),this.applyMatrix4(ai),this}rotateX(e){return ai.makeRotationX(e),this.applyMatrix4(ai),this}rotateY(e){return ai.makeRotationY(e),this.applyMatrix4(ai),this}rotateZ(e){return ai.makeRotationZ(e),this.applyMatrix4(ai),this}translate(e,t,n){return ai.makeTranslation(e,t,n),this.applyMatrix4(ai),this}scale(e,t,n){return ai.makeScale(e,t,n),this.applyMatrix4(ai),this}lookAt(e){return Mf.lookAt(e),Mf.updateMatrix(),this.applyMatrix4(Mf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ws).negate(),this.translate(Ws.x,Ws.y,Ws.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Vi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new H(-1/0,-1/0,-1/0),new H(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Kn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Kn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Kn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Kn.min),this.boundingBox.expandByPoint(Kn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new H,1/0);return}if(e){let n=this.boundingSphere.center;if(Kn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ia.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Kn.min,ia.min),Kn.expandByPoint(on),on.addVectors(Kn.max,ia.max),Kn.expandByPoint(on)):(Kn.expandByPoint(ia.min),Kn.expandByPoint(ia.max))}Kn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(Ws.fromBufferAttribute(e,c),on.add(Ws)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let A=0;A<n.count;A++)a[A]=new H,l[A]=new H;let c=new H,u=new H,f=new H,d=new Fe,p=new Fe,x=new Fe,y=new H,m=new H;function h(A,S,M){c.fromBufferAttribute(n,A),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,A),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),m.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[A].add(y),a[S].add(y),a[M].add(y),l[A].add(m),l[S].add(m),l[M].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let A=0,S=b.length;A<S;++A){let M=b[A],R=M.start,D=M.count;for(let T=R,I=R+D;T<I;T+=3)h(e.getX(T+0),e.getX(T+1),e.getX(T+2))}let w=new H,g=new H,v=new H,_=new H;function E(A){v.fromBufferAttribute(r,A),_.copy(v);let S=a[A];w.copy(S),w.sub(v.multiplyScalar(v.dot(S))).normalize(),g.crossVectors(_,S);let R=g.dot(l[A])<0?-1:1;o.setXYZW(A,w.x,w.y,w.z,R)}for(let A=0,S=b.length;A<S;++A){let M=b[A],R=M.start,D=M.count;for(let T=R,I=R+D;T<I;T+=3)E(e.getX(T+0)),E(e.getX(T+1)),E(e.getX(T+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new H,s=new H,o=new H,a=new H,l=new H,c=new H,u=new H,f=new H;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),y=e.getX(d+1),m=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let h=0;h<u;h++)d[x++]=c[p++]}return new tt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Pd=new lt,Qr=new ro,Sl=new Gi,Dd=new H,wl=new H,Tl=new H,Al=new H,Sf=new H,El=new H,Ld=new H,Cl=new H,et=class extends wt{constructor(e=new Qe,t=new yt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){El.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Sf.fromBufferAttribute(f,e),o?El.addScaledVector(Sf,u):El.addScaledVector(Sf.sub(t),u))}t.add(El)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sl.copy(n.boundingSphere),Sl.applyMatrix4(s),Qr.copy(e.ray).recast(e.near),!(Sl.containsPoint(Qr.origin)===!1&&(Qr.intersectSphere(Sl,Dd)===null||Qr.origin.distanceToSquared(Dd)>(e.far-e.near)**2))&&(Pd.copy(s).invert(),Qr.copy(e.ray).applyMatrix4(Pd),!(n.boundingBox!==null&&Qr.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,Qr)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],h=o[m.materialIndex],b=Math.max(m.start,p.start),w=Math.min(a.count,Math.min(m.start+m.count,p.start+p.count));for(let g=b,v=w;g<v;g+=3){let _=a.getX(g),E=a.getX(g+1),A=a.getX(g+2);r=Rl(this,h,e,n,c,u,f,_,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let m=x,h=y;m<h;m+=3){let b=a.getX(m),w=a.getX(m+1),g=a.getX(m+2);r=Rl(this,o,e,n,c,u,f,b,w,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let m=d[x],h=o[m.materialIndex],b=Math.max(m.start,p.start),w=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let g=b,v=w;g<v;g+=3){let _=g,E=g+1,A=g+2;r=Rl(this,h,e,n,c,u,f,_,E,A),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let m=x,h=y;m<h;m+=3){let b=m,w=m+1,g=m+2;r=Rl(this,o,e,n,c,u,f,b,w,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function em(i,e,t,n,r,s,o,a){let l;if(e.side===mn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ai,a),l===null)return null;Cl.copy(a),Cl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Cl);return c<t.near||c>t.far?null:{distance:c,point:Cl.clone(),object:i}}function Rl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,wl),i.getVertexPosition(l,Tl),i.getVertexPosition(c,Al);let u=em(i,e,t,n,wl,Tl,Al,Ld);if(u){let f=new H;lr.getBarycoord(Ld,wl,Tl,Al,f),r&&(u.uv=lr.getInterpolatedAttribute(r,a,l,c,f,new Fe)),s&&(u.uv1=lr.getInterpolatedAttribute(s,a,l,c,f,new Fe)),o&&(u.normal=lr.getInterpolatedAttribute(o,a,l,c,f,new H),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new H,materialIndex:0};lr.getNormal(wl,Tl,Al,d.normal),u.face=d,u.barycoord=f}return u}var an=class i extends Qe{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function x(y,m,h,b,w,g,v,_,E,A,S){let M=g/E,R=v/A,D=g/2,T=v/2,I=_/2,z=E+1,V=A+1,Q=0,$=0,ve=new H;for(let K=0;K<V;K++){let ae=K*R-T;for(let ie=0;ie<z;ie++){let ee=ie*M-D;ve[y]=ee*b,ve[m]=ae*w,ve[h]=I,c.push(ve.x,ve.y,ve.z),ve[y]=0,ve[m]=0,ve[h]=_>0?1:-1,u.push(ve.x,ve.y,ve.z),f.push(ie/E),f.push(1-K/A),Q+=1}}for(let K=0;K<A;K++)for(let ae=0;ae<E;ae++){let ie=d+ae+z*K,ee=d+ae+z*(K+1),be=d+(ae+1)+z*(K+1),oe=d+(ae+1)+z*K;l.push(ie,ee,oe),l.push(ee,be,oe),$+=6}a.addGroup(p,$,S),p+=$,d+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function hs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function wn(i){let e={};for(let t=0;t<i.length;t++){let n=hs(i[t]);for(let r in n)e[r]=n[r]}return e}function tm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function th(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var kp={clone:hs,merge:wn},nm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,im=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,_t=class extends ci{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=nm,this.fragmentShader=im,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=hs(e.uniforms),this.uniformsGroups=tm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},_a=class extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ti,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rr=new H,Ud=new Fe,Fd=new Fe,pn=class extends _a{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Yl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(tf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Yl*2*Math.atan(Math.tan(tf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Ud,Fd),t.subVectors(Fd,Ud)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(tf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Xs=-90,qs=1,$l=class extends wt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new pn(Xs,qs,e,t);r.layers=this.layers,this.add(r);let s=new pn(Xs,qs,e,t);s.layers=this.layers,this.add(s);let o=new pn(Xs,qs,e,t);o.layers=this.layers,this.add(o);let a=new pn(Xs,qs,e,t);a.layers=this.layers,this.add(a);let l=new pn(Xs,qs,e,t);l.layers=this.layers,this.add(l);let c=new pn(Xs,qs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ti)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===ma)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},ba=class extends Mn{constructor(e=[],t=us,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},jl=class extends li{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new ba(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new an(5,5,5),s=new _t({name:"CubemapFromEquirect",uniforms:hs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:mn,blending:hr});s.uniforms.tEquirect.value=t;let o=new et(r,s),a=t.minFilter;return t.minFilter===gn&&(t.minFilter=Wt),new $l(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},It=class extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}},rm={type:"move"},so=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new H,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new H),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new H,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new H),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(rm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ma=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var oo=class extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Sn,this.environmentIntensity=1,this.environmentRotation=new Sn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Sa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=ql,this.updateRanges=[],this.version=0,this.uuid=Pr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Rn=new H,ao=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyMatrix4(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.applyNormalMatrix(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Rn.fromBufferAttribute(this,t),Rn.transformDirection(e),this.setXYZ(t,Rn.x,Rn.y,Rn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=zi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=zi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=zi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=zi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=zi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},lo=class extends ci{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Ys,ra=new H,Zs=new H,Js=new H,Ks=new Fe,sa=new Fe,Vp=new lt,Il=new H,oa=new H,Pl=new H,Nd=new Fe,wf=new Fe,Bd=new Fe,wa=class extends wt{constructor(e=new lo){if(super(),this.isSprite=!0,this.type="Sprite",Ys===void 0){Ys=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Sa(t,5);Ys.setIndex([0,1,2,0,2,3]),Ys.setAttribute("position",new ao(n,3,0,!1)),Ys.setAttribute("uv",new ao(n,2,3,!1))}this.geometry=Ys,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Zs.setFromMatrixScale(this.matrixWorld),Vp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),Js.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Zs.multiplyScalar(-Js.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Dl(Il.set(-.5,-.5,0),Js,o,Zs,r,s),Dl(oa.set(.5,-.5,0),Js,o,Zs,r,s),Dl(Pl.set(.5,.5,0),Js,o,Zs,r,s),Nd.set(0,0),wf.set(1,0),Bd.set(1,1);let a=e.ray.intersectTriangle(Il,oa,Pl,!1,ra);if(a===null&&(Dl(oa.set(-.5,.5,0),Js,o,Zs,r,s),wf.set(0,1),a=e.ray.intersectTriangle(Il,Pl,oa,!1,ra),a===null))return;let l=e.ray.origin.distanceTo(ra);l<e.near||l>e.far||t.push({distance:l,point:ra.clone(),uv:lr.getInterpolation(ra,Il,oa,Pl,Nd,wf,Bd,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Dl(i,e,t,n,r,s){Ks.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(sa.x=s*Ks.x-r*Ks.y,sa.y=r*Ks.x+s*Ks.y):sa.copy(Ks),i.copy(e),i.x+=sa.x,i.y+=sa.y,i.applyMatrix4(Vp)}var Pn=class extends Mn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=kn,u=kn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class extends tt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},$s=new lt,Od=new lt,Ll=[],zd=new Vi,sm=new lt,aa=new et,la=new Gi,cn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,sm)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Vi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),zd.copy(e.boundingBox).applyMatrix4($s),this.boundingBox.union(zd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Gi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,$s),la.copy(e.boundingSphere).applyMatrix4($s),this.boundingSphere.union(la)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(aa.geometry=this.geometry,aa.material=this.material,aa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),la.copy(this.boundingSphere),la.applyMatrix4(n),e.ray.intersectsSphere(la)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,$s),Od.multiplyMatrices(n,$s),aa.matrixWorld=Od,aa.raycast(e,Ll);for(let o=0,a=Ll.length;o<a;o++){let l=Ll[o];l.instanceId=s,l.object=this,t.push(l)}Ll.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Pn(new Float32Array(r*this.count),r,this.count,Fc,Ri));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Tf=new H,om=new H,am=new nt,Oi=class{constructor(e=new H(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Tf.subVectors(n,t).cross(om.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Tf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||am.getNormalMatrix(e),r=this.coplanarPoint(Tf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},es=new Gi,lm=new Fe(.5,.5),Ul=new H,co=class{constructor(e=new Oi,t=new Oi,n=new Oi,r=new Oi,s=new Oi,o=new Oi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ti,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],p=s[7],x=s[8],y=s[9],m=s[10],h=s[11],b=s[12],w=s[13],g=s[14],v=s[15];if(r[0].setComponents(c-o,p-u,h-x,v-b).normalize(),r[1].setComponents(c+o,p+u,h+x,v+b).normalize(),r[2].setComponents(c+a,p+f,h+y,v+w).normalize(),r[3].setComponents(c-a,p-f,h-y,v-w).normalize(),n)r[4].setComponents(l,d,m,g).normalize(),r[5].setComponents(c-l,p-d,h-m,v-g).normalize();else if(r[4].setComponents(c-l,p-d,h-m,v-g).normalize(),t===Ti)r[5].setComponents(c+l,p+d,h+m,v+g).normalize();else if(t===ma)r[5].setComponents(l,d,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),es.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),es.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(es)}intersectsSprite(e){es.center.set(0,0,0);let t=lm.distanceTo(e.center);return es.radius=.7071067811865476+t,es.applyMatrix4(e.matrixWorld),this.intersectsSphere(es)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Ul.x=r.normal.x>0?e.max.x:e.min.x,Ul.y=r.normal.y>0?e.max.y:e.min.y,Ul.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Ul)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var uo=class extends ci{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},Ql=new H,ec=new H,kd=new lt,ca=new ro,Fl=new Gi,Af=new H,Vd=new H,tc=class extends wt{constructor(e=new Qe,t=new uo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)Ql.fromBufferAttribute(t,r-1),ec.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=Ql.distanceTo(ec);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(r),Fl.radius+=s,e.ray.intersectsSphere(Fl)===!1)return;kd.copy(r).invert(),ca.copy(e.ray).applyMatrix4(kd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=p,m=x-1;y<m;y+=c){let h=u.getX(y),b=u.getX(y+1),w=Nl(this,e,ca,l,h,b,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(x-1),m=u.getX(p),h=Nl(this,e,ca,l,y,m,x-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let y=p,m=x-1;y<m;y+=c){let h=Nl(this,e,ca,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=Nl(this,e,ca,l,x-1,p,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Nl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(Ql.fromBufferAttribute(a,r),ec.fromBufferAttribute(a,s),t.distanceSqToSegment(Ql,ec,Af,Vd)>n)return;Af.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Af);if(!(c<e.near||c>e.far))return{distance:c,point:Vd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Gd=new H,Hd=new H,Ta=class extends tc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Gd.fromBufferAttribute(t,r),Hd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Gd.distanceTo(Hd);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var fo=class extends ci{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Wd=new lt,Nf=new ro,Bl=new Gi,Ol=new H,fr=class extends wt{constructor(e=new Qe,t=new fo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(r),Bl.radius+=s,e.ray.intersectsSphere(Bl)===!1)return;Wd.copy(r).invert(),Nf.copy(e.ray).applyMatrix4(Wd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,y=p;x<y;x++){let m=c.getX(x);Ol.fromBufferAttribute(f,m),Xd(Ol,m,l,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,y=p;x<y;x++)Ol.fromBufferAttribute(f,x),Xd(Ol,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Xd(i,e,t,n,r,s,o){let a=Nf.distanceSqToPoint(i);if(a<t){let l=new H;Nf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var un=class extends Mn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ss=class extends Mn{constructor(e,t,n=Xi,r,s,o,a=kn,l=kn,c,u=eo,f=1){if(u!==eo&&u!==yo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new io(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Aa=class extends Mn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Hi=class i extends Qe{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],p=[],x=0,y=[],m=n/2,h=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(p,2));function b(){let g=new H,v=new H,_=0,E=(t-e)/n;for(let A=0;A<=s;A++){let S=[],M=A/s,R=M*(t-e)+e;for(let D=0;D<=r;D++){let T=D/r,I=T*l+a,z=Math.sin(I),V=Math.cos(I);v.x=R*z,v.y=-M*n+m,v.z=R*V,f.push(v.x,v.y,v.z),g.set(z,E,V).normalize(),d.push(g.x,g.y,g.z),p.push(T,1-M),S.push(x++)}y.push(S)}for(let A=0;A<r;A++)for(let S=0;S<s;S++){let M=y[S][A],R=y[S+1][A],D=y[S+1][A+1],T=y[S][A+1];(e>0||S!==0)&&(u.push(M,R,T),_+=3),(t>0||S!==s-1)&&(u.push(R,D,T),_+=3)}c.addGroup(h,_,0),h+=_}function w(g){let v=x,_=new Fe,E=new H,A=0,S=g===!0?e:t,M=g===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,m*M,0),d.push(0,M,0),p.push(.5,.5),x++;let R=x;for(let D=0;D<=r;D++){let I=D/r*l+a,z=Math.cos(I),V=Math.sin(I);E.x=S*V,E.y=m*M,E.z=S*z,f.push(E.x,E.y,E.z),d.push(0,M,0),_.x=z*.5+.5,_.y=V*.5*M+.5,p.push(_.x,_.y),x++}for(let D=0;D<r;D++){let T=v+D,I=R+D;g===!0?u.push(I,I+1,T):u.push(I+1,I,T),A+=3}c.addGroup(h,A,g===!0?1:2),h+=A}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ui=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Fe:new H);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new H,r=[],s=[],o=[],a=new H,l=new lt;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new H)}s[0]=new H,o[0]=new H;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(st(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(st(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ea=class extends ui{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},nc=class extends Ea{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function nh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var zl=new H,Ef=new nh,Cf=new nh,Rf=new nh,$n=class extends ui{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new H){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(zl.subVectors(r[0],r[1]).add(r[0]),c=zl);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(zl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=zl),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),m=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),Ef.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,y,m),Cf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,y,m),Rf.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(Ef.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Cf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Rf.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Ef.calc(l),Cf.calc(l),Rf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new H().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function qd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function cm(i,e){let t=1-i;return t*t*e}function um(i,e){return 2*(1-i)*i*e}function fm(i,e){return i*i*e}function fa(i,e,t,n){return cm(i,e)+um(i,t)+fm(i,n)}function hm(i,e){let t=1-i;return t*t*t*e}function dm(i,e){let t=1-i;return 3*t*t*i*e}function pm(i,e){return 3*(1-i)*i*i*e}function mm(i,e){return i*i*i*e}function ha(i,e,t,n,r){return hm(i,e)+dm(i,t)+pm(i,n)+mm(i,r)}var ic=class extends ui{constructor(e=new Fe,t=new Fe,n=new Fe,r=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},rc=class extends ui{constructor(e=new H,t=new H,n=new H,r=new H){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(ha(e,r.x,s.x,o.x,a.x),ha(e,r.y,s.y,o.y,a.y),ha(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},sc=class extends ui{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},oc=class extends ui{constructor(e=new H,t=new H){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new H){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new H){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ac=class extends ui{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ca=class extends ui{constructor(e=new H,t=new H,n=new H){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new H){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(fa(e,r.x,s.x,o.x),fa(e,r.y,s.y,o.y),fa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends ui{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(qd(a,l.x,c.x,u.x,f.x),qd(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Fe().fromArray(r))}return this}},gm=Object.freeze({__proto__:null,ArcCurve:nc,CatmullRomCurve3:$n,CubicBezierCurve:ic,CubicBezierCurve3:rc,EllipseCurve:Ea,LineCurve:sc,LineCurve3:oc,QuadraticBezierCurve:ac,QuadraticBezierCurve3:Ca,SplineCurve:lc});var Ei=class i extends Qe{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new H,d=new Fe,p=new H,x=new H,y=new H,m=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-m,p.z=h*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-m,p.z=h*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let b=0;b<=t;b++){let w=n+b*u*r,g=Math.sin(w),v=Math.cos(w);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*g,f.y=e[_].y,f.z=e[_].x*v,o.push(f.x,f.y,f.z),d.x=b/t,d.y=_/(e.length-1),a.push(d.x,d.y);let E=l[3*_+0]*g,A=l[3*_+1],S=l[3*_+0]*v;c.push(E,A,S)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let g=w+b*e.length,v=g,_=g+e.length,E=g+e.length+1,A=g+1;s.push(v,_,A),s.push(E,A,_)}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ot=class i extends Qe{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,p=[],x=[],y=[],m=[];for(let h=0;h<u;h++){let b=h*d-o;for(let w=0;w<c;w++){let g=w*f-s;x.push(g,-b,0),y.push(0,0,1),m.push(w/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let w=b+c*h,g=b+c*(h+1),v=b+1+c*(h+1),_=b+1+c*h;p.push(w,g,_),p.push(g,v,_)}this.setIndex(p),this.setAttribute("position",new Ye(x,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Ra=class i extends Qe{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,d=(t-e)/r,p=new H,x=new Fe;for(let y=0;y<=r;y++){for(let m=0;m<=n;m++){let h=s+m/n*o;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=d}for(let y=0;y<r;y++){let m=y*(n+1);for(let h=0;h<n;h++){let b=h+m,w=b,g=b+n+1,v=b+n+2,_=b+1;a.push(w,g,_),a.push(g,v,_)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $t=class i extends Qe{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new H,d=new H,p=[],x=[],y=[],m=[];for(let h=0;h<=n;h++){let b=[],w=h/n,g=0;h===0&&o===0?g=.5/t:h===n&&l===Math.PI&&(g=-.5/t);for(let v=0;v<=t;v++){let _=v/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+_*s)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),m.push(_+g,1-w),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let w=u[h][b+1],g=u[h][b],v=u[h+1][b],_=u[h+1][b+1];(h!==0||o>0)&&p.push(w,g,_),(h!==n-1||l<Math.PI)&&p.push(g,v,_)}this.setIndex(p),this.setAttribute("position",new Ye(x,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var bt=class i extends Qe{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new H,f=new H,d=new H;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){let y=x/r*s,m=p/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){let y=(r+1)*p+x-1,m=(r+1)*(p-1)+x-1,h=(r+1)*(p-1)+x,b=(r+1)*p+x;o.push(y,m,b),o.push(m,h,b)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lr=class i extends Qe{constructor(e=new Ca(new H(-1,-1,0),new H(-1,1,0),new H(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new H,l=new H,c=new Fe,u=new H,f=[],d=[],p=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(d,3)),this.setAttribute("uv",new Ye(p,2));function y(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),b(),h()}function m(w){u=e.getPointAt(w/t,u);let g=o.normals[w],v=o.binormals[w];for(let _=0;_<=r;_++){let E=_/r*Math.PI*2,A=Math.sin(E),S=-Math.cos(E);l.x=S*g.x+A*v.x,l.y=S*g.y+A*v.y,l.z=S*g.z+A*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=t;w++)for(let g=1;g<=r;g++){let v=(r+1)*(w-1)+(g-1),_=(r+1)*w+(g-1),E=(r+1)*w+g,A=(r+1)*(w-1)+g;x.push(v,_,A),x.push(_,E,A)}}function b(){for(let w=0;w<=t;w++)for(let g=0;g<=r;g++)c.x=w/t,c.y=g/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new gm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ft=class extends ci{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ia=class extends ci{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=du,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Sn,this.combine=Rc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},cc=class extends ci{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Ep,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},uc=class extends ci{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function kl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function xm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var os=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},fc=class extends os{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Df,endingEnd:Df}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Lf:s=e,a=2*t-n;break;case Uf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Lf:o=e,l=2*n-t;break;case Uf:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),y=x*x,m=y*x,h=-d*m+2*d*y-d*x,b=(1+d)*m+(-1.5-2*d)*y+(-.5+d)*x+1,w=(-1-p)*m+(1.5+p)*y+.5*x,g=p*m-p*y;for(let v=0;v!==a;++v)s[v]=h*o[u+v]+b*o[c+v]+w*o[l+v]+g*o[f+v];return s}},hc=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},dc=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},jn=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=kl(t,this.TimeBufferType),this.values=kl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:kl(e.times,Array),values:kl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new dc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new hc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new fc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case da:t=this.InterpolantFactoryMethodDiscrete;break;case Xl:t=this.InterpolantFactoryMethodLinear;break;case Vl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return da;case this.InterpolantFactoryMethodLinear:return Xl;case this.InterpolantFactoryMethodSmooth:return Vl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&xm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Vl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[d+x]||y!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};jn.prototype.ValueTypeName="";jn.prototype.TimeBufferType=Float32Array;jn.prototype.ValueBufferType=Float32Array;jn.prototype.DefaultInterpolation=Xl;var Ur=class extends jn{constructor(e,t,n){super(e,t,n)}};Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=da;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var pc=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}};pc.prototype.ValueTypeName="color";var mc=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}};mc.prototype.ValueTypeName="number";var gc=class extends os{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Pa=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new gc(this.times,this.values,this.getValueSize(),e)}};Pa.prototype.ValueTypeName="quaternion";Pa.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends jn{constructor(e,t,n){super(e,t,n)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=da;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var xc=class extends jn{constructor(e,t,n,r){super(e,t,n,r)}};xc.prototype.ValueTypeName="vector";var Gl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},vc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Gp=new vc,ho=class{constructor(e){this.manager=e!==void 0?e:Gp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};ho.DEFAULT_MATERIAL_NAME="__DEFAULT";var js=new WeakMap,yc=class extends ho{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Gl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=js.get(o);f===void 0&&(f=[],js.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=to("img");function l(){u(),t&&t(this);let f=js.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}js.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Gl.remove(`image:${e}`);let d=js.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(f)}js.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Gl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var as=class extends ho{constructor(e){super(e)}load(e,t,n,r){let s=new Mn,o=new yc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},po=class extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Da=class extends po{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},If=new lt,Yd=new H,Zd=new H,_c=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Ci,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new co,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new Mt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Yd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Yd),Zd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Zd),t.updateMatrixWorld(),If.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(If,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(If)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var Jd=new lt,ua=new H,Pf=new H,Bf=class extends _c{constructor(){super(new pn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new Mt(2,1,1,1),new Mt(0,1,1,1),new Mt(3,1,1,1),new Mt(1,1,1,1),new Mt(3,0,1,1),new Mt(1,0,1,1)],this._cubeDirections=[new H(1,0,0),new H(-1,0,0),new H(0,0,1),new H(0,0,-1),new H(0,1,0),new H(0,-1,0)],this._cubeUps=[new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,1,0),new H(0,0,1),new H(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ua.setFromMatrixPosition(e.matrixWorld),n.position.copy(ua),Pf.copy(n.position),Pf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Pf),n.updateMatrixWorld(),r.makeTranslation(-ua.x,-ua.y,-ua.z),Jd.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Jd,n.coordinateSystem,n.reversedDepth)}},ls=class extends po{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Bf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},cs=class extends _a{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Of=class extends _c{constructor(){super(new cs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},La=class extends po{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new Of}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var fi=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var bc=class extends pn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var ih="\\[\\]\\.:\\/",vm=new RegExp("["+ih+"]","g"),rh="[^"+ih+"]",ym="[^"+ih.replace("\\.","")+"]",_m=/((?:WC+[\/:])*)/.source.replace("WC",rh),bm=/(WCOD+)?/.source.replace("WCOD",ym),Mm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",rh),Sm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",rh),wm=new RegExp("^"+_m+bm+Mm+Sm+"$"),Tm=["material","materials","bones","map"],zf=class{constructor(e,t,n){let r=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(vm,"")}static parseTrackName(e){let t=wm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Tm.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=zf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var e3=new Float32Array(1);function sh(i,e,t,n){let r=Am(n);switch(t){case Jf:return i*e;case Fc:return i*e/r.components*r.byteLength;case Nc:return i*e/r.components*r.byteLength;case $f:return i*e*2/r.components*r.byteLength;case Bc:return i*e*2/r.components*r.byteLength;case Kf:return i*e*3/r.components*r.byteLength;case Dn:return i*e*4/r.components*r.byteLength;case Oc:return i*e*4/r.components*r.byteLength;case Ba:case Oa:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case za:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case kc:case Gc:return Math.max(i,16)*Math.max(e,8)/4;case zc:case Vc:return Math.max(i,8)*Math.max(e,8)/2;case Hc:case Wc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Xc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Yc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case Jc:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case Kc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case $c:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case eu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case tu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ru:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case su:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case ou:case au:case lu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case cu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case fu:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Am(i){switch(i){case Ci:case Xf:return{byteLength:1,components:1};case go:case qf:case xo:return{byteLength:2,components:1};case Lc:case Uc:return{byteLength:2,components:4};case Xi:case Dc:case Ri:return{byteLength:4,components:1};case Yf:case Zf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function h0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Pm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<f.length;p++){let x=f[d],y=f[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let y=f[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Dm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Lm=`#ifdef USE_ALPHAHASH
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
#endif`,Um=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Fm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Nm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Bm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Om=`#ifdef USE_AOMAP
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
#endif`,zm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,km=`#ifdef USE_BATCHING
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
#endif`,Vm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Gm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Hm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Wm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Xm=`#ifdef USE_IRIDESCENCE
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
#endif`,qm=`#ifdef USE_BUMPMAP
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
#endif`,Ym=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Zm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,$m=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,jm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,tg=`#define PI 3.141592653589793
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
} // validated`,ng=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ig=`vec3 transformedNormal = objectNormal;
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
#endif`,rg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,sg=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,og=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,ag=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,lg="gl_FragColor = linearToOutputTexel( gl_FragColor );",cg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,ug=`#ifdef USE_ENVMAP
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
#endif`,fg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,hg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,gg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,xg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,vg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,yg=`#ifdef USE_GRADIENTMAP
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
}`,_g=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,bg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Mg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Sg=`uniform bool receiveShadow;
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
#endif`,wg=`#ifdef USE_ENVMAP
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
#endif`,Tg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Ag=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Eg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Rg=`PhysicalMaterial material;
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
#endif`,Ig=`struct PhysicalMaterial {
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
}`,Pg=`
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
#endif`,Dg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Lg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ug=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Fg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ng=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Bg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Og=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,zg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,kg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Vg=`#if defined( USE_POINTS_UV )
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
#endif`,Gg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Hg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Wg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Xg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,qg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yg=`#ifdef USE_MORPHTARGETS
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
#endif`,Zg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Kg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,$g=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,jg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Qg=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,ex=`#ifdef USE_NORMALMAP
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
#endif`,tx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,nx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ix=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,rx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,sx=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,ox=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,ax=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,lx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,cx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ux=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,fx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,hx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,dx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,px=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,mx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,gx=`float getShadowMask() {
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
}`,xx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,vx=`#ifdef USE_SKINNING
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
#endif`,yx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,bx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Mx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Sx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,wx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Tx=`#ifdef USE_TRANSMISSION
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
#endif`,Ax=`#ifdef USE_TRANSMISSION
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
#endif`,Ex=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Px=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Dx=`uniform sampler2D t2D;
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
}`,Lx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ux=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Bx=`#include <common>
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
}`,Ox=`#if DEPTH_PACKING == 3200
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
}`,zx=`#define DISTANCE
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
}`,kx=`#define DISTANCE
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
}`,Vx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Gx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Hx=`uniform float scale;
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
}`,Wx=`uniform vec3 diffuse;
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
}`,Xx=`#include <common>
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#define LAMBERT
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
}`,Zx=`#define LAMBERT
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
}`,Jx=`#define MATCAP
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
}`,Kx=`#define MATCAP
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
}`,$x=`#define NORMAL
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
}`,jx=`#define NORMAL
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
}`,Qx=`#define PHONG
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
}`,e2=`#define PHONG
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
}`,t2=`#define STANDARD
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
}`,n2=`#define STANDARD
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
}`,i2=`#define TOON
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
}`,r2=`#define TOON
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
}`,s2=`uniform float size;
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
}`,o2=`uniform vec3 diffuse;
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
}`,a2=`#include <common>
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
}`,l2=`uniform vec3 color;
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
}`,c2=`uniform float rotation;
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
}`,u2=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Dm,alphahash_pars_fragment:Lm,alphamap_fragment:Um,alphamap_pars_fragment:Fm,alphatest_fragment:Nm,alphatest_pars_fragment:Bm,aomap_fragment:Om,aomap_pars_fragment:zm,batching_pars_vertex:km,batching_vertex:Vm,begin_vertex:Gm,beginnormal_vertex:Hm,bsdfs:Wm,iridescence_fragment:Xm,bumpmap_pars_fragment:qm,clipping_planes_fragment:Ym,clipping_planes_pars_fragment:Zm,clipping_planes_pars_vertex:Jm,clipping_planes_vertex:Km,color_fragment:$m,color_pars_fragment:jm,color_pars_vertex:Qm,color_vertex:eg,common:tg,cube_uv_reflection_fragment:ng,defaultnormal_vertex:ig,displacementmap_pars_vertex:rg,displacementmap_vertex:sg,emissivemap_fragment:og,emissivemap_pars_fragment:ag,colorspace_fragment:lg,colorspace_pars_fragment:cg,envmap_fragment:ug,envmap_common_pars_fragment:fg,envmap_pars_fragment:hg,envmap_pars_vertex:dg,envmap_physical_pars_fragment:wg,envmap_vertex:pg,fog_vertex:mg,fog_pars_vertex:gg,fog_fragment:xg,fog_pars_fragment:vg,gradientmap_pars_fragment:yg,lightmap_pars_fragment:_g,lights_lambert_fragment:bg,lights_lambert_pars_fragment:Mg,lights_pars_begin:Sg,lights_toon_fragment:Tg,lights_toon_pars_fragment:Ag,lights_phong_fragment:Eg,lights_phong_pars_fragment:Cg,lights_physical_fragment:Rg,lights_physical_pars_fragment:Ig,lights_fragment_begin:Pg,lights_fragment_maps:Dg,lights_fragment_end:Lg,logdepthbuf_fragment:Ug,logdepthbuf_pars_fragment:Fg,logdepthbuf_pars_vertex:Ng,logdepthbuf_vertex:Bg,map_fragment:Og,map_pars_fragment:zg,map_particle_fragment:kg,map_particle_pars_fragment:Vg,metalnessmap_fragment:Gg,metalnessmap_pars_fragment:Hg,morphinstance_vertex:Wg,morphcolor_vertex:Xg,morphnormal_vertex:qg,morphtarget_pars_vertex:Yg,morphtarget_vertex:Zg,normal_fragment_begin:Jg,normal_fragment_maps:Kg,normal_pars_fragment:$g,normal_pars_vertex:jg,normal_vertex:Qg,normalmap_pars_fragment:ex,clearcoat_normal_fragment_begin:tx,clearcoat_normal_fragment_maps:nx,clearcoat_pars_fragment:ix,iridescence_pars_fragment:rx,opaque_fragment:sx,packing:ox,premultiplied_alpha_fragment:ax,project_vertex:lx,dithering_fragment:cx,dithering_pars_fragment:ux,roughnessmap_fragment:fx,roughnessmap_pars_fragment:hx,shadowmap_pars_fragment:dx,shadowmap_pars_vertex:px,shadowmap_vertex:mx,shadowmask_pars_fragment:gx,skinbase_vertex:xx,skinning_pars_vertex:vx,skinning_vertex:yx,skinnormal_vertex:_x,specularmap_fragment:bx,specularmap_pars_fragment:Mx,tonemapping_fragment:Sx,tonemapping_pars_fragment:wx,transmission_fragment:Tx,transmission_pars_fragment:Ax,uv_pars_fragment:Ex,uv_pars_vertex:Cx,uv_vertex:Rx,worldpos_vertex:Ix,background_vert:Px,background_frag:Dx,backgroundCube_vert:Lx,backgroundCube_frag:Ux,cube_vert:Fx,cube_frag:Nx,depth_vert:Bx,depth_frag:Ox,distanceRGBA_vert:zx,distanceRGBA_frag:kx,equirect_vert:Vx,equirect_frag:Gx,linedashed_vert:Hx,linedashed_frag:Wx,meshbasic_vert:Xx,meshbasic_frag:qx,meshlambert_vert:Yx,meshlambert_frag:Zx,meshmatcap_vert:Jx,meshmatcap_frag:Kx,meshnormal_vert:$x,meshnormal_frag:jx,meshphong_vert:Qx,meshphong_frag:e2,meshphysical_vert:t2,meshphysical_frag:n2,meshtoon_vert:i2,meshtoon_frag:r2,points_vert:s2,points_frag:o2,shadow_vert:a2,shadow_frag:l2,sprite_vert:c2,sprite_frag:u2},Ne={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},qi={basic:{uniforms:wn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:wn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:wn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:wn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:wn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:wn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:wn([Ne.points,Ne.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:wn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:wn([Ne.common,Ne.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:wn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:wn([Ne.sprite,Ne.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:wn([Ne.common,Ne.displacementmap,{referencePosition:{value:new H},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:wn([Ne.lights,Ne.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};qi.physical={uniforms:wn([qi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var pu={r:0,b:0,g:0},ds=new Sn,f2=new lt;function h2(i,e,t,n,r,s,o){let a=new Ve(0),l=s===!0?0:1,c,u,f=null,d=0,p=null;function x(w){let g=w.isScene===!0?w.background:null;return g&&g.isTexture&&(g=(w.backgroundBlurriness>0?t:e).get(g)),g}function y(w){let g=!1,v=x(w);v===null?h(a,l):v&&v.isColor&&(h(v,1),g=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,g){let v=x(g);v&&(v.isCubeTexture||v.mapping===Fa)?(u===void 0&&(u=new et(new an(1,1,1),new _t({name:"BackgroundCubeMaterial",uniforms:hs(qi.backgroundCube.uniforms),vertexShader:qi.backgroundCube.vertexShader,fragmentShader:qi.backgroundCube.fragmentShader,side:mn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ds.copy(g.backgroundRotation),ds.x*=-1,ds.y*=-1,ds.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ds.y*=-1,ds.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(f2.makeRotationFromEuler(ds)),u.material.toneMapped=ht.getTransfer(v.colorSpace)!==St,(f!==v||d!==v.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new et(new Ot(2,2),new _t({name:"BackgroundMaterial",uniforms:hs(qi.background.uniforms),vertexShader:qi.background.vertexShader,fragmentShader:qi.background.fragmentShader,side:Ai,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ht.getTransfer(v.colorSpace)!==St,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,g){w.getRGB(pu,th(i)),n.buffers.color.setClear(pu.r,pu.g,pu.b,g,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,g=1){a.set(w),l=g,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:y,addToRenderList:m,dispose:b}}function d2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(M,R,D,T,I){let z=!1,V=f(T,D,R);s!==V&&(s=V,c(s.object)),z=p(M,T,D,I),z&&x(M,T,D,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,g(M,R,D,T),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,R,D){let T=D.wireframe===!0,I=n[M.id];I===void 0&&(I={},n[M.id]=I);let z=I[R.id];z===void 0&&(z={},I[R.id]=z);let V=z[T];return V===void 0&&(V=d(l()),z[T]=V),V}function d(M){let R=[],D=[],T=[];for(let I=0;I<t;I++)R[I]=0,D[I]=0,T[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:D,attributeDivisors:T,object:M,attributes:{},index:null}}function p(M,R,D,T){let I=s.attributes,z=R.attributes,V=0,Q=D.getAttributes();for(let $ in Q)if(Q[$].location>=0){let K=I[$],ae=z[$];if(ae===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(ae=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(ae=M.instanceColor)),K===void 0||K.attribute!==ae||ae&&K.data!==ae.data)return!0;V++}return s.attributesNum!==V||s.index!==T}function x(M,R,D,T){let I={},z=R.attributes,V=0,Q=D.getAttributes();for(let $ in Q)if(Q[$].location>=0){let K=z[$];K===void 0&&($==="instanceMatrix"&&M.instanceMatrix&&(K=M.instanceMatrix),$==="instanceColor"&&M.instanceColor&&(K=M.instanceColor));let ae={};ae.attribute=K,K&&K.data&&(ae.data=K.data),I[$]=ae,V++}s.attributes=I,s.attributesNum=V,s.index=T}function y(){let M=s.newAttributes;for(let R=0,D=M.length;R<D;R++)M[R]=0}function m(M){h(M,0)}function h(M,R){let D=s.newAttributes,T=s.enabledAttributes,I=s.attributeDivisors;D[M]=1,T[M]===0&&(i.enableVertexAttribArray(M),T[M]=1),I[M]!==R&&(i.vertexAttribDivisor(M,R),I[M]=R)}function b(){let M=s.newAttributes,R=s.enabledAttributes;for(let D=0,T=R.length;D<T;D++)R[D]!==M[D]&&(i.disableVertexAttribArray(D),R[D]=0)}function w(M,R,D,T,I,z,V){V===!0?i.vertexAttribIPointer(M,R,D,I,z):i.vertexAttribPointer(M,R,D,T,I,z)}function g(M,R,D,T){y();let I=T.attributes,z=D.getAttributes(),V=R.defaultAttributeValues;for(let Q in z){let $=z[Q];if($.location>=0){let ve=I[Q];if(ve===void 0&&(Q==="instanceMatrix"&&M.instanceMatrix&&(ve=M.instanceMatrix),Q==="instanceColor"&&M.instanceColor&&(ve=M.instanceColor)),ve!==void 0){let K=ve.normalized,ae=ve.itemSize,ie=e.get(ve);if(ie===void 0)continue;let ee=ie.buffer,be=ie.type,oe=ie.bytesPerElement,J=be===i.INT||be===i.UNSIGNED_INT||ve.gpuType===Dc;if(ve.isInterleavedBufferAttribute){let G=ve.data,re=G.stride,ne=ve.offset;if(G.isInstancedInterleavedBuffer){for(let ue=0;ue<$.locationSize;ue++)h($.location+ue,G.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ue=0;ue<$.locationSize;ue++)m($.location+ue);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let ue=0;ue<$.locationSize;ue++)w($.location+ue,ae/$.locationSize,be,K,re*oe,(ne+ae/$.locationSize*ue)*oe,J)}else{if(ve.isInstancedBufferAttribute){for(let G=0;G<$.locationSize;G++)h($.location+G,ve.meshPerAttribute);M.isInstancedMesh!==!0&&T._maxInstanceCount===void 0&&(T._maxInstanceCount=ve.meshPerAttribute*ve.count)}else for(let G=0;G<$.locationSize;G++)m($.location+G);i.bindBuffer(i.ARRAY_BUFFER,ee);for(let G=0;G<$.locationSize;G++)w($.location+G,ae/$.locationSize,be,K,ae*oe,ae/$.locationSize*G*oe,J)}}else if(V!==void 0){let K=V[Q];if(K!==void 0)switch(K.length){case 2:i.vertexAttrib2fv($.location,K);break;case 3:i.vertexAttrib3fv($.location,K);break;case 4:i.vertexAttrib4fv($.location,K);break;default:i.vertexAttrib1fv($.location,K)}}}}b()}function v(){A();for(let M in n){let R=n[M];for(let D in R){let T=R[D];for(let I in T)u(T[I].object),delete T[I];delete R[D]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let D in R){let T=R[D];for(let I in T)u(T[I].object),delete T[I];delete R[D]}delete n[M.id]}function E(M){for(let R in n){let D=n[R];if(D[M.id]===void 0)continue;let T=D[M.id];for(let I in T)u(T[I].object),delete T[I];delete D[M.id]}}function A(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:A,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:E,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function p2(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,n,1)}function l(c,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*d[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function m2(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let E=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(E){return!(E!==Dn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(E){let A=E===xo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(E!==Ci&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Ri&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:g,vertexTextures:v,maxSamples:_}}function g2(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Oi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||r;return r=d,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{let b=s?0:n,w=b*4,g=h.clippingState||null;l.value=g,g=u(x,d,w,p);for(let v=0;v!==w;++v)g[v]=t[v];h.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,x){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let h=p+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,g=p;w!==y;++w,g+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(m,g),m[g+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function x2(i){let e=new WeakMap;function t(o,a){return a===mo?o.mapping=us:a===Ic&&(o.mapping=fs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===mo||a===Ic)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new jl(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var bo=4,Hp=[.125,.215,.35,.446,.526,.582],gs=20,oh=new cs,Wp=new Ve,ah=null,lh=0,ch=0,uh=!1,ms=(1+Math.sqrt(5))/2,_o=1/ms,Xp=[new H(-ms,_o,0),new H(ms,_o,0),new H(-_o,0,ms),new H(_o,0,ms),new H(0,ms,-_o),new H(0,ms,_o),new H(-1,1,-1),new H(1,1,-1),new H(-1,1,1),new H(1,1,1)],v2=new H,xu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=v2}=s;ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Zp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Yp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ah,lh,ch),this._renderer.xr.enabled=uh,e.scissorTest=!1,mu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===us||e.mapping===fs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ah=this._renderer.getRenderTarget(),lh=this._renderer.getActiveCubeFace(),ch=this._renderer.getActiveMipmapLevel(),uh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:xo,format:Dn,colorSpace:rs,depthBuffer:!1},r=qp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=qp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=y2(s)),this._blurMaterial=_2(s,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,oh)}_sceneToCubeUV(e,t,n,r,s){let l=new pn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Wp),f.toneMapping=dr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new yt({name:"PMREM.Background",side:mn,depthWrite:!1,depthTest:!1}),m=new et(new an,y),h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(Wp),h=!0);for(let w=0;w<6;w++){let g=w%3;g===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):g===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let v=this._cubeSize;mu(r,g*v,w>2?v:0,v,v),f.setRenderTarget(r),h&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===us||e.mapping===fs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Zp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Yp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;mu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,oh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Xp[(r-s-1)%Xp.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new et(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*gs-1),y=s/x,m=isFinite(s)?1+Math.floor(u*y):gs;m>gs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${gs}`);let h=[],b=0;for(let E=0;E<gs;++E){let A=E/y,S=Math.exp(-A*A/2);h.push(S),E===0?b+=S:E<m&&(b+=2*S)}for(let E=0;E<h.length;E++)h[E]=h[E]/b;d.envMap.value=e.texture,d.samples.value=m,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=x,d.mipInt.value=w-n;let g=this._sizeLods[r],v=3*g*(r>w-bo?r-w+bo:0),_=4*(this._cubeSize-g);mu(t,v,_,3*g,2*g),l.setRenderTarget(t),l.render(f,oh)}};function y2(i){let e=[],t=[],n=[],r=i,s=i-bo+1+Hp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-bo?l=Hp[o-i+bo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,m=2,h=1,b=new Float32Array(y*x*p),w=new Float32Array(m*x*p),g=new Float32Array(h*x*p);for(let _=0;_<p;_++){let E=_%3*2/3-1,A=_>2?0:-1,S=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];b.set(S,y*x*_),w.set(d,m*x*_);let M=[_,_,_,_,_,_];g.set(M,h*x*_)}let v=new Qe;v.setAttribute("position",new tt(b,y)),v.setAttribute("uv",new tt(w,m)),v.setAttribute("faceIndex",new tt(g,h)),e.push(v),r>bo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function qp(i,e,t){let n=new li(i,e,t);return n.texture.mapping=Fa,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function mu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function _2(i,e,t){let n=new Float32Array(gs),r=new H(0,1,0);return new _t({name:"SphericalGaussianBlur",defines:{n:gs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:_h(),fragmentShader:`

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
		`,blending:hr,depthTest:!1,depthWrite:!1})}function Yp(){return new _t({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:_h(),fragmentShader:`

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
		`,blending:hr,depthTest:!1,depthWrite:!1})}function Zp(){return new _t({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:_h(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hr,depthTest:!1,depthWrite:!1})}function _h(){return`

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
	`}function b2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===mo||l===Ic,u=l===us||l===fs;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new xu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new xu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function M2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&no("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function S2(i,e,t,n){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let b=p.array;y=p.version;for(let w=0,g=b.length;w<g;w+=3){let v=b[w+0],_=b[w+1],E=b[w+2];d.push(v,_,_,E,E,v)}}else if(x!==void 0){let b=x.array;y=x.version;for(let w=0,g=b.length/3-1;w<g;w+=3){let v=w+0,_=w+1,E=w+2;d.push(v,_,_,E,E,v)}}else return;let m=new(eh(d)?ya:va)(d,1);m.version=y;let h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function w2(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*o),t.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,d*o,x),t.update(p,n,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let m=0;for(let h=0;h<x;h++)m+=p[h];t.update(m,n,1)}function f(d,p,x,y){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,y,0,x);let h=0;for(let b=0;b<x;b++)h+=p[b]*y[b];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function T2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function A2(i,e,t){let n=new WeakMap,r=new Mt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){E.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let g=a.attributes.position.count*w,v=1;g>e.maxTextureSize&&(v=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let _=new Float32Array(g*v*4*f),E=new ga(_,g,v,f);E.type=Ri,E.needsUpdate=!0;let A=w*4;for(let M=0;M<f;M++){let R=m[M],D=h[M],T=b[M],I=g*v*4*M;for(let z=0;z<R.count;z++){let V=z*A;p===!0&&(r.fromBufferAttribute(R,z),_[I+V+0]=r.x,_[I+V+1]=r.y,_[I+V+2]=r.z,_[I+V+3]=0),x===!0&&(r.fromBufferAttribute(D,z),_[I+V+4]=r.x,_[I+V+5]=r.y,_[I+V+6]=r.z,_[I+V+7]=0),y===!0&&(r.fromBufferAttribute(T,z),_[I+V+8]=r.x,_[I+V+9]=r.y,_[I+V+10]=r.z,_[I+V+11]=T.itemSize===4?r.w:1)}}d={count:f,texture:E,size:new Fe(g,v)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function E2(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var d0=new Mn,Jp=new ss(1,1),p0=new ga,m0=new Kl,g0=new ba,Kp=[],$p=[],jp=new Float32Array(16),Qp=new Float32Array(9),e0=new Float32Array(4);function So(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=Kp[r];if(s===void 0&&(s=new Float32Array(r),Kp[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function vu(i,e){let t=$p[e];t===void 0&&(t=new Int32Array(e),$p[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function C2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function R2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function I2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function D2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;e0.set(n),i.uniformMatrix2fv(this.addr,!1,e0),tn(t,n)}}function L2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;Qp.set(n),i.uniformMatrix3fv(this.addr,!1,Qp),tn(t,n)}}function U2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;jp.set(n),i.uniformMatrix4fv(this.addr,!1,jp),tn(t,n)}}function F2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function N2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function B2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function z2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function k2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function H2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(Jp.compareFunction=jf,s=Jp):s=d0,t.setTexture2D(e||s,r)}function W2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||m0,r)}function X2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||g0,r)}function q2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||p0,r)}function Y2(i){switch(i){case 5126:return C2;case 35664:return R2;case 35665:return I2;case 35666:return P2;case 35674:return D2;case 35675:return L2;case 35676:return U2;case 5124:case 35670:return F2;case 35667:case 35671:return N2;case 35668:case 35672:return B2;case 35669:case 35673:return O2;case 5125:return z2;case 36294:return k2;case 36295:return V2;case 36296:return G2;case 35678:case 36198:case 36298:case 36306:case 35682:return H2;case 35679:case 36299:case 36307:return W2;case 35680:case 36300:case 36308:case 36293:return X2;case 36289:case 36303:case 36311:case 36292:return q2}}function Z2(i,e){i.uniform1fv(this.addr,e)}function J2(i,e){let t=So(e,this.size,2);i.uniform2fv(this.addr,t)}function K2(i,e){let t=So(e,this.size,3);i.uniform3fv(this.addr,t)}function $2(i,e){let t=So(e,this.size,4);i.uniform4fv(this.addr,t)}function j2(i,e){let t=So(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function Q2(i,e){let t=So(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function ev(i,e){let t=So(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function tv(i,e){i.uniform1iv(this.addr,e)}function nv(i,e){i.uniform2iv(this.addr,e)}function iv(i,e){i.uniform3iv(this.addr,e)}function rv(i,e){i.uniform4iv(this.addr,e)}function sv(i,e){i.uniform1uiv(this.addr,e)}function ov(i,e){i.uniform2uiv(this.addr,e)}function av(i,e){i.uniform3uiv(this.addr,e)}function lv(i,e){i.uniform4uiv(this.addr,e)}function cv(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||d0,s[o])}function uv(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||m0,s[o])}function fv(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||g0,s[o])}function hv(i,e,t){let n=this.cache,r=e.length,s=vu(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||p0,s[o])}function dv(i){switch(i){case 5126:return Z2;case 35664:return J2;case 35665:return K2;case 35666:return $2;case 35674:return j2;case 35675:return Q2;case 35676:return ev;case 5124:case 35670:return tv;case 35667:case 35671:return nv;case 35668:case 35672:return iv;case 35669:case 35673:return rv;case 5125:return sv;case 36294:return ov;case 36295:return av;case 36296:return lv;case 35678:case 36198:case 36298:case 36306:case 35682:return cv;case 35679:case 36299:case 36307:return uv;case 35680:case 36300:case 36308:case 36293:return fv;case 36289:case 36303:case 36311:case 36292:return hv}}var hh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=Y2(t.type)}},dh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=dv(t.type)}},ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},fh=/(\w+)(\])?(\[|\.)?/g;function t0(i,e){i.seq.push(e),i.map[e.id]=e}function pv(i,e,t){let n=i.name,r=n.length;for(fh.lastIndex=0;;){let s=fh.exec(n),o=fh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){t0(t,c===void 0?new hh(a,i,e):new dh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new ph(a),t0(t,f)),t=f}}}var Mo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);pv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function n0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var mv=37297,gv=0;function xv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var i0=new nt;function vv(i){ht._getMatrix(i0,ht.workingColorSpace,i);let e=`mat3( ${i0.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case pa:return[e,"LinearTransferOETF"];case St:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function r0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+xv(i.getShaderSource(e),a)}else return s}function yv(i,e){let t=vv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function _v(i,e){let t;switch(e){case yp:t="Linear";break;case _p:t="Reinhard";break;case bp:t="Cineon";break;case Mp:t="ACESFilmic";break;case wp:t="AgX";break;case Tp:t="Neutral";break;case Sp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var gu=new H;function bv(){ht.getLuminanceCoefficients(gu);let i=gu.x.toFixed(4),e=gu.y.toFixed(4),t=gu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Mv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Va).join(`
`)}function Sv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function wv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Va(i){return i!==""}function s0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function o0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Tv=/^[ \t]*#include +<([\w\d./]+)>/gm;function mh(i){return i.replace(Tv,Ev)}var Av=new Map;function Ev(i,e){let t=it[e];if(t===void 0){let n=Av.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return mh(t)}var Cv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function a0(i){return i.replace(Cv,Rv)}function Rv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function l0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Iv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ua?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===jd?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Wi&&(e="SHADOWMAP_TYPE_VSM"),e}function Pv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:e="ENVMAP_TYPE_CUBE";break;case Fa:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Dv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===fs&&(e="ENVMAP_MODE_REFRACTION"),e}function Lv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Rc:e="ENVMAP_BLENDING_MULTIPLY";break;case xp:e="ENVMAP_BLENDING_MIX";break;case vp:e="ENVMAP_BLENDING_ADD";break}return e}function Uv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Fv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Iv(t),c=Pv(t),u=Dv(t),f=Lv(t),d=Uv(t),p=Mv(t),x=Sv(s),y=r.createProgram(),m,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Va).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Va).join(`
`),h.length>0&&(h+=`
`)):(m=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Va).join(`
`),h=[l0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==dr?"#define TONE_MAPPING":"",t.toneMapping!==dr?it.tonemapping_pars_fragment:"",t.toneMapping!==dr?_v("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,yv("linearToOutputTexel",t.outputColorSpace),bv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Va).join(`
`)),o=mh(o),o=s0(o,t),o=o0(o,t),a=mh(a),a=s0(a,t),a=o0(a,t),o=a0(o),a=a0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===Qf?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Qf?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=b+m+o,g=b+h+a,v=n0(r,r.VERTEX_SHADER,w),_=n0(r,r.FRAGMENT_SHADER,g);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function E(R){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(y)||"",T=r.getShaderInfoLog(v)||"",I=r.getShaderInfoLog(_)||"",z=D.trim(),V=T.trim(),Q=I.trim(),$=!0,ve=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if($=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,v,_);else{let K=r0(r,v,"vertex"),ae=r0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+K+`
`+ae)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(V===""||Q==="")&&(ve=!1);ve&&(R.diagnostics={runnable:$,programLog:z,vertexShader:{log:V,prefix:m},fragmentShader:{log:Q,prefix:h}})}r.deleteShader(v),r.deleteShader(_),A=new Mo(r,y),S=wv(r,y)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let S;this.getAttributes=function(){return S===void 0&&E(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,mv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=gv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var Nv=0,gh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new xh(e),t.set(e,n)),n}},xh=class{constructor(e){this.id=Nv++,this.code=e,this.usedTimes=0}};function Bv(i,e,t,n,r,s,o){let a=new xa,l=new gh,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function m(S,M,R,D,T){let I=D.fog,z=T.geometry,V=S.isMeshStandardMaterial?D.environment:null,Q=(S.isMeshStandardMaterial?t:e).get(S.envMap||V),$=Q&&Q.mapping===Fa?Q.image.height:null,ve=x[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let K=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ae=K!==void 0?K.length:0,ie=0;z.morphAttributes.position!==void 0&&(ie=1),z.morphAttributes.normal!==void 0&&(ie=2),z.morphAttributes.color!==void 0&&(ie=3);let ee,be,oe,J;if(ve){let gt=qi[ve];ee=gt.vertexShader,be=gt.fragmentShader}else ee=S.vertexShader,be=S.fragmentShader,l.update(S),oe=l.getVertexShaderID(S),J=l.getFragmentShaderID(S);let G=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ne=T.isInstancedMesh===!0,ue=T.isBatchedMesh===!0,Pe=!!S.map,ge=!!S.matcap,U=!!Q,ce=!!S.aoMap,he=!!S.lightMap,xe=!!S.bumpMap,ye=!!S.normalMap,Ie=!!S.displacementMap,Ee=!!S.emissiveMap,Se=!!S.metalnessMap,Ge=!!S.roughnessMap,qe=S.anisotropy>0,k=S.clearcoat>0,L=S.dispersion>0,C=S.iridescence>0,F=S.sheen>0,P=S.transmission>0,N=qe&&!!S.anisotropyMap,W=k&&!!S.clearcoatMap,X=k&&!!S.clearcoatNormalMap,j=k&&!!S.clearcoatRoughnessMap,B=C&&!!S.iridescenceMap,q=C&&!!S.iridescenceThicknessMap,Y=F&&!!S.sheenColorMap,fe=F&&!!S.sheenRoughnessMap,de=!!S.specularMap,te=!!S.specularColorMap,we=!!S.specularIntensityMap,Z=P&&!!S.transmissionMap,De=P&&!!S.thicknessMap,Me=!!S.gradientMap,Re=!!S.alphaMap,Ae=S.alphaTest>0,Te=!!S.alphaHash,ze=!!S.extensions,$e=dr;S.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&($e=i.toneMapping);let Tt={shaderID:ve,shaderType:S.type,shaderName:S.name,vertexShader:ee,fragmentShader:be,defines:S.defines,customVertexShaderID:oe,customFragmentShaderID:J,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:ue,batchingColor:ue&&T._colorsTexture!==null,instancing:ne,instancingColor:ne&&T.instanceColor!==null,instancingMorph:ne&&T.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:rs,alphaToCoverage:!!S.alphaToCoverage,map:Pe,matcap:ge,envMap:U,envMapMode:U&&Q.mapping,envMapCubeUVHeight:$,aoMap:ce,lightMap:he,bumpMap:xe,normalMap:ye,displacementMap:d&&Ie,emissiveMap:Ee,normalMapObjectSpace:ye&&S.normalMapType===Rp,normalMapTangentSpace:ye&&S.normalMapType===du,metalnessMap:Se,roughnessMap:Ge,anisotropy:qe,anisotropyMap:N,clearcoat:k,clearcoatMap:W,clearcoatNormalMap:X,clearcoatRoughnessMap:j,dispersion:L,iridescence:C,iridescenceMap:B,iridescenceThicknessMap:q,sheen:F,sheenColorMap:Y,sheenRoughnessMap:fe,specularMap:de,specularColorMap:te,specularIntensityMap:we,transmission:P,transmissionMap:Z,thicknessMap:De,gradientMap:Me,opaque:S.transparent===!1&&S.blending===ns&&S.alphaToCoverage===!1,alphaMap:Re,alphaTest:Ae,alphaHash:Te,combine:S.combine,mapUv:Pe&&y(S.map.channel),aoMapUv:ce&&y(S.aoMap.channel),lightMapUv:he&&y(S.lightMap.channel),bumpMapUv:xe&&y(S.bumpMap.channel),normalMapUv:ye&&y(S.normalMap.channel),displacementMapUv:Ie&&y(S.displacementMap.channel),emissiveMapUv:Ee&&y(S.emissiveMap.channel),metalnessMapUv:Se&&y(S.metalnessMap.channel),roughnessMapUv:Ge&&y(S.roughnessMap.channel),anisotropyMapUv:N&&y(S.anisotropyMap.channel),clearcoatMapUv:W&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:X&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:j&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:B&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:q&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:Y&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:fe&&y(S.sheenRoughnessMap.channel),specularMapUv:de&&y(S.specularMap.channel),specularColorMapUv:te&&y(S.specularColorMap.channel),specularIntensityMapUv:we&&y(S.specularIntensityMap.channel),transmissionMapUv:Z&&y(S.transmissionMap.channel),thicknessMapUv:De&&y(S.thicknessMap.channel),alphaMapUv:Re&&y(S.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ye||qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:T.isPoints===!0&&!!z.attributes.uv&&(Pe||Re),fog:!!I,useFog:S.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:T.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ae,morphTextureStride:ie,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:$e,decodeVideoTexture:Pe&&S.map.isVideoTexture===!0&&ht.getTransfer(S.map.colorSpace)===St,decodeVideoTextureEmissive:Ee&&S.emissiveMap.isVideoTexture===!0&&ht.getTransfer(S.emissiveMap.colorSpace)===St,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===pt,flipSided:S.side===mn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:ze&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(ze&&S.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Tt.vertexUv1s=c.has(1),Tt.vertexUv2s=c.has(2),Tt.vertexUv3s=c.has(3),c.clear(),Tt}function h(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function g(S){let M=x[S.type],R;if(M){let D=qi[M];R=kp.clone(D.uniforms)}else R=S.uniforms;return R}function v(S,M){let R;for(let D=0,T=u.length;D<T;D++){let I=u[D];if(I.cacheKey===M){R=I,++R.usedTimes;break}}return R===void 0&&(R=new Fv(i,M,S,s),u.push(R)),R}function _(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function E(S){l.remove(S)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:g,acquireProgram:v,releaseProgram:_,releaseShaderCache:E,programs:u,dispose:A}}function Ov(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function zv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function c0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function u0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,p,x,y,m){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:m},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=m),e++,h}function a(f,d,p,x,y,m){let h=o(f,d,p,x,y,m);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,x,y,m){let h=o(f,d,p,x,y,m);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||zv),n.length>1&&n.sort(d||c0),r.length>1&&r.sort(d||c0)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function kv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new u0,i.set(n,[o])):r>=s.length?(o=new u0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Vv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new H,color:new Ve};break;case"SpotLight":t={position:new H,direction:new H,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new H,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new H,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new H,halfWidth:new H,halfHeight:new H};break}return i[e.id]=t,t}}}function Gv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Hv=0;function Wv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Xv(i){let e=new Vv,t=Gv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new H);let r=new H,s=new lt,o=new lt;function a(c){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,y=0,m=0,h=0,b=0,w=0,g=0,v=0,_=0,E=0;c.sort(Wv);for(let S=0,M=c.length;S<M;S++){let R=c[S],D=R.color,T=R.intensity,I=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=D.r*T,f+=D.g*T,d+=D.b*T;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],T);E++}else if(R.isDirectionalLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,$=t.get(R);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,n.directionalShadow[p]=$,n.directionalShadowMap[p]=z,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=e.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(D).multiplyScalar(T),V.distance=I,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[y]=V;let Q=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,Q.updateMatrices(R),R.castShadow&&_++),n.spotLightMatrix[y]=Q.matrix,R.castShadow){let $=t.get(R);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,n.spotShadow[y]=$,n.spotShadowMap[y]=z,g++}y++}else if(R.isRectAreaLight){let V=e.get(R);V.color.copy(D).multiplyScalar(T),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=e.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let Q=R.shadow,$=t.get(R);$.shadowIntensity=Q.intensity,$.shadowBias=Q.bias,$.shadowNormalBias=Q.normalBias,$.shadowRadius=Q.radius,$.shadowMapSize=Q.mapSize,$.shadowCameraNear=Q.camera.near,$.shadowCameraFar=Q.camera.far,n.pointShadow[x]=$,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=R.shadow.matrix,w++}n.point[x]=V,x++}else if(R.isHemisphereLight){let V=e.get(R);V.skyColor.copy(R.color).multiplyScalar(T),V.groundColor.copy(R.groundColor).multiplyScalar(T),n.hemi[h]=V,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let A=n.hash;(A.directionalLength!==p||A.pointLength!==x||A.spotLength!==y||A.rectAreaLength!==m||A.hemiLength!==h||A.numDirectionalShadows!==b||A.numPointShadows!==w||A.numSpotShadows!==g||A.numSpotMaps!==v||A.numLightProbes!==E)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=g+v-_,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=E,A.directionalLength=p,A.pointLength=x,A.spotLength=y,A.rectAreaLength=m,A.hemiLength=h,A.numDirectionalShadows=b,A.numPointShadows=w,A.numSpotShadows=g,A.numSpotMaps=v,A.numLightProbes=E,n.version=Hv++)}function l(c,u){let f=0,d=0,p=0,x=0,y=0,m=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let w=c[h];if(w.isDirectionalLight){let g=n.directional[f];g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),f++}else if(w.isSpotLight){let g=n.spot[p];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),p++}else if(w.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),g.halfWidth.set(w.width*.5,0,0),g.halfHeight.set(0,w.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let g=n.point[d];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),d++}else if(w.isHemisphereLight){let g=n.hemi[y];g.direction.setFromMatrixPosition(w.matrixWorld),g.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function f0(i){let e=new Xv(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function qv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new f0(i),e.set(r,[a])):s>=o.length?(a=new f0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Yv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Zv=`uniform sampler2D shadow_pass;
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
}`;function Jv(i,e,t){let n=new co,r=new Fe,s=new Fe,o=new Mt,a=new cc({depthPacking:Cp}),l=new uc,c={},u=t.maxTextureSize,f={[Ai]:mn,[mn]:Ai,[pt]:pt},d=new _t({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Yv,fragmentShader:Zv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new et(x,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ua;let h=this.type;this.render=function(_,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),D=i.state;D.setBlending(hr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let T=h!==Wi&&this.type===Wi,I=h===Wi&&this.type!==Wi;for(let z=0,V=_.length;z<V;z++){let Q=_[z],$=Q.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);let ve=$.getFrameExtents();if(r.multiply(ve),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ve.x),r.x=s.x*ve.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ve.y),r.y=s.y*ve.y,$.mapSize.y=s.y)),$.map===null||T===!0||I===!0){let ae=this.type!==Wi?{minFilter:kn,magFilter:kn}:{};$.map!==null&&$.map.dispose(),$.map=new li(r.x,r.y,ae),$.map.texture.name=Q.name+".shadowMap",$.camera.updateProjectionMatrix()}i.setRenderTarget($.map),i.clear();let K=$.getViewportCount();for(let ae=0;ae<K;ae++){let ie=$.getViewport(ae);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),D.viewport(o),$.updateMatrices(Q,ae),n=$.getFrustum(),g(E,A,$.camera,Q,this.type)}$.isPointLightShadow!==!0&&this.type===Wi&&b($,A),$.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(S,M,R)};function b(_,E){let A=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new li(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(E,null,A,d,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(E,null,A,p,y,null)}function w(_,E,A,S){let M=null,R=A.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)M=R;else if(M=A.isPointLight===!0?l:a,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0||E.alphaToCoverage===!0){let D=M.uuid,T=E.uuid,I=c[D];I===void 0&&(I={},c[D]=I);let z=I[T];z===void 0&&(z=M.clone(),I[T]=z,E.addEventListener("dispose",v)),M=z}if(M.visible=E.visible,M.wireframe=E.wireframe,S===Wi?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:f[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaToCoverage===!0?.5:E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=A}return M}function g(_,E,A,S,M){if(_.visible===!1)return;if(_.layers.test(E.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===Wi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,_.matrixWorld);let T=e.update(_),I=_.material;if(Array.isArray(I)){let z=T.groups;for(let V=0,Q=z.length;V<Q;V++){let $=z[V],ve=I[$.materialIndex];if(ve&&ve.visible){let K=w(_,ve,S,M);_.onBeforeShadow(i,_,E,A,T,K,$),i.renderBufferDirect(A,null,T,K,_,$),_.onAfterShadow(i,_,E,A,T,K,$)}}}else if(I.visible){let z=w(_,I,S,M);_.onBeforeShadow(i,_,E,A,T,z,null),i.renderBufferDirect(A,null,T,z,_,null),_.onAfterShadow(i,_,E,A,T,z,null)}}let D=_.children;for(let T=0,I=D.length;T<I;T++)g(D[T],E,A,S,M)}function v(_){_.target.removeEventListener("dispose",v);for(let A in c){let S=c[A],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var Kv={[Mc]:Sc,[wc]:Ec,[Tc]:Cc,[is]:Ac,[Sc]:Mc,[Ec]:wc,[Cc]:Tc,[Ac]:is};function $v(i,e){function t(){let Z=!1,De=new Mt,Me=null,Re=new Mt(0,0,0,0);return{setMask:function(Ae){Me!==Ae&&!Z&&(i.colorMask(Ae,Ae,Ae,Ae),Me=Ae)},setLocked:function(Ae){Z=Ae},setClear:function(Ae,Te,ze,$e,Tt){Tt===!0&&(Ae*=$e,Te*=$e,ze*=$e),De.set(Ae,Te,ze,$e),Re.equals(De)===!1&&(i.clearColor(Ae,Te,ze,$e),Re.copy(De))},reset:function(){Z=!1,Me=null,Re.set(-1,0,0,0)}}}function n(){let Z=!1,De=!1,Me=null,Re=null,Ae=null;return{setReversed:function(Te){if(De!==Te){let ze=e.get("EXT_clip_control");Te?ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.ZERO_TO_ONE_EXT):ze.clipControlEXT(ze.LOWER_LEFT_EXT,ze.NEGATIVE_ONE_TO_ONE_EXT),De=Te;let $e=Ae;Ae=null,this.setClear($e)}},getReversed:function(){return De},setTest:function(Te){Te?G(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(Te){Me!==Te&&!Z&&(i.depthMask(Te),Me=Te)},setFunc:function(Te){if(De&&(Te=Kv[Te]),Re!==Te){switch(Te){case Mc:i.depthFunc(i.NEVER);break;case Sc:i.depthFunc(i.ALWAYS);break;case wc:i.depthFunc(i.LESS);break;case is:i.depthFunc(i.LEQUAL);break;case Tc:i.depthFunc(i.EQUAL);break;case Ac:i.depthFunc(i.GEQUAL);break;case Ec:i.depthFunc(i.GREATER);break;case Cc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Re=Te}},setLocked:function(Te){Z=Te},setClear:function(Te){Ae!==Te&&(De&&(Te=1-Te),i.clearDepth(Te),Ae=Te)},reset:function(){Z=!1,Me=null,Re=null,Ae=null,De=!1}}}function r(){let Z=!1,De=null,Me=null,Re=null,Ae=null,Te=null,ze=null,$e=null,Tt=null;return{setTest:function(gt){Z||(gt?G(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(gt){De!==gt&&!Z&&(i.stencilMask(gt),De=gt)},setFunc:function(gt,tr,Bi){(Me!==gt||Re!==tr||Ae!==Bi)&&(i.stencilFunc(gt,tr,Bi),Me=gt,Re=tr,Ae=Bi)},setOp:function(gt,tr,Bi){(Te!==gt||ze!==tr||$e!==Bi)&&(i.stencilOp(gt,tr,Bi),Te=gt,ze=tr,$e=Bi)},setLocked:function(gt){Z=gt},setClear:function(gt){Tt!==gt&&(i.clearStencil(gt),Tt=gt)},reset:function(){Z=!1,De=null,Me=null,Re=null,Ae=null,Te=null,ze=null,$e=null,Tt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,p=[],x=null,y=!1,m=null,h=null,b=null,w=null,g=null,v=null,_=null,E=new Ve(0,0,0),A=0,S=!1,M=null,R=null,D=null,T=null,I=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,Q=0,$=i.getParameter(i.VERSION);$.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec($)[1]),V=Q>=1):$.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),V=Q>=2);let ve=null,K={},ae=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),ee=new Mt().fromArray(ae),be=new Mt().fromArray(ie);function oe(Z,De,Me,Re){let Ae=new Uint8Array(4),Te=i.createTexture();i.bindTexture(Z,Te),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let ze=0;ze<Me;ze++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(De,0,i.RGBA,1,1,Re,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(De+ze,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Te}let J={};J[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),J[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),J[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),J[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(is),xe(!1),ye(kf),G(i.CULL_FACE),ce(hr);function G(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function re(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function ne(Z,De){return f[Z]!==De?(i.bindFramebuffer(Z,De),f[Z]=De,Z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=De),Z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=De),!0):!1}function ue(Z,De){let Me=p,Re=!1;if(Z){Me=d.get(De),Me===void 0&&(Me=[],d.set(De,Me));let Ae=Z.textures;if(Me.length!==Ae.length||Me[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,ze=Ae.length;Te<ze;Te++)Me[Te]=i.COLOR_ATTACHMENT0+Te;Me.length=Ae.length,Re=!0}}else Me[0]!==i.BACK&&(Me[0]=i.BACK,Re=!0);Re&&i.drawBuffers(Me)}function Pe(Z){return x!==Z?(i.useProgram(Z),x=Z,!0):!1}let ge={[Dr]:i.FUNC_ADD,[ep]:i.FUNC_SUBTRACT,[tp]:i.FUNC_REVERSE_SUBTRACT};ge[np]=i.MIN,ge[ip]=i.MAX;let U={[rp]:i.ZERO,[sp]:i.ONE,[op]:i.SRC_COLOR,[Hl]:i.SRC_ALPHA,[hp]:i.SRC_ALPHA_SATURATE,[up]:i.DST_COLOR,[lp]:i.DST_ALPHA,[ap]:i.ONE_MINUS_SRC_COLOR,[Wl]:i.ONE_MINUS_SRC_ALPHA,[fp]:i.ONE_MINUS_DST_COLOR,[cp]:i.ONE_MINUS_DST_ALPHA,[dp]:i.CONSTANT_COLOR,[pp]:i.ONE_MINUS_CONSTANT_COLOR,[mp]:i.CONSTANT_ALPHA,[gp]:i.ONE_MINUS_CONSTANT_ALPHA};function ce(Z,De,Me,Re,Ae,Te,ze,$e,Tt,gt){if(Z===hr){y===!0&&(re(i.BLEND),y=!1);return}if(y===!1&&(G(i.BLEND),y=!0),Z!==Qd){if(Z!==m||gt!==S){if((h!==Dr||g!==Dr)&&(i.blendEquation(i.FUNC_ADD),h=Dr,g=Dr),gt)switch(Z){case ns:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFunc(i.ONE,i.ONE);break;case Vf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Gf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case ns:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Vf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Gf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}b=null,w=null,v=null,_=null,E.set(0,0,0),A=0,m=Z,S=gt}return}Ae=Ae||De,Te=Te||Me,ze=ze||Re,(De!==h||Ae!==g)&&(i.blendEquationSeparate(ge[De],ge[Ae]),h=De,g=Ae),(Me!==b||Re!==w||Te!==v||ze!==_)&&(i.blendFuncSeparate(U[Me],U[Re],U[Te],U[ze]),b=Me,w=Re,v=Te,_=ze),($e.equals(E)===!1||Tt!==A)&&(i.blendColor($e.r,$e.g,$e.b,Tt),E.copy($e),A=Tt),m=Z,S=!1}function he(Z,De){Z.side===pt?re(i.CULL_FACE):G(i.CULL_FACE);let Me=Z.side===mn;De&&(Me=!Me),xe(Me),Z.blending===ns&&Z.transparent===!1?ce(hr):ce(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),s.setMask(Z.colorWrite);let Re=Z.stencilWrite;a.setTest(Re),Re&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ee(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function xe(Z){M!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),M=Z)}function ye(Z){Z!==Kd?(G(i.CULL_FACE),Z!==R&&(Z===kf?i.cullFace(i.BACK):Z===$d?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),R=Z}function Ie(Z){Z!==D&&(V&&i.lineWidth(Z),D=Z)}function Ee(Z,De,Me){Z?(G(i.POLYGON_OFFSET_FILL),(T!==De||I!==Me)&&(i.polygonOffset(De,Me),T=De,I=Me)):re(i.POLYGON_OFFSET_FILL)}function Se(Z){Z?G(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Ge(Z){Z===void 0&&(Z=i.TEXTURE0+z-1),ve!==Z&&(i.activeTexture(Z),ve=Z)}function qe(Z,De,Me){Me===void 0&&(ve===null?Me=i.TEXTURE0+z-1:Me=ve);let Re=K[Me];Re===void 0&&(Re={type:void 0,texture:void 0},K[Me]=Re),(Re.type!==Z||Re.texture!==De)&&(ve!==Me&&(i.activeTexture(Me),ve=Me),i.bindTexture(Z,De||J[Z]),Re.type=Z,Re.texture=De)}function k(){let Z=K[ve];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function F(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function P(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function N(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function X(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function j(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function B(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function q(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Y(Z){ee.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),ee.copy(Z))}function fe(Z){be.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),be.copy(Z))}function de(Z,De){let Me=c.get(De);Me===void 0&&(Me=new WeakMap,c.set(De,Me));let Re=Me.get(Z);Re===void 0&&(Re=i.getUniformBlockIndex(De,Z.name),Me.set(Z,Re))}function te(Z,De){let Re=c.get(De).get(Z);l.get(De)!==Re&&(i.uniformBlockBinding(De,Re,Z.__bindingPointIndex),l.set(De,Re))}function we(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ve=null,K={},f={},d=new WeakMap,p=[],x=null,y=!1,m=null,h=null,b=null,w=null,g=null,v=null,_=null,E=new Ve(0,0,0),A=0,S=!1,M=null,R=null,D=null,T=null,I=null,ee.set(0,0,i.canvas.width,i.canvas.height),be.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:re,bindFramebuffer:ne,drawBuffers:ue,useProgram:Pe,setBlending:ce,setMaterial:he,setFlipSided:xe,setCullFace:ye,setLineWidth:Ie,setPolygonOffset:Ee,setScissorTest:Se,activeTexture:Ge,bindTexture:qe,unbindTexture:k,compressedTexImage2D:L,compressedTexImage3D:C,texImage2D:B,texImage3D:q,updateUBOMapping:de,uniformBlockBinding:te,texStorage2D:X,texStorage3D:j,texSubImage2D:F,texSubImage3D:P,compressedTexSubImage2D:N,compressedTexSubImage3D:W,scissor:Y,viewport:fe,reset:we}}function jv(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,L){return p?new OffscreenCanvas(k,L):to("canvas")}function y(k,L,C){let F=1,P=qe(k);if((P.width>C||P.height>C)&&(F=C/Math.max(P.width,P.height)),F<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let N=Math.floor(F*P.width),W=Math.floor(F*P.height);f===void 0&&(f=x(N,W));let X=L?x(N,W):f;return X.width=N,X.height=W,X.getContext("2d").drawImage(k,0,0,N,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+P.width+"x"+P.height+") to ("+N+"x"+W+")."),X}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+P.width+"x"+P.height+")."),k;return k}function m(k){return k.generateMipmaps}function h(k){i.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(k,L,C,F,P=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let N=L;if(L===i.RED&&(C===i.FLOAT&&(N=i.R32F),C===i.HALF_FLOAT&&(N=i.R16F),C===i.UNSIGNED_BYTE&&(N=i.R8)),L===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(N=i.R8UI),C===i.UNSIGNED_SHORT&&(N=i.R16UI),C===i.UNSIGNED_INT&&(N=i.R32UI),C===i.BYTE&&(N=i.R8I),C===i.SHORT&&(N=i.R16I),C===i.INT&&(N=i.R32I)),L===i.RG&&(C===i.FLOAT&&(N=i.RG32F),C===i.HALF_FLOAT&&(N=i.RG16F),C===i.UNSIGNED_BYTE&&(N=i.RG8)),L===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(N=i.RG8UI),C===i.UNSIGNED_SHORT&&(N=i.RG16UI),C===i.UNSIGNED_INT&&(N=i.RG32UI),C===i.BYTE&&(N=i.RG8I),C===i.SHORT&&(N=i.RG16I),C===i.INT&&(N=i.RG32I)),L===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(N=i.RGB8UI),C===i.UNSIGNED_SHORT&&(N=i.RGB16UI),C===i.UNSIGNED_INT&&(N=i.RGB32UI),C===i.BYTE&&(N=i.RGB8I),C===i.SHORT&&(N=i.RGB16I),C===i.INT&&(N=i.RGB32I)),L===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(N=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(N=i.RGBA16UI),C===i.UNSIGNED_INT&&(N=i.RGBA32UI),C===i.BYTE&&(N=i.RGBA8I),C===i.SHORT&&(N=i.RGBA16I),C===i.INT&&(N=i.RGBA32I)),L===i.RGB&&(C===i.UNSIGNED_INT_5_9_9_9_REV&&(N=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(N=i.R11F_G11F_B10F)),L===i.RGBA){let W=P?pa:ht.getTransfer(F);C===i.FLOAT&&(N=i.RGBA32F),C===i.HALF_FLOAT&&(N=i.RGBA16F),C===i.UNSIGNED_BYTE&&(N=W===St?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(N=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(N=i.RGB5_A1)}return(N===i.R16F||N===i.R32F||N===i.RG16F||N===i.RG32F||N===i.RGBA16F||N===i.RGBA32F)&&e.get("EXT_color_buffer_float"),N}function g(k,L){let C;return k?L===null||L===Xi||L===vo?C=i.DEPTH24_STENCIL8:L===Ri?C=i.DEPTH32F_STENCIL8:L===go&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Xi||L===vo?C=i.DEPTH_COMPONENT24:L===Ri?C=i.DEPTH_COMPONENT32F:L===go&&(C=i.DEPTH_COMPONENT16),C}function v(k,L){return m(k)===!0||k.isFramebufferTexture&&k.minFilter!==kn&&k.minFilter!==Wt?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function _(k){let L=k.target;L.removeEventListener("dispose",_),A(L),L.isVideoTexture&&u.delete(L)}function E(k){let L=k.target;L.removeEventListener("dispose",E),M(L)}function A(k){let L=n.get(k);if(L.__webglInit===void 0)return;let C=k.source,F=d.get(C);if(F){let P=F[L.__cacheKey];P.usedTimes--,P.usedTimes===0&&S(k),Object.keys(F).length===0&&d.delete(C)}n.remove(k)}function S(k){let L=n.get(k);i.deleteTexture(L.__webglTexture);let C=k.source,F=d.get(C);delete F[L.__cacheKey],o.memory.textures--}function M(k){let L=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let F=0;F<6;F++){if(Array.isArray(L.__webglFramebuffer[F]))for(let P=0;P<L.__webglFramebuffer[F].length;P++)i.deleteFramebuffer(L.__webglFramebuffer[F][P]);else i.deleteFramebuffer(L.__webglFramebuffer[F]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[F])}else{if(Array.isArray(L.__webglFramebuffer))for(let F=0;F<L.__webglFramebuffer.length;F++)i.deleteFramebuffer(L.__webglFramebuffer[F]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let F=0;F<L.__webglColorRenderbuffer.length;F++)L.__webglColorRenderbuffer[F]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[F]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let C=k.textures;for(let F=0,P=C.length;F<P;F++){let N=n.get(C[F]);N.__webglTexture&&(i.deleteTexture(N.__webglTexture),o.memory.textures--),n.remove(C[F])}n.remove(k)}let R=0;function D(){R=0}function T(){let k=R;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),R+=1,k}function I(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function z(k,L){let C=n.get(k);if(k.isVideoTexture&&Se(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&C.__version!==k.version){let F=k.image;if(F===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(F.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{J(C,k,L);return}}else k.isExternalTexture&&(C.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+L)}function V(k,L){let C=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&C.__version!==k.version){J(C,k,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+L)}function Q(k,L){let C=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&C.__version!==k.version){J(C,k,L);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+L)}function $(k,L){let C=n.get(k);if(k.version>0&&C.__version!==k.version){G(C,k,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+L)}let ve={[In]:i.REPEAT,[Ir]:i.CLAMP_TO_EDGE,[ki]:i.MIRRORED_REPEAT},K={[kn]:i.NEAREST,[Ap]:i.NEAREST_MIPMAP_NEAREST,[Na]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Pc]:i.LINEAR_MIPMAP_NEAREST,[gn]:i.LINEAR_MIPMAP_LINEAR},ae={[Ip]:i.NEVER,[Np]:i.ALWAYS,[Pp]:i.LESS,[jf]:i.LEQUAL,[Dp]:i.EQUAL,[Fp]:i.GEQUAL,[Lp]:i.GREATER,[Up]:i.NOTEQUAL};function ie(k,L){if(L.type===Ri&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Wt||L.magFilter===Pc||L.magFilter===Na||L.magFilter===gn||L.minFilter===Wt||L.minFilter===Pc||L.minFilter===Na||L.minFilter===gn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ve[L.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ve[L.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ve[L.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,K[L.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,K[L.minFilter]),L.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,ae[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===kn||L.minFilter!==Na&&L.minFilter!==gn||L.type===Ri&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function ee(k,L){let C=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",_));let F=L.source,P=d.get(F);P===void 0&&(P={},d.set(F,P));let N=I(L);if(N!==k.__cacheKey){P[N]===void 0&&(P[N]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),P[N].usedTimes++;let W=P[k.__cacheKey];W!==void 0&&(P[k.__cacheKey].usedTimes--,W.usedTimes===0&&S(L)),k.__cacheKey=N,k.__webglTexture=P[N].texture}return C}function be(k,L,C){return Math.floor(Math.floor(k/C)/L)}function oe(k,L,C,F){let N=k.updateRanges;if(N.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,C,F,L.data);else{N.sort((q,Y)=>q.start-Y.start);let W=0;for(let q=1;q<N.length;q++){let Y=N[W],fe=N[q],de=Y.start+Y.count,te=be(fe.start,L.width,4),we=be(Y.start,L.width,4);fe.start<=de+1&&te===we&&be(fe.start+fe.count-1,L.width,4)===te?Y.count=Math.max(Y.count,fe.start+fe.count-Y.start):(++W,N[W]=fe)}N.length=W+1;let X=i.getParameter(i.UNPACK_ROW_LENGTH),j=i.getParameter(i.UNPACK_SKIP_PIXELS),B=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let q=0,Y=N.length;q<Y;q++){let fe=N[q],de=Math.floor(fe.start/4),te=Math.ceil(fe.count/4),we=de%L.width,Z=Math.floor(de/L.width),De=te,Me=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,we),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,we,Z,De,Me,C,F,L.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,X),i.pixelStorei(i.UNPACK_SKIP_PIXELS,j),i.pixelStorei(i.UNPACK_SKIP_ROWS,B)}}function J(k,L,C){let F=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(F=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(F=i.TEXTURE_3D);let P=ee(k,L),N=L.source;t.bindTexture(F,k.__webglTexture,i.TEXTURE0+C);let W=n.get(N);if(N.version!==W.__version||P===!0){t.activeTexture(i.TEXTURE0+C);let X=ht.getPrimaries(ht.workingColorSpace),j=L.colorSpace===Ii?null:ht.getPrimaries(L.colorSpace),B=L.colorSpace===Ii||X===j?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,B);let q=y(L.image,!1,r.maxTextureSize);q=Ge(L,q);let Y=s.convert(L.format,L.colorSpace),fe=s.convert(L.type),de=w(L.internalFormat,Y,fe,L.colorSpace,L.isVideoTexture);ie(F,L);let te,we=L.mipmaps,Z=L.isVideoTexture!==!0,De=W.__version===void 0||P===!0,Me=N.dataReady,Re=v(L,q);if(L.isDepthTexture)de=g(L.format===yo,L.type),De&&(Z?t.texStorage2D(i.TEXTURE_2D,1,de,q.width,q.height):t.texImage2D(i.TEXTURE_2D,0,de,q.width,q.height,0,Y,fe,null));else if(L.isDataTexture)if(we.length>0){Z&&De&&t.texStorage2D(i.TEXTURE_2D,Re,de,we[0].width,we[0].height);for(let Ae=0,Te=we.length;Ae<Te;Ae++)te=we[Ae],Z?Me&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,te.width,te.height,Y,fe,te.data):t.texImage2D(i.TEXTURE_2D,Ae,de,te.width,te.height,0,Y,fe,te.data);L.generateMipmaps=!1}else Z?(De&&t.texStorage2D(i.TEXTURE_2D,Re,de,q.width,q.height),Me&&oe(L,q,Y,fe)):t.texImage2D(i.TEXTURE_2D,0,de,q.width,q.height,0,Y,fe,q.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){Z&&De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,de,we[0].width,we[0].height,q.depth);for(let Ae=0,Te=we.length;Ae<Te;Ae++)if(te=we[Ae],L.format!==Dn)if(Y!==null)if(Z){if(Me)if(L.layerUpdates.size>0){let ze=sh(te.width,te.height,L.format,L.type);for(let $e of L.layerUpdates){let Tt=te.data.subarray($e*ze/te.data.BYTES_PER_ELEMENT,($e+1)*ze/te.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,$e,te.width,te.height,1,Y,Tt)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,te.width,te.height,q.depth,Y,te.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,de,te.width,te.height,q.depth,0,te.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?Me&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,te.width,te.height,q.depth,Y,fe,te.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,de,te.width,te.height,q.depth,0,Y,fe,te.data)}else{Z&&De&&t.texStorage2D(i.TEXTURE_2D,Re,de,we[0].width,we[0].height);for(let Ae=0,Te=we.length;Ae<Te;Ae++)te=we[Ae],L.format!==Dn?Y!==null?Z?Me&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,te.width,te.height,Y,te.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,de,te.width,te.height,0,te.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?Me&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,te.width,te.height,Y,fe,te.data):t.texImage2D(i.TEXTURE_2D,Ae,de,te.width,te.height,0,Y,fe,te.data)}else if(L.isDataArrayTexture)if(Z){if(De&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Re,de,q.width,q.height,q.depth),Me)if(L.layerUpdates.size>0){let Ae=sh(q.width,q.height,L.format,L.type);for(let Te of L.layerUpdates){let ze=q.data.subarray(Te*Ae/q.data.BYTES_PER_ELEMENT,(Te+1)*Ae/q.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,q.width,q.height,1,Y,fe,ze)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,q.width,q.height,q.depth,Y,fe,q.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,q.width,q.height,q.depth,0,Y,fe,q.data);else if(L.isData3DTexture)Z?(De&&t.texStorage3D(i.TEXTURE_3D,Re,de,q.width,q.height,q.depth),Me&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,q.width,q.height,q.depth,Y,fe,q.data)):t.texImage3D(i.TEXTURE_3D,0,de,q.width,q.height,q.depth,0,Y,fe,q.data);else if(L.isFramebufferTexture){if(De)if(Z)t.texStorage2D(i.TEXTURE_2D,Re,de,q.width,q.height);else{let Ae=q.width,Te=q.height;for(let ze=0;ze<Re;ze++)t.texImage2D(i.TEXTURE_2D,ze,de,Ae,Te,0,Y,fe,null),Ae>>=1,Te>>=1}}else if(we.length>0){if(Z&&De){let Ae=qe(we[0]);t.texStorage2D(i.TEXTURE_2D,Re,de,Ae.width,Ae.height)}for(let Ae=0,Te=we.length;Ae<Te;Ae++)te=we[Ae],Z?Me&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,Y,fe,te):t.texImage2D(i.TEXTURE_2D,Ae,de,Y,fe,te);L.generateMipmaps=!1}else if(Z){if(De){let Ae=qe(q);t.texStorage2D(i.TEXTURE_2D,Re,de,Ae.width,Ae.height)}Me&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,Y,fe,q)}else t.texImage2D(i.TEXTURE_2D,0,de,Y,fe,q);m(L)&&h(F),W.__version=N.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function G(k,L,C){if(L.image.length!==6)return;let F=ee(k,L),P=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+C);let N=n.get(P);if(P.version!==N.__version||F===!0){t.activeTexture(i.TEXTURE0+C);let W=ht.getPrimaries(ht.workingColorSpace),X=L.colorSpace===Ii?null:ht.getPrimaries(L.colorSpace),j=L.colorSpace===Ii||W===X?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,j);let B=L.isCompressedTexture||L.image[0].isCompressedTexture,q=L.image[0]&&L.image[0].isDataTexture,Y=[];for(let Te=0;Te<6;Te++)!B&&!q?Y[Te]=y(L.image[Te],!0,r.maxCubemapSize):Y[Te]=q?L.image[Te].image:L.image[Te],Y[Te]=Ge(L,Y[Te]);let fe=Y[0],de=s.convert(L.format,L.colorSpace),te=s.convert(L.type),we=w(L.internalFormat,de,te,L.colorSpace),Z=L.isVideoTexture!==!0,De=N.__version===void 0||F===!0,Me=P.dataReady,Re=v(L,fe);ie(i.TEXTURE_CUBE_MAP,L);let Ae;if(B){Z&&De&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,we,fe.width,fe.height);for(let Te=0;Te<6;Te++){Ae=Y[Te].mipmaps;for(let ze=0;ze<Ae.length;ze++){let $e=Ae[ze];L.format!==Dn?de!==null?Z?Me&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,0,0,$e.width,$e.height,de,$e.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,we,$e.width,$e.height,0,$e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,0,0,$e.width,$e.height,de,te,$e.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze,we,$e.width,$e.height,0,de,te,$e.data)}}}else{if(Ae=L.mipmaps,Z&&De){Ae.length>0&&Re++;let Te=qe(Y[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Re,we,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(q){Z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,Y[Te].width,Y[Te].height,de,te,Y[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,Y[Te].width,Y[Te].height,0,de,te,Y[Te].data);for(let ze=0;ze<Ae.length;ze++){let Tt=Ae[ze].image[Te].image;Z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,0,0,Tt.width,Tt.height,de,te,Tt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,we,Tt.width,Tt.height,0,de,te,Tt.data)}}else{Z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,de,te,Y[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,we,de,te,Y[Te]);for(let ze=0;ze<Ae.length;ze++){let $e=Ae[ze];Z?Me&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,0,0,de,te,$e.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,ze+1,we,de,te,$e.image[Te])}}}m(L)&&h(i.TEXTURE_CUBE_MAP),N.__version=P.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function re(k,L,C,F,P,N){let W=s.convert(C.format,C.colorSpace),X=s.convert(C.type),j=w(C.internalFormat,W,X,C.colorSpace),B=n.get(L),q=n.get(C);if(q.__renderTarget=L,!B.__hasExternalTextures){let Y=Math.max(1,L.width>>N),fe=Math.max(1,L.height>>N);P===i.TEXTURE_3D||P===i.TEXTURE_2D_ARRAY?t.texImage3D(P,N,j,Y,fe,L.depth,0,W,X,null):t.texImage2D(P,N,j,Y,fe,0,W,X,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Ee(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,F,P,q.__webglTexture,0,Ie(L)):(P===i.TEXTURE_2D||P>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&P<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,F,P,q.__webglTexture,N),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(k,L,C){if(i.bindRenderbuffer(i.RENDERBUFFER,k),L.depthBuffer){let F=L.depthTexture,P=F&&F.isDepthTexture?F.type:null,N=g(L.stencilBuffer,P),W=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=Ie(L);Ee(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,X,N,L.width,L.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,X,N,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,N,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,k)}else{let F=L.textures;for(let P=0;P<F.length;P++){let N=F[P],W=s.convert(N.format,N.colorSpace),X=s.convert(N.type),j=w(N.internalFormat,W,X,N.colorSpace),B=Ie(L);C&&Ee(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,B,j,L.width,L.height):Ee(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,B,j,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,j,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(k,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let F=n.get(L.depthTexture);F.__renderTarget=L,(!F.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),z(L.depthTexture,0);let P=F.__webglTexture,N=Ie(L);if(L.depthTexture.format===eo)Ee(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,P,0);else if(L.depthTexture.format===yo)Ee(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0,N):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,P,0);else throw new Error("Unknown depthTexture format")}function Pe(k){let L=n.get(k),C=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let F=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),F){let P=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,F.removeEventListener("dispose",P)};F.addEventListener("dispose",P),L.__depthDisposeCallback=P}L.__boundDepthTexture=F}if(k.depthTexture&&!L.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let F=k.texture.mipmaps;F&&F.length>0?ue(L.__webglFramebuffer[0],k):ue(L.__webglFramebuffer,k)}else if(C){L.__webglDepthbuffer=[];for(let F=0;F<6;F++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[F]),L.__webglDepthbuffer[F]===void 0)L.__webglDepthbuffer[F]=i.createRenderbuffer(),ne(L.__webglDepthbuffer[F],k,!1);else{let P=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=L.__webglDepthbuffer[F];i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,N)}}else{let F=k.texture.mipmaps;if(F&&F.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),ne(L.__webglDepthbuffer,k,!1);else{let P=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,N=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,N),i.framebufferRenderbuffer(i.FRAMEBUFFER,P,i.RENDERBUFFER,N)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(k,L,C){let F=n.get(k);L!==void 0&&re(F.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Pe(k)}function U(k){let L=k.texture,C=n.get(k),F=n.get(L);k.addEventListener("dispose",E);let P=k.textures,N=k.isWebGLCubeRenderTarget===!0,W=P.length>1;if(W||(F.__webglTexture===void 0&&(F.__webglTexture=i.createTexture()),F.__version=L.version,o.memory.textures++),N){C.__webglFramebuffer=[];for(let X=0;X<6;X++)if(L.mipmaps&&L.mipmaps.length>0){C.__webglFramebuffer[X]=[];for(let j=0;j<L.mipmaps.length;j++)C.__webglFramebuffer[X][j]=i.createFramebuffer()}else C.__webglFramebuffer[X]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){C.__webglFramebuffer=[];for(let X=0;X<L.mipmaps.length;X++)C.__webglFramebuffer[X]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(W)for(let X=0,j=P.length;X<j;X++){let B=n.get(P[X]);B.__webglTexture===void 0&&(B.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Ee(k)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let X=0;X<P.length;X++){let j=P[X];C.__webglColorRenderbuffer[X]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[X]);let B=s.convert(j.format,j.colorSpace),q=s.convert(j.type),Y=w(j.internalFormat,B,q,j.colorSpace,k.isXRRenderTarget===!0),fe=Ie(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,Y,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+X,i.RENDERBUFFER,C.__webglColorRenderbuffer[X])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(C.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(N){t.bindTexture(i.TEXTURE_CUBE_MAP,F.__webglTexture),ie(i.TEXTURE_CUBE_MAP,L);for(let X=0;X<6;X++)if(L.mipmaps&&L.mipmaps.length>0)for(let j=0;j<L.mipmaps.length;j++)re(C.__webglFramebuffer[X][j],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,j);else re(C.__webglFramebuffer[X],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+X,0);m(L)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){for(let X=0,j=P.length;X<j;X++){let B=P[X],q=n.get(B),Y=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(Y=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,q.__webglTexture),ie(Y,B),re(C.__webglFramebuffer,k,B,i.COLOR_ATTACHMENT0+X,Y,0),m(B)&&h(Y)}t.unbindTexture()}else{let X=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(X=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(X,F.__webglTexture),ie(X,L),L.mipmaps&&L.mipmaps.length>0)for(let j=0;j<L.mipmaps.length;j++)re(C.__webglFramebuffer[j],k,L,i.COLOR_ATTACHMENT0,X,j);else re(C.__webglFramebuffer,k,L,i.COLOR_ATTACHMENT0,X,0);m(L)&&h(X),t.unbindTexture()}k.depthBuffer&&Pe(k)}function ce(k){let L=k.textures;for(let C=0,F=L.length;C<F;C++){let P=L[C];if(m(P)){let N=b(k),W=n.get(P).__webglTexture;t.bindTexture(N,W),h(N),t.unbindTexture()}}}let he=[],xe=[];function ye(k){if(k.samples>0){if(Ee(k)===!1){let L=k.textures,C=k.width,F=k.height,P=i.COLOR_BUFFER_BIT,N=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(k),X=L.length>1;if(X)for(let B=0;B<L.length;B++)t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let j=k.texture.mipmaps;j&&j.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let B=0;B<L.length;B++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(P|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(P|=i.STENCIL_BUFFER_BIT)),X){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[B]);let q=n.get(L[B]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,q,0)}i.blitFramebuffer(0,0,C,F,0,0,C,F,P,i.NEAREST),l===!0&&(he.length=0,xe.length=0,he.push(i.COLOR_ATTACHMENT0+B),k.depthBuffer&&k.resolveDepthBuffer===!1&&(he.push(N),xe.push(N),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,xe)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),X)for(let B=0;B<L.length;B++){t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.RENDERBUFFER,W.__webglColorRenderbuffer[B]);let q=n.get(L[B]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+B,i.TEXTURE_2D,q,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let L=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function Ie(k){return Math.min(r.maxSamples,k.samples)}function Ee(k){let L=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Se(k){let L=o.render.frame;u.get(k)!==L&&(u.set(k,L),k.update())}function Ge(k,L){let C=k.colorSpace,F=k.format,P=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||C!==rs&&C!==Ii&&(ht.getTransfer(C)===St?(F!==Dn||P!==Ci)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),L}function qe(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=T,this.resetTextureUnits=D,this.setTexture2D=z,this.setTexture2DArray=V,this.setTexture3D=Q,this.setTextureCube=$,this.rebindTextures=ge,this.setupRenderTarget=U,this.updateRenderTargetMipmap=ce,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ee}function Qv(i,e){function t(n,r=Ii){let s,o=ht.getTransfer(r);if(n===Ci)return i.UNSIGNED_BYTE;if(n===Lc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Uc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Yf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Zf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Xf)return i.BYTE;if(n===qf)return i.SHORT;if(n===go)return i.UNSIGNED_SHORT;if(n===Dc)return i.INT;if(n===Xi)return i.UNSIGNED_INT;if(n===Ri)return i.FLOAT;if(n===xo)return i.HALF_FLOAT;if(n===Jf)return i.ALPHA;if(n===Kf)return i.RGB;if(n===Dn)return i.RGBA;if(n===eo)return i.DEPTH_COMPONENT;if(n===yo)return i.DEPTH_STENCIL;if(n===Fc)return i.RED;if(n===Nc)return i.RED_INTEGER;if(n===$f)return i.RG;if(n===Bc)return i.RG_INTEGER;if(n===Oc)return i.RGBA_INTEGER;if(n===Ba||n===Oa||n===za||n===ka)if(o===St)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ba)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ba)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Oa)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===za)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===zc||n===kc||n===Vc||n===Gc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===zc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===kc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Vc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Gc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Hc||n===Wc||n===Xc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Hc||n===Wc)return o===St?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Xc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===qc||n===Yc||n===Zc||n===Jc||n===Kc||n===$c||n===jc||n===Qc||n===eu||n===tu||n===nu||n===iu||n===ru||n===su)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===qc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Yc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Zc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Jc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Kc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===$c)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===jc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Qc)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===eu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===tu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===nu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===iu)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ru)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===su)return o===St?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===ou||n===au||n===lu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===ou)return o===St?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===au)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===lu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===cu||n===uu||n===fu||n===hu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===cu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===uu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===fu)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===hu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===vo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ey=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,ty=`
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

}`,vh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Aa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new _t({vertexShader:ey,fragmentShader:ty,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},yh=class extends ur{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,y=typeof XRWebGLBinding<"u",m=new vh,h={},b=t.getContextAttributes(),w=null,g=null,v=[],_=[],E=new Fe,A=null,S=new pn;S.viewport=new Mt;let M=new pn;M.viewport=new Mt;let R=[S,M],D=new bc,T=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(J){let G=v[J];return G===void 0&&(G=new so,v[J]=G),G.getTargetRaySpace()},this.getControllerGrip=function(J){let G=v[J];return G===void 0&&(G=new so,v[J]=G),G.getGripSpace()},this.getHand=function(J){let G=v[J];return G===void 0&&(G=new so,v[J]=G),G.getHandSpace()};function z(J){let G=_.indexOf(J.inputSource);if(G===-1)return;let re=v[G];re!==void 0&&(re.update(J.inputSource,J.frame,c||o),re.dispatchEvent({type:J.type,data:J.inputSource}))}function V(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Q);for(let J=0;J<v.length;J++){let G=_[J];G!==null&&(_[J]=null,v[J].disconnect(G))}T=null,I=null,m.reset();for(let J in h)delete h[J];e.setRenderTarget(w),p=null,d=null,f=null,r=null,g=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(A),e.setSize(E.width,E.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(J){s=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(J){a=J,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(J){c=J},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(J){if(r=J,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),A=e.getPixelRatio(),e.getSize(E),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ne=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?yo:eo,ne=b.stencil?vo:Xi);let Pe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Pe),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),g=new li(d.textureWidth,d.textureHeight,{format:Dn,type:Ci,depthTexture:new ss(d.textureWidth,d.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),g=new li(p.framebufferWidth,p.framebufferHeight,{format:Dn,type:Ci,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(J){for(let G=0;G<J.removed.length;G++){let re=J.removed[G],ne=_.indexOf(re);ne>=0&&(_[ne]=null,v[ne].disconnect(re))}for(let G=0;G<J.added.length;G++){let re=J.added[G],ne=_.indexOf(re);if(ne===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=_.length){_.push(re),ne=Pe;break}else if(_[Pe]===null){_[Pe]=re,ne=Pe;break}if(ne===-1)break}let ue=v[ne];ue&&ue.connect(re)}}let $=new H,ve=new H;function K(J,G,re){$.setFromMatrixPosition(G.matrixWorld),ve.setFromMatrixPosition(re.matrixWorld);let ne=$.distanceTo(ve),ue=G.projectionMatrix.elements,Pe=re.projectionMatrix.elements,ge=ue[14]/(ue[10]-1),U=ue[14]/(ue[10]+1),ce=(ue[9]+1)/ue[5],he=(ue[9]-1)/ue[5],xe=(ue[8]-1)/ue[0],ye=(Pe[8]+1)/Pe[0],Ie=ge*xe,Ee=ge*ye,Se=ne/(-xe+ye),Ge=Se*-xe;if(G.matrixWorld.decompose(J.position,J.quaternion,J.scale),J.translateX(Ge),J.translateZ(Se),J.matrixWorld.compose(J.position,J.quaternion,J.scale),J.matrixWorldInverse.copy(J.matrixWorld).invert(),ue[10]===-1)J.projectionMatrix.copy(G.projectionMatrix),J.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let qe=ge+Se,k=U+Se,L=Ie-Ge,C=Ee+(ne-Ge),F=ce*U/k*qe,P=he*U/k*qe;J.projectionMatrix.makePerspective(L,C,F,P,qe,k),J.projectionMatrixInverse.copy(J.projectionMatrix).invert()}}function ae(J,G){G===null?J.matrixWorld.copy(J.matrix):J.matrixWorld.multiplyMatrices(G.matrixWorld,J.matrix),J.matrixWorldInverse.copy(J.matrixWorld).invert()}this.updateCamera=function(J){if(r===null)return;let G=J.near,re=J.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(re=m.depthFar)),D.near=M.near=S.near=G,D.far=M.far=S.far=re,(T!==D.near||I!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),T=D.near,I=D.far),D.layers.mask=J.layers.mask|6,S.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let ne=J.parent,ue=D.cameras;ae(D,ne);for(let Pe=0;Pe<ue.length;Pe++)ae(ue[Pe],ne);ue.length===2?K(D,S,M):D.projectionMatrix.copy(S.projectionMatrix),ie(J,D,ne)};function ie(J,G,re){re===null?J.matrix.copy(G.matrixWorld):(J.matrix.copy(re.matrixWorld),J.matrix.invert(),J.matrix.multiply(G.matrixWorld)),J.matrix.decompose(J.position,J.quaternion,J.scale),J.updateMatrixWorld(!0),J.projectionMatrix.copy(G.projectionMatrix),J.projectionMatrixInverse.copy(G.projectionMatrixInverse),J.isPerspectiveCamera&&(J.fov=Yl*2*Math.atan(1/J.projectionMatrix.elements[5]),J.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(J){l=J,d!==null&&(d.fixedFoveation=J),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=J)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(D)},this.getCameraTexture=function(J){return h[J]};let ee=null;function be(J,G){if(u=G.getViewerPose(c||o),x=G,u!==null){let re=u.views;p!==null&&(e.setRenderTargetFramebuffer(g,p.framebuffer),e.setRenderTarget(g));let ne=!1;re.length!==D.cameras.length&&(D.cameras.length=0,ne=!0);for(let U=0;U<re.length;U++){let ce=re[U],he=null;if(p!==null)he=p.getViewport(ce);else{let ye=f.getViewSubImage(d,ce);he=ye.viewport,U===0&&(e.setRenderTargetTextures(g,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(g))}let xe=R[U];xe===void 0&&(xe=new pn,xe.layers.enable(U),xe.viewport=new Mt,R[U]=xe),xe.matrix.fromArray(ce.transform.matrix),xe.matrix.decompose(xe.position,xe.quaternion,xe.scale),xe.projectionMatrix.fromArray(ce.projectionMatrix),xe.projectionMatrixInverse.copy(xe.projectionMatrix).invert(),xe.viewport.set(he.x,he.y,he.width,he.height),U===0&&(D.matrix.copy(xe.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ne===!0&&D.cameras.push(xe)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let U=f.getDepthInformation(re[0]);U&&U.isValid&&U.texture&&m.init(U,r.renderState)}if(ue&&ue.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let U=0;U<re.length;U++){let ce=re[U].camera;if(ce){let he=h[ce];he||(he=new Aa,h[ce]=he);let xe=f.getCameraImage(ce);he.sourceTexture=xe}}}}for(let re=0;re<v.length;re++){let ne=_[re],ue=v[re];ne!==null&&ue!==void 0&&ue.update(ne,G,c||o)}ee&&ee(J,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let oe=new h0;oe.setAnimationLoop(be),this.setAnimationLoop=function(J){ee=J},this.dispose=function(){}}},ps=new Sn,ny=new lt;function iy(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,th(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,b,w,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),d(m,h),h.isMeshPhysicalMaterial&&p(m,h,g)):h.isMeshMatcapMaterial?(s(m,h),x(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,b,w):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===mn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===mn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let b=e.get(h),w=b.envMap,g=b.envMapRotation;w&&(m.envMap.value=w,ps.copy(g),ps.x*=-1,ps.y*=-1,ps.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),m.envMapRotation.value.setFromMatrix4(ny.makeRotationFromEuler(ps)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,b,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=w*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function d(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function p(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===mn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){let b=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function ry(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let g=w.program;n.uniformBlockBinding(b,g)}function c(b,w){let g=r[b.id];g===void 0&&(x(b),g=u(b),r[b.id]=g,b.addEventListener("dispose",m));let v=w.program;n.updateUBOMapping(b,v);let _=e.render.frame;s[b.id]!==_&&(d(b),s[b.id]=_)}function u(b){let w=f();b.__bindingPointIndex=w;let g=i.createBuffer(),v=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,g),g}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=r[b.id],g=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,E=g.length;_<E;_++){let A=Array.isArray(g[_])?g[_]:[g[_]];for(let S=0,M=A.length;S<M;S++){let R=A[S];if(p(R,_,S,v)===!0){let D=R.__offset,T=Array.isArray(R.value)?R.value:[R.value],I=0;for(let z=0;z<T.length;z++){let V=T[z],Q=y(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,D+I,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,w,g,v){let _=b.value,E=w+"_"+g;if(v[E]===void 0)return typeof _=="number"||typeof _=="boolean"?v[E]=_:v[E]=_.clone(),!0;{let A=v[E];if(typeof _=="number"||typeof _=="boolean"){if(A!==_)return v[E]=_,!0}else if(A.equals(_)===!1)return A.copy(_),!0}return!1}function x(b){let w=b.uniforms,g=0,v=16;for(let E=0,A=w.length;E<A;E++){let S=Array.isArray(w[E])?w[E]:[w[E]];for(let M=0,R=S.length;M<R;M++){let D=S[M],T=Array.isArray(D.value)?D.value:[D.value];for(let I=0,z=T.length;I<z;I++){let V=T[I],Q=y(V),$=g%v,ve=$%Q.boundary,K=$+ve;g+=ve,K!==0&&v-K<Q.storage&&(g+=v-K),D.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=g,g+=Q.storage}}}let _=g%v;return _>0&&(g+=v-_),b.__size=g,b.__cache={},this}function y(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let g=o.indexOf(w.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var Ga=class{constructor(e={}){let{canvas:t=Bp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),y=new Int32Array(4),m=null,h=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=dr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,v=!1;this._outputColorSpace=vt;let _=0,E=0,A=null,S=-1,M=null,R=new Mt,D=new Mt,T=null,I=new Ve(0),z=0,V=t.width,Q=t.height,$=1,ve=null,K=null,ae=new Mt(0,0,V,Q),ie=new Mt(0,0,V,Q),ee=!1,be=new co,oe=!1,J=!1,G=new lt,re=new H,ne=new Mt,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function ge(){return A===null?$:1}let U=n;function ce(O,se){return t.getContext(O,se)}try{let O={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",Me,!1),t.addEventListener("webglcontextrestored",Re,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),U===null){let se="webgl2";if(U=ce(se,O),U===null)throw ce(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let he,xe,ye,Ie,Ee,Se,Ge,qe,k,L,C,F,P,N,W,X,j,B,q,Y,fe,de,te,we;function Z(){he=new M2(U),he.init(),de=new Qv(U,he),xe=new m2(U,he,e,de),ye=new $v(U,he),xe.reversedDepthBuffer&&d&&ye.buffers.depth.setReversed(!0),Ie=new T2(U),Ee=new Ov,Se=new jv(U,he,ye,Ee,xe,de,Ie),Ge=new x2(g),qe=new b2(g),k=new Pm(U),te=new d2(U,k),L=new S2(U,k,Ie,te),C=new E2(U,L,k,Ie),q=new A2(U,xe,Se),X=new g2(Ee),F=new Bv(g,Ge,qe,he,xe,te,X),P=new iy(g,Ee),N=new kv,W=new qv(he),B=new h2(g,Ge,qe,ye,C,p,l),j=new Jv(g,C,xe),we=new ry(U,Ie,xe,ye),Y=new p2(U,he,Ie),fe=new w2(U,he,Ie),Ie.programs=F.programs,g.capabilities=xe,g.extensions=he,g.properties=Ee,g.renderLists=N,g.shadowMap=j,g.state=ye,g.info=Ie}Z();let De=new yh(g,U);this.xr=De,this.getContext=function(){return U},this.getContextAttributes=function(){return U.getContextAttributes()},this.forceContextLoss=function(){let O=he.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=he.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(O){O!==void 0&&($=O,this.setSize(V,Q,!1))},this.getSize=function(O){return O.set(V,Q)},this.setSize=function(O,se,pe=!0){if(De.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=O,Q=se,t.width=Math.floor(O*$),t.height=Math.floor(se*$),pe===!0&&(t.style.width=O+"px",t.style.height=se+"px"),this.setViewport(0,0,O,se)},this.getDrawingBufferSize=function(O){return O.set(V*$,Q*$).floor()},this.setDrawingBufferSize=function(O,se,pe){V=O,Q=se,$=pe,t.width=Math.floor(O*pe),t.height=Math.floor(se*pe),this.setViewport(0,0,O,se)},this.getCurrentViewport=function(O){return O.copy(R)},this.getViewport=function(O){return O.copy(ae)},this.setViewport=function(O,se,pe,me){O.isVector4?ae.set(O.x,O.y,O.z,O.w):ae.set(O,se,pe,me),ye.viewport(R.copy(ae).multiplyScalar($).round())},this.getScissor=function(O){return O.copy(ie)},this.setScissor=function(O,se,pe,me){O.isVector4?ie.set(O.x,O.y,O.z,O.w):ie.set(O,se,pe,me),ye.scissor(D.copy(ie).multiplyScalar($).round())},this.getScissorTest=function(){return ee},this.setScissorTest=function(O){ye.setScissorTest(ee=O)},this.setOpaqueSort=function(O){ve=O},this.setTransparentSort=function(O){K=O},this.getClearColor=function(O){return O.copy(B.getClearColor())},this.setClearColor=function(){B.setClearColor(...arguments)},this.getClearAlpha=function(){return B.getClearAlpha()},this.setClearAlpha=function(){B.setClearAlpha(...arguments)},this.clear=function(O=!0,se=!0,pe=!0){let me=0;if(O){let le=!1;if(A!==null){let Le=A.texture.format;le=Le===Oc||Le===Bc||Le===Nc}if(le){let Le=A.texture.type,Be=Le===Ci||Le===Xi||Le===go||Le===vo||Le===Lc||Le===Uc,ke=B.getClearColor(),Oe=B.getClearAlpha(),Ke=ke.r,je=ke.g,We=ke.b;Be?(x[0]=Ke,x[1]=je,x[2]=We,x[3]=Oe,U.clearBufferuiv(U.COLOR,0,x)):(y[0]=Ke,y[1]=je,y[2]=We,y[3]=Oe,U.clearBufferiv(U.COLOR,0,y))}else me|=U.COLOR_BUFFER_BIT}se&&(me|=U.DEPTH_BUFFER_BIT),pe&&(me|=U.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),U.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",Me,!1),t.removeEventListener("webglcontextrestored",Re,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),B.dispose(),N.dispose(),W.dispose(),Ee.dispose(),Ge.dispose(),qe.dispose(),C.dispose(),te.dispose(),we.dispose(),F.dispose(),De.dispose(),De.removeEventListener("sessionstart",Bi),De.removeEventListener("sessionend",rd),Yr.stop()};function Me(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Re(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let O=Ie.autoReset,se=j.enabled,pe=j.autoUpdate,me=j.needsUpdate,le=j.type;Z(),Ie.autoReset=O,j.enabled=se,j.autoUpdate=pe,j.needsUpdate=me,j.type=le}function Ae(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Te(O){let se=O.target;se.removeEventListener("dispose",Te),ze(se)}function ze(O){$e(O),Ee.remove(O)}function $e(O){let se=Ee.get(O).programs;se!==void 0&&(se.forEach(function(pe){F.releaseProgram(pe)}),O.isShaderMaterial&&F.releaseShaderCache(O))}this.renderBufferDirect=function(O,se,pe,me,le,Le){se===null&&(se=ue);let Be=le.isMesh&&le.matrixWorld.determinant()<0,ke=A1(O,se,pe,me,le);ye.setMaterial(me,Be);let Oe=pe.index,Ke=1;if(me.wireframe===!0){if(Oe=L.getWireframeAttribute(pe),Oe===void 0)return;Ke=2}let je=pe.drawRange,We=pe.attributes.position,at=je.start*Ke,At=(je.start+je.count)*Ke;Le!==null&&(at=Math.max(at,Le.start*Ke),At=Math.min(At,(Le.start+Le.count)*Ke)),Oe!==null?(at=Math.max(at,0),At=Math.min(At,Oe.count)):We!=null&&(at=Math.max(at,0),At=Math.min(At,We.count));let Gt=At-at;if(Gt<0||Gt===1/0)return;te.setup(le,me,ke,pe,Oe);let Nt,Rt=Y;if(Oe!==null&&(Nt=k.get(Oe),Rt=fe,Rt.setIndex(Nt)),le.isMesh)me.wireframe===!0?(ye.setLineWidth(me.wireframeLinewidth*ge()),Rt.setMode(U.LINES)):Rt.setMode(U.TRIANGLES);else if(le.isLine){let Ze=me.linewidth;Ze===void 0&&(Ze=1),ye.setLineWidth(Ze*ge()),le.isLineSegments?Rt.setMode(U.LINES):le.isLineLoop?Rt.setMode(U.LINE_LOOP):Rt.setMode(U.LINE_STRIP)}else le.isPoints?Rt.setMode(U.POINTS):le.isSprite&&Rt.setMode(U.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)no("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Rt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Ze=le._multiDrawStarts,kt=le._multiDrawCounts,dt=le._multiDrawCount,qn=Oe?k.get(Oe).bytesPerElement:1,Ps=Ee.get(me).currentProgram.getUniforms();for(let Yn=0;Yn<dt;Yn++)Ps.setValue(U,"_gl_DrawID",Yn),Rt.render(Ze[Yn]/qn,kt[Yn])}else if(le.isInstancedMesh)Rt.renderInstances(at,Gt,le.count);else if(pe.isInstancedBufferGeometry){let Ze=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,kt=Math.min(pe.instanceCount,Ze);Rt.renderInstances(at,Gt,kt)}else Rt.render(at,Gt)};function Tt(O,se,pe){O.transparent===!0&&O.side===pt&&O.forceSinglePass===!1?(O.side=mn,O.needsUpdate=!0,ll(O,se,pe),O.side=Ai,O.needsUpdate=!0,ll(O,se,pe),O.side=pt):ll(O,se,pe)}this.compile=function(O,se,pe=null){pe===null&&(pe=O),h=W.get(pe),h.init(se),w.push(h),pe.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),O!==pe&&O.traverseVisible(function(le){le.isLight&&le.layers.test(se.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),h.setupLights();let me=new Set;return O.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Le=le.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){let ke=Le[Be];Tt(ke,pe,le),me.add(ke)}else Tt(Le,pe,le),me.add(Le)}),h=w.pop(),me},this.compileAsync=function(O,se,pe=null){let me=this.compile(O,se,pe);return new Promise(le=>{function Le(){if(me.forEach(function(Be){Ee.get(Be).currentProgram.isReady()&&me.delete(Be)}),me.size===0){le(O);return}setTimeout(Le,10)}he.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let gt=null;function tr(O){gt&&gt(O)}function Bi(){Yr.stop()}function rd(){Yr.start()}let Yr=new h0;Yr.setAnimationLoop(tr),typeof self<"u"&&Yr.setContext(self),this.setAnimationLoop=function(O){gt=O,De.setAnimationLoop(O),O===null?Yr.stop():Yr.start()},De.addEventListener("sessionstart",Bi),De.addEventListener("sessionend",rd),this.render=function(O,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),De.enabled===!0&&De.isPresenting===!0&&(De.cameraAutoUpdate===!0&&De.updateCamera(se),se=De.getCamera()),O.isScene===!0&&O.onBeforeRender(g,O,se,A),h=W.get(O,w.length),h.init(se),w.push(h),G.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),be.setFromProjectionMatrix(G,Ti,se.reversedDepth),J=this.localClippingEnabled,oe=X.init(this.clippingPlanes,J),m=N.get(O,b.length),m.init(),b.push(m),De.enabled===!0&&De.isPresenting===!0){let Le=g.xr.getDepthSensingMesh();Le!==null&&Zu(Le,se,-1/0,g.sortObjects)}Zu(O,se,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(ve,K),Pe=De.enabled===!1||De.isPresenting===!1||De.hasDepthSensing()===!1,Pe&&B.addToRenderList(m,O),this.info.render.frame++,oe===!0&&X.beginShadows();let pe=h.state.shadowsArray;j.render(pe,O,se),oe===!0&&X.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=m.opaque,le=m.transmissive;if(h.setupLights(),se.isArrayCamera){let Le=se.cameras;if(le.length>0)for(let Be=0,ke=Le.length;Be<ke;Be++){let Oe=Le[Be];od(me,le,O,Oe)}Pe&&B.render(O);for(let Be=0,ke=Le.length;Be<ke;Be++){let Oe=Le[Be];sd(m,O,Oe,Oe.viewport)}}else le.length>0&&od(me,le,O,se),Pe&&B.render(O),sd(m,O,se);A!==null&&E===0&&(Se.updateMultisampleRenderTarget(A),Se.updateRenderTargetMipmap(A)),O.isScene===!0&&O.onAfterRender(g,O,se),te.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(h=w[w.length-1],oe===!0&&X.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Zu(O,se,pe,me){if(O.visible===!1)return;if(O.layers.test(se.layers)){if(O.isGroup)pe=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(se);else if(O.isLight)h.pushLight(O),O.castShadow&&h.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||be.intersectsSprite(O)){me&&ne.setFromMatrixPosition(O.matrixWorld).applyMatrix4(G);let Be=C.update(O),ke=O.material;ke.visible&&m.push(O,Be,ke,pe,ne.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||be.intersectsObject(O))){let Be=C.update(O),ke=O.material;if(me&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ne.copy(O.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ne.copy(Be.boundingSphere.center)),ne.applyMatrix4(O.matrixWorld).applyMatrix4(G)),Array.isArray(ke)){let Oe=Be.groups;for(let Ke=0,je=Oe.length;Ke<je;Ke++){let We=Oe[Ke],at=ke[We.materialIndex];at&&at.visible&&m.push(O,Be,at,pe,ne.z,We)}}else ke.visible&&m.push(O,Be,ke,pe,ne.z,null)}}let Le=O.children;for(let Be=0,ke=Le.length;Be<ke;Be++)Zu(Le[Be],se,pe,me)}function sd(O,se,pe,me){let le=O.opaque,Le=O.transmissive,Be=O.transparent;h.setupLightsView(pe),oe===!0&&X.setGlobalState(g.clippingPlanes,pe),me&&ye.viewport(R.copy(me)),le.length>0&&al(le,se,pe),Le.length>0&&al(Le,se,pe),Be.length>0&&al(Be,se,pe),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function od(O,se,pe,me){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[me.id]===void 0&&(h.state.transmissionRenderTarget[me.id]=new li(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?xo:Ci,minFilter:gn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Le=h.state.transmissionRenderTarget[me.id],Be=me.viewport||R;Le.setSize(Be.z*g.transmissionResolutionScale,Be.w*g.transmissionResolutionScale);let ke=g.getRenderTarget(),Oe=g.getActiveCubeFace(),Ke=g.getActiveMipmapLevel();g.setRenderTarget(Le),g.getClearColor(I),z=g.getClearAlpha(),z<1&&g.setClearColor(16777215,.5),g.clear(),Pe&&B.render(pe);let je=g.toneMapping;g.toneMapping=dr;let We=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),h.setupLightsView(me),oe===!0&&X.setGlobalState(g.clippingPlanes,me),al(O,pe,me),Se.updateMultisampleRenderTarget(Le),Se.updateRenderTargetMipmap(Le),he.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let At=0,Gt=se.length;At<Gt;At++){let Nt=se[At],Rt=Nt.object,Ze=Nt.geometry,kt=Nt.material,dt=Nt.group;if(kt.side===pt&&Rt.layers.test(me.layers)){let qn=kt.side;kt.side=mn,kt.needsUpdate=!0,ad(Rt,pe,me,Ze,kt,dt),kt.side=qn,kt.needsUpdate=!0,at=!0}}at===!0&&(Se.updateMultisampleRenderTarget(Le),Se.updateRenderTargetMipmap(Le))}g.setRenderTarget(ke,Oe,Ke),g.setClearColor(I,z),We!==void 0&&(me.viewport=We),g.toneMapping=je}function al(O,se,pe){let me=se.isScene===!0?se.overrideMaterial:null;for(let le=0,Le=O.length;le<Le;le++){let Be=O[le],ke=Be.object,Oe=Be.geometry,Ke=Be.group,je=Be.material;je.allowOverride===!0&&me!==null&&(je=me),ke.layers.test(pe.layers)&&ad(ke,se,pe,Oe,je,Ke)}}function ad(O,se,pe,me,le,Le){O.onBeforeRender(g,se,pe,me,le,Le),O.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),le.onBeforeRender(g,se,pe,me,O,Le),le.transparent===!0&&le.side===pt&&le.forceSinglePass===!1?(le.side=mn,le.needsUpdate=!0,g.renderBufferDirect(pe,se,me,le,O,Le),le.side=Ai,le.needsUpdate=!0,g.renderBufferDirect(pe,se,me,le,O,Le),le.side=pt):g.renderBufferDirect(pe,se,me,le,O,Le),O.onAfterRender(g,se,pe,me,le,Le)}function ll(O,se,pe){se.isScene!==!0&&(se=ue);let me=Ee.get(O),le=h.state.lights,Le=h.state.shadowsArray,Be=le.state.version,ke=F.getParameters(O,le.state,Le,se,pe),Oe=F.getProgramCacheKey(ke),Ke=me.programs;me.environment=O.isMeshStandardMaterial?se.environment:null,me.fog=se.fog,me.envMap=(O.isMeshStandardMaterial?qe:Ge).get(O.envMap||me.environment),me.envMapRotation=me.environment!==null&&O.envMap===null?se.environmentRotation:O.envMapRotation,Ke===void 0&&(O.addEventListener("dispose",Te),Ke=new Map,me.programs=Ke);let je=Ke.get(Oe);if(je!==void 0){if(me.currentProgram===je&&me.lightsStateVersion===Be)return cd(O,ke),je}else ke.uniforms=F.getUniforms(O),O.onBeforeCompile(ke,g),je=F.acquireProgram(ke,Oe),Ke.set(Oe,je),me.uniforms=ke.uniforms;let We=me.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(We.clippingPlanes=X.uniform),cd(O,ke),me.needsLights=C1(O),me.lightsStateVersion=Be,me.needsLights&&(We.ambientLightColor.value=le.state.ambient,We.lightProbe.value=le.state.probe,We.directionalLights.value=le.state.directional,We.directionalLightShadows.value=le.state.directionalShadow,We.spotLights.value=le.state.spot,We.spotLightShadows.value=le.state.spotShadow,We.rectAreaLights.value=le.state.rectArea,We.ltc_1.value=le.state.rectAreaLTC1,We.ltc_2.value=le.state.rectAreaLTC2,We.pointLights.value=le.state.point,We.pointLightShadows.value=le.state.pointShadow,We.hemisphereLights.value=le.state.hemi,We.directionalShadowMap.value=le.state.directionalShadowMap,We.directionalShadowMatrix.value=le.state.directionalShadowMatrix,We.spotShadowMap.value=le.state.spotShadowMap,We.spotLightMatrix.value=le.state.spotLightMatrix,We.spotLightMap.value=le.state.spotLightMap,We.pointShadowMap.value=le.state.pointShadowMap,We.pointShadowMatrix.value=le.state.pointShadowMatrix),me.currentProgram=je,me.uniformsList=null,je}function ld(O){if(O.uniformsList===null){let se=O.currentProgram.getUniforms();O.uniformsList=Mo.seqWithValue(se.seq,O.uniforms)}return O.uniformsList}function cd(O,se){let pe=Ee.get(O);pe.outputColorSpace=se.outputColorSpace,pe.batching=se.batching,pe.batchingColor=se.batchingColor,pe.instancing=se.instancing,pe.instancingColor=se.instancingColor,pe.instancingMorph=se.instancingMorph,pe.skinning=se.skinning,pe.morphTargets=se.morphTargets,pe.morphNormals=se.morphNormals,pe.morphColors=se.morphColors,pe.morphTargetsCount=se.morphTargetsCount,pe.numClippingPlanes=se.numClippingPlanes,pe.numIntersection=se.numClipIntersection,pe.vertexAlphas=se.vertexAlphas,pe.vertexTangents=se.vertexTangents,pe.toneMapping=se.toneMapping}function A1(O,se,pe,me,le){se.isScene!==!0&&(se=ue),Se.resetTextureUnits();let Le=se.fog,Be=me.isMeshStandardMaterial?se.environment:null,ke=A===null?g.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:rs,Oe=(me.isMeshStandardMaterial?qe:Ge).get(me.envMap||Be),Ke=me.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,je=!!pe.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),We=!!pe.morphAttributes.position,at=!!pe.morphAttributes.normal,At=!!pe.morphAttributes.color,Gt=dr;me.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(Gt=g.toneMapping);let Nt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Rt=Nt!==void 0?Nt.length:0,Ze=Ee.get(me),kt=h.state.lights;if(oe===!0&&(J===!0||O!==M)){let Cn=O===M&&me.id===S;X.setState(me,O,Cn)}let dt=!1;me.version===Ze.__version?(Ze.needsLights&&Ze.lightsStateVersion!==kt.state.version||Ze.outputColorSpace!==ke||le.isBatchedMesh&&Ze.batching===!1||!le.isBatchedMesh&&Ze.batching===!0||le.isBatchedMesh&&Ze.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&Ze.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&Ze.instancing===!1||!le.isInstancedMesh&&Ze.instancing===!0||le.isSkinnedMesh&&Ze.skinning===!1||!le.isSkinnedMesh&&Ze.skinning===!0||le.isInstancedMesh&&Ze.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Ze.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Ze.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Ze.instancingMorph===!1&&le.morphTexture!==null||Ze.envMap!==Oe||me.fog===!0&&Ze.fog!==Le||Ze.numClippingPlanes!==void 0&&(Ze.numClippingPlanes!==X.numPlanes||Ze.numIntersection!==X.numIntersection)||Ze.vertexAlphas!==Ke||Ze.vertexTangents!==je||Ze.morphTargets!==We||Ze.morphNormals!==at||Ze.morphColors!==At||Ze.toneMapping!==Gt||Ze.morphTargetsCount!==Rt)&&(dt=!0):(dt=!0,Ze.__version=me.version);let qn=Ze.currentProgram;dt===!0&&(qn=ll(me,se,le));let Ps=!1,Yn=!1,Jo=!1,Vt=qn.getUniforms(),ii=Ze.uniforms;if(ye.useProgram(qn.program)&&(Ps=!0,Yn=!0,Jo=!0),me.id!==S&&(S=me.id,Yn=!0),Ps||M!==O){ye.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Vt.setValue(U,"projectionMatrix",O.projectionMatrix),Vt.setValue(U,"viewMatrix",O.matrixWorldInverse);let zn=Vt.map.cameraPosition;zn!==void 0&&zn.setValue(U,re.setFromMatrixPosition(O.matrixWorld)),xe.logarithmicDepthBuffer&&Vt.setValue(U,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Vt.setValue(U,"isOrthographic",O.isOrthographicCamera===!0),M!==O&&(M=O,Yn=!0,Jo=!0)}if(le.isSkinnedMesh){Vt.setOptional(U,le,"bindMatrix"),Vt.setOptional(U,le,"bindMatrixInverse");let Cn=le.skeleton;Cn&&(Cn.boneTexture===null&&Cn.computeBoneTexture(),Vt.setValue(U,"boneTexture",Cn.boneTexture,Se))}le.isBatchedMesh&&(Vt.setOptional(U,le,"batchingTexture"),Vt.setValue(U,"batchingTexture",le._matricesTexture,Se),Vt.setOptional(U,le,"batchingIdTexture"),Vt.setValue(U,"batchingIdTexture",le._indirectTexture,Se),Vt.setOptional(U,le,"batchingColorTexture"),le._colorsTexture!==null&&Vt.setValue(U,"batchingColorTexture",le._colorsTexture,Se));let ri=pe.morphAttributes;if((ri.position!==void 0||ri.normal!==void 0||ri.color!==void 0)&&q.update(le,pe,qn),(Yn||Ze.receiveShadow!==le.receiveShadow)&&(Ze.receiveShadow=le.receiveShadow,Vt.setValue(U,"receiveShadow",le.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(ii.envMap.value=Oe,ii.flipEnvMap.value=Oe.isCubeTexture&&Oe.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&se.environment!==null&&(ii.envMapIntensity.value=se.environmentIntensity),Yn&&(Vt.setValue(U,"toneMappingExposure",g.toneMappingExposure),Ze.needsLights&&E1(ii,Jo),Le&&me.fog===!0&&P.refreshFogUniforms(ii,Le),P.refreshMaterialUniforms(ii,me,$,Q,h.state.transmissionRenderTarget[O.id]),Mo.upload(U,ld(Ze),ii,Se)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(Mo.upload(U,ld(Ze),ii,Se),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Vt.setValue(U,"center",le.center),Vt.setValue(U,"modelViewMatrix",le.modelViewMatrix),Vt.setValue(U,"normalMatrix",le.normalMatrix),Vt.setValue(U,"modelMatrix",le.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let Cn=me.uniformsGroups;for(let zn=0,Ju=Cn.length;zn<Ju;zn++){let Zr=Cn[zn];we.update(Zr,qn),we.bind(Zr,qn)}}return qn}function E1(O,se){O.ambientLightColor.needsUpdate=se,O.lightProbe.needsUpdate=se,O.directionalLights.needsUpdate=se,O.directionalLightShadows.needsUpdate=se,O.pointLights.needsUpdate=se,O.pointLightShadows.needsUpdate=se,O.spotLights.needsUpdate=se,O.spotLightShadows.needsUpdate=se,O.rectAreaLights.needsUpdate=se,O.hemisphereLights.needsUpdate=se}function C1(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(O,se,pe){let me=Ee.get(O);me.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),Ee.get(O.texture).__webglTexture=se,Ee.get(O.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:pe,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,se){let pe=Ee.get(O);pe.__webglFramebuffer=se,pe.__useDefaultFramebuffer=se===void 0};let R1=U.createFramebuffer();this.setRenderTarget=function(O,se=0,pe=0){A=O,_=se,E=pe;let me=!0,le=null,Le=!1,Be=!1;if(O){let Oe=Ee.get(O);if(Oe.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(U.FRAMEBUFFER,null),me=!1;else if(Oe.__webglFramebuffer===void 0)Se.setupRenderTarget(O);else if(Oe.__hasExternalTextures)Se.rebindTextures(O,Ee.get(O.texture).__webglTexture,Ee.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let We=O.depthTexture;if(Oe.__boundDepthTexture!==We){if(We!==null&&Ee.has(We)&&(O.width!==We.image.width||O.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Se.setupDepthRenderbuffer(O)}}let Ke=O.texture;(Ke.isData3DTexture||Ke.isDataArrayTexture||Ke.isCompressedArrayTexture)&&(Be=!0);let je=Ee.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(je[se])?le=je[se][pe]:le=je[se],Le=!0):O.samples>0&&Se.useMultisampledRTT(O)===!1?le=Ee.get(O).__webglMultisampledFramebuffer:Array.isArray(je)?le=je[pe]:le=je,R.copy(O.viewport),D.copy(O.scissor),T=O.scissorTest}else R.copy(ae).multiplyScalar($).floor(),D.copy(ie).multiplyScalar($).floor(),T=ee;if(pe!==0&&(le=R1),ye.bindFramebuffer(U.FRAMEBUFFER,le)&&me&&ye.drawBuffers(O,le),ye.viewport(R),ye.scissor(D),ye.setScissorTest(T),Le){let Oe=Ee.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_CUBE_MAP_POSITIVE_X+se,Oe.__webglTexture,pe)}else if(Be){let Oe=se;for(let Ke=0;Ke<O.textures.length;Ke++){let je=Ee.get(O.textures[Ke]);U.framebufferTextureLayer(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0+Ke,je.__webglTexture,pe,Oe)}}else if(O!==null&&pe!==0){let Oe=Ee.get(O.texture);U.framebufferTexture2D(U.FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Oe.__webglTexture,pe)}S=-1},this.readRenderTargetPixels=function(O,se,pe,me,le,Le,Be,ke=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Oe=Ee.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be]),Oe){ye.bindFramebuffer(U.FRAMEBUFFER,Oe);try{let Ke=O.textures[ke],je=Ke.format,We=Ke.type;if(!xe.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!xe.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=O.width-me&&pe>=0&&pe<=O.height-le&&(O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(se,pe,me,le,de.convert(je),de.convert(We),Le))}finally{let Ke=A!==null?Ee.get(A).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,Ke)}}},this.readRenderTargetPixelsAsync=async function(O,se,pe,me,le,Le,Be,ke=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Oe=Ee.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Be!==void 0&&(Oe=Oe[Be]),Oe)if(se>=0&&se<=O.width-me&&pe>=0&&pe<=O.height-le){ye.bindFramebuffer(U.FRAMEBUFFER,Oe);let Ke=O.textures[ke],je=Ke.format,We=Ke.type;if(!xe.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!xe.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=U.createBuffer();U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.bufferData(U.PIXEL_PACK_BUFFER,Le.byteLength,U.STREAM_READ),O.textures.length>1&&U.readBuffer(U.COLOR_ATTACHMENT0+ke),U.readPixels(se,pe,me,le,de.convert(je),de.convert(We),0);let At=A!==null?Ee.get(A).__webglFramebuffer:null;ye.bindFramebuffer(U.FRAMEBUFFER,At);let Gt=U.fenceSync(U.SYNC_GPU_COMMANDS_COMPLETE,0);return U.flush(),await Op(U,Gt,4),U.bindBuffer(U.PIXEL_PACK_BUFFER,at),U.getBufferSubData(U.PIXEL_PACK_BUFFER,0,Le),U.deleteBuffer(at),U.deleteSync(Gt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,se=null,pe=0){let me=Math.pow(2,-pe),le=Math.floor(O.image.width*me),Le=Math.floor(O.image.height*me),Be=se!==null?se.x:0,ke=se!==null?se.y:0;Se.setTexture2D(O,0),U.copyTexSubImage2D(U.TEXTURE_2D,pe,0,0,Be,ke,le,Le),ye.unbindTexture()};let I1=U.createFramebuffer(),P1=U.createFramebuffer();this.copyTextureToTexture=function(O,se,pe=null,me=null,le=0,Le=null){Le===null&&(le!==0?(no("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=le,le=0):Le=0);let Be,ke,Oe,Ke,je,We,at,At,Gt,Nt=O.isCompressedTexture?O.mipmaps[Le]:O.image;if(pe!==null)Be=pe.max.x-pe.min.x,ke=pe.max.y-pe.min.y,Oe=pe.isBox3?pe.max.z-pe.min.z:1,Ke=pe.min.x,je=pe.min.y,We=pe.isBox3?pe.min.z:0;else{let ri=Math.pow(2,-le);Be=Math.floor(Nt.width*ri),ke=Math.floor(Nt.height*ri),O.isDataArrayTexture?Oe=Nt.depth:O.isData3DTexture?Oe=Math.floor(Nt.depth*ri):Oe=1,Ke=0,je=0,We=0}me!==null?(at=me.x,At=me.y,Gt=me.z):(at=0,At=0,Gt=0);let Rt=de.convert(se.format),Ze=de.convert(se.type),kt;se.isData3DTexture?(Se.setTexture3D(se,0),kt=U.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(Se.setTexture2DArray(se,0),kt=U.TEXTURE_2D_ARRAY):(Se.setTexture2D(se,0),kt=U.TEXTURE_2D),U.pixelStorei(U.UNPACK_FLIP_Y_WEBGL,se.flipY),U.pixelStorei(U.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),U.pixelStorei(U.UNPACK_ALIGNMENT,se.unpackAlignment);let dt=U.getParameter(U.UNPACK_ROW_LENGTH),qn=U.getParameter(U.UNPACK_IMAGE_HEIGHT),Ps=U.getParameter(U.UNPACK_SKIP_PIXELS),Yn=U.getParameter(U.UNPACK_SKIP_ROWS),Jo=U.getParameter(U.UNPACK_SKIP_IMAGES);U.pixelStorei(U.UNPACK_ROW_LENGTH,Nt.width),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,Nt.height),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ke),U.pixelStorei(U.UNPACK_SKIP_ROWS,je),U.pixelStorei(U.UNPACK_SKIP_IMAGES,We);let Vt=O.isDataArrayTexture||O.isData3DTexture,ii=se.isDataArrayTexture||se.isData3DTexture;if(O.isDepthTexture){let ri=Ee.get(O),Cn=Ee.get(se),zn=Ee.get(ri.__renderTarget),Ju=Ee.get(Cn.__renderTarget);ye.bindFramebuffer(U.READ_FRAMEBUFFER,zn.__webglFramebuffer),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,Ju.__webglFramebuffer);for(let Zr=0;Zr<Oe;Zr++)Vt&&(U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(O).__webglTexture,le,We+Zr),U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Ee.get(se).__webglTexture,Le,Gt+Zr)),U.blitFramebuffer(Ke,je,Be,ke,at,At,Be,ke,U.DEPTH_BUFFER_BIT,U.NEAREST);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else if(le!==0||O.isRenderTargetTexture||Ee.has(O)){let ri=Ee.get(O),Cn=Ee.get(se);ye.bindFramebuffer(U.READ_FRAMEBUFFER,I1),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,P1);for(let zn=0;zn<Oe;zn++)Vt?U.framebufferTextureLayer(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,ri.__webglTexture,le,We+zn):U.framebufferTexture2D(U.READ_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,ri.__webglTexture,le),ii?U.framebufferTextureLayer(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,Cn.__webglTexture,Le,Gt+zn):U.framebufferTexture2D(U.DRAW_FRAMEBUFFER,U.COLOR_ATTACHMENT0,U.TEXTURE_2D,Cn.__webglTexture,Le),le!==0?U.blitFramebuffer(Ke,je,Be,ke,at,At,Be,ke,U.COLOR_BUFFER_BIT,U.NEAREST):ii?U.copyTexSubImage3D(kt,Le,at,At,Gt+zn,Ke,je,Be,ke):U.copyTexSubImage2D(kt,Le,at,At,Ke,je,Be,ke);ye.bindFramebuffer(U.READ_FRAMEBUFFER,null),ye.bindFramebuffer(U.DRAW_FRAMEBUFFER,null)}else ii?O.isDataTexture||O.isData3DTexture?U.texSubImage3D(kt,Le,at,At,Gt,Be,ke,Oe,Rt,Ze,Nt.data):se.isCompressedArrayTexture?U.compressedTexSubImage3D(kt,Le,at,At,Gt,Be,ke,Oe,Rt,Nt.data):U.texSubImage3D(kt,Le,at,At,Gt,Be,ke,Oe,Rt,Ze,Nt):O.isDataTexture?U.texSubImage2D(U.TEXTURE_2D,Le,at,At,Be,ke,Rt,Ze,Nt.data):O.isCompressedTexture?U.compressedTexSubImage2D(U.TEXTURE_2D,Le,at,At,Nt.width,Nt.height,Rt,Nt.data):U.texSubImage2D(U.TEXTURE_2D,Le,at,At,Be,ke,Rt,Ze,Nt);U.pixelStorei(U.UNPACK_ROW_LENGTH,dt),U.pixelStorei(U.UNPACK_IMAGE_HEIGHT,qn),U.pixelStorei(U.UNPACK_SKIP_PIXELS,Ps),U.pixelStorei(U.UNPACK_SKIP_ROWS,Yn),U.pixelStorei(U.UNPACK_SKIP_IMAGES,Jo),Le===0&&se.generateMipmaps&&U.generateMipmap(kt),ye.unbindTexture()},this.initRenderTarget=function(O){Ee.get(O).__webglFramebuffer===void 0&&Se.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?Se.setTextureCube(O,0):O.isData3DTexture?Se.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?Se.setTexture2DArray(O,0):Se.setTexture2D(O,0),ye.unbindTexture()},this.resetState=function(){_=0,E=0,A=null,ye.reset(),te.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ti}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var wo;function sy(){if(wo)return wo;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let d=0;d<8;d++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let p=n()*6.28,x=u+n()*8;e.moveTo(l+x*Math.cos(p),c+x*Math.sin(p)),e.lineTo(l+(x+5)*Math.cos(p),c+(x+3)*Math.sin(p)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return wo=new un(i),wo.wrapS=wo.wrapT=In,wo}var bh=new WeakMap;function oy(i,e,t){if(bh.has(i))return bh.get(i);let n=[i],r=sy();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return bh.set(i,n),n}var To;function ay(i){if(To)return To.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new Qe;f.setAttribute("position",new Ye([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),To=e.finish(new ft({vertexColors:!0,side:pt,metalness:.51,roughness:.41})),To.castShadow=!0,To.name="Torn armor",To.clone()}function x0(i,e,t,n,r,s){let o=[];for(let d of i.children)!d.isMesh||d.material.map||o.push({node:d,slots:oy(d.material,d.material===r,d.material===s)});let a=ay(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(p,x,y){let m=p<=26?3:p<=53?2:p<=80?1:0;if(m!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[m];a.visible=m>=2,f=m}if(a.visible){let h=.037*Math.sin(x*18)+.059*Math.min(1,y/37)*Math.sin(x*33);a.rotation.set(-.16+h,.24+h,m===3?.92+h:.26+h)}}}var Ha=new H;function hi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Ha.copy(e),Ha[n]=0,Ha.normalize();let c=.5*o/(o+a),u=1-Ha.angleTo(i)/l;return Math.sign(Ha[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Nr=class i extends an{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new H,c=new H,u=new H(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=f.length/6,y=new H,m=.5/o;for(let h=0,b=0;h<f.length;h+=3,b+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,d[h+0]=c.x,d[h+1]=c.y,d[h+2]=c.z,Math.floor(h/x)){case 0:y.set(1,0,0),p[b+0]=hi(y,c,"z","y",s,n),p[b+1]=1-hi(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),p[b+0]=1-hi(y,c,"z","y",s,n),p[b+1]=1-hi(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),p[b+0]=1-hi(y,c,"x","z",s,e),p[b+1]=hi(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),p[b+0]=1-hi(y,c,"x","z",s,e),p[b+1]=1-hi(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),p[b+0]=1-hi(y,c,"x","y",s,e),p[b+1]=1-hi(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),p[b+0]=hi(y,c,"x","y",s,e),p[b+1]=1-hi(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var xn=9015448,Ln=4605511,Fn=1777704,Un=593168,yu=14603185,v0=13997636,xs=16752147,Co=14825238,{sin:Br,cos:vs,PI:Ro}=Math,y0=Ro*2,ly=new yt({vertexColors:!0,toneMapped:!1}),_u=(i,e)=>(i.castShadow=!0,i.name=e,i),Eo=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Nr(s,o,a,1,l),e,t,n,r),ot=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Mh=new Map;function Ao(i,e){return Mh.has(i)||Mh.set(i,e()),Mh.get(i).clone()}function cy(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(Fn,u,o-.141,c,.093,.242,.101),s.box(xn,u,o-.051,c,.117,.044,.129),s.bar(yu,.023,[u,o,c],[u,o+.027,c],6)}s.box(Ln,a*.251,o-.024,0,.112,.055,.64),s.bar(Ln,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(xn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}Eo(s,Fn,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,xn],[.19,.048,.085,Un],[.212,.023,.118,Ln]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*Br(a*Ro/6),c=.181*vs(a*Ro/6);s.bar(xn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(Fn,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(Ln,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(Fn,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(xn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return _u(s.finish(e),"Hood cradle")}function uy(i,e){let t=i();Eo(t,Ln,0,0,.01,.34,.308,.656,.047),Eo(t,Fn,0,.013,.327,.299,.23,.074),t.box(Un,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?Co:xn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(xn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(yu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(Un,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(Ln,0,.195,n*.046,.208,.021,.024);Eo(t,Fn,0,.226,.131,.121,.114,.192),ot(t,Un,.047,.234,.241,0,.226),ot(t,Co,.028,.241,.244,0,.226),Eo(t,Fn,-.293,-.041,-.028,.224,.247,.445),t.box(xn,-.407,-.026,-.028,.016,.189,.329),t.box(Un,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(xs,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*Br(Ro*r);ot(t,v0,.019,.105,-.072,s,o,.019,7),ot(t,yu,.021,.103,.116,s,o,.021,7),ot(t,Co,.019,-.072,-.128,s,o,.002,7),t.box(Fn,s,o,.032,.034,.044,.029)}return t.box(Un,.169,.012,-.135,.028,.101,.174),t.box(v0,.186,.014,-.123,.009,.029,.118),ot(t,Un,.179,-.286,-.419),ot(t,xn,.191,-.355,-.377),ot(t,Ln,.175,-.41,-.523),_u(t.finish(e),"Heavy receiver")}function fy(i,e){let t=i();ot(t,Un,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*Br(n*y0/6),s=.098*vs(n*y0/6);ot(t,xn,.035,-.494,-1.396,r,s,.035,10),ot(t,Fn,.039,-1.309,-1.442,r,s,.039,10),ot(t,xn,.041,-1.428,-1.453,r,s,.041,10),ot(t,Un,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])ot(t,Fn,.164,n+.046,n-.036),ot(t,n<-1?xs:Ln,.17,n+.012,n-.019),ot(t,xn,.16,n-.036,n-.044);return _u(t.finish(e),"Rotating barrels")}function hy(i,e){let t=i();ot(t,Fn,.252,.324,-.932),ot(t,Ln,.26,.281,-.194),ot(t,Un,.223,.324,.339),ot(t,xn,.189,.339,.348),ot(t,Fn,.166,.348,.355);for(let n=0;n<5;n++)t.box(Ln,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*Ro/4;t.box(n%2===0?7695191:Ln,-Br(r)*.247,vs(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(xn,.014,[-Br(r)*.261,vs(r)*.261,s],[-Br(r)*.282,vs(r)*.282,s],6)}for(let[n,r]of[[.241,xn],[.168,xs],[-.212,Un],[-.83,Un],[-.866,xs],[-.934,Ln]])ot(t,r,.279,n+.024,n-.024);ot(t,xn,.258,-.955,-1.006),ot(t,Un,.224,-1.006,-1.009),ot(t,Ln,.193,-1.009,-1.011),ot(t,Un,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(Fn,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(xs,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);ot(t,xn,.027,.257,-.926,n*.208,.203,.027,8)}return Eo(t,Un,0,.279,.024,.173,.146,.253),ot(t,Ln,.058,.151,.168,0,.282),ot(t,Co,.039,.168,.171,0,.282),t.box(yu,0,.275,-.537,.057,.018,.279),_u(t.finish(e),"Siege launcher")}function _0(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=Ao("base"+s+o,()=>cy(i,e,a,o,r));c.position.z=l;let u=r?Ao("launcher",()=>hy(i,e)):Ao("receiver",()=>uy(i,e)),f=r?Ao("nose",()=>{let d=i();return ot(d,Co,.141,-1.014,-1.075,0,0,.108),ot(d,xs,.108,-1.075,-1.095,0,0,.093),ot(d,Fn,.093,-1.095,-1.172,0,0,.026),d.finish(e)}):Ao("rotor",()=>fy(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var dy=new H(0,0,-1);function b0(i,e,t,n){let r=Ao("missile",()=>{let f=e();ot(f,Ln,.136,1.09,.246),ot(f,xs,.141,.459,.366),ot(f,Co,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let m=y*Ro/2;f.box(Fn,-Br(m)*.145,vs(m)*.145,.927,.037,.228,.281,0,0,m)}let d=f.finish(t),p=e();ot(p,16741152,.124,1.084,2.42,0,0,.012),ot(p,16773038,.144,1.09,1.83,0,0,.032),d.add(p.finish(ly));let x=n.clone();return x.position.z=1.26,x.scale.setScalar(2.8),d.add(x),d});r.name="Rocket flight";let s=new Qe,o=new Float32Array(114);s.setAttribute("position",new tt(o,3).setUsage(Ct));let a=new fr(s,new fo({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new H,c=new H,u=new H;return{dispose(){s.dispose(),a.material.dispose()},update(f,d,p){let x=(d-f.rocketT)/.32;if(a.visible=!!f.round&&x>=0&&x<2,r.visible=a.visible&&x<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,x).applyQuaternion(p),r.quaternion.setFromUnitVectors(dy,u.copy(c).normalize().applyQuaternion(p)),r.rotateZ(x*10)),a.material.opacity=.64*Math.min(1,2-x),a.material.size=1.17+x*.99;let y=Math.floor(Math.min(1,x)*38);s.setDrawRange(0,y);for(let m=0;m<y;m++){let h=x-m/38;u.copy(l).addScaledVector(c,m/38),u.x+=h*.42*Br(m*5),u.y+=h*(.43+.3*vs(m*41)),u.applyQuaternion(p).toArray(o,m*3)}s.attributes.position.needsUpdate=!0}}}var pr=H,Pi=8947068,di=1250583,Io=3290426,wh=13155755,Wa=14062910,M0=16767614,S0=.866,bu=-.756,w0=[1.66,1.74,1.58,1.66],Sh=new Map,Xa,Th,T0,Ah,A0;function py(i,e,t){if(!Sh.has(t)){let n=i(),r=w0[t];for(let o of[-1,1]){let a=o*S0;n.box(Io,a,r-.137,bu,.224,.068,.489),n.box(Pi,a,r-.177,bu,.209,.024,.472);for(let l of[-1,1]){let c=bu+l*.16;n.bar(Io,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(di,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(Pi,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(di,a,r-.093,c,.211,.045,.055),n.bar(wh,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Sh.set(t,s)}return Sh.get(t).clone()}function my(i,e){if(Xa)return;let t=i(),n=(f,d,p,x,y=12,m=d)=>t.bar(f,d,[0,0,p],[0,0,x],y,m);t.put(new Nr(.193,.184,.623,1,.023),Io,0,0,-.046),t.box(di,0,.088,-.059,.118,.043,.532),t.box(Pi,0,.111,-.084,.07,.009,.452),t.box(di,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(di,0,.011,.268,.139,.12,.045),t.box(Pi,0,.015,.292,.11,.087,.012),t.box(di,0,.013,.301,.073,.049,.008),t.box(Wa,0,.009,.306,.05,.013,.005),t.box(Pi,.1,0,-.026,.019,.104,.238),t.box(di,.112,.003,-.029,.01,.081,.19),t.box(Wa,.117,-.024,-.026,.006,.013,.139),t.box(Io,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let d=f*.051-.123;t.bar(Wa,.018,[-.137,.093,d],[-.068,.093,d],6),t.box(di,-.117,.099,d,.023,.028,.027)}for(let f of[-1,1]){for(let d of[.187,-.252])t.bar(wh,.014,[f*.099,.025,d],[f*.108,.025,d],6);t.box(Pi,f*.098,.063,-.052,.01,.013,.52),t.box(di,f*.084,-.064,-.099,.037,.051,.448)}n(Pi,.083,-.348,-.407),n(di,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?Pi:Io,.087,-.429-.054*f,-.46-.054*f,10);n(Pi,.087,-.866,-.93,10,.056),n(Io,.044,-.928,-1.361),n(wh,.049,-1.021,-1.059),n(di,.066,-1.34,-1.539),n(Pi,.07,-1.337,-1.374),n(Wa,.071,-1.38,-1.397),n(Pi,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(di,0,0,-1.418-f*.033,.137,.045,.018);Xa=t.finish(e),Xa.castShadow=!0,Xa.name="Riot pod";let r=i();r.bar(Wa,.024,[0,-.059,0],[0,.051,0],8),r.bar(M0,.026,[0,-.063,0],[0,-.055,0],8),r.bar(M0,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Th=r.finish(new ft({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let d=2.4*f,p=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[p*Math.cos(d),p*Math.sin(d),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),T0=s.finish(new yt({vertexColors:!0,transparent:!0,blending:Vn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,d]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,d);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new un(o);c.colorSpace=vt,Ah=new wa(new lo({map:c,blending:Vn,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),A0=u.finish(new yt({vertexColors:!0,transparent:!0,blending:Vn,depthWrite:!1,toneMapped:!1,side:pt}))}function E0(i,e,t,n,r,s){my(n,r);let o=nr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?_0(n,r,t,s,a):null,u=a?b0(i,n,r,Ah):null,f=c?.muzzle||1.566;e.add(c?.base||py(n,r,t));let d=(c?[1]:[-1,1]).map(I=>{let z=new It,V=c?.gun||Xa.clone(),Q=T0.clone(),$=Ah.clone();return c?z.position.set(0,c.y,c.z):z.position.set(I*S0,w0[t],bu),z.rotation.order="YXZ",V.scale.x=I,z.add(V),e.add(z),V.add(Q,$),Q.position.z=-f,$.position.z=-f-.24,Q.visible=$.visible=!1,{d:I,pivot:z,gun:V,spark:Q,glow:$,age:5,gain:1}}),p=Array.from({length:14},()=>({life:0,p:new pr,v:new pr,spin:0})),x=new cn(Th.geometry,Th.material,p.length);x.name="Spent brass",x.frustumCulled=!1,x.instanceMatrix.setUsage(Ct);let y=A0.clone(),m=new wt,h=new pr(0,1,0);y.visible=x.visible=!1,i.add(x,y);let b=0,w=0,g=1,v=0,_=new Yt,E=new pr,A=new pr,S=new pr,M=new pr,R=new pr,D=new pr;function T(I,z,V){let Q=I.round||0,$=Q>b&&!I.out&&!I.reboot;if(Q<b||I.reboot||I.out){g=1;for(let K of p)K.life=0;for(let K of d)K.age=1}b=Q,g+=z,_.copy(i.quaternion).invert(),u&&(u.update(I,V,_),c.part.visible=!!I.ammo),$&&(g=0,a?S.set(I.ex,I.ey,-I.es):S.set(I.dx,1.91+I.dy,-I.beam).add(i.position),A.copy(S).sub(i.position).applyQuaternion(_).sub(e.position).applyQuaternion(m.quaternion.copy(e.quaternion).invert()));for(let K of d){let{pivot:ae,gun:ie,d:ee,glow:be,spark:oe}=K;if(K.age+=z,$){let G=R.copy(A).sub(ae.position),re=Math.max(3,-G.z);ae.rotation.y=Ue(-Math.atan2(G.x,re),-.2,.2),ae.rotation.x=Ue(Math.atan2(G.y,re),-.107,.158)}else if(g>.19){let G=Math.exp(-z*10);ae.rotation.y*=G,ae.rotation.x*=G}if($&&(c||ee===(Q%2?1:-1))&&(K.age=0,K.gain=.73+Math.random()*.59,oe.rotation.z=Math.random()*6.28,!a)){let G=p[w++%p.length];G.life=1,G.spin=14+Math.random()*26,G.p.set(l?.192:.15*ee,.023,l?-.121:-.032).applyQuaternion(ae.quaternion).add(ae.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),G.v.set(ee*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),G.v.x+=I.vx,G.v.z-=I.v*Math.cos(I.yaw),G.v.y+=I.vy,M.set(0,0,-f).applyQuaternion(ae.quaternion).add(ae.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),E.copy(S).sub(M),v=E.length(),E.normalize()}l&&(c.part.rotation.z+=z*[0,23,40,57][Ko(I)]*Math.exp(-K.age*3.5)),ie.position.z=(a?.16:l?.117:.081)*Math.exp(-K.age*(a?9:26));let J=Math.max(0,1-K.age*(a?8:16))*K.gain*(a?1.7:l?1.36:1);oe.visible=be.visible=J>0,J>0&&(oe.scale.setScalar(J),be.scale.setScalar(1.32*J))}let ve=Ue(g/.078,0,1);if(y.visible=ve<1&&v>.3,y.visible){let K=Math.min(v,.5+ve*v),ae=Math.max(0,K-Math.min(4.15,v*.32));y.position.copy(M).addScaledVector(E,(K+ae)*.5).sub(i.position).applyQuaternion(_),y.scale.set(1,K-ae,1),y.quaternion.setFromUnitVectors(h,D.copy(E).applyQuaternion(_))}x.count=0;for(let K of p)if(K.life>0){let ae=$&&K===p[(w-1)%p.length]?0:z;if(K.life-=ae,K.p.addScaledVector(K.v,ae),K.v.multiplyScalar(Math.exp(-.44*ae)),K.v.y-=9.81*ae,K.p.y<=Ce(K.p.x,-K.p.z)){K.life=0;continue}m.position.copy(K.p).sub(i.position).applyQuaternion(_),m.rotation.set(K.life*K.spin,K.life*17,K.life*9),m.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*K.life))),m.updateMatrix(),x.setMatrixAt(x.count++,m.matrix)}x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return{update:T,dispose(){x.dispose(),u?.dispose()}}}var{PI:Mu,sin:qa,cos:Uo,sqrt:R0,abs:gy,min:I0,max:Su}=Math,Po=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Fo(i,e){let t=0;for(;t<Po.length-2&&Po[t+1][0]<i;)t++;let n=Po[t],r=Po[t+1],s=Po[t-1]||n,o=Po[t+2]||r,a=r[0]-n[0],l=Su(0,I0(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function C0(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new Qe;return o.setAttribute("position",new Ye(n,3)),o.setAttribute("uv",new Ye(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Gn(i,e,t,n=0){let r=Fo(e,2),s=Fo(e,3),o=t>0?s*(1-.112*t)*R0(Su(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Fo(e,1)-r:.746),e]}function Ya(i,e,t=0){let n=Uo(e*Mu/2),r=Fo(i,2);return[Math.sign(e)*Fo(i,3)*(1-.112*n)*R0(Su(0,1-n**5)),r+(Fo(i,1)-r)*n+t,i]}function Qn(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function jt(i,e,t,n,r=6){let s=new $n(n.map(o=>new H(...o)));i.put(new Lr(s,r,t,6,!1),e,0,0,0)}function mr(i,e,t,n,r,s,o,a,l=0){i.put(new $t(1,18,10).scale(s,o,a),e,t,n,r,l)}function Do(i,e,t,n,r,s,o,a,l=0){let c=new bt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var fn=12630706,gr=14868958,Nn=921619,Lo=2303272,Di=4802631,xy=[13555164,1053466,10790828,14248740,1255760],vy=[47103,16721184,16763648,16759884,16773071],yy=["526","71","13","27","88"];function P0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new It,c=e(),u=e(),f=e(),d=e(),p=e(),x=e(),y=xy[i],m=vy[i],h=i===1||i===4,b=i===1||i===3?1.37:1.327,w=(M,R,D,T,I)=>M.put(C0(D,T,I),R,0,0,0);w(c,y,32,54,(M,R)=>Ya(-1.84+3.37*R,2*M-1));function g(M,R,D){w(p,1582127,R,D,M);for(let T of[I=>M(I,0),I=>M(I,1),I=>M(0,I),I=>M(1,I)]){let I=Qn(12,T);jt(f,Nn,.016,I,12),jt(u,i===1?Di:fn,.007,I.map(([z,V,Q])=>[z*1.01,V+.011,Q*1.007]),12)}}for(let M of[-1,1]){let R=M>0;g((D,T)=>{let I=2*D-1,z=2*T-1,V=R?1.164+.191*z*(1-.23*I**6)-.077*I*I:-.578+.171*z*(1-.14*I**8)+.108*I*I;return Ya(V,I*(R?.367:.418)*(1-.068*z**6),.014)},24,10)}for(let M=-16;M<=16;M++){let R=M/16;jt(f,Nn,.009,Qn(4,D=>Ya(1.391-.063*R*R+.095*D,R*.37,.009)),4)}jt(u,fn,.009,Qn(14,M=>Ya(-1.836+1.03*M,0,.007)),18),f.box(Nn,0,.606,-.071,1.08,.347,2.95),f.box(Lo,0,.993,.012,1.02,.477,2.87),u.box(Di,0,.419,-.12,.91,.053,2.86),w(c,y,20,6,(M,R)=>{let D=2*M-1;return[D*(.253+.112*R),.908-.068*R+.036*(1-D*D),-1.843+.048*D*D-.026*R]}),f.box(Nn,0,.869,-1.691,.73,.154,.281),u.bar(fn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(Nn,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(gr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,y,18,5,(M,R)=>{let D=Ya(1.53,2*M-1);return[D[0],D[1]*(1-R)+R*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=h?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(yy[i],0,13,972);let E=new un(v);E.colorSpace=vt,E.anisotropy=8;let A=new ft({map:E,side:pt,alphaTest:.47,roughness:.41,metalness:.31});for(let M of[-1,1]){if(w(c,y,40,10,(I,z)=>{let V=-1.84+3.37*I,Q=I0(1,Su(0,(gy(V)-.61)/.48)),$=Gn(M,V,-z*(1-.74*Q));return $[0]-=M*Q*z*.116,$}),f.box(Lo,M*.548,.773,-.126,.065,.504,2.456),jt(f,Lo,.022,Qn(10,I=>Gn(M,-.587+1.15*I,-.97,.003)),11),jt(u,fn,.009,Qn(10,I=>Gn(M,-.587+1.15*I,-.915,.003)),11),i===2||i===3||i===4)for(let I=0;I<4;I++){let z=.054*I;jt(f,Nn,.021,Qn(5,V=>Gn(M,.409+z+(.338-z)*V,-.083-1.66*z,.024)),7),jt(u,Di,.008,Qn(5,V=>Gn(M,.409+z+(.338-z)*V,-.055-1.66*z,.025)),7)}g((I,z)=>{let V=.045*(2*z-1)**6,Q=-.675+.882*I+(.319*z+V)*(1-I)-V*I;return Gn(M,Q,.064+.768*z-.025*(2*I-1)**8*(2*z-1),.013)},16,9),g((I,z)=>{let V=.067*(2*z-1)**6,Q=.276+.698*I+(.048*z+V)*(1-I)-(.212*z*z+V)*I;return Gn(M,Q,.069+.734*z-.07*I*I*z,.013)},16,9);let R=(I,z,V,Q,$,ve,K)=>w(d,I,24,2,(ae,ie)=>Gn(M,z+V*ae,Q+($-Q)*ae+ve*(ie-.5)*(.2+.8*ae),K));R(h?12501951:Nn,-.61,1.42,-.895,-.122,.29,.006),R(m,-.62,1.465,-.94,-.31,.067,.009),R(h?Di:Lo,-.448,1.221,-.944,-.458,.086,.006);let D=new et(C0(14,7,(I,z)=>Gn(M,-.21-M*(I-.5)*.63,-.525+z*.453,.012)),A);D.receiveShadow=!0,l.add(D);for(let I of[-.66,.236])jt(f,1512730,.006,Qn(9,z=>Gn(M,I,-.964*z,.012)),9);jt(u,h?Di:fn,.009,Qn(22,I=>Gn(M,-1.35+2.537*I,0,.005)),22),u.bar(gr,.018,Gn(M,.067,-.102,.034),Gn(M,.19,-.102,.04)),u.bar(fn,.014,Gn(M,-.51,.122),[.945*M,1.464,-.527]),mr(u,y,.971*M,1.48,-.527,.078,.061,.043),mr(p,7506578,.971*M,1.48,-.494,.066,.051,.012),u.bar(fn,.043,[M*.73,.512,-.757],[M*.73,.512,.757],12);for(let I of[-1,1]){let z=(V,Q)=>{let $=(V-.5)*2.52,ve=.455+.523*Q-.083*(2*V-1)**4;return[M*ve,.665+(.646-.082*Q**4-.055*(1-Q)**4)*Uo($),I*(b+.628*qa($))]};w(c,y,26,10,z),jt(u,h?Di:fn,.012,Qn(26,V=>z(V,1)),26),w(d,Nn,21,5,(V,Q)=>{let $=z(V,Q);return $[1]-=.021,$}),jt(u,Di,.014,Qn(18,V=>z(V,.993)).map(([V,Q,$])=>[V,Q-.017,$]),18),jt(f,Nn,.023,Qn(26,V=>z(V,.02)),26);for(let V of[0,1])jt(u,Di,.014,Qn(10,Q=>z(V,Q)),10);u.bar(Di,.032,[M*.5,.785,I*b],[M*.62,I<0?1.073:1.178,I*(b+.119)])}let T=.737*M;mr(f,Nn,T,1.015,-1.718,.14,.133,.158),mr(c,y,T,1.045,-1.802,.193,.193,.193),mr(u,gr,T,1.05,-1.916,.181,.181,.094,.18),mr(p,1382174,T,1.057,-1.955,.153,.153,.071,.18),Do(u,fn,T,1.051,-1.98,.165,.165,.013,.18),Do(x,16775393,T,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[T-.096,1.07,-2.028],[T+.096,1.07,-2.028]),mr(f,Nn,T,1.017,1.722,.129,.126,.154,-.45),mr(c,y,T,1.037,1.806,.141,.182,.149,-.45),mr(f,3671045,T,1.059,1.948,.103,.166,.046,-.45),Do(x,16717576,T,1.077,1.987,.072,.117,.012,-.45),Do(x,16740676,T,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let M=-2;M<=2;M++)f.bar(Nn,.045,[M*.152,.727,-1.942],[M*.152,.762,-2.001],14),u.bar(fn,.012,[M*.152,.586,-1.837],[M*.152,.586,-1.886],6);jt(u,fn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let M of[-1,1])jt(u,fn,.034,[[M*.413,.472,-1.314],[M*.448,.497,-1.759],[M*.474,.813,-2.01],[M*.46,1.005,-2.01]],13);f.box(Lo,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let M=-5;M<=5;M++)u.box(fn,M*.047,.632,1.751,.012,.305,.042);let S=(M,R,D,T,I,z=24)=>M.bar(R,D,[0,.99,T],[0,.99,T+I],z);S(u,Di,.284,1.47,.236),S(f,Nn,.257,1.694,.018),Do(u,gr,0,.99,1.71,.27,.27,.014);for(let M=0;M<13;M++){let R=2*Mu*M/13;u.box(M%3?10392969:fn,.157*Uo(R),.99+.157*qa(R),1.725,.19,.018,.055,.61,0,R+.165)}S(u,8749176,.094,1.705,.077),S(f,Lo,.068,1.776,.011),S(u,gr,.041,1.78,.03,8);for(let M of[-1,1]){let R=M*.389;for(let D=0;D<4;D++){let T=Mu*(D+.5)/4;u.bar(gr,.013,[M*.269*qa(T),.99+.269*Uo(T),1.707],[M*.269*qa(T),.99+.269*Uo(T),1.734],6)}for(let D=0;D<2;D++){let T=R+M*.038*D;jt(f,1315348,.013,[[T,.698,1.731],[M*.501,.812,1.668],[M*.509,1.036,1.535],[M*.291,1.091+.025*D,1.511]],10)}for(let D=0;D<5;D++)u.box(9997182,.077*M,.427+D*.037,1.748,.138,.012,.088);u.box(5854548,R,.731,1.595,.226,.245,.22);for(let D=0;D<6;D++)u.box(fn,R,.624+D*.041,1.606,.262,.013,.236);f.bar(Nn,.104,[R,1.034,1.564],[R,1.211,1.564],16);for(let D=0;D<16;D++){let T=D*Mu/8,I=R+.102*qa(T),z=1.564+.102*Uo(T);u.bar(7893092,.008,[I,1.039,z],[I,1.215,z],5)}for(let D of[1.038,1.215])u.bar(gr,.115,[R,D,1.564],[R,D+.021,1.564],18);for(let D=0;D<2;D++){let T=M*(.427-.114*D);jt(u,D?10583896:9926753,.04,[[T,.661,1.523],[T,.48,1.715],[T*.39,.453+.083*D,1.85],[T*.37,.645+.081*D,1.861],[R,.79,1.702],[R,.917,1.65]],22)}u.bar(7563614,.098,[R,.938,1.532],[M*.377,.937,1.877],20),Do(u,gr,M*.377,.937,1.877,.092,.092,.012),f.bar(Nn,.084,[M*.377,.937,1.86],[M*.377,.937,1.881],20),jt(u,fn,.034,[[M*.565,.795,1.345],[M*.531,.684,1.7],[M*.391,.463,1.941],[M*.27,.441,1.958],[0,.441,1.954]],13),u.bar(fn,.035,[M*.48,.503,1.341],[M*.34,.442,1.944]),jt(u,gr,.028,[[M*.475,.588,1.822],[M*.362,.767,1.913],[M*.281,.79,1.925],[0,.79,1.932]],12),u.bar(Di,.023,[M*.32,.791,1.925],[M*.359,.44,1.944]);for(let D=0;D<3;D++)u.bar(fn,.013,[M*.44,.505+D*.11,1.681],[M*.44,.515+D*.11,1.71],6)}for(let[M,R]of[[c,i===0?s:r],[u,t],[f,n],[d,r],[p,a],[x,o]]){let D=M.finish(R);D.castShadow=M!==x&&M!==d,l.add(D)}return l}function D0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new It,u=e(),f=e(),d=e(),p=e(),x=e(),y=[12290396,3487805,15066335,12529691,15789798][i],m=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,b=9733752,w=1053207,g=461068,v=1976886,_=i===1||i===3?1.37:1.327,{cos:E,sin:A,PI:S,abs:M}=Math,R=(oe,J,G)=>oe+(J-oe)*G,D=(oe,J,G)=>oe.map((re,ne)=>R(re,J[ne],G));function T(oe,J,G,re,ne=7){for(let ue=1;ue<re.length;ue++)oe.bar(J,G,re[ue-1],re[ue],ne)}function I(oe,J,G,re=!1){let ne=G[0].length,ue=[];for(let ge=1;ge<G.length;ge++)for(let U=1;U<ne;U++){let ce=ge*ne+U,he=ce-ne;ue.push(he-1,ce-1,ce,he-1,ce,he)}let Pe=new Qe;Pe.setAttribute("position",new Ye(G.flat(2),3)),Pe.setIndex(re?ue.reverse():ue),Pe.computeVertexNormals(),oe.put(Pe,J,0,0,0)}function z(oe,J,...G){let re=new Qe,ne=[];for(let ue=2;ue<G.length;ue++)ne.push(...G[0],...G[ue-1],...G[ue]);re.setAttribute("position",new Ye(ne,3)),re.computeVertexNormals(),oe.put(re,J,0,0,0)}function V(oe,J,G,re,ne=!1){let ue=G[0].map((ge,U)=>new $n(G.map(ce=>new H(...ce[U])),!1,"catmullrom",.37)),Pe=Array.from({length:re+1},(ge,U)=>ue.map(ce=>ce.getPoint(U/re).toArray()));return I(oe,J,Pe,ne),Pe}function Q(oe,J,G,re,ne,ue=14){oe.bar(J,ne,G,re,ue)}function $(oe,J,G,re,ne,ue,Pe=8){Q(oe,J,[G,re,ne],[G,re,ne+Math.sign(ne)*.009],ue,Pe)}d.box(w,0,.696,.048,1.31,.418,3.38),d.box(2500394,0,.47,.015,1.19,.079,3.16),d.box(g,0,.975,.08,1.45,.31,1.88);let ve=oe=>1.984-.119*oe*oe,K=oe=>oe<.22?.931:oe<.43?.931-(oe-.22)*.46:.835+(oe-.43)*.24,ae=oe=>1.218+.047*Math.exp(-110*(oe-.71)**2)-.126*Math.max(0,oe-.8)*3.8,ie=e();for(let oe=-15;oe<=15;oe++){let J=oe*.059;for(let G=0;G<7;G++){let re=.825+.051*G,ne=J+.0295*(G%2);if(M(ne)>.949||re<K(M(ne))+.023||re>ae(M(ne))-.018)continue;let ue=Array.from({length:7},(Pe,ge)=>{let U=(ge+.5)*S/3,ce=ne+.033*E(U);return[ce,re+.032*A(U),ve(ce)-.008]});T(ie,5460307,.0029,ue.slice(0,4),4)}}let ee=.133;for(let oe of[-1,1]){let Pe=function(B,q,Y,fe,de,te){return V(B,q,ue.slice(Y,fe+1).map(we=>we.slice(de,te+1)),(fe-Y)*5,oe<0)},J=(B,q,Y)=>[oe*B,q,Y],G=(B,q,...Y)=>z(B,q,...Y.map(([fe,de,te])=>J(fe,de,te))),re=(B,q,Y,fe)=>V(B,q,Y.map(de=>de.map(te=>J(...te))),fe,oe<0),ne=(B,q,Y,...fe)=>T(B,q,Y,fe.map(de=>J(...de))),ue=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([B,q,Y,fe,de,te],we)=>{let Z=we===0?.18:we===14?-.06:0,De=J(0,q,B),Me=J(Y,fe,B+Z*.48),Re=J(de,te,B+Z),Ae=D(De,Me,.61);Ae[1]+=.008;let Te=D(Me,Re,.43);return Te[1]+=we>4&&we<12?.038:.008,[De,Ae,Me,Te,Re]});Pe(u,y,0,4,0,2),Pe(u,y,0,4,2,4);let ge=Pe(x,v,4,7,0,4);Pe(u,y,7,10,0,2);let U=Pe(x,v,7,10,2,4);Pe(u,y,10,14,0,4),T(f,h,.011,[...ge,...U.slice(1)].map(B=>B.at(-1))),T(f,w,.018,ue[7].slice(2)),T(f,w,.025,ue.slice(7,11).map(B=>B[2])),T(f,m,.009,ue.slice(7,11).map(B=>B[2].map((q,Y)=>Y===1?q+.019:q)));for(let B=0;B<3;B++){let q=1.087+B*.026,Y=-1.47+B*.111;ne(d,w,.014,[.111,q,Y],[.288,q+.005,Y])}G(x,g,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let B=0;B<8;B++){let q=.823+B*.101,Y=1.506-(q-.823)*.259;ne(f,h,.014,[.126,Y,q],[.343+B*.019,Y-.01,q+.02])}let ce=re(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);I(u,y,ce.map(([B])=>{let q=B[2],Y=ue.findIndex(we=>we[4][2]>=q),fe=Y<0?ue.length-1:Math.max(1,Y),de=ue[fe-1][4],te=ue[fe][4];return[D(de,te,(q-de[2])/(te[2]-de[2])),B]}),oe>0);let he=ce.map(B=>B[2]);T(f,m,.009,he),I(u,2499361,he.map(([B,q,Y])=>[[B,q,Y],[B-oe*.032,q-.028,Y],[B-oe*.106,q-.036,Y]]),oe<0);for(let B of[-1,1]){d.box(w,oe*.53,.748,B*_,.16,.363,.771),ne(f,h,.021,[.584,.87,B*_-.33],[.59,1.065,B*_],[.582,.87,B*_+.33]),ne(f,9010019,.021,[.597,.999,B*_],[.595,1.196,B*_]);for(let q=0;q<3;q++)ne(f,i===2?b:14127647,.013,[.527,1.036+q*.043,B*_],[.604,1.042+q*.043,B*_+.059],[.665,1.05+q*.043,B*_])}let xe=[.953,1.078,-.643],ye=[.964,1.144,.02],Ie=[.996,1.191,.677],Ee=[.885,.626,-.713],Se=[.929,.689,.526],Ge=[.891,.572,.726],qe=[.938,1.068,.24],k=[.922,.728,-.21];G(u,y,xe,ye,qe,k,Ee),G(u,y,ye,Ie,qe),G(u,y,Ie,Ge,Se),G(u,2434086,Ee,k,Se,Ge),G(u,y,xe,Ee,[.698,.615,-.729],[.679,1.101,-.714]),G(u,y,Ie,[.664,1.157,.745],[.644,.596,.698],Ge);let L=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],C=[qe,Ie,Se,k];for(let B=0;B<4;B++)G(u,B===3?3749945:2368553,C[B],C[(B+1)%4],L[(B+1)%4],L[B]);G(x,g,...L);for(let B=0;B<4;B++)ne(f,h,.009,[.777,.819+B*.048,.23+B*.023],[.775,.819+B*.048,.495+B*.021]);G(u,w,Ee,Ge,[.923,.45,.68],[.921,.458,-.692]),G(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ne(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,oe*.876,.494,0,.114,.091,1.346);for(let B=0;B<8;B++)f.bar(h,.014,J(.932,.498,-.611+B*.17),J(.946,.498,-.611+B*.17),6);ne(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let F=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let B=0;B<2;B++){let q=B?i+1:0;for(let Y of["012345","12","01643","01623","5612","05623"][q]){let[fe,de,te,we]=F[Y],Z=(De,Me)=>[.941+Me*.026,.833+.179*Me,-.425-oe*((B-.5)*.121+(De-.5)*.078+.026*Me)];ne(d,i===1?16770232:g,.018,Z(fe,de),Z(te,we))}}let P=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let B=0;B<3;B++){let q=P[B],Y=P[B+1];G(u,B===0?y:2368293,q,Y,[Y[0],.668,Y[2]+.063],[q[0],.668,q[2]+.063]),ne(f,m,.008,q,Y)}let N=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];G(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ne(d,w,.024,...N);for(let B=0;B<3;B++){let q=D(N[0],N[1],B/3+.025),Y=D(N[0],N[1],(B+1)/3-.006);ne(p,16774623,.013,[q[0],q[1],q[2]-.032],[Y[0],Y[1],Y[2]-.032])}ne(p,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),G(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),G(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ne(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let B=0;B<4;B++)ne(f,h,.012,[B*.081,.553,-1.953],[B*.081,.692,-2.046]);G(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),G(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let W=[];for(let B=0;B<=24;B++){let q=B*.04,Y=ve(q);W.push([J(q,ae(q),Y-.021),J(q,K(q),Y-.021)])}I(x,g,W,oe<0),T(f,h,.022,W.map(B=>B[1])),T(f,m,.009,W.map(B=>B[0]));let X=Array.from({length:17},(B,q)=>J(.052*q,1.154+.003*A(q*.18),ve(.052*q)+.016));T(d,4196359,.029,X),T(p,16718603,.014,X.map(([B,q,Y])=>[B,q,Y+.022])),T(p,16738387,.005,X.map(([B,q,Y])=>[B,q,Y+.033]));let j=J(.851,1.063,1.942);Q(f,w,J(.851,1.063,1.84),j,.105,28),p.put(new bt(.073,.009,7,32),16717830,j[0],j[1],j[2]+.006),f.put(new bt(.095,.009,7,32),h,...j),$(d,g,j[0],j[1],j[2],.063,28),G(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),G(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),G(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),Q(f,h,J(ee,.805,1.813),J(ee,.805,2.088),.104,28),Q(d,g,J(ee,.805,2.088),J(ee,.805,2.102),.091,28),f.put(new bt(.097,.008,7,32),b,oe*ee,.805,2.1),G(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ne(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),G(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let B of[.286,.476,.612]){let q=1.981-B*.081;G(u,h,[B,.682,q],[B,.417,q-.12],[B,.408,1.486],[B,.612,1.65]),ne(f,b,.011,[B,.674,q],[B,.412,q-.127])}for(let B=0;B<3;B++)$(f,w,oe*(.079+B*.207),.687,1.999-.013*B,.012);G(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),$(f,h,oe*.205,.594,1.98,.019)}let be=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let oe of[-1,1])V(u,y,be.map(([J,G,re,ne])=>[[0,ne,J],[oe*(re-.028),ne-.005,J],[oe*re,ne-.024,J],[oe*(re+.022),G,J]]),12,oe<0),z(x,g,[0,1.581,0],[0,1.655,0],[oe*.14,1.65,0],[oe*.17,1.629,0],[oe*.188,1.581,0]);for(let oe=-4;oe<=4;oe++)f.box(h,oe*.029,1.61,-.003,.006,.037,.018);for(let[oe,J]of[[u,i===2?s:r],[f,t],[d,o],[ie,n],[x,l],[p,a]]){let G=oe.finish(J);G.castShadow=J!==a&&oe!==ie,c.add(G)}return c}var Eh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function L0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new It,u=i===1||i===4,f=i===0,d=i===2,p=e(),x=e(),y=e(),m=e(),h=e(),b=e(),w=[5464426,1063218,16119803,13963809,14937846][i],g=[13168636,8974380,411851,15856107,35583][i],v=u?15398126:1384497,_=1250841,E=4277066,A=395531,S=12105130,M=1253930,R=Eh(i),{sin:D,cos:T,PI:I}=Math,z=(ie,ee,be)=>ie.map((oe,J)=>oe+(ee[J]-oe)*be);function V(ie,ee,be,...oe){for(let J=1;J<oe.length;J++)ie.bar(ee,be,oe[J-1],oe[J],7)}function Q(ie,ee,be,oe=!1){let J=[],G=be[0].length;for(let ne=1;ne<be.length;ne++)for(let ue=1;ue<G;ue++){let Pe=ne*G+ue;J.push(Pe-G-1,Pe-1,Pe,Pe-G-1,Pe,Pe-G)}let re=new Qe;re.setAttribute("position",new Ye(be.flat(2),3)),re.setIndex(oe?J.reverse():J),re.computeVertexNormals(),ie.put(re,ee,0,0,0)}function $(ie,ee,be,oe=!1,J=4){let G=be[0].map((ue,Pe)=>new $n(be.map(ge=>new H(...ge[Pe])),!1,"catmullrom",.42)),re=J*(be.length-1),ne=Array.from({length:re+1},(ue,Pe)=>G.map(ge=>ge.getPoint(Pe/re).toArray()));return Q(ie,ee,ne,oe),ne}let ve=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];m.box(_,0,.762,0,1.27,.534,3.71),m.box(3093558,0,.479,0,1.2,.072,3.25),m.box(A,0,.937,.01,1.349,.344,1.676);let K=ve[0][0],ae=ve[11][0];m.box(_,0,.851,K+.123,1.507,.45,.293),m.box(_,0,.91,ae-.117,1.484,.572,.254),m.box(E,0,.582,K+.18,1.126,.088,.544,.18);for(let ie of[-1,1]){let ee=(F,P,N)=>[F*ie,P,N],be=(F,P,N,...W)=>V(F,P,N,...W.map(X=>ee(...X))),oe=(F,P,N,W,X,j)=>Q(F,P,[[ee(...N),ee(...W)],[ee(...j),ee(...X)]],ie<0),J=ve.map(([F,P,N,W,X,j],B)=>{let q=B===0?.031:B===11?-.043:0;return[ee(0,P,F),ee(N*.59,P*.72+W*.28+.006,F),ee(N,W,F+q*.46),ee(N*.43+X*.57,W*.51+j*.49+.015,F+q*.76),ee(X,j,F+q)]}),G=(F,P,N,W,X=0,j=4)=>$(F,P,J.slice(N,W+1).map(B=>B.slice(X,j+1)),ie<0),re=G(p,w,0,3),ne=G(y,M,3,5),ue=G(p,u?_:w,5,8,0,2),Pe=G(y,659737,5,8,2,4),ge=G(y,M,8,10,0,2);G(p,u?_:w,8,10,2,4),G(p,w,10,11),V(m,_,.013,...J[3]),V(m,_,.016,...J[5].slice(0,3)),V(m,_,.012,...J[8].slice(0,3)),V(m,_,.012,...ge.map(F=>F[2])),V(m,_,.02,...ne.map(F=>F[2])),V(m,_,.02,...ue.map(F=>F[2])),V(m,_,.021,...Pe[Pe.length-1]),V(m,_,.016,...Pe[8]),V(m,_,.016,...Pe.map(F=>F[2])),V(m,E,.007,...re.map(F=>F[2]));let U=(F,P,N)=>Q(p,w,[F,F.map(([W,X,j])=>[W,N,P])]);if(U(J[0],K-.013,1.016),U(J[11],ae+.012,u?1.12:1.057),u){let F=[...ne,...ue.slice(1),...ge.slice(1)].map(P=>P[2]);V(m,E,.025,...F),V(b,g,.008,...F.map(([P,N,W])=>[P+ie*.012,N+.02,W])),be(m,E,.028,[.655,1.466,-.399],[.919,1.512,-.48]),m.box(_,ie*.933,1.517,-.482,.117,.062,.101)}else be(m,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),p.put(new $t(1,12,7).scale(.1,.056,.057),d?_:w,ie*.905,1.349,-.19),x.box(S,ie*.91,1.35,-.143,.136,.066,.012,0,-ie*.16);let ce=u?.931:.847,he=u?1.32:1.17,ye=J.map(F=>F[4]).map(([F,P,N])=>{let W=Math.abs(N)<.793?ce:.635;return[[F,P,N],ee(W,P-.06,N),ee(W,.675,N),ee(W-.054,.548,N)]});$(p,w,ye,ie<0,3);for(let F of[-1,1]){let P=[],N=[],W=[],X=u?1.62:1.45;for(let j=0;j<=26;j++){let B=X*(2*j/26-1),q=R*F+(.647+Math.max(0,1.327-R)*Math.max(0,F*D(B)))*D(B),Y=.62+.657*T(B),fe=1.116+.046*T(B),de=.642+.179*T(B),te=.702+(u?.706:.604)*T(B);P.push([ee(de-.043,te-.046,q),ee(de+.015,te,q),ee(.946,Y+.055,q),ee(fe-.027,Y+.007,q),ee(fe,Y-.024,q)]),N.push([ee(fe,Y-.023,q),ee(fe-.007,Y-.06,q),ee(fe-.066,Y-.065,q),ee(.694,Y-.088,q)]),W.push(ee(fe,Y-.024,q))}if(Q(p,d?F<0?w:g:u?w:2106408,P,ie<0),d&&F<0){let j=P.slice(1,12).map((B,q)=>{let Y=z(B[3],B[4],.11),fe=z(B[2],B[3],.43+q*.048);return[Y,fe].map(([de,te,we])=>[de+.005*ie,te+.006,we-.005])});Q(b,g,j,ie<0)}Q(p,A,N,ie<0),V(m,_,.011,...W);for(let j=3;j<25;j+=5){let[B,q,Y]=W[j];x.bar(S,.009,[B-.01*ie,q,Y],[B+.005*ie,q,Y],6)}}let Ie=(F,P,N=0)=>[ce+N+.025*(P-.646),P,F];oe(p,w,Ie(-.764,.645),Ie(.763,.645),Ie(.763,he),Ie(-.764,he));let Ee=(F,P,N,W,X,j)=>{oe(b,F,Ie(P,N,.006),Ie(P+j,N,.006),Ie(W+j,X,.006),Ie(W,X,.006))};if(u){for(let F=0;F<3;F++){let P=-.353+.088*F;Ee(F===2?v:g,P,.686,P+.192,1.244,.057),Ee(F===0?v:g,P+.539,.774,P+.67,1.112,.054)}oe(b,g,Ie(-.255,.757,.009),Ie(.217,.907,.009),Ie(.245,1.007,.009),Ie(-.214,.866,.009)),oe(b,v,Ie(.218,1.013,.009),Ie(.742,1.187,.009),Ie(.742,1.234,.009),Ie(.216,1.068,.009)),be(m,A,.013,Ie(-.524,1.304,.015),Ie(-.476,.671,.015),Ie(.614,.671,.015),Ie(.567,1.323,.015))}else if(d){oe(b,g,Ie(-.71,.658,.01),Ie(.72,.658,.01),Ie(.72,.974,.01),Ie(-.71,.775,.01)),Ee(g,.301,.793,.609,1.169,.149),Ee(6471423,.236,.819,.526,1.169,.022),be(m,A,.007,Ie(.59,1.17,.013),Ie(.58,.676,.013),Ie(-.517,.676,.013),Ie(-.52,1.163,.013));for(let F=0;F<2;F++){let P=(W,X)=>Ie(-.23-ie*(W+(F-.5)*.169+.024*X),1.003+X*.106,.018),N=(W,X)=>[[-W,-X*.67],[-W,X*.67],[-W*.53,X],[W*.53,X],[W,X*.67],[W,-X*.67],[W*.53,-X],[-W*.53,-X],[-W,-X*.67]].map(([j,B])=>P(j,F?.395+.606*B:B));Q(b,A,[N(.071,1),N(.04,F?.55:.734)].map(W=>W.map(X=>ee(...X)))),F&&oe(b,A,P(.035,.171),P(.071,.171),P(.017,-1),P(-.022,-1))}m.box(A,ie*.486,1.715,.176,.044,.121,.16),oe(b,g,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),oe(b,g,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ee(g,-.394,.659,-.067,1.172,.198),Ee(v,-.172,.659,.155,1.172,.039);for(let F=0;F<4;F++)Ee(A,-.702+F*.056,.73,-.643+F*.056,1.071,.036);be(m,A,.01,Ie(.616,1.2,.014),Ie(.615,.67,.014),Ie(-.504,.67,.014))}m.box(_,ie*(ce+.018),he-.063,.47,.026,.034,.153),be(m,_,.049,[ce,.58,-.708],[ce,.58,.707]),be(x,S,.014,[ce+.04,.574,-.695],[ce+.04,.574,.695]);let Se=K-.047,Ge=u?1.102:1.056,qe=u?.626:.884,k=u?.178:.135,C=(u?[[.042,Ge-.055],[.124,Ge],[.323,Ge-.013],[.388,Ge-.096],[.319,qe+.054],[.226,qe],[.078,qe+.036]]:[[.028,Ge-.023],[.088,Ge],[.281,Ge-.014],[.294,Ge-.06],[.266,qe+.016],[.106,qe],[.031,qe+.037]]).map(([F,P])=>ee(F,P,Se));C.push(C[0]),Q(p,A,[C,C.map(()=>ee(k,(Ge+qe)/2,Se-.002))]),V(d?b:x,d?g:u?E:S,u||d?.02:.011,...C);for(let F=0;F<7;F++){let P=.07+F*(u?.041:.032);be(m,u?_:E,.007,[P,qe+.036,Se-.006],[P,Ge-.025,Se-.006])}if(u){be(h,12124159,.016,[.433,1.092,Se],[.78,1.122,K-.017],[.88,1.165,-1.886]),be(h,g,.008,[.462,1.063,Se],[.781,1.09,K-.017]),be(m,_,.027,[.39,.668,Se],[.725,.737,Se],[.864,1.044,-1.928]);for(let F=0;F<3;F++)be(m,E,.013,[.473,.766+F*.052,Se],[.689,.824+F*.052,Se])}else if(d){oe(b,A,[.313,.917,Se-.012],[.715,.924,Se+.006],[.796,1.084,Se+.052],[.34,1.047,Se-.01]),m.box(A,ie*.529,.985,Se,.378,.118,.036);for(let N of[.428,.588])x.bar(E,.043,ee(N,.997,Se-.022),ee(N,.997,Se-.027),20),m.bar(M,.032,ee(N,.997,Se-.028),ee(N,.997,Se-.031),16),h.bar(16773066,.012,ee(N,.997,Se-.032),ee(N,.997,Se-.033),12);for(let N of[.354,.515])be(h,16755466,.014,[N,1.005,Se-.036],[N+.04,.956,Se-.036],[N+.112,.961,Se-.036],[N+.166,1.024,Se-.036]);be(h,16759066,.009,[.34,1.017,Se-.036],[.569,1.027,Se-.036],[.732,1.041,Se-.036]);let F=[[0,Se-.056,.83,.584],[.46,Se-.053,.849,.584],[.74,Se-.029,.884,.598],[.87,Se+.008,.922,.605],[1.013,Se+.061,.979,.639],[1.12,Se+.134,1.015,.703]],P=F.map(([N,W,X,j])=>[ee(N,X+.023,W+.084),ee(N,X,W),ee(N,X-.057,W-.016),ee(N,X-.079,W+.014)]);$(p,w,P,ie<0),$(p,w,F.slice(3).map(([N,W,X,j])=>[ee(N,X-.05,W-.006),ee(N,j+.041,W-.008),ee(N,j,W-.025)]),ie<0),$(m,A,F.map(([N,W,X,j])=>[ee(N,j+.035,W+.074),ee(N,j+.031,W-.056),ee(N,j,W-.055),ee(N,j,W+.13)]),ie<0),oe(b,A,[.514,.6,Se-.021],[.873,.628,Se+.001],[.867,.865,Se+.015],[.548,.796,Se-.02]);for(let N=0;N<8;N++)m.box(_,ie*(.589+.027*N),.713,Se-.022,.01,.15,.012);be(b,g,.017,[0,1.085,K-.012],[.29,1.084,K-.012],[.714,1.102,K+.028],[.88,1.149,K+.147]);for(let N of[.278,.578])x.bar(S,.017,ee(N,1.161,-1.811),ee(N,1.177,-1.811),14);p.box(w,ie*.516,.701,K-.057,.058,.23,.099,0,0,ie*.126),p.box(w,ie*.851,.718,K-.057,.065,.246,.108,0,-ie*.22,-ie*.09),m.box(A,ie*.245,.712,K-.051,.489,.166,.02);for(let N=0;N<4;N++)m.box(E,ie*.249,.65+.033*N,K-.067,.391,.01,.014);be(b,g,.024,[.713,.868,Se-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{$(p,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([F,P])=>{let N=K+.317-P;return[ee(F,.903,N+.031),ee(F,.88,N),ee(F,.853,N+.01),ee(F,.848,N+.067)]}),ie<0),m.box(A,ie*.525,.985,K-.036,.395,.157,.073);for(let F of[.444,.596])m.bar(E,.067,ee(F,.989,Se),ee(F,.989,Se-.034),18),h.put(new bt(.048,.008,5,22),16773070,ie*F,.989,Se-.037),h.bar(16774374,.022,ee(F,.989,Se-.034),ee(F,.989,Se-.039),12);h.box(16756524,ie*.697,.984,Se-.027,.025,.082,.014),be(m,_,.024,[.133,.675,Se],[.733,.7,Se]);for(let F=0;F<3;F++)be(m,E,.008,[.13,.75+F*.036,Se],[.666,.75+F*.036,Se])}if(d||be(x,S,.023,[.498,.533,K+.386],[.599,.634,K-.044],[.764,.684,K-.038]),u){m.box(A,ie*.558,.704,2.006,.228,.109,.065);for(let F of[.684,.715])be(x,S,.006,[.47,F,2.041],[.646,F,2.041]);h.box(11726591,ie*.558,.739,2.041,.17,.008,.007)}else if(d)for(let F of[.487,.629])m.bar(A,.069,ee(F,.714,1.858),ee(F,.714,2.016),24),x.bar(S,.065,ee(F,.714,2.015),ee(F,.714,2.035),24),m.bar(A,.052,ee(F,.714,2.035),ee(F,.714,2.041),24);else be(m,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),be(x,S,.088,[.558,.714,1.931],[.558,.714,2.035]),be(m,A,.07,[.558,.714,2.03],[.558,.714,2.041]);m.put(new bt(.052,.014,6,14),16007439,ie*.331,.55,1.974);for(let F of[.074,.224,.369])m.box(_,F*ie,.528,1.819,.027,.133,.342,-.15);if(u){let F=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];be(m,_,.066,...F),be(h,16720392,.019,...F.map(([P,N,W])=>[P,N,W+.065])),be(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let P=0;P<5;P++)be(m,E,.015,[.084,.792+P*.063,2.014],[.603,.815+P*.063,2.014]);be(x,g,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),be(m,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(d)m.box(A,ie*.566,1.081,1.93,.468,.159,.037),oe(b,A,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),be(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),be(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),be(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),be(p,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),be(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),m.box(_,ie*.422,1.707,.107,.052,.112,.094);else if(m.bar(A,.121,ee(.63,1.075,1.83),ee(.63,1.075,1.934),24),h.put(new bt(.088,.019,6,24),16718089,ie*.63,1.075,1.943),h.box(16760183,ie*.63,1.074,1.947,.104,.017,.013),!f){for(let P=0;P<4;P++)m.box(E,ie*.214,.809+.046*P,1.924,.419,.012,.021);be(p,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(be(m,E,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),m.box(_,ie*.913,1.554,1.881,.032,.145,.21,-.095),be(m,E,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){be(m,E,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),be(m,E,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let P of[.189,.784])be(m,E,.031,[.467,1.659,P],[.467,1.795,P]);for(let P of[1.79,1.931])be(m,_,.02,[.642,P,.061],[.642,P,.944]);for(let P of[.061,.33,.65,.944])be(m,_,.017,[.642,1.794,P],[.642,1.932,P]);m.box(6119492,.295*ie,1.977,.521,.542,.342,.664),m.box(3159597,.295*ie,2.086,.521,.558,.035,.688);for(let P of[.103,.263,.423])m.box(_,P*ie,1.972,.521,.04,.367,.682);for(let P of[.241,.74])m.box(_,.298*ie,1.974,P,.555,.37,.038);for(let P of[.324,.63])m.box(S,.581*ie,2.078,P,.017,.074,.051)}}}if(d){m.box(A,0,1.79,.108,1.198,.114,.139);for(let ie=-6;ie<=6;ie++)x.bar(S,.042,[ie*.086,1.79,.03],[ie*.086,1.79,.041],10),h.bar(14809087,.033,[ie*.086,1.79,.021],[ie*.086,1.79,.031],10);m.box(_,0,1.256,-.86,.667,.095,.611,.127),m.box(A,0,1.308,-1.168,.59,.065,.022),p.box(g,0,1.007,1.908,.683,.267,.058),m.box(A,0,.995,1.956,.598,.164,.034);for(let ie=-1;ie<=1;ie++)x.box(E,0,.995+ie*.041,1.978,.559,.009,.009)}if(u||(m.box(_,0,1.564,1.886,1.821,.045,.202,-.1),p.box(d?g:w,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let ie=l(3355444,!1,1,0);ie.rotation.y=-I/2,ie.position.set(0,1.004,2.028),c.add(ie);for(let ee of[1.79,1.931])for(let be of[.061,.944])m.bar(_,.019,[-.649,ee,be],[.649,ee,be]);m.box(_,0,1.853,.027,1.236,.098,.059);for(let ee=-10;ee<=10;ee++)h.box(16772286,ee*.054,1.858,-.004,.041,.053,.014)}for(let[ie,ee]of[[m,n],[p,r],[x,t],[y,a],[h,o],[b,r]]){let be=ie.finish(ee);be.castShadow=ee!==o,be.receiveShadow=ee!==o,d&&(be.scale.y=.927),c.add(be)}return c}var{sin:ys,cos:wu,PI:U0,min:sS,max:Yi}=Math,Tu=H,_y=new Tu(0,1,0);function by(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(_y,n.normalize())}var F0=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function N0(i,e,t){let n=new Tu,r=new Tu,s=new Tu,o=0,a=0,l=0,c=0,u=0,f=0,d,p=0,x=0,y=0;return(m,h)=>{if(!h&&d!==void 0)return;let b=F0[m.suspension]||F0[0],w=d===void 0||m.s<d-4||m.s>d+22;w&&(o=a=l=c=u=f=y=0,p=m.v,x=m.vy);let g=Ue(h,0,.075),v=ys(m.yaw),_=wu(m.yaw),E=ys(m.pitch),A=wu(m.pitch),S=ys(m.roll),M=wu(m.roll),R=Ue((m.v-p)/Math.max(.001,g),-29,23),D=Ue((m.vy-x)/Yi(.001,g),-10,24);p=m.v,x=m.vy,d=m.s;let T=M*_-S*E*v,I=-S*E*_-M*v,z=S*A,V=-S*_-M*E*v,Q=-M*E*_+S*v,$=M*A,ve=0,K=0,ae=0;for(let ge of e){let U=ge.d*.931,ce=ge.z;ge.baseX=m.x-ce*A*v,ge.baseS=m.s-ce*A*_;let he=ge.baseX+U*T+t*V,xe=ge.baseS+U*I+t*Q,ye=(Ce(he+.22,xe)-Ce(he-.22,xe))/.44,Ie=(Ce(he,xe+.22)-Ce(he,xe-.22))/.44;ge.radiusY=t/Math.sqrt(1+ye*ye+Ie*Ie),ge.baseX+=ye*ge.radiusY,ge.baseS+=Ie*ge.radiusY;let Ee=Ce(he+ye*ge.radiusY,xe+Ie*ge.radiusY);ge.axisY=Yi(.55,$-ye*V-Ie*Q),ge.axisX=z-ye*T-Ie*I,ge.ground=(Ee-m.y+ge.radiusY+ce*E-U*z-t*$)/ge.axisY,ge.bump=ce<0?b.front:b.rear,ge.contact??={x:0,s:0,y:0,gap:0,load:0};let Se=Ue(m.v/14,0,1)*(.019*ys(xe*.438+he*.63)+.012*ys(xe*.882-he*1.27)),Ge=ge.ground+Se;ce<0?ve+=Ge*.5:K+=Ge*.5,ae+=Ge*ge.d*.25}let ie=Ue(1-m.air*9,0,1),be=Ue((ve-K)*.32,-.155,.155)*ie+R*.00164*ie,oe=Ue(ae*.8+m.steer*Ue(m.v*.003,0,.103),-.16,.16)*ie,J=Ue((ve+K)*.47-D*.00275,-.071,.105)*ie;!w&&m.land>y+.06&&(a-=m.land*(5.25+7*b.ride),c+=Ue(ve-K,-.3,.3)*m.land*3),y=m.land;let G=Math.max(1,Math.ceil(g*180)),re=g/G;for(let ge=0;ge<G;ge++)a+=((J-o)*b.rate-a*b.damping)*re,o+=a*re,c+=((be-l)*205-c*(14+b.damping*.42))*re,l+=c*re,f+=((oe-u)*146-f*(10+b.damping*.39))*re,u+=f*re;let ne=-.3,ue=-.3;for(let ge of e){ge.bias=ge.d*.93*ys(u)*wu(l)-ge.z*ys(l);let U=ge.ground-ge.bias-ge.bump;ge.z<0?ne=Yi(ne,U):ue=Yi(ue,U)}let Pe=Yi(ne,ue);if(o<Pe&&(o=Math.min(.33,Pe),a<0)){let ge=Ue((ue-ne)/.14,-1,1);c+=a*ge*.56/Math.abs(e[0].z),a*=.62*Math.abs(ge)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let ge of e){let{w:U,d:ce,z:he,lower:xe,upper:ye,spring:Ie,sleeve:Ee,blade:Se}=ge,Ge=o+ge.bias,qe=Ue(ge.ground-Ge,-b.drop,ge.bump)-b.ride,k=Math.sqrt(Yi(.18,.682**2+.068**2-(qe-.068)**2)),L=ce*(k-.682)*ge.axisX/ge.axisY,C=Ue(ge.ground-Ge-L,-b.drop,ge.bump);w&&(ge.stroke=C,ge.rate=0,ge.spin=0);let F=ge.stroke;for(let de=0;de<G;de++)if(ge.rate+=((-b.drop-ge.stroke)*404-ge.rate*b.shock)*re,ge.stroke+=re*ge.rate,ge.stroke<=C){ge.stroke=C,ge.rate=Ue((C-F)/Yi(.001,g),-3,0);break}let P=ge.stroke-b.ride,N=ce*(.931+Math.sqrt(Yi(.18,.682**2+.068**2-(P-.068)**2))-.682),W=t+Ge+ge.stroke,X=ge.contact;X.x=ge.baseX+N*T+W*V,X.s=ge.baseS+N*I+W*Q,X.y=Ce(X.x,X.s),X.gap=Yi(0,m.y+N*z+W*$-he*E-ge.radiusY-X.y);let j=(ge.stroke-F)/Yi(.001,g),B=1+ge.stroke*2.6+j*.124;X.load=Ue(B,.03,2.15)*Ue(1-X.gap/.018,0,1),ge.spin=(ge.spin-ce*m.v*g/t)%(2*U0),U.position.set(N,W,he),U.rotation.set(ge.spin,(ce<0?U0:0)+(he<0?-m.steer*.37:0),ce*P*.196,"ZYX");let q=(de,te,we,Z,De,Me,Re,Ae=!1)=>{n.set(ce*te,we,Z).applyMatrix4(i.matrix),r.set(N-ce*De,W+Me,he+Re),by(de,n,r,s,Ae)};q(xe,.159,.462,he,.09,-.054,0),q(ye,.291,.646,he,.128,.083,0),Se&&q(Se,.555,.497,.417,.119,-.066,.048);let Y=he<0?-1:1,fe=he<0?1.043:1.167;q(Ie,.596,fe,he+Y*.136,.194,-.036,Y*.114),q(Ee,.596,fe,he+Y*.136,.194,-.036,Y*.114,!0)}}}function No(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Qe,c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=B0(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][d]);let x=B0(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function B0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=u.count;d<p;d++)for(let x=0;x<t;x++){let y=u.getComponent(d,x);a.setComponent(d+f,x,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var rt=2106155,Lt=1053979,Za=10266030,Or=16774607,zr=H,Ja=new ft({vertexColors:!0,roughness:.58,metalness:.13}),Au=new yt({vertexColors:!0});function zt(){let i=[];function e(s,o,a,l,c,u=0,f=0,d=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(d),s.translate(a,l,c);let p=new Ve(o),x=new Float32Array(s.attributes.position.count*3);for(let y=0;y<x.length;y+=3)p.toArray(x,y);s.setAttribute("color",new tt(x,3)),i.push(s)}function t(s,o,a,l,c,u,f,...d){e(new an(c,u,f),s,o,a,l,...d)}function n(s,o,a,l,c=7,u=o){let f=new zr(...l).sub(new zr(...a));e(new Hi(u,o,f.length(),c),s,...a.map((d,p)=>(d+l[p])/2),new Yt().setFromUnitVectors(new zr(0,1,0),f.normalize()))}function r(s=Ja){let o=new et(No(i),s);return o.castShadow=s===Ja,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Ch=new Map,Rh=new Map,k0=["07","21","46","13","88"],Zi=new ft({vertexColors:!0,metalness:.72,roughness:.243}),V0=new ft({vertexColors:!0,side:pt,roughness:.208,metalness:.28}),Uh=new ft({vertexColors:!0,roughness:.94});var nn=2369322,He=4933961,Oo=1184535,Ut=12105391,{PI:ut,sin:Ft,cos:hn}=Math,Bo={value:null};function My(i){if(Bo.value&&(!i||Bo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Eu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=ki,n.colorSpace=Ii,Bo.value?.dispose(),Bo.value=n}function zo(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Zi.onBeforeCompile=i=>zo(i,".95");function $a(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=Bo,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===V0||i===Zi||i===Ja)&&zo(n,(i===Ja?".39":i===Zi?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Fh=$a(Ja,.76),G0=$a(Zi,.58),H0=$a(V0,.69),Sy=$a(Zi,.93),Ka=$a(new ft({vertexColors:!0,side:pt,metalness:.83,roughness:.187}),.24),wy=Ka.onBeforeCompile;Ka.onBeforeCompile=i=>{wy(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Lh=new ft({vertexColors:!0,metalness:.21,roughness:.24});Lh.onBeforeCompile=i=>{zo(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function _s(i,e,t){let n=e.finish(t);return n.castShadow=t!==Au,i.add(n),n}function ct(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new Qe;r.setAttribute("position",new Ye(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Eu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new un(n);return r.colorSpace=vt,r.anisotropy=4,r}function O0(i,e,t,n,r,s,o,a=0,l=0){let c=new et(new Ot(s,o),new ft({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>zo(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Ty(i,e){let t="#"+e.toString(16).padStart(6,"0");return Eu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,d,p,x,y,m=y)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,d),n.lineTo(f+p,d-x),n.lineTo(f+p+m,d-x),n.lineTo(f+y,d),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(k0[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Kr[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*ut),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*ut),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,d=a()*s;n.beginPath(),n.moveTo(f,d),n.lineTo(f+a()**4*133,d-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Ih,W0=Uh.clone();W0.onBeforeCompile=i=>{Ih||(Ih=Eu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(ut)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(ut/36)})),i.uniforms.tireArtwork={value:Ih},i.uniforms.raidWearMap=Bo,i.vertexShader=`varying vec3 vTire;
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
 `)};function Ay(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(y,m)=>i.put(new Ei(m.map(([h,b])=>new Fe(b,h)),o),y,0,0,0,0,0,-ut/2),f=(y,m,h,b,w=0,g=0,v=8)=>{let _=g*hn(w),E=g*Ft(w);i.bar(y,m,[h,_,E],[b,_,E],v)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let d=e?5:t?12:8,p=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<d;y++){let m=y*ut*2/d,h=hn(m),b=Ft(m),w=(g,v,_)=>[v,g*h-_*b,g*b+_*h];for(let g=1;g<x.length;g++){let[v,_,E]=x[g-1],[A,S,M]=x[g];if(ct(i,p,w(v,_,-E),w(A,S,-M),w(A,S,M),w(v,_,E)),!!n)for(let R of[-1,1]){let D=[w(v,_,E*R),w(A,S,M*R),w(A,S-.008,(M+.006)*R),w(v,_-.008,(E+.006)*R)],T=[D[3],D[2],w(A,S-.039,M*R),w(v,_-.039,E*R)];ct(i,e?a:t?13420997:l,...R>0?D:D.reverse()),ct(i,l,...R>0?T:T.reverse())}}n&&e&&ct(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(p,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let y=e?5:6;for(let m=0;m<y;m++){let h=(m+.5)*2*ut/y;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let m=0;m<24;m++){let h=m*ut/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!e)for(let y=0;y<(n?24:12);y++){let m=y*2*ut/(n?24:12);f(l,.008,.151,.156,m,.19,6),n&&f(a,.0055,.156,.161,m,.19,6)}}function Nh(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Ch.has(o))return Ch.get(o).clone();let a=new It,l=zt(),c=zt(),u=zt(),f=r?.244:.196,d=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Ei(d.map(v=>new Fe(...v)),e?48:24),2697001,0,0,0,0,0,-ut/2);let p=(v,_,E)=>{let A=[],S=v.length;for(let T of[0,1])for(let[I,z]of v){let V=T?.87:1.04;I=_+(I-_)*V,z=E+(z-E)*V;let Q=.448-.86*Math.max(0,Math.abs(I)-.027)**2-5*Math.max(0,I-.109)**2-.041*(1-T);A.push(I,Q*hn(z/.44),Q*Ft(z/.44))}let M=new Qe,R=[];for(let T=0;T<S;T++){let I=(T+1)%S;R.push(T,I,S+I,T,S+I,S+T),T>1&&R.push(S,S+T-1,S+T)}M.setAttribute("position",new Ye(A,3)),M.setIndex(R);let D=M.toNonIndexed();return D.computeVertexNormals(),D},x=p(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=p(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),m=p([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<h;v++){let _=v*2*ut/h;for(let E of[-1,1]){let A=_+(E===1?0:ut/h),S=(M,R,D)=>{let T=new Yt().setFromEuler(new Sn(D,E<0?ut:0,0));u.put(M.clone(),R,0,0,0,T)};S(x,v%4===1?5260859:4340791,A),S(y,4209462,A+.058*E),e&&!(v%2)&&S(m,3617325,A-.035*E),(e||!(v%3))&&u.box(3552047,.153*E,.362*hn(A),.362*Ft(A),.018,t===1?.092:.068,t===1?.046:.032,A)}}if(t)Ay(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new bt(.161,.009,6,36),1578777,.122,0,0,0,ut/2),c.put(new bt(.183,.013,6,36),3486258,.138,0,0,0,ut/2),c.put(new bt(.202,.006,6,44),Ut,.152,0,0,0,ut/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Oo,.094,[.096,0,0],[.125,0,0],16),c.bar(Ut,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*ut/5;if(c.box(4472376,.124,.13*hn(_),.13*Ft(_),.043,.134,.033,_),!!e){c.box(10062969,.147,.12*hn(_),.12*Ft(_),.007,.111,.009,_),c.bar(Oo,.01,[.097,.121*hn(_+.29),.121*Ft(_+.29)],[.102,.121*hn(_+.29),.121*Ft(_+.29)],7);for(let E of[0,.5]){let A=_+E*ut/5;c.bar(14931911,.007,[.151,.196*hn(A),.196*Ft(A)],[.164,.196*hn(A),.196*Ft(A)],5)}}}if(c.put(new bt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,ut/2),e){l.put(new bt(.26,.006,4,36),6641740,.149,0,0,0,ut/2),l.put(new bt(.32,.005,4,36),5984840,.155,0,0,0,ut/2);for(let v=0;v<6;v++){let _=v*ut/3;c.bar(14538185,.011,[.126,.071*hn(_),.071*Ft(_)],[.151,.071*hn(_),.071*Ft(_)],6)}}}let b=_s(a,l,W0),w=u.finish(Uh),g=b.geometry;return b.geometry=No([g,w.geometry]),g.dispose(),w.geometry.dispose(),_s(a,c,Zi),Ch.set(o,a),a.clone()}function z0(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[x,y,m,h,b,w]of u){let g=(M,R)=>[M*r,R,x],v=l?(x-.574)/1.153:-x-.753,_=(M,R)=>g(h+(y-h)*M,b+(m-b)*M+R),E=.27+.32*v,A=.11-.083*v,S=[g(h,b),_(E-A,.023),_(E,.028),_(E+.036,.033),_(.721,.033),g(y-.044,m+.008),g(y-.016,m-.006),g(y+.002,m-.033),g(y+.006,w+.036),g(y+.003,w),g(y-.036,w-.012),g(h-.015,w-.014)];if(f){let M=[s,rt,o===2?He:16378313,s,s,s,s,nn,Lt,rt,Lt,rt];for(let R=0;R<S.length;R++){let D=(R+1)%S.length;ct(i,M[R],f[R],S[R],S[D],f[D])}e.bar(He,.011,f[9],S[9],6),e.bar(o===2?Ut:16444624,.005,f[7],S[7],5),(l||v<.87)&&e.bar(He,.007,f[4],S[4],6)}else ct(i,nn,...S);if(e.bar(Ut,.01,g(y-.006,w+.032),g(y+.012,w+.032),6),v>.16&&v<.94){let[M,R,D]=S[4];e.bar(Oo,.016,[M,R-.004,D],[M,R+.003,D],9),e.bar(Ut,.009,[M,R+.002,D],[M,R+.009,D],6)}f=S}if(ct(i,s,...f),!l){ct(i,Lt,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let d=1.754;ct(i,rt,[r*.462,1.209,d],[r*.77,1.253,d],[r*.961,1.231,d],[r*.922,1.092,d],[r*.682,1.029,d],[r*.46,1.107,d]),t.box(Lt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let p=(x,y,m,h,b=.014,w=16720138)=>n.bar(w,b,[x*r,y,d+.01],[m*r,h,d+.01],7);if(p(.542,1.169,.898,1.202,.019),p(.898,1.202,.881,1.129,.018),a)p(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)p(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,d+.03,.028,.009,.006,0,0,r*.096);p(.929,1.203,.912,1.149,.009,16747560),e.bar(He,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(He,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function X0(i){if(Rh.has(i))return Rh.get(i).clone();let e=new It,t=zt(),n=zt(),r=zt(),s=zt(),o=i===2?15857147:Kr[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,d=a?.774:.752,p=Ty(i,o);t.box(Lt,0,.56,-.127,1.13,.25,2.64),t.box(He,0,.424,-.12,.94,.04,2.74),t.box(nn,0,.823,.14,1.39,.446,1.53),t.box(rt,0,.965,-.713,1.32,.22,.39),t.box(Oo,0,.837,.985,.891,.498,.83),t.bar(He,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(He,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(He,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(He,0,.579,1.447,.53,.367,.43),t.box(Oo,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let v=g*d,_=g*c;z0(r,n,t,s,g,o,i,a,!1),i!==2&&z0(r,n,t,s,g,o,i,a,!0),ct(r,9998985,[0,.391,-1.327],[g*.46,.409,-1.344],[g*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Ut,.014,[g*.371,.618,-1.882],[0,.618,-1.908],8);for(let T=0;T<3;T++){let I=g*(.056+.112*T);n.bar(He,.014,[I,.597,-1.85],[I,.59,-1.871],6),n.bar(Za,.01,[I,.59,-1.87],[I,.582,-1.879],6),t.bar(Lt,.02,[I,.568,-1.785],[I,.506,-1.642],7)}for(let T=0;T<7;T++)n.box(7829881,g*(.021+T*.045),.798,-1.794,.008,.226,.008);ct(r,He,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),ct(r,nn,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),ct(r,8682608,[0,.478,1.811],[g*.243,.497,1.81],[g*.34,.588,1.828],[0,.591,1.836]);for(let T=0;T<3;T++){let I=g*(.047+T*.081);n.bar(Lt,.024,[I,.541,1.811],[I,.548,1.832],8),n.bar(14538690,.012,[I,.541,1.832],[I,.545,1.838],6)}n.bar(He,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar(He,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),t.box(Oo,g*.217,.601,1.85,.089,.097,.072),n.bar(Ut,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),t.put(new bt(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let T=0;T<3;T++)t.box(Lt,.111*g,.677+.021*T,1.809,.195,.012,.023);n.bar(He,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let T of[-.737,.737])n.bar(He,.031,[.802*g,.503,T],[.613*g,.527,T*1.103],8);t.bar(rt,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(rt,.035,[v,1.09,-.957],[_,l,u]),t.bar(rt,.033,[_,l,u],[_,l,f]),t.bar(rt,.035,[_,l,f],[v,.78,.76]),t.bar(rt,.032,[_,l,f],[v*.84,1.11,1.415]),t.bar(rt,.026,[_,l,f],[-_,1.017,.582]),t.bar(rt,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(rt,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),ct(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),ct(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),ct(r,rt,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),ct(r,nn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),O0(e,p,v+g*.004,.876,-.029,1.129,.469,g*ut/2);for(let T=0;T<4;T++)n.bar(Za,.012,[v,.623,T*.335-.58],[v+g*.018,.623,T*.335-.58],6);let E=(T,I)=>{let z=c+(d-c)*I,V=u+(f-u)*T;return[z*g,l-.006-(l-1.071-T*.123)*I,V+(T*.732+(1-T)*-.915-V)*I]};for(let T=1;T<8;T++)t.bar(2500136,.01,E(T/8,0),E(T/8,1),5);for(let T=1;T<5;T++)t.bar(2434087,.011,E(0,T/5),E(1,T/5),5);t.bar(rt,.025,[v,1.204,.713],[v*.896,l-.018,f]),t.bar(rt,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(rt,.023,[v*.862,.869,1.152],[v,1.193,.591]),ct(r,nn,[v,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let T=0;T<4;T++)n.bar(He,.015,[g*(.776+T*.006),.919+T*.065,.638],[g*(.812+T*.021),.983+T*.065,.841],5);let A=a?.882:1.002;ct(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,A+.036,-1.72],[0,A,-1.79]),ct(r,o,[v*.85,1.152,-.898],[v*.91,A+.036,-1.72],[.594*g,A+.055,-1.709],[.595*g,1.17,-.911]),ct(r,rt,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,A+.033,-1.71],[0,A+.022,-1.8]),ct(r,rt,[v*.91,A+.036,-1.72],[0,A,-1.79],[0,A-.158,-1.783],[v*.91,A-.121,-1.741]),t.bar(rt,.023,[0,1.103,-.909],[v,1.132,-.9]),ct(r,nn,[v*.845,1.152,-.898],[g,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),ct(r,nn,[v*.92,A+.036,-1.72],[g*.36,A,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]);let S=(T,I)=>[T*g,A+I,-1.855+.095*T];ct(r,Lt,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar(He,.015,S(.368,-.046),S(.81,.069),7),t.box(Lt,.591*g,A-.043,-1.729,.39,.124,.113,0,.109*g,.27*g),n.bar(He,.018,[.396*g,A-.139,-1.825],[.793*g,A-.037,-1.786],9);for(let T=0;T<3;T++){let I=.555+T*.084;t.bar(6314326,.03,[g*I,A-.073+T*.022,-1.764],[g*I,A-.073+T*.022,-1.803+.009*T],10),s.bar(16774874,.019,[g*I,A-.072+T*.022,-1.803+.009*T],[g*I,A-.072+T*.022,-1.812+.009*T],9)}let M=Math.atan((1.113-A)/.896),R=(T,I,z)=>[g*T,1.112-(1.113-A)*I+z,-.896-.894*I];t.bar(He,.014,R(.572,.03,.042),R(.591,.936,.037),7);for(let T of[.13,.802])n.bar(Ut,.028,R(.498,T,.027),R(.498,T,.037),12),t.bar(Lt,.017,R(.498,T,.036),R(.498,T,.042),10);t.box(rt,...R(.372,.456,.025),.184,.029,.319,-M);for(let T=0;T<5;T++)n.box(He,...R(.372,.323+.066*T,.048),.16,.012,.041,-M-.358);if(s.bar(Or,.011,S(.41,-.05),S(.758,.04),7),s.bar(Or,.009,S(.759,.04),S(.724,-.027),7),s.bar(Or,.009,S(.424,-.056),S(.489,-.124),7),ct(r,rt,R(.537,.1,.057),R(.554,.83,.055),R(.272,.96,.045)),ct(r,Or,R(.497,.742,.057),R(.527,.794,.058),R(.281,.96,.047)),t.bar(He,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?Or:He,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?Or:He,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new bt(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let T=0;T<5;T++){let I=.425+.077*T;n.bar(He,.014,[g*I,A-.186+.027*T,-1.846],[g*(I+.05),A+.012+.026*T,-1.838],5)}i===3&&(ct(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,A+.049,-1.71],[g*.033,A+.034,-1.791]),n.bar(Ut,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(Lt,.021,[0,1.148,-.913],[d*g,1.148,-.913]),n.bar(He,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),t.bar(Lt,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),t.bar(rt,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(Lt,v*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(Za,v*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),t.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),t.box(rt,.365*g,1.131,.047,.42,.423,.311),t.put(new $t(.166,16,12),g>0?He:nn,.345*g,1.407,.031),t.put(new $t(.168,16,3,0,ut*2,.89,.184),o,.345*g,1.407,.031),n.put(new $t(.169,16,3,0,ut*2,1.87,.087),Ut,.345*g,1.407,.031),t.box(nn,.345*g,1.329,-.088,.179,.067,.114,.14),n.put(new $t(.17,16,5,-.16,ut+.32,1.12,.67),2699835,.345*g,1.407,.031,0,ut,0);for(let T of[-1,1])t.bar(T===1?o:nn,.048,[g*.347+T*.16,1.274,.017],[g*.347+T*.137,1.141,-.382]);let D=new $n([new zr(g*.321,.773,1.633),new zr(g*.539,.811,1.691),new zr(g*.62,1.16,1.412),new zr(g*.568,1.321,1.104)]);t.put(new Lr(D,14,.017,5,!1),2632493,0,0,0);for(let T=0;T<3;T++){let I=D.getPoint(T*.27+.24),z=D.getTangent(T*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,I.clone().sub(z).toArray(),I.clone().add(z).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let T of[-.64,.59]){n.box(He,v+g*.008,.813,T,.032,.171,.073);for(let I of[.762,.867])n.bar(Ut,.011,[v,I,T],[v+.029*g,I,T],6)}n.bar(9276035,.061,[v,1.121,.568],[v+.016*g,1.121,.568],14),t.bar(1645596,.043,[v+.016*g,1.121,.568],[v+.022*g,1.121,.568],12),n.box(8750212,v+.026*g,1.121,.568,.018,.013,.058);for(let T=0;T<6;T++){let I=T*.052;n.bar(T%2?11707281:7362629,.083,[g*(.336+I*.1),.87+I*.155,1.445+I],[g*(.338+I*.1),.873+I*.155,1.464+I],12)}for(let T=0;T<4;T++){let I=T*ut/2+.785;n.bar(15720647,.007,[g*.375+.078*hn(I),.931+.077*Ft(I),1.856],[g*.377+.078*hn(I),.934+.077*Ft(I),1.883],5)}n.bar(He,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(Ut,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let T of[-1,1]){let I=T*(a?1.37:1.327),z=I+T*.136,V=T<0?1.043:1.167;t.bar(rt,.053,[g*.424,.666,I],[g*.538,V,z],8),n.bar(He,.036,[g*.53,V,z],[g*.675,V,z],9),n.bar(Ut,.022,[g*.676,V,z],[g*.703,V,z],6);for(let Q of[-1,1])n.bar(He,.041,[g*.177,.462,I+.173*Q],[g*.378,.685,I+.174*Q],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let T of[.965,1.35])t.box(rt,.558*g,T,1.114,.122,.04,.13);t.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),t.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),t.bar(rt,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar(He,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(Za,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new bt(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),t.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let x=zt();ct(x,7574687,[-d,1.135,-.928],[d,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let y=x.finish(new ft({vertexColors:!0,side:pt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=g=>{zo(g,"3.8"),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(Lt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new bt(.156,.017,7,24),He,-.356,1.184,-.39,-.395),t.bar(He,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(nn,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])t.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),t.box(o,g*.259,.668,-1.877,.103,.037,.062),t.box(rt,g*.259,.661,-1.902,.047,.022,.031);t.box(Lt,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box(He,0,.695+.052*g,-1.795,.671,.016,.022);t.bar(rt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(rt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(rt,.035,[-c,l,u],[c,l,u]),t.bar(rt,.032,[-c,l,f],[c,l,f]),t.bar(rt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(rt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new bt(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*ut/4;t.box(He,g*.245+.105*hn(_),1.365+.105*Ft(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}t.box(nn,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box(He,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)t.box(Lt,0,1.36+.051*g,.784+.005*g,.956,.018,.014);t.box(rt,0,l-.115,.701,1.285,.102,.061);for(let g of[-1,1])t.bar(rt,.026,[c*g,l,f],[.593*g,l-.106,.701]),n.bar(He,.016,[c*g,l,f],[.591*g,l-.233,.692]);t.box(nn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let g=-8;g<=8;g++)n.box(He,.065*g,l-.043,.715,.049,.014,.026);if(i===2&&t.box(rt,0,l-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,l-.11,.737,.214,.065,.021),s.box(16759393,.283*g,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,l-.121,.752,.042,.017,.009)}let m=Nh(o),h=a?.521:.239,b=a?1.51:1.659;m.rotation.set(h,0,ut/2),m.position.set(0,1.363,b),e.add(m);for(let g of[-1,1]){let v=i===0?14907172:i===2?15247927:o,_=(S,M,R)=>[S*g,1.363+M*hn(h)-R*Ft(h),b+M*Ft(h)+R*hn(h)],E=[g*.188,1.197,b-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*g,.956,1.806]]){let[M,R,D]=E,[T,I,z]=S;n.box(v,M,(R+I)*.5,(D+z)*.5,.053,.012,Math.hypot(I-R,z-D)+.005,Math.atan2(R-I,z-D)),t.box(2631204,M+g*.013,(R+I)*.5,(D+z)*.5,.006,.014,Math.hypot(I-R,z-D)+.005,Math.atan2(R-I,z-D)),E=S}let A=_(.183,.183,.221);n.box(He,...A,.077,.028,.097,h);for(let S of[.179,.255])n.box(Ut,..._(.183,.208,S),.087,.015,.019,h);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,h),n.bar(He,.026,[.277*g,1.151,b-.217],[.277*g,1.171,b+.221],8),n.bar(He,.022,[.277*g,1.171,b+.221],[g*.144,.942,1.791],8)}let w=Eu(512,214,(g,v,_)=>{g.fillStyle="#191c1c",g.fillRect(0,0,v,_),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+k0[i],v/2,178,459);let E=g.createLinearGradient(0,37,0,_);E.addColorStop(0,"#9b6b3e00"),E.addColorStop(1,"#8e5831ac"),g.fillStyle=E,g.fillRect(0,0,v,_),g.fillStyle="#dfab6c80";let A=191;for(let S=0;S<1985;S++)A=A*16807%2147483647,g.fillRect(A%v,_-(A%186)**2/187,1+S%4,2);for(let S of[17,v-17])for(let M of[17,_-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(S,M,8,0,2*ut),g.fill()});t.box(rt,0,.853,1.787,.495,.223,.085),O0(e,w,0,.857,1.834,.472,.197),t.box(Lt,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let g of[-1,1]){let v=[g*(c+.016),l+.049,u-.074],_=[g*(c+.016),l+.049,f+.074],E=[g*(c+.045),l+.011,u-.068],A=[g*(c+.045),l+.011,f+.068];ct(r,o,v,_,A,E),n.bar(He,.01,E,A,7);for(let S=0;S<4;S++){let M=u+S*(f-u)/3;n.bar(Ut,.01,[g*(c-.014),l+.049,M],[g*(c-.014),l+.055,M],6)}}for(let g of[-1,1])t.box(nn,g*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,g*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),ct(r,rt,[g*.41,l+.053,.453],[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[g*.385,l+.054,-.341]),ct(r,He,[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(Lt,g*.49,l-.141,.71,.262,.153,.044);t.box(Lt,0,l+.064,.161,.58,.083,.744),t.box(Lt,0,l+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box(He,0,l+.061+g*.023,.598,.506,.011,.023,.412);t.box(rt,0,l+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar(He,.043,[g*.122,l+.124,.038],[g*.122,l+.124,-.637],10);for(let v of[-.573,-.479,-.39])n.bar(Ut,.048,[g*.122,l+.124,v],[g*.122,l+.124,v+.031],8);t.bar(Lt,.033,[g*.122,l+.124,-.635],[g*.122,l+.124,-.641],8)}t.box(Lt,0,l-.042,u-.114,1.083,.123,.127),n.bar(He,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let g=0;g<6;g++){let v=(g-2.5)*.176;n.box(He,v,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,v,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:Or,v+_*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(Lt,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let E=(_-1.5)*.268;t.bar(Lt,.131,[E,l+.149,u+.048],[E,l+.149,u-.128],16),n.bar(Or,.129,[E,l+.149,u-.129],[E,l+.149,u-.148],16),s.bar(16772036,.108,[E,l+.149,u-.148],[E,l+.149,u-.157],16)}let g=zt(),v=15199730;for(let _ of[-1,1]){ct(g,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),ct(g,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),ct(g,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),ct(g,Ut,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Lt,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let E=-3;E<=3;E++){let A=.699+.043*E;s.box(16738120,_*A,1.216-.0044*E,1.795,.033,.037,.011,0,0,-_*.103)}for(let E of[1.078,1.337,1.587])n.bar(He,.012,[_*.937,1.196,E],[_*.991,1.196,E],6);g.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),g.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),g.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),g.bar(v,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),g.bar(v,.034,[_*.692,l+.024,u],[_*.66,l+.036,f+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let E of[-1,1])g.bar(v,.021,[_*.809,.561,E*.698],[_*.798,1.071,E*.718],8)}g.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(v,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),g.box(v,0,l+.018,.649,1.379,.061,.161),_s(e,g,Ka)}if(i===4){for(let g of[-1,1])n.bar(He,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar(He,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),t.box(nn,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);t.box(nn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return _s(e,t,Fh),_s(e,n,G0),_s(e,r,i===2?Ka:H0),_s(e,s,Au),Rh.set(i,e),e.clone()}var Ph=new Map;function Ey(i,e){let t=i+(e?16777216:0);if(Ph.has(t))return Ph.get(t);let n=zt(),r=zt(),s=zt(),o=zt(),a=zt(),l=[],c=e?144:72,u=9;for(let x=0;x<=c;x++){let y=x/c,m=y+.036*Ft(y*ut)-.012*Ft(2*ut*y),h=y*u*2*ut;l.push(new zr(.069*hn(h),.117+.737*m,.069*Ft(h)))}let f=new Ve(i).multiplyScalar(1.47);n.put(new Lr(new $n(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Ut,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let d=(x,y,m,h)=>a.bar(h,m,[.12,x,0],[.12,x+y,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),d(.038,.293,.038,f),d(.072,.036,.041,nn),d(.131,.124,.0395,15984335),d(.173,.019,.041,Ut),d(.292,.034,.042,nn),d(.331,.014,.031,Ut),d(.345,.021,.015,i),a.bar(Ut,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Ut,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(f,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Ut,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(He,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Ut,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Ut,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(He,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(f,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(He,.064,[-.056,x,0],[.056,x,0],8);let p=[r.finish(Zi),s.finish(Zi),n.finish(Lh),a.finish(Lh),o.finish(G0)];for(let x of p)x.castShadow=!0;return Ph.set(t,p),p}function Cy(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Hi(.282,.282,2.52,16).rotateX(ut/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new tt(f,1)),u}),o=No(s);for(let c of s)c.dispose();let a=new _t({transparent:!0,side:Ai,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new et(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Ry(){let e=new Float32Array(57),t=new Float32Array(19),n=new Qe;n.setAttribute("position",new tt(e,3).setUsage(Ct)),n.setAttribute("phase",new tt(t,1).setUsage(Ct));let r=new _t({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new fr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Ue((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let d=t[f]=(o*1.12+f/19)%1,p=.39+Ft(12.39*f)*(.021+d*.35);e[f*3]=p+Ft(o*3)*d*.25,e[f*3+1]=1.08+d*(1.67+.48*Ft(f*35.81)),e[f*3+2]=1.85+d*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var Bh=new ft({vertexColors:!0,metalness:.4,roughness:.136,side:pt});Bh.onBeforeCompile=i=>zo(i,".65");var Iy=[X0,P0,D0,L0],Dh=new Map;function Py(i,e){if(!i)return X0(e);let t=i*5+e;if(!Dh.has(t)){let n=Iy[i](e,{kit:zt,metal:Zi,paint:Fh,lacquer:H0,nickel:Ka,rubber:Uh,bulb:Au,glass:Bh,tire:Nh});Dh.set(t,n)}return Dh.get(t).clone()}function q0(i,e=!1,t=null,n=0,r=!1){let s=Ds.includes(t)?t:Ds[cl[n][i]];My(e);let o=new It,a=Py(n,i),l=[],c=[],u=.448,f=i===2?15857147:Kr[i].color,d=n===3?Eh(i):i===1||i===3?1.37:1.327;o.add(a);let p=x0(a,n,i,zt,Bh,Au);for(let S of[-1,1]){for(let I of[-d,d]){let z=Nh(f,e,n,i),V=Ey(s,e),[Q,$,ve,K,ae]=V.slice(0,I<0?4:5).map(ie=>ie.clone());K.scale.x=S,z.position.set(S*.93,u,I),z.rotation.y=S<0?ut:0,z.name=(I<0?"front":"rear")+(S<0?"-left":"-right"),ve.name=z.name+"-spring",l.push({w:z,d:S,z:I,lower:Q,upper:$,spring:ve,sleeve:K,blade:ae}),o.add(z,Q,$,ve,K),ae&&o.add(ae)}let M=zt();M.box(6579558,0,0,0,.082,.137,1.199),M.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let I of[-1,1])for(let z of[.16,.35,.547])M.bar(Ut,.012,[.053*S,.048,I*z],[.071*S,.048,I*z],6);for(let I=-1;I<=1;I++)M.box(He,.035*S,0,I*.508,.054,.139,.086);M.box(n?s:f,.051*S,0,0,.027,.037,.85);let R=M.finish(Sy),D=zt();R.castShadow=!0;for(let I of[-1,1])D.bar(Za,.027,[0,0,.38*I],[S,0,.38*I]);let T=D.finish(Zi);R.position.set(S*.791,.633,0),T.position.set(S*.544,.635,0),T.scale.x=.25,c.push({head:R,shaft:T,d:S}),a.add(R,T)}let x=r?{update(){},dispose(){}}:E0(o,a,n,zt,Fh,i),y=Cy(e,n);n===3&&i===2&&(y.position.y=.714*(.927-1)),a.add(y),y.visible=!1;let m=Ry();o.add(m.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,b=zt();for(let S of[-1,1])b.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),b.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,h-.038,.605]),b.box(16777215,.859*S,.62,0,.011,.025,1.002);b.box(16777215,0,h-.028,.728,1.305,.033,.016);let w=b.finish(new yt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Vn}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let g=N0(a,l,u),v=0,_=!1,E=1.8,A=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:M}of c)S.geometry.dispose(),M.geometry.dispose();x.dispose();for(let S of[y,m.points,w])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,M,R){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),v+=M,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>A+.01&&(E=S.fury?.72:1.8),A=S.ram,w.visible=!!(_||S.fury||S.hit>.28)&&!S.out,w.visible&&(w.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||Ft(v*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*Ft(v*9.5)),p(S.hp,v,S.v),m.update(S,M),g(S,M);for(let{head:D,shaft:T,d:I}of c){let z=S.dir===I&&S.ram>E-.46?2.6*Ft((E-S.ram)*6.82):0;D.position.x=I*(.791+z),T.scale.x=.251+z}if(y.visible=!!S.boost&&!S.out,y.visible){let D=y.material.uniforms;D.time.value=v,D.thrust.value=.86+.26*Ue(S.v/78,0,1)+(S.nitro>0?.12:0)}x.update(S,M,R)}}}var{sin:kr,cos:bs,PI:Oh,max:SS,min:Dy}=Math,Cu=2*Oh;function Ly(i){let e=zt(),t=2499110,n=16747275,r=9865850;e.put(new $t(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new bt(.198,.023,6,16),n,0,a*.155,0,Oh/2);for(let l=0;l<10;l++){let c=l*Cu/10;e.box(l%2?n:13127692,.235*kr(c),.069*a,.235*bs(c),.126,.113,.039,0,c,0)}}e.put(new bt(.248,.012,6,16),16771968,0,0,0,Oh/2);let s=new ft({vertexColors:!0,roughness:.36,metalness:.32}),o=new cn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Ct),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function Uy(i){let e=new fi().copy(new Ot(2,2)),t=2600,n=d=>{let p=new ln(new Float32Array(t*4),4);return p.setUsage(Ct),e.setAttribute(d,p),p},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new _t({transparent:!0,depthWrite:!1,side:pt,vertexShader:`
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
   }`}),l=new et(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(d,p,x,y,m,h,b,w,g){c>=t||w<.01||(r.setXYZW(c,d,p,x,b),s.setXYZW(c,y,m,h,w),o.setXYZW(c++,g.r,g.g,g.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let d of[r,s,o])d.clearUpdateRanges(),d.addUpdateRange(0,c*4),d.needsUpdate=!0;c=0}return{segment:u,flush:f}}function Y0(i){let e=Ly(i),t=new wt,{segment:n,flush:r}=Uy(i),s=new Ve(16738568),o=new Ve(16760103),a=new Ve(8659455),l=new Ve(11953663);function c(x,y){let m=x.tx-x.ox,h=x.ty-x.oy,b=x.ts-x.os,w=x.ox+y*m,g=x.oy+y*h+20*y*(1-y),v=-x.os-y*b;t.position.set(w,g,v),t.rotation.set(13*y,7*y+x.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=w,E=g,A=v;for(let M=1;M<=15;M++){let R=y-M*.009;if(R<0)break;let D=x.ox+R*m,T=x.oy+R*h+20*R*(1-R),I=-x.os-R*b;if(n(_,E,A,D,T,I,.25-.009*M,1-M/16,M<5?o:s),M%2===0){let z=R*54+x.i;n(D,T,I,D+kr(z)*.2,T+.22*bs(z),I+.27,.048,1-M/16,o)}_=D,E=T,A=I}let S=1.24+2*(1-y);for(let M=0;M<=36;M++){let R=Cu*(M/36+y*.19),D=x.tx+S*kr(R),T=-x.ts+S*bs(R),I=Ce(D,-T)+.13;M%9>0&&n(_,E,A,D,I,T,.12,.66+.24*kr(y*35),s),_=D,E=I,A=T}}function u(x,y){let m=25*(1-(1-y)**2),h=1-y*y,b,w,g;for(let v=0;v<=88;v++){let _=Cu*v/88,E=x.ox+m*kr(_),A=-x.os+m*bs(_),S=Ce(E,-A)+.43+.21*bs(23*_+y*39)+.12*kr(33*_-y*27);v&&(n(b,w,g,E,S,A,.44,h,a),n(b,w+.18,g,E,S+.18,A,1.79,h*.21,l)),b=E,w=S,g=A}}function f(x,y,m){let h=Math.floor(y*21)+x.i*107;for(let b=0;b<3;b++){let w,g,v;for(let _=0;_<=10;_++){let E=h*19+_*9+b*8,A=1.37+.21*bs(E*5.54),S=_/10*2.74+b*Cu/3+h,M=x.x+kr(S)*A,R=-x.s+bs(S)*A*1.46,D=x.y+1.27+.69*kr(E*4.31);_&&n(w,g,v,M,D,R,.116,m,b===2?l:a),w=M,g=D,v=R}}}function d(){e.visible=!1,e.count=0,r()}function p(x,y,m){e.count=0;for(let h of x.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,x.t,Dy(1,h.jam*4)),!h.used)continue;let b=x.t-h.useT;b>=0&&b<.8&&(h.used===1&&e.count<10&&c(h,Ue(b/.8,0,1)),h.used===2&&b<.6&&u(h,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return d(),{update:p,reset:d}}var{sin:ja,cos:zh,max:Z0,min:Fy,exp:Ny}=Math;function By(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+Z0(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*ja(c),.55*zh(c)-.36+l,a+(o===12?ja(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*ja(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new Qe;return r.setAttribute("position",new Ye(e,3)),r.setAttribute("color",new Ye(t,3)),r.computeVertexNormals(),r}function J0(i){let e=new ft({vertexColors:!0,side:pt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((d,p)=>{let x=new cn(By(p),e,d*6);x.instanceMatrix.setUsage(Ct),x.frustumCulled=!1,x.visible=!1,x.castShadow=p<2,i.add(x);let y=Array.from({length:x.count},()=>({life:0,axis:new H,quat:new Yt,color:new Ve}));return{mesh:x,pool:y,count:d,kind:p}}),n=new Yt,r=new H(0,1,0),s=new H,o=new H,a=new wt,l=0;function c(){l=0;for(let{mesh:d,pool:p}of t){d.visible=!1,d.count=0;for(let x of p)x.life=0}}function u(d,p,x,y,m,h,b){let w=b|0,g=0,v=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,E=v()*6.28;for(let{kind:A,count:S,pool:M}of t)for(let R=0;R<S;R++){let D=M[_*S+R],T=A<2,I=E+g++*2.4+v()*.35,z=(T?7+4*v():6+17*v())*m;D.x=d+zh(I)*.82*m,D.z=x+ja(I)*.82*m,D.y=p+v()*.57,D.dx=z*zh(I),D.dz=z*ja(I)-y*(T?.58:.2+.57*v()),D.dy=(T?7.5+v()*5:1.6+v()*17)*m,D.span=m*(A===0?1:A===1?.79+.38*v():A===2?.24+.28*v():.072+.17*v()),D.drag=T?.49:.87+v()*.68,D.spin=T?6+v()*6:10+24*v(),D.quat.setFromAxisAngle(r,I),D.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),D.age=0,D.life=(T?5:3)+v()*1.2,D.rest=!1,D.color.setHex(A===0?6511958:g%3===0?h:[3552313,6445651,10065554,2498332][R%4])}}function f(d){for(let{kind:p,mesh:x,pool:y}of t){let m=0;for(let h of y){if(!h.life||(h.age+=d)>=h.life)continue;if(!h.rest&&d>0){let w=Ny(-h.drag*d),g=(1-w)/h.drag;h.x+=h.dx*g,h.z+=h.dz*g,h.y+=h.dy*g-4.905*d*d,h.dx*=w,h.dz*=w,h.dy=h.dy*w-9.81*d,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*d));let v=Ce(h.x,-h.z);if(h.y<v+.61*h.span){s.set(Ce(h.x-.5,-h.z)-Ce(h.x+.5,-h.z),1,Ce(h.x,-h.z+.5)-Ce(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let _=s.dot(o),E=p===1?.205:p===0?.049:.069,A=v+h.span*(E+.38*Math.sqrt(Z0(0,1-_*_)));if(h.y<=A){h.y=A;let S=h.dx*s.x+h.dy*s.y+h.dz*s.z;S<0&&(h.dx=(h.dx-1.39*S*s.x)*.56,h.dz=(h.dz-1.39*S*s.z)*.56,h.dy=(h.dy-1.39*S*s.y)*.65,h.spin*=-.52,S>-1.55&&(_<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=v+h.span*E,h.rest=!0))}}}let b=h.span*Fy(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(b),a.quaternion.copy(h.quat),a.updateMatrix(),x.setMatrixAt(m,a.matrix),x.setColorAt(m++,h.color)}x.count=m,x.visible=m>0,m&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:xr,cos:vr,exp:kh,min:Vr,max:Qa,PI:Vh}=Math;function Oy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,d=u|0,p=f|0,x=(d+1)%o,y=(p+1)%o;u-=d,f-=p,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*p+d]+u*l[o*p+x])+f*((1-u)*l[o*y+d]+u*l[o*y+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=Vr(255,e[o]*255),t[4*o+1]=Vr(255,Qa(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=Vr(255,Qa(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=Vr(255,Qa(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new Pn(t,512,512);return s.wrapS=s.wrapT=In,s.generateMipmaps=!0,s.magFilter=Wt,s.minFilter=gn,s.needsUpdate=!0,s}function zy(i){let t=new fi().copy(new Ot(2,2)),n=new ln(new Float32Array(640*4),4).setUsage(Ct),r=new ln(new Float32Array(640*4),4).setUsage(Ct);t.setAttribute("place",n),t.setAttribute("state",r);let s=new _t({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new et(t,s),position:n,data:r,capacity:640}}function ky(){let e=new fi().copy(new Ot(1,1)),t=new ln(new Float32Array(1500*4),4).setUsage(Ct),n=new ln(new Float32Array(1500*4),4).setUsage(Ct);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new _t({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Vn,vertexShader:`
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
   }`});return{mesh:new et(e,s),capacity:1500,start:t,velocity:n,clock:r}}function K0(i){let e=Oy(),t=zy(e),n=ky(),r=t.mesh,s=n.mesh,o=J0(i),a=new cn(new Ot(1,1).rotateX(-Vh/2),new _t({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(t.capacity),f=c(16),d=[],p=new Ve,x=new lt,y=0,m=0,h=0,b=0,w=0,g=!1,v=0;function _(){o.reset(),y=m=h=b=w=v=0,g=!1;for(let S of[u,f])for(let M of S)M.life=0;for(let S of l)S.visible=!1}_();function E(S,M,R,D=0,T="wreck",I=1,z=6645609){let V=-R,Q=T==="wreck",$=Q||T==="drum",ve=T==="sand",K=T==="crash",ae=Q?1:$?.66:K?.51:.21,ie=I*93211+S*91+R*357|0,ee=()=>((ie=Math.imul(ie,1664525)+1013904223|0)>>>0)/4294967296,be=Vr(72,Qa(0,D));function oe(J,G,re,ne,ue,Pe,ge,U,ce,he=0,xe=0){let ye=u[ce===4?480+w++%160:m++%480];ye.x=J,ye.y=G,ye.z=re,ye.dx=ne,ye.dy=ue,ye.dz=Pe,ye.r=ge,ye.life=U,ye.jet=xe,ye.heat=ce,ye.t=y+he,ye.seed=ee()}if(T==="smoke"){for(let J=0;J<16;J++){let G=J*2.4,re=J<5?.32:1.53,ne=J<8?0:(J-7)*.155;oe(S+vr(G)*re,M+ee()*1.52,V+xr(G)*re,vr(G)*5.3,.26+ee()*.44,xr(G)*4,2.25+ee()*.83,4-ne,4,ne)}return}if($){let J=Ce(S,R),G=f[b++%f.length];G.x=S,G.y=J+.047,G.z=V,G.t=y,G.life=10,G.size=ae*13,G.dx=Ce(S+.5,R)-Ce(S-.5,R),G.dz=Ce(S,R-.5)-Ce(S,R+.5),o.burst(S,M,V,be,ae,z,I);for(let re=0;re<17;re++){let ne=re*2*Vh/17,ue=ae*(18+ee()*13);oe(S,J+.3,V,vr(ne)*ue,ee()*1.69,xr(ne)*ue,1.62+ee()*1.59,1.24+ee()*.74,-1)}for(let re=0;re<19;re++){let ne=re*2.4,ue=re>6,Pe=ae*(ue?.68:.28),ge=2.2+ee()*5,U=(ue?6:2)+ee()*4;oe(S+vr(ne)*Pe,M+ee()*.37,V+xr(ne)*Pe,vr(ne)*U*ae,ge,xr(ne)*U*ae-be*.26,ae*(1.83+1.36*ee()),3.2+ee()*1.84,(ue?.99:1.51)+ee()*.54-.084*ge,ee()*.131)}for(let re=0;re<(Q?9:5);re++){let ne=re*2.4,ue=ae*(13+ee()*16),Pe=7+ee()*15;for(let ge=0;ge<9;ge++){let U=.5+ge*.069,ce=ue*U;oe(S,M,V,vr(ne)*ce,Pe*U,xr(ne)*ce-be*.32,ae*(1.12-.085*ge+ee()*.19),.81+ee()*.96,.18+ee()*.63,.018+ee()*.016,1)}}for(let re=0;re<13;re++){let ne=re*2.4;oe(S+vr(ne)*ae,J+.27,V+xr(ne)*ae,vr(ne)*3,1.97+ee()*2,xr(ne)*3-1,ae*(.87+.77*ee()),2.2,.88+.49*ee(),.125*re)}oe(S,M,V,0,1,-be*.28,8.9*ae,.36,3)}else{for(let J=0;J<(K?4:2);J++)oe(S,M,V,(ee()-.5)*6,1+ee()*2,(ee()-.5)*6-be*.28,ae*(1.9+ee()),.38+ee()*.34,ve?-.1:K?.43:.19);ve||oe(S,M,V,0,0,-be*.54,K?1.6:.77,.104,3)}for(let J=0;J<($?176:K?40:ve?0:10);J++){let G=ee()*2*Vh,re=($?9:3)+ee()*($?29:13),ne=h++%n.capacity;n.start.setXYZW(ne,S,M,V,y);let ue=$&&J%4===0;n.velocity.setXYZW(ne,vr(G)*re*(ue?.31:1),(ee()-.13)*(ue?10:$?24:10),(xr(G)*re-be*.44)*(ue?.31:1),ue?1.5+ee()*1.4:($?.37:.14)+ee()*($?.93:.27)),g=!0,v=Qa(v,y+($?2.91:.42))}}function A(S,M){y+=S,n.clock.value=y;let R=M.position;d.length=0;for(let T of u){let I=y-T.t;if(!T.life||I<0||I>=T.life)continue;let z=(1-kh(-3.6*I))*.278;T.px=T.x+T.dx*z+I*I*(T.heat===4?.047:.42),T.pz=T.z+T.dz*z,T.py=T.y+T.dy*(T.heat<0||T.jet?z:I*.71+.29*z),T.jet&&(T.py+=.51*I-.24*I*I),T.distance=(R.x-T.px)**2+(R.y-T.py)**2+(R.z-T.pz)**2,d.push(T)}d.sort((T,I)=>I.distance-T.distance);let D=0;for(let T of d){let I=y-T.t,z=I/T.life,V=T.heat===3,Q=T.r*(V?.82+z:.21+.66*(1-kh(-12*I))+.54*z),$=V?(1-z)**2:T.heat===4?.86*(1-z**6):.96*(1-z*z)*(T.heat<0?.79:1),ve=T.heat>=3||T.heat<0?T.heat:T.heat*(1-Vr(1,I*(T.jet?1.71:.827)))**1.15;t.position.setXYZW(D,T.px,T.py,T.pz,Q),t.data.setXYZW(D++,ve,I,T.seed,$)}r.geometry.instanceCount=D,r.visible=D>0,D&&(t.position.needsUpdate=t.data.needsUpdate=!0),g&&(s.geometry.instanceCount=Vr(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,g=!1),s.visible=y<v,D=0,o.update(S);for(let T of f){let I=y-T.t;if(!T.life||I>=T.life)continue;let z=T.size;x.set(z,0,0,T.x,z*T.dx,1,z*T.dz,T.y,0,0,z,T.z,0,0,0,1),a.setMatrixAt(D,x),a.setColorAt(D++,p.setRGB(kh(-I*3.4),Vr(1,T.life-I),0))}a.count=D,a.visible=D>0,D&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:E,update:A}}var Tn=H,tl=1/120,ko=2567477,pi=1053206,Vo=1841945,Ru=12039341,Ms=5264481,Ji=16737552,Gh=16772038,Vy=332580,Q0=[];function Xh(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new Ve(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new tt(a,3)),Q0.push(s)}function Jt(i,e,t,n,r,s,o){Xh(new $t(1,12,8).scale(r,s,o),i,e,t,n)}function Ki(i,e,t,n,r,s,o,a=0){Xh(new an(r,s,o).rotateZ(a),i,e,t,n)}function rn(i,e,t,n,r,s=1,o=1){Xh(new Hi(t,n,r,12).scale(s,1,o),i,0,e,0)}function Go(){return No(Q0.splice(0))}function Gy(){rn(ko,.05,.221,.162,.48,1,.755),Jt(ko,0,.211,0,.223,.139,.158),Jt(pi,0,-.185,0,.192,.146,.139),rn(Vo,-.11,.187,.194,.088,1,.78),rn(Ms,.276,.186,.219,.083,1,.75),rn(pi,.343,.116,.154,.105,1,.94),Ki(Vo,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Ki(Ms,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Jt(Ji,.202*o,.256,.006,.114,.101,.127),Jt(pi,.208*o,.231,.012,.114,.085,.128),Ki(Ji,o*.105,.1,-.147,.056,.41,.031,-o*.257),Ki(Ji,o*.102,.117,.151,.053,.396,.036,-o*.275),Ki(Ru,o*.106,.067,-.17,.072,.055,.014),Ki(Ru,o*.145,.26,.168,.044,.038,.011),Ki(pi,o*.169,-.131,0,.065,.12,.158);Ki(Ru,0,-.107,-.145,.083,.075,.025);let i=Go();Jt(Gh,0,.005,0,.156,.173,.17),Jt(pi,0,-.112,0,.131,.056,.148),Jt(Ji,0,-.081,-.046,.156,.07,.167),Jt(Vy,0,.012,-.066,.164,.088,.147),Jt(4093333,0,.048,-.109,.138,.018,.101),Jt(pi,0,.064,-.056,.171,.028,.163),Ki(pi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Jt(pi,o*.151,.008,-.035,.025,.044,.041),Jt(Ru,o*.164,.008,-.035,.018,.025,.023),Jt(Ji,o*.069,.011,.071,.043,.16,.094);let e=Go();rn(ko,0,.093,.074,.304),rn(Ji,.082,.099,.096,.095),rn(Gh,.02,.089,.087,.021),Jt(Vo,0,-.15,0,.087,.086,.085);let t=Go();rn(ko,0,.081,.058,.294),rn(Ms,.038,.086,.076,.149),rn(Ji,-.063,.076,.073,.038),rn(pi,-.105,.069,.071,.05),Jt(pi,0,-.196,0,.071,.096,.067),Jt(Ji,0,-.178,.036,.063,.066,.036),Jt(pi,0,-.197,-.053,.05,.049,.039);let n=Go();rn(ko,0,.119,.092,.43,1,1.055),rn(Ms,.038,.12,.109,.143),rn(Ji,-.063,.108,.105,.031),Jt(Vo,0,-.206,0,.1,.108,.106),Jt(Ms,0,-.203,-.067,.096,.107,.065);let r=Go();rn(ko,0,.093,.065,.42),rn(Vo,-.061,.096,.071,.302),rn(Gh,.081,.101,.099,.029),rn(Ji,.042,.099,.098,.035);for(let o of[-.02,-.092])rn(Ms,o,.092,.088,.023);Jt(Vo,0,-.215,-.053,.087,.082,.155),Ki(pi,0,-.265,-.053,.157,.046,.284),Jt(Ms,0,-.211,-.152,.082,.054,.069);let s=Go();return[i,e,t,n,r,s,t,n,r,s]}var _r=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],e1=[];function ei(i,e,t,n=t){e1.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)ei(i,e,new Tn(..._r[i]).distanceTo(new Tn(..._r[e])));for(let i=0;i<2;i++){ei(i,4,.312,.325),ei(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new Tn(s,o,a).setLength(l).add(new Tn(..._r[r]));ei(r,_r.length,l),_r.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),ei(i,t+1,.235,.586),ei(i+2,t+3,.33,.849),ei(1-i,t,.398,.751),ei(i,t+2,.537,.918),ei(3-i,t+2,.36,.687),ei(4,t+1,.219,2),ei(4,t,.218,2)}ei(7,11,.211,1.19);ei(8,12,.196,1.91);var Hy=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Iu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],vn=new Tn,Ho=new Tn,Wo=new Tn;function Wy(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];vn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(vn),r.y-=18.8*tl*tl}for(let n=0;n<6;n++){for(let[r,s,o,a]of e1){let l=e[r],c=e[s],u=vn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Ue(u,o,a)/u-1)/(Iu[r]+Iu[s]);l.addScaledVector(vn,f*Iu[r]),c.addScaledVector(vn,-f*Iu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Ce(o,a),c=l+Hy[r]-s.y;if(c<=0)continue;Wo.set(l-Ce(o+.08,a),.08,l-Ce(o,a-.08)).normalize(),vn.subVectors(s,t[r]);let u=Math.min(0,vn.dot(Wo));s.addScaledVector(Wo,Math.min(c,.24)*Wo.y),vn.addScaledVector(Wo,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(vn).addScaledVector(Wo,u*.24)}}}var el=new Tn,yr=new Tn,Pu=new Tn,Hh=new Tn,Wh=new Tn,$0=new lt;function j0(i){let{p:e,group:t}=i,n=t.children;Hh.lerpVectors(e[0],e[1],.5),Wh.lerpVectors(e[2],e[3],.5),el.subVectors(e[1],e[0]).normalize(),yr.subVectors(Hh,Wh).normalize(),Pu.crossVectors(el,yr).normalize(),el.crossVectors(yr,Pu).normalize(),n[0].position.lerpVectors(Hh,Wh,.542),n[0].quaternion.setFromRotationMatrix($0.makeBasis(el,yr,Pu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){yr.subVectors(e[o],e[a]).normalize(),Ho.crossVectors(yr,Pu),Ho.lengthSq()<.01&&Ho.crossVectors(yr,el),Ho.normalize(),vn.crossVectors(Ho,yr),n[s].quaternion.setFromRotationMatrix($0.makeBasis(Ho,yr,vn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function t1(i){let e,t=[];function n(){e??=Gy();let a=new It;a.name="Rally driver";let l=new ft({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new et(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:_r.map(()=>new Tn),old:_r.map(()=>new Tn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,d,p){let x=t.find(b=>!b.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((b,w)=>b.age>w.age?b:w)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(p??16777215).lerp(new Ve(16777215),.81);let y=d&1?1:-1,m=new Tn((d&4?-1:1)*(5.8+d%11*.127),y*2.9,-y*4.71),h=new Tn(y*9.4+Ue(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<_r.length;b++){let w=x.p[b].fromArray(_r[b]);vn.crossVectors(m,w).add(h),(b===6||b===10)&&(vn.y+=3,vn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(vn.y-=1.33,vn.z+=b===8?-2:2),w.x+=a+y*.426,w.y+=l+1.65,w.z-=c,x.old[b].copy(w).addScaledVector(vn,-tl)}j0(x)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Ue((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=tl;)Wy(l),l.acc-=tl;j0(l)}}}return{launch:s,update:o,reset:r}}function n1(i){let e=K0(i),t=t1(i),n=Y0(i),r=new ls(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Yt,u=new H;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function d(h,b,w,g,v){let _=v/(1+.05*g);_>r.intensity&&(r.position.set(h,b,-w),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+g*.06))}function p(h,b,w,g){for(s=h,r.intensity*=Math.exp(-g*6),l*=Math.exp(-g*6.5);a<h.spent.length;a++){let v=yn[h.spent[a]],_=Math.hypot(v.x-b.x,v.s-b.s);if(_>112)continue;let E=Ce(v.x,v.s)+.74;e.burst(v.x,E,v.s,0,"drum",v.id+207,14498067),d(v.x,E+1.1,v.s,_,224)}for(let v of h.list){let _=o[v.i]??={round:0,wreck:0,hit:0},E=w[v.i],A=Math.hypot(v.x-b.x,v.s-b.s),S=md[h.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-b.x,v.ts-b.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),d(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-b.x,v.ts-b.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let M=Math.hypot(v.ex-b.x,v.es-b.s);M<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),d(v.ex,v.ey+1.4,v.es,M,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&A<110&&h.t-v.fogT<4&&e.burst(v.fx,Ce(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&A<100&&nr(v.model)==="rocket")d(v.rx,v.ry,v.rs,A,39);else if(_.round<v.round&&A<100){let M=v.target>=0?h.list[v.target]:null;if(M){let R=M.x+Math.sin(v.round*14)*.56,D=M.s-1.82;e.burst(R,M.y+1.07+.23*Math.sin(v.round*2),D,M.v,"hit",v.round,S)}else if(v.target===-1){let R=v.x+v.dx,D=v.s+v.beam,T=Ce(R,D);v.y+1.91+v.dy<T+.25&&e.burst(R,T+.08,D,0,"sand",v.round,S)}A<18&&d(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,A,7)}if(_.wreck<v.wreck&&A<160&&(v.reboot||v.out)){let M=113*v.i+244*v.wreck+Math.round(v.s*3);E.update(v,0,h.t);let R=M&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:R,base:E.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",M,S),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,M,S),d(v.x,v.y+1.85,v.s,A,462)}else v.hit>_.hit+.22&&A<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(h.t*16),S);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function x(h,b,w){let g=o[h.i].toss;if(!g||g.age>=3.5)return!1;let v=g.age=Math.min(3.5,g.age+w),_=(1-Math.exp(-v*1.78))*.39,E=g.x+_*(g.vx-9*g.sign),A=g.s+_*g.v,S=Ce(E,A),M=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,R=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),D=S+Math.max(0,g.y-S)*(1-Ue(v*2,0,1))+M+.92+.27*Math.abs(Math.sin(R));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-g.sign*_*2,g.sign*R,"YXZ")),b.group.quaternion.copy(g.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(E,D,-A).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(E,S+.06,-A),b.shade.material.opacity=.63/(1+M),v>=1.16&&!g.contact&&(g.contact=!0,e.burst(E,S+.42,A,0,"crash",h.i,7957847)),g.cx=E,g.cy=D,g.cs=A,!0}function y(h,b,w){let g=o[h.i]?.toss;if(!g)return!1;let v=g.age,_=Ue(v*1.6,0,1),E=g.cx+g.sign*(6.5+_*8.5),A=g.cs-12.8+_*17+Math.min(v,1.9)*2.6;return b.position.set(E,Math.max(Ce(E,A)+1.4,g.cy+3.4),-A),w.set(g.cx+g.sign*Math.min(v*5,3.5),g.cy+.94,-g.cs-1.4),!0}function m(h,b){n.update(s,h,b),e.update(h,b),t.update(h)}return{reset:f,step:p,tumble:x,follow:y,update:m,get shake(){return l}}}function Xy(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Ei(e.map(s=>new Fe(...s)),32),n=new _t({uniforms:i,vertexShader:`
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
   }`}),r=new cn(t,n,48);return r.castShadow=!0,r}function qy(i){let e=new fi().copy(new Ot(1,1)),t=1392;e.setAttribute("source",new ln(new Float32Array(t*4),4)),e.setAttribute("kind",new ln(new Float32Array(t),1));let n=new _t({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new et(e,n);return r.renderOrder=3,r}function Yy(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,d=u+1&c-1,p=f+1&c-1,x=a-u,y=l-f;return x*=x*(3-2*x),y*=y*(3-2*y),(n[f*t+u]*(1-x)+n[f*t+d]*x)*(1-y)+(n[p*t+u]*(1-x)+n[p*t+d]*x)*y}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Pn(r,t,t);return o.wrapS=o.wrapT=In,o.generateMipmaps=!0,o.magFilter=Wt,o.minFilter=gn,o.needsUpdate=!0,o}function Zy(i){let e=new _t({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new cn(new Ot(4,4).rotateX(-Math.PI/2),e,48)}function i1(i){let e={clock:{value:0},noiseMap:{value:Yy()}},t=Xy(e),n=qy(e),r=Zy(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let f=0;f<u;f++){let d=l+(f===2?-.82:f===1?.91:0),p=xt(d)+c*(Ht(d)+.5+(f===1?.37:f===2?.72:0)),x=Ce(p,d),y=3.85*Math.sin(p*17.3+d*.8),m=new lt().makeRotationY(y).setPosition(p,x,-d),h=Ce(p+.5,d)-Ce(p-.5,d),b=Ce(p,d-.5)-Ce(p,d+.5),w=new lt().set(1,0,0,p,h,1,b,x+.055,0,0,1,-d,0,0,0,1);s.push({x:p,y:x,s:d,seed:y,drum:m,spill:w})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<dn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=dn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let f=0,d=0,{source:p,kind:x}=n.geometry.attributes;for(let y of s){let{x:m,y:h,s:b,seed:w,drum:g,spill:v}=y;if(!(b<c.s-46)){if(b>c.s+168)break;t.setMatrixAt(f,g),r.setMatrixAt(f,v),f++;for(let _=-12;_<=16;_++)p.setXYZW(d,m,h+.99,-b,w),x.setX(d++,_)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=d,p.needsUpdate=x.needsUpdate=!0}}var{sin:Mr,cos:Gr,PI:gi,abs:Jy,max:HS,min:r1}=Math,mi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},Ky={4:mi.nitro,5:mi.repair,6:mi.shield,7:mi.fury,11:mi.bomb,12:mi.emp,13:mi.smoke},An=1712163,$y=2301983,jy=3222569,br=9407875,Ss=4999235,nl=8799273,Du=16759316;function Lu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new un(n);return r.colorSpace=vt,r.anisotropy=4,r}function Qy(){let i=Lu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,gi*2),e.fill())}});return i.wrapS=i.wrapT=In,new ft({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function e_(i,e){let t=zt(),{box:n,bar:r,put:s}=t;function o(f,d,p,x){n(An,f,d,p,x,.22,.046);for(let y=0;y<5;y++)n(Du,f+x*(y-2)*.188,d,p+.027,x*.091,.236,.013,0,0,-.48)}function a(f,d,p,x,y,m,h=0,b=0){s(new bt(x,y,6,24),m,f,d,p,h,b)}if(i==="tires"){for(let f=0;f<3;f++){let d=f===2?.07:f===0?-.52:.53,p=f===2?.83:.23,x=f===2?.04:-.11,y=f===2?.57:gi*.5;a(d,p,x,.374,.156,$y,y);for(let m=0;m<20;m++){let h=2*gi*m/20,b=Gr(h)*.52,w=Mr(h)*.52,g=new Yt().setFromEuler(new Sn(y,0,h));s(new an(.057,.111,.225),jy,d+b,p+w*Gr(y),x+w*Mr(y),g)}a(d,p-.102*Mr(y),x+.102*Gr(y),.295,.019,Ss,y)}o(0,.29,.473,1.86);for(let f of[-1,1])n(nl,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let d=f===0?-.48:.46,p=f===0?-.17:.09,x=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[d,0,p],[d,x,p],24);for(let y of[.04,x*.31,x*.68,x-.02])a(d,y,p,.42,.023,Ss,gi*.5);r(16768925,.422,[d,x*.38,p],[d,x*.61,p],24),r(An,.083,[d+.21,x,p],[d+.21,x+.036,p],10),n(An,d,.49*x,p+.428,.212,.212,.02,0,0,gi*.25),n(Du,d,.49*x,p+.442,.162,.162,.015,0,0,gi*.25),n(An,d,.51*x,p+.455,.042,.11,.012),n(An,d,.423*x,p+.455,.04,.034,.012);for(let y=0;y<12;y++)n(y%2?nl:Ss,d+.36*Mr(y*.21),x*.21+.024*y,p+.415*Gr(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(nl,0,.46,0,1.48,.71,1.02,.04,0,.03),n(An,0,.19,.04,1.78,.23,1.13),n(Ss,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(An,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let d=0;d<4;d++){let p=d*.25-.39;r(br,.074,[.57*f,1.03,p],[.96*f,.69,p],8),r(Ss,.077,[.96*f,.69,p],[.92*f,.41,p],8),r(An,.053,[.34*f,.78,p],[.34*f,1.18,p],8),r(nl,.109,[.34*f,1.18,p],[.34*f,1.21,p],8)}for(let d=0;d<6;d++)n(d%2?br:An,.52*f,.75+d*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,d,p]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,p,[f,d,.51],[f,d,.646],16),a(f,d,.655,p-.021,.018,br),r(br,p*.32,[f,d,.66],[f,d,.705],8);r(nl,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(Ss,0,2,0,.08,4.28,.083),n(An,0,.27,0,.18,.61,.18),n(Du,0,.55,0,.19,.102,.19),n(br,0,4.17,0,1.23,.045,.075);else{let f=mi[i],d=i==="smoke"||i==="emp"||i==="bomb";if(n(An,0,.54,0,1.48,.94,1.11),d){n(3490643,0,.574,0,1.46,.612,1.192);for(let p of[-1,1]){r(br,.027,[.352*p,1.09,0],[.352*p,1.24,0]);for(let x=0;x<3;x++)n(f,.66*p,.429+x*.093,.627,.134,.05,.025,0,0,p*.25);for(let x of[.253,.848])n(f,0,x,.614*p,1.068,.039,.026)}r(An,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(Ss,0,1.06,0,1.55,.124,1.14);for(let p of[-1,1]){n(An,0,.55,.586*p,.94,.538,.042),n(An,.767*p,.548,0,.09,.56,.68);for(let x of[-1,1])n(An,.65*p,.556,.5*x,.242,1.11,.24),n(br,.65*p,.873,.607*x,.146,.21,.054),r(br,.039,[p*.637,.238,.6*x],[p*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(br,.627*p,1.15,x*.17,.165,.068,.112);n(An,0,.545+.484*p,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new tt(u,2)),l}function t_(i){let e="#"+(mi[i]??Du).toString(16).padStart(6,"0");return Lu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*gi),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*gi),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?gi:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*gi),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function n_(i,e,t,n=!1){let r=new cn(e,t,64);return r.instanceMatrix.setUsage(Ct),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function i_(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new Qe;o.setAttribute("position",new tt(t,3)),o.setAttribute("color",new tt(n,3));let a=new Ta(o,new uo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Vn}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let p of c.list){let x=s.get(p.i)||[0,0],y=p.flash||0,m=p.hit||0;if(!c.test&&Jy(p.s-u.s)<70&&(y>x[0]+.15||m>x[1]+.08)){let h=y>x[0]&&Ky[p.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let w=b%2?1:-1,g=Math.random;r.push({x:p.x+w*.92,y:p.y+.47+g()*.8,z:-p.s-.53,dx:w*(1+g()*10)+p.vx,dy:1+g()*9,dz:-p.v*(.32+g()*.81)+g()*6,life:.2+g()*.4,c:new Ve(b%4?h:16776416)})}}s.set(p.i,[y,m])}let d=0;for(let p=0;p<r.length;p++){let x=r[p];if(x.life-=f,x.dy-=f*20,x.life<=0)continue;r[d]=x;let y=.006+.009*r1(1,x.life*5);x.x+=x.dx*f,x.y+=x.dy*f,x.z+=x.dz*f;let m=r1(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*y,x.y-x.dy*y,x.z-x.dz*y],d*6),n.set([x.c.r*m*3,x.c.g*m*3,x.c.b*m*3,x.c.r*m*.1,x.c.g*m*.1,x.c.b*m*.1],d*6),d++}r.length=d,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function s1(i){let e={},t={},n=[],r=Qy(),s=new Ot(1,1),o=(h,b,w=!1)=>{let g=n_(i,h,b,w);return n.push(g),g};for(let h of["tires","barrel","wreck","jump",...Object.keys(mi)])e[h]=o(e_(h,r),r,!0);for(let h of["jump","danger",...Object.keys(mi)])t[h]=o(s,new yt({map:t_(h),alphaTest:.37,side:pt}));let a=Lu((h,b)=>{let w=h.createLinearGradient(0,0,b,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(v,"rgba(255,255,255,"+_+")");h.fillStyle=w,h.fillRect(0,0,b,b),h.globalCompositeOperation="destination-in";let g=h.createLinearGradient(0,0,0,b);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),h.fillStyle=g,h.fillRect(0,0,b,b)}),l=Lu((h,b)=>{let w=h.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),h.fillStyle=w,h.fillRect(0,0,b,b)});function c(h,b){return o(s,new yt({map:h,transparent:!0,opacity:b,blending:Vn,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),d=o(s,new yt({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),p=new wt,x=new Ve,y=i_(i);function m(h,b,w,g,v,_=1,E=1,A=0,S=0,M){p.position.set(b,w,g),p.rotation.set(A,v,S,"YXZ"),p.scale.set(_,E,1),p.updateMatrix(),M!==void 0&&h.setColorAt(h.count,x.setHex(M)),h.setMatrixAt(h.count++,p.matrix)}return(h,b,w)=>{for(let g of n)g.count=0;if(y(h,b,w),!h.test){for(let g=b.cursor||0;g<yn.length;g++){let{x:v,s:_,kind:E}=yn[g],A=_-b.s;if(A>196)break;if(A<0||E==="barrel"&&h.spent.includes(g))continue;let S=Ce(v,_),M=-Math.atan(bi(_)),R=mi[E],D=-_,T=Gr(M),I=Mr(M),z=Math.atan(Ce(v-I*.5,_+T*.5)-Ce(v+I*.5,_-T*.5)),V=Math.atan(Ce(v+T*.5,_+I*.5)-Ce(v-T*.5,_-I*.5));m(e[E],v,S,D,M,1,1,z,V),m(d,v,S+.048,D,M,3.65,2.72,-gi*.5+z,V);let Q=Math.atan2(b.x-v,A+9),$=Ue((A-30)/95,0,1),ve=Ue(A/9,.035,1);if(R){let K=1+.09*Mr(h.t*6.3+g),ae=2.61+$*1.16,ie=(1.44+$*1.5)*ve;m(f,v,S+1.05+3.6*ve,D,Q,1.62*K*ve,7.2*ve,0,0,R),m(u,v,S+ae,D,Q,ie*2.9*K,ie*2.9*K,0,0,R),m(t[E],v+.15*Mr(Q),S+ae,D+.15*Gr(Q),Q,ie,ie),m(u,v,S+.075,D,M,4.5,4,-gi*.5+z,V,R),m(t[E],v+.654*Mr(M),S+.547,D+.654*Gr(M),M,.522,.522)}else{let K=(.92+1.32*$)*ve;m(t.danger,v,S+1.98+$*.78,D,Q,K,K)}}for(let[g,,v]of oi){let _=g-v*.57;if(!(_<b.s-12||_>b.s+212))for(let E of[-1,1]){let A=xt(_)+E*(Ht(_)+.38),S=Ce(A,_),M=-Math.atan(bi(_-27))-.18*E;m(e.jump,A,S,-_,M),m(t.jump,A+.068*Mr(M),S+2.82,-_+.068*Gr(M),M,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}var{min:r_,max:Yo,abs:ti,sin:Xt,cos:Ui,PI:Fu}=Math,xi=i=>(i=Ue(i,0,1),i*i*(3-2*i)),Xo=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function s_(){let e=Xo(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=xi(o-c),d=xi(a-u),p=l-1,x=c&p,y=c+1&p,m=(u&p)*32,h=(u+1&p)*32;return(n[m+x]*(1-f)+n[m+y]*f)*(1-d)+(n[h+x]*(1-f)+n[h+y]*f)*d}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),d=(o*22+a*4)*Fu*2/512+c*14+u*1.3+f*.62,p=(o*19+a*7)*Fu*2/512+c*11+u*2.2,x=d+.31*Ui(d)+.33*Xt(p-d);t[l]=e()*255,t[l+1]=Ue(125+Xt(x)*83+Ui(2*x+.7)*25+Xt(p)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new Pn(t,512,512,Dn);return s.wrapT=s.wrapS=In,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Wt,s.minFilter=gn,s.needsUpdate=!0,s}var o_=[.963,.963,1.036,.906,.897];function a_(i){let e=1.42*Xt(.039*i)+.47*Xt(.102*i);return[-2.65+e+.84*Xt(.061*i),2.65+e-.76*Xt(.084*i),-6.02+1.82*Xt(.026*i+.9)+.63*Xt(.124*i+.21),6.13+1.78*Xt(.043*i+2.45)+.74*Ui(.112*i),3.6*Xt(.031*i+.17)+.56*Ui(.106*i)]}function l_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Ue(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),d=4*((a-1&r)*e+l),p=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(p,d,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(p,d,3,.72)}let o=new Pn(n,e,e,Dn);return o.wrapS=o.wrapT=In,o.anisotropy=4,o.minFilter=gn,o.magFilter=Wt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function c_(i){let e=new ft({roughness:.97,vertexColors:!0}),t={value:0},n=l_(i),r=new as().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=ki,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function o1(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,d,p=1){let x=i.length/3,y=n.get(d);return y||(y=new Ve(d),n.set(d,y)),i.push(c,u,f),e.push(y.r*p,y.g*p,y.b*p),x}function s(c,u,f,d){t.push(c,u,f,c,f,d)}function o(c,u,f,d,p,x=1,y=1){s(r(...c,p,x),r(...u,p,x),r(...f,p,y),r(...d,p,y))}function a(c,u,f,d,p,x,y){let m=c-d/2,h=c+d/2,b=f-x/2,w=f+x/2,g=u+p;o([m,u,w],[h,u,w],[h,g,w],[m,g,w],y,.77),o([h,u,w],[h,u,b],[h,g,b],[h,g,w],y,.77),o([h,u,b],[m,u,b],[m,g,b],[h,g,b],y,.77),o([m,u,b],[m,u,w],[m,g,w],[m,g,b],y,.77),o([m,g,w],[h,g,w],[h,g,b],[m,g,b],y)}function l(c){let u=new Qe;u.setAttribute("position",new Ye(i,3)),u.setAttribute("color",new Ye(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new et(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var ji=[0];for(let i=1;i<=40;i++)ji.push(i*.3);for(let i=1;i<=7;i++)ji.push(12+i*6/7);for(let i=1;i<=72;i++)ji.push(18+i*1.75);for(let i=1;i<=31;i++)ji.push(144+i*2.4);for(let i=1;i<=6;i++)ji.push(218.4+i*3.6);for(let i=1;i<=12;i++)ji.push(240+8*2**i);ji.unshift(...ji.slice(1).reverse().map(i=>-i));function*u_(i,e,t){let n=ji.length,r=e/2,s=new Qe,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),d=new Uint16Array(r*(n-1)*6),p=0;for(let m=0;m<=r;m++){m%10===0&&(yield);let h=i+m*2,b=xt(h),w=Ht(h),g=_i(h),v=a_(h),_=h<500?46:1e3*Math.round(h/1e3),E=ti(h-_)<2.5&&_<=dn;for(let A=0;A<n;A++){let S=ji[A],M=ti(S),R=b+S,D=Ce(R,h);if(M<w){let z=0;for(let V=0;V<5;V++){let Q=ti(ti(S-v[V])-o_[V]);z=Yo(z,xi(1-Q/.48)*(V<2?1:.66))}D-=.019*z*xi(w-M)}let T=m*n+A;for(let z=0;z<4;z++)c[T*4+z]=v[z];u[T]=v[4],a[3*T]=R,a[3*T+1]=D,a[3*T+2]=-h,l[2*T]=S,l[2*T+1]=w;let I=.962+(1-xi((M-156)/84))*(.052*Ui(R*.19+h*.1)+.079*Xt(D*.32+R*.04));if(M>16&&M<178&&g<.95){let z=0;for(let V of[7,17,29]){let Q=R+V*.786,$=h+V*.618,ve=Ce(Q,$)-D;z=Yo(z,xi((ve/V-.411)/.215))}I*=1-.44*z*xi((M-16)/12)*xi((178-M)/60)}if(E){let z=ti(R-xt(_))-Ht(_)-1.38;I*=1-.64*xi(1-Math.hypot(z*.57,(h-_)*.48))}if(f[3*T]=(.887-.076*g)*I,f[3*T+1]=(.484+.226*g)*I,f[3*T+2]=(.219+.328*g)*I,m&&A){let z=T-n-1,V=T-n,Q=T-1,$=!1;if(M>13&&M<240){let ve=a[z*3+1]+D,K=a[V*3+1]+a[Q*3+1];if(ti(ve-K)>.01){let ae=2*Ce((R+a[z*3])*.5,h-1);$=ti(ve-ae)>ti(K-ae)}}$?(d[p++]=z,d[p++]=V,d[p++]=Q,d[p++]=V,d[p++]=T,d[p++]=Q):(d[p++]=z,d[p++]=V,d[p++]=T,d[p++]=z,d[p++]=T,d[p++]=Q)}}}yield,s.setAttribute("position",new tt(a,3)),s.setAttribute("uv",new tt(l,2)),s.setAttribute("color",new tt(f,3)),s.setAttribute("grooves",new tt(c,4)),s.setAttribute("skid",new tt(u,1)),s.setIndex(new tt(d,1)),s.computeVertexNormals();for(let m of[0,r]){let h=i+m*2;for(let b=0;b<n;b++){let w=m*n+b,g=a[w*3],v=Ce(g-.65,h)-Ce(g+.65,h),_=Ce(g,h+.65)-Ce(g,h-.65),E=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(w,E*v,E*1.3,E*_)}}let x=s.attributes.normal.array;for(let m=0;m<x.length;m+=3){let h=.69*x[m]+.48*x[m+1]-.54*x[m+2],b=xi((.43-h)/.48);f[m]*=1-.42*b,f[m+1]*=1-.43*b,f[m+2]*=1-.21*b}let y=new et(s,t);return y.receiveShadow=!0,y}function f_(i){let e=new Ia({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function h_(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let b=a+2*Fu*(h+.34*e())/34,w=e()**4,g=.93+.078*Xt(5*b)+.058*Ui(7*b)+e()*.1-.17*w,v=.012*Xt(b*3)+.03*e()-.08*w-f*xi((.46+Xt(b))*.9);l.push([Ui(b)*g,Xt(b)*g*u,v,.91+.15*e()-.51*w])}let d=.43+.19*e(),p=Xo(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let h=0;h<x.length;h++){let[b,w,g]=x[h],v=[],_=h>=2&&h<=6?p:e;for(let E=0;E<34;E++){let[A,S,M,R]=l[E],D=w*(1+Yo(0,b)*(c-.66))*(.96+.08*_())*s,T=r*(b+Yo(0,b)**2*M)+.34*(p()-.5);v.push(i.pt(t+A*D,T,n+S*D,g,R*(.84+p()*.32)))}if(h)for(let E=0;E<34;E++){let A=(E+1)%34;i.quad(y[A],y[E],v[E],v[A])}y=v}let m=i.pt(t,r*(.998-f*.2),n,13074515);for(let h=0;h<34;h++)i.tri(y[h],m,y[(h+1)%34])}function a1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let d=0;d<5;d++){let p=l+d*2*Fu/5,x=s*(.69+e()*.52),y=Ui(p)*x,m=Xt(p)*x,h=i.pt(t+y,n-.31*s,r+m,o,.39);d||(f=h),i.pt(t+.61*y,n+c*(.56+.43*e()),r+.61*m,o,.97+e()*.23)}for(let d=0;d<5;d++){let p=f+d*2,x=f+(d+1)%5*2;i.quad(x,p,p+1,x+1),i.tri(x+1,p+1,u)}}function d_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=Ui(a)*c,d=Xt(a)*c,p=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+d*.16,p,.3),i.pt(t+f*.16+u,n-.09,r+d*.16+u,p,.42),i.pt(t+f+.18*l,n+l,r+d,p,1.55))}}var Li=1384744,qo=16774104,$i=16733964,Uu=6709849;function p_(i,e,t){let n=xt(e)+t*(Ht(e)+.3),r=Ce(n,e),s=-e,o=(bi(e+16)-bi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,qo),i.post(n,r+.79,s,.118,.31,.103,$i),i.post(n,r+.68,s,.111,.11,.105,Li),ti(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,Uu);let a=Math.atan(bi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*Ui(a)-f*Xt(a),r+u,s+c*Xt(a)+f*Ui(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),qo),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),Li);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,Li);let a=(u,f)=>{let d=Ue((u-3.52)*1.42,0,1),p=Ue((u-1.21)/3,0,1);return[n+t*(f?.85-d*d*.8:.018),r+u,s+.11*Xt(4*p+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[Li,qo,Li,$i,qo,$i,$i,$i,$i,$i];for(let u=1;u<l.length;u++){let f=l[u-1],d=l[u];i.panel(a(f,0),a(f,1),a(d,1),a(d,0),c[u-1])}}}function m_(i,e,t){let n=xt(e),r=Ce(n,e),s=Ht(e)+1.38,o=Yo(r,Ce(n-s,e),Ce(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Ce(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,Li),i.post(u,f-.94,a,1.39,1.19,1.19,Li),i.post(u,f-.94,a,1.13,1.38,.86,Uu),i.post(u,f+.44,a,1.11,.84,.85,$i);for(let d=0;d<3;d++){let p=f+1.54+d*.66;i.panel([u-.51,p,a+.41],[u+.51,p+.41,a+.41],[u+.51,p+.72,a+.41],[u-.51,p+.31,a+.41],qo)}for(let d of[-1,1])i.post(u+d*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let d of[-1,1]){let p=u+c*d*1.39;i.post(p,Ce(p,e)-.7,a,.056,o-Ce(p,e)+3.4,.056,Uu),i.post(p,Ce(p,e)-.7,a,.161,.884,.161,Li),i.panel([p,o+1.41,a],[p+c*1.53,o+1.16,a-.43],[p+c*1.53,o+2.11,a-.43],[p,o+2.7,a],d>0?$i:Li)}}i.post(n,o,a,2*s+1.05,1.91,1.04,Li),i.post(n,o-.11,a,2*s+1.05,.12,1.04,$i),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Uu),i.post(n,o-.17,a,2*s+.25,.07,.77,Li);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,qo);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===dn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new un(c);f.colorSpace=vt,f.anisotropy=4,t.set(e,new yt({map:f}))}let l=new et(new Ot(r_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function qh(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],d;for(let p=0;p<=o;p++){let x=e+p*s,y=Ht(x)+r+.48*Xt(p*.87),m=xt(x)+t*y,h=-x,b=Ce(m,x),w=p===u||p===o,g=.92-.36*n()-(w?.83:0),v=t*(.21*n()+(w?.57:0)),_=f.map(([E,A])=>[m+v*A-t*(E+.08),b+g+A,h+.18*A]);if(w||(i.post(m,b-.81,h,.143,g+1.23,.171,a),i.post(m,b+g+.306,h,.167,.095,.197,c),i.post(m-t*.134,b+g-.034,h,.142,.068,.072,2696997)),p&&p!==u+1){let E=n()>.5;for(let A=1;A<_.length;A++){let S=A===9||A===4?a:E&&A>5?c:l;i.panel(d[A-1],_[A-1],_[A],d[A],S,.64+.31*n(),.75+.33*n())}}d=_}}function g_(i){let e=new ft({vertexColors:!0,roughness:.92,side:pt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*x_(i,e,t,n,r){let s=o1(),o=Xo(38708+i),a=!1,l=o1(),c=Xo(i+9476),u=Xo(8517+i),f=[],d=_i(i),p=i<2e3||i>5900&&i<8100,x=Xo(11689+i*23);i>=0&&i<dn&&d<.65&&(i===0?(qh(l,19,1,x),qh(l,74,-1,x)):x()<(p?.67:.32)&&qh(l,i+7+x()*67,x()>.5?1:-1,x));for(let y of[-1,1]){for(let m=0;m<e;m+=12){let h=i+m;h>=0&&h<=dn&&ti(h-46)>4&&ti(h-1e3*Math.round(h/1e3))>3&&p_(l,h,y)}if(yield,d<.5&&o()<(p?.81:.24)){let m=i+o()*e,h=xt(m)+y*(p?164+o()*51:184+o()*65),b=p?41+o()*44:22+o()*26,w=p?2+Math.floor(o()*3):2;for(let g=0;g<w;g++){let v=h+y*o()*25,_=-m+o()*90-45,E=g===0?34+o()*19:14+o()*19;h_(s,o,v,_,b*(1-g*.17)+o()*3,E),a=!0}}for(let m=0;m<48;m++){m%16===0&&(yield);let h=i+c()*e,b=Ht(h)+.78+c()**2*19,w=xt(h)+b*y,g=.11+c()**2*(b<Ht(h)+4?.29:.76);if(m%3===0&&d<.8){let v=2+c()*3;for(let _=0;_<v;_++){let E=w+c()-.5,A=h+c()-.5;d_(l,c,E,Ce(E,A)-.045,-A,.15+c()*.77)}}else if(d<.5||c()>.57){let v=1+c()*2.3;for(let _=0;_<v;_++){let E=w+c()-.5,A=h+c()-.5;a1(l,c,E,Ce(E,A)-g*.21,-A,g,c()>.42?10049332:12748883),g*=.47}}}}if(d<.7)for(let y=0;y<28;y++){y===14&&(yield);let m=i+u()*e,h=(u()>.5?-1:1)*(Ht(m)-1.73+u()*5.26),b=.047+u()**2*.102,w=5+u()*12;for(let g=0;g<w;g++){let v=m+(u()-.5)*4.3,_=xt(v)+h+u()+u()-1,E=b*(.21+.81*u()**2);a1(l,u,_,Ce(_,v)-E*.34,-v,E,u()>.41?9133888:11501914)}}for(let y=Math.ceil(i/1e3)*1e3;y<i+e;y+=1e3)y>=0&&y<=dn&&f.push(m_(l,y===0?46:y,n));if(yield,a){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,f.push(y),yield}return f.push(l.finish(t)),f}function l1(i){let e=s_(),t=c_(e),n=f_(e),r=g_(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let f=u*s,d=yield*u_(f,s,t),p=yield*x_(f,s,r,a,n);return[d,...p]}return(u,f=xt(u))=>{let d=Math.floor(u/s);for(let[y,m]of o)if(y<d-1||y>d+5){for(let h of m)i.remove(h),h.geometry.dispose();o.delete(y)}for(let y of l.keys())(y<d-1||y>d+5)&&l.delete(y);for(let y=d-1;y<=d+5;y++)if(!o.has(y)){l.has(y)||l.set(y,c(y));let m=l.get(y),h=m.next();if(y<=d+2)for(;!h.done;)h=m.next();if(h.done&&(o.set(y,h.value),i.add(...h.value),l.delete(y)),y>d+2)break}let p=f-xt(u),x=Math.sign(p)*Yo(0,ti(p)-20)*xi((ti(p)-20)/20);for(let y of o.values())for(let m of y)m.material===n&&(m.position.x=x)}}var{min:il,max:v_,abs:Yh,sin:Nu,cos:y_,hypot:__,random:Hn}=Math;function b_(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),d=l-u,p=c-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let x=u&255,y=u+1&255,m=(f&255)*256,h=(f+1&255)*256;return(s[m+x]*(1-d)+s[m+y]*d)*(1-p)+(s[h+x]*(1-d)+s[h+y]*d)*p}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,d=0,p=.77,x=2*u+o(u*3,f*3)*.62,y=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){d+=p*(o(x+23,y+16)-.5),p*=.57;let w=x;x=x*1.61-y*1.23,y=w*1.23+y*1.61}let m=u*u+f*f,h=v_(0,1-m);t[l*256+c]=Ue((h+d*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Ue(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Ue(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new Pn(e,256,256);return a.magFilter=Wt,a.minFilter=gn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function c1(i,e,t){let n=t?9e3:1900,r=t?new Qe:new fi,s=t?tt:ln,o=new s(new Float32Array(n*4),4).setUsage(Ct),a=new s(new Float32Array(n*4),4).setUsage(Ct),l=new s(new Float32Array(n*4),4).setUsage(Ct);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new tt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new Ye([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new _t({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new fr(r,c):new et(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,d=0;return{add(p,x,y,m,h,b,w,g,v,_,E){let A=f++%n;o.setXYZW(A,p,x,-y,e.clock.value-E),a.setXYZW(A,m,h,b,w),l.setXYZW(A,t?Hn()**.68:Hn(),g,v,_),d++},update(){if(!d)return;let p=il(n,f);t?r.setDrawRange(0,p):r.instanceCount=p;for(let x of[o,a,l])x.needsUpdate=!0;d=0},clear(){f=d=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function M_(i,e){let n=new Qe,r=new Uint16Array(2200*6),s=new tt(new Float32Array(2200*12),3).setUsage(Ct),o=new tt(new Float32Array(2200*16),4).setUsage(Ct);for(let d=0;d<2200;d++){let p=d*4;r.set([p,p+1,p+2,p+2,p+1,p+3],d*6)}n.setIndex(new tt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new _t({transparent:!0,uniforms:e,depthWrite:!1,side:pt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new et(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(d,p,x,y){let m=p.x+x*.302*p.cy,h=p.s-x*.302*p.sy;s.setXYZ(d,m,Ce(m,h)+.023,-h),o.setXYZW(d,x,p.travel,e.clock.value,y)}return{add(d,p,x){let y=c++%2200*4;f(y,d,-1,x),f(y+1,d,1,x),f(y+2,p,-1,x),f(y+3,p,1,x),u=!0},update(){u&&(n.setDrawRange(0,il(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function u1(i){let e={cloud:{value:b_()},clock:{value:0},px:{value:720},pace:{value:new H},sun:{value:new H(42,29,-33).normalize()}},t=c1(i,e,!1),n=c1(i,e,!0),r=M_(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,d,p,x,y=f.i===0){if(d<=0)return;let m=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=Nu(f.yaw),b=y_(f.yaw),w=f.model===1||f.model===3?1.37:1.327;y&&e.pace.value.set(f.vx,f.vy,-f.v*b);let g=Ue((Yh(f.x-xt(f.s))-Ht(f.s)+2)/4,0,1),v=Ue((f.vx-f.v*h)/6,-1,1),_=Ue(Yh(v)+Yh(f.steer)*.42,0,1.35),A=Ue(f.v/46,0,1.19)*(.86+g*.64+f.boost*.33+_*.44)*(1-_i(f.s)*.66);for(let S=0;S<4;S++){let M=x?.[S],R=f.i*4+S,D=M?.d??(S<2?-1:1),T=M?.z??(S%2?w:-w),I=T>0,z=M?.contact,V=z?.x??f.x+D*.93*b-T*h,Q=z?.s??f.s-T*b-D*.93*h,$=z?.y??Ce(V,Q),ve=z?.load??1;if((z?z.gap>.052||ve<=0:f.y-T*Nu(f.pitch)+D*.93*Nu(f.roll)-$>.237)||f.v<1.6&&!m){s[R]=null;continue}let ae=s[R],ie=ae?__(Q-ae.s,V-ae.x):0;(ie>9||ae&&Q<ae.s)&&(ae=null);let ee=ae?ae.travel+ie:0,be=(m||!ae&&(f.land>.135||ve>1.48))&&e.clock.value-(a[R]??-1)>.16;be&&(a[R]=e.clock.value);let oe=s[R]={x:V,s:Q,sy:h,cy:b,travel:ee,y:$},J=Ue(.42+.58*ve+.21*D*v,.33,1.38);ae&&ie>.002&&r.add(ae,oe,(I?.84:.34)*(.78+g*.29+_*.21)*J);let G=(ae?ie:il(f.v*d,.6))*J,re=il(1.65,(I?1:.56)*A*J),ne=Math.floor(Hn()+G*(y?7.6:p?2.9:1.17)*(I?1:.42)+(be?y?18:p?9:4:0)),ue=p?Math.floor(Hn()+G*(y?68:7)*(I?1:.24)*(1+_*.33)+(be?y?138:39:0)):0;for(let Pe=0;Pe<ne+ue;Pe++){let ge=Pe>=ne,U=ge||Hn()<(y?.71:I?.52:.37),ce=ae&&!be?Hn():0,he=(Hn()-.5)*.36,xe=V+(ae?(ae.x-V)*ce:0)+he*b,ye=Q+(ae?(ae.s-Q)*ce:0)-he*h,Ie=$+(ae?(ae.y-$)*ce:0),Ee=Hn(),Se=(be?1.85:.5+re)*(.32+.68*Ee),Ge=U?(.17+.38*Ee)*f.v:0,qe=(D*(I?3.2:3.85)+(Hn()-.5)*4.2+v*2.9)*Se,k=(I?Hn()*6:Hn()*4-6)*Se-Ge,L=qe*b-k*h,C=qe*h+k*b,F=(ge?5.14:U?4.2:3.25)*Se+Ge*Nu(f.pitch),P=ge?.23+.39*Ee:U?.29+.31*Ee:1.28+Hn()*.84,N=ge?.007+.025*Hn()**3:(U?.62:1.27)*(.64+Hn()*.66)*(be?1.38:1),W=ge?.91:(U?.81:y?.263:.323)*il(1.2,re+.14)*(p?1:1.18);(ge?n:t).add(xe,Ie+.095,ye,L,F,C,P,N,W,+U,(be?0:ce-1)*d)}}}return{emit:u,clear:c,update(f,d){l||(l=i.children.find(p=>p.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=d,t.update(),n.update(),r.update()}}}var{PI:Zh,sin:Hr,cos:rl,abs:Zo,random:S_,max:Qi,min:ws}=Math,f1=H;function w_(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new un(t);return n.colorSpace=vt,n}function T_(i){let e=new as().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new un(s);c.mapping=mo,c.colorSpace=vt,i.environmentIntensity=.24,i.environment=c});e.colorSpace=vt,e.wrapS=ki;let t=new _t({side:mn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new et(new $t(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function A_(i){let e=new ss(1,1,Xi),t=new li(1,1,{depthTexture:e,samples:0,colorSpace:vt}),n=new oo,r=new cs(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Fe},focal:{value:0},motion:{value:0},seed:{value:0}},o=new _t({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new et(new Ot(2,2),o)),(a,l,c,u)=>{let{width:f,height:d}=i.domElement,p=f*d>36e5?0:ws(2,i.capabilities?.maxSamples||0);t.samples!==p&&(t.dispose(),t.samples=p),t.setSize(f,d),s.px.value.set(1/f,1/d),s.focal.value=.5*d*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function h1(i,e,t=null){let n=new oo,r=new pn(63,1,.14,1500),s=T_(n),o=l1(n),a=s1(n),l=u1(n),c=i1(n);n.fog=new Ma(16766629,.00345);let u=new La(16771271,3.2);n.add(u,u.target,new Da(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Ua,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let f=w_(64,D=>{let T=D.createRadialGradient(32,32,1,32,32,32);T.addColorStop(0,"#fff"),T.addColorStop(.55,"#ffffffb0"),T.addColorStop(1,"#ffffff00"),D.fillStyle=T,D.fillRect(0,0,64,64)}),d=new cn(new Ot(1,1).rotateX(-Zh/2),new yt({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),p=new wt;d.frustumCulled=!1,d.instanceMatrix.setUsage(Ct),d.renderOrder=-1,n.add(d);let x=A_(e),y=n1(n),m=[],h=0,b=0,w=0,g=0,v=1,_=!1,E=0;function A(D,T=0,I=!1){v=1,g=0,E=0,I!==_&&(_=I,u.shadow.mapSize.setScalar(ws(e.capabilities.maxTextureSize,I?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null);for(let z of m)n.remove(z.group,z.shade),z.shade.geometry.dispose(),z.shade.material.dispose(),z.dispose?.();y.reset(),l.clear(),w=b=h=0,m=D.list.map(z=>{let V=q0(z.model,z.i===T,z.i===T?z.shockColor:null,D.series||0,!!t&&z.i===T);return V.shade=new et(new Ot(3.8,5.85,5,8).rotateX(-Zh/2),new yt({color:4661526,map:f,depthWrite:!1,transparent:!0})),n.add(V.group,V.shade),V})}let S=new f1,M=new f1;function R(D,T,I,z,V=null){let Q=innerWidth,$=innerHeight,ve=ws(3840/Q,2160/$,(e.capabilities.maxTextureSize||4096)/Qi(Q,$)),K=_||V?.capture?ve:ws(Qi(1,devicePixelRatio),ve)*v;(e.domElement.width!==Math.floor(Q*K)||e.domElement.height!==Math.floor($*K))&&e.setDrawingBufferSize(Q,$,K),o(T.s,T.x),t||a(D,T,I),c(D,T,I);let ae=T.y,ie=T.s,ee=T.x;u.position.set(ee+42,ae+29,-ie-33),u.target.position.set(ee,ae,-ie),y.step(D,T,m,I),d.count=0;for(let ne of D.list){let ue=m[ne.i];if(ue.group.visible=ue.shade.visible=!ne.out&&Zo(ne.s-ie)<290&&Zo(ne.x-ee)<290&&(!ne.done||ne===T),ne.reboot||ne.out){ue.group.visible=ue.shade.visible=!1,y.tumble(ne,ue,I);continue}if(!ue.group.visible)continue;ue.update(ne,I,D.t);let Pe=Ce(ne.x,ne.s),ge=ue.shade.geometry.attributes.position,U=Hr(ne.yaw),ce=rl(ne.yaw);for(let he=0;he<ge.count;he++){let xe=ge.getX(he),ye=ge.getZ(he);ge.setY(he,Ce(ne.x+xe*ce-ye*U,ne.s-xe*U-ye*ce)-Pe)}if(ge.needsUpdate=!0,ue.shade.position.set(ne.x,Pe+.048,-ne.s),ue.shade.rotation.y=-ne.yaw,ue.shade.material.opacity=.73/(1+Qi(0,ne.y-Pe)*2.5),Zo(ne.s-ie)<50)for(let he of ue.tires){let xe=he.contact;if(!xe||xe.gap>.22)continue;let ye=Math.sqrt(1-xe.gap/.22)*(.86+.14*ws(xe.load,1.6));p.position.set(xe.x,xe.y+.035,-xe.s);let Ie=Math.atan2(Ce(xe.x,xe.s+.38)-Ce(xe.x,xe.s-.38),.76),Ee=Math.atan2(Ce(xe.x+.27,xe.s)-Ce(xe.x-.27,xe.s),.54);p.rotation.set(Ie,-ne.yaw-(he.z<0?ne.steer*.37:0),Ee,"XZY"),p.scale.set(.69*ye,1,.91*ye),p.updateMatrix(),d.setMatrixAt(d.count++,p.matrix)}Zo(ne.s-ie)<130&&Zo(ne.x-ee)<130&&l.emit(ne,I,Zo(ne.s-ie)<24,ue.tires,ne===T)}d.instanceMatrix.needsUpdate=!0,l.update(I,$*K*.89);let be=1-Math.exp(-I*7);w+=(T.yaw*.78+Math.atan2(T.vx,Math.max(T.v,4))*.13-w)*be;let oe=Ue((T.v-10)/55,0,1);h+=(T.boost-h)*be;let J=z===1?13.1:z===4?7.35+.49*oe+.4*h:10.36+.48*oe+.29*h,G=z===1?6.07:z===4?2.83+.25*oe:3.98+.32*oe,re=.091*y.shake+.049*T.hit+.034*T.land;if(V){let ne=V.angle-T.yaw,ue=V.dist*Math.cos(V.elev),Pe=ee+ue*Hr(ne),ge=ie-ue*rl(ne);r.position.set(Pe,Qi(ae+1.05+V.dist*Hr(V.elev),Ce(Pe,ge)+.22),-ge),S.set(ee,ae+1.03,-ie)}else if(z===2)r.position.set(ee+8.93,ae+1.33,-ie+3.2+2.8*Hr(D.t*1.12)),r.position.y=Qi(r.position.y,Ce(r.position.x,-r.position.z)+.32),S.set(ee,ae+1.03,-ie+.55);else if(z===3){let ne=Ue(D.t/5.8,0,1),ue=12+Hr(Zh*ne)*4;r.position.set(ee-ue,Qi(Ce(ee-ue,ie+18-35*ne)+1.5,ae+1.45),-ie-18+35*ne),S.set(ee,ae+1.02,-ie-.47)}else{let ne=ee-J*Hr(w),ue=ie-J*rl(w),Pe=Qi(ae+G+.16*h,Ce(ne,ue)+1.34);for(let U=2;U<6;U++){let ce=U/6,he=Ce(ee+ce*(ne-ee),ie+ce*(ue-ie));Pe=Qi(Pe,ae+1+(he+.48-ae-1)/ce)}r.position.set(ne,Pe,-ue);let ge=Ce(ee+Hr(w)*14,ie+14*rl(w))-Ce(ee,ie);b+=(Ue(ge*.52,-1.12,1.07)-b)*be,S.set(ee+Hr(w)*11,ae+1.28+b-Qi(0,Pe-ae-G-.16*h)*11/J,-ie-11*rl(w))}V||y.follow(T,r,S),V||(r.position.y+=re*(S_()-.5)*4),r.fov=V?34:z===3?23:z===2?40:(z===1?64:z===4?54:58)+oe*8.5+h*5.5,t&&(r.aspect=Q/$,t.view(r,S,m[0].group,I)),r.aspect=Q/$,r.updateProjectionMatrix(),r.lookAt(S),!V&&!t&&r.rotateZ(-T.steer*.022),s.position.copy(r.position),y.update(I,r),V||v>.72?x(n,r,V||z===2||z===3?0:oe*oe*.009+h*.024,D.t):e.render(n,r),!_&&!V&&I>.001&&(g=g*.95+ws(.08,I)*.05,E++,E>42&&g>.031&&v>.53&&(v=Qi(.53,v*.84),E=0,g=.019),E>220&&g<.018&&v<1&&(v=ws(1,v/.84),E=0,g=.021))}return{quality:!0,reset:A,replay(){w=b=h=0,y.reset(),l.clear()},draw:R,project(D){return M.set(D.x,D.y+3,-D.s).project(r),M.z<1&&M.z>0?[(M.x+1)*innerWidth/2,(1-M.y)*innerHeight/2]:null}}}function d1(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=Zn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),d=Math.sin(e.pitch);function p(b,w){b-=e.x,w-=e.z;let g=u*b+c*w,v=c*b-u*w+.065,_=.51+e.bob,E=v*f+_*d;return[o*.5*E+l*g,a*.5*E+l*(_*f-v*d),0,E]}let x=p(-1.215,-2.16),y=(b,w)=>p(b-1.215,w-2.16).map((g,v)=>g-x[v]),m=[...y(.0025,0),...y(0,.0025),0,0,1,0,...x];t.style.transform="matrix3d("+m.join(",")+")",e.marks=Zn.map(([b,w],g)=>{r[g].className=e.fix[g]===3?"fixed":g===e.target?"hot":"";let[v,_,,E]=p(b,w);return[100*v/E/o,100*_/E/a,E<.01?2:.5]});let h=Math.round(e.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{abs:Ts,cos:p1,sin:En,min:Fi,max:Wn,PI:As,random:vi,floor:Bn}=Math,Xe="#10171d",sn="#37404a",Pt="#a6b0ac",yi="#fff4d4",Wr="#ff4917",m1=Kr.map(i=>"#"+i.color.toString(16).padStart(6,"0")),er=i=>{let e=En(i*834.127)*6173.54;return e-Bn(e)},g1=["07","21","46","13","88"];function x1(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=C=>"#"+(C.shockColor??Ds[cl[n][C.model]]).toString(16).padStart(6,"0");function o(C,F){let P=F?1.06:1.23;l.drawImage(t,480*(n-1),280*(C.model+(F?5:0)),480,280,-2.4*P,-2.65*P,4.8*P,2.8*P)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let c,u,f,d,p,x,y,m=0,h=!1,b,w,g,v=(C,F,P,N,W)=>{l.fillStyle=C,l.fillRect(F,P,N,W)};function _(C,...F){l.beginPath(),l.moveTo(F[0],F[1]);for(let P=2;P<F.length;P+=2)l.lineTo(F[P],F[P+1]);l.closePath(),l.fillStyle=C,l.fill()}function E(C,F,...P){l.beginPath(),l.moveTo(P[0],P[1]);for(let N=2;N<P.length;N+=2)l.lineTo(P[N],P[N+1]);l.lineWidth=F,l.strokeStyle=C,l.stroke()}function A(C,F,P,N,W=N){l.fillStyle=C,l.beginPath(),l.ellipse(F,P,N,W,0,0,2*As),l.fill()}function S(C,F,P,N,W){l.save(),l.translate(F,P),l.scale(N/64,N/64),l.fillStyle=W,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(C,0,0),l.restore()}function M(C,F,...P){let N=l.createLinearGradient(0,C,0,F);return P.forEach((W,X)=>N.addColorStop(X/(P.length-1),W)),N}function R(){let C=document.createElement("canvas");C.width=C.height=96;let F=C.getContext("2d");for(let P=0;P<44;P++){let N=27+vi()*42,W=27+vi()*42,X=6+vi()*21,j=F.createRadialGradient(N,W,0,N,W,X);j.addColorStop(0,"#ffedc048"),j.addColorStop(.6,"#ffcf8a20"),j.addColorStop(1,"#ee994400"),F.fillStyle=j,F.fillRect(N-X,W-X,X*2,X*2)}return C}let D=R(),T=new Image;T.src="sky.webp";let I=new Image,z;I.onload=()=>{let C=document.createElement("canvas");C.width=C.height=512;let F=C.getContext("2d");F.drawImage(I,0,0,512,512);let P=F.getImageData(0,0,512,512);for(let N=0;N<P.data.length;N+=4){let W=127+(P.data[N+1]-174)*2;P.data[N]=P.data[N+1]=P.data[N+2]=W}F.putImageData(P,0,0),z=l.createPattern(C,"repeat")},I.src="sand.webp";function V(){if(v(M(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,u),T.naturalWidth){let C=Wn(c*1.62,u*2.9),F=C*T.naturalHeight/T.naturalWidth,P=h?.1+.04*En(b.s*.007):Ue(.08+m*.32,-.46,.46);l.drawImage(T,(c-C)*(.5+P),y-.844*F,C,F)}for(let C=0;C<3;C++){l.beginPath(),l.moveTo(0,u);for(let F=0;F<c+32;F+=32){let P=F/u+m*.83+(h?b.s*.007:b.x*.003);l.lineTo(F,y+u*(.024*C+.023+.023*En(P*6+C*5)+.013*En(P*17+1.3*C)))}l.lineTo(c,u),l.fillStyle=["#da985e","#c18149","#e6a35c"][C],l.fill()}v(M(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,c,.23*u)}function Q(C,F,P){if(h)return[c*.51+(P-b.s)*w,g+(b.y-F)*w,w];let N=P-p;if(N<=.28)return null;let W=f/N;return[c*.5+(C-d)*W-f*m,y+(x-F)*W,W]}function $(C){return!b||C.s<b.s-2||C.s>b.s+240?null:Q(C.x,C.y+2.91,C.s)?.slice(0,2)||null}function ve(C){let F=xt(C),P=Ht(C);for(let N of[-1,1]){let W=F+N*P,[X,j,B]=Q(W,Ce(W,C),C);X<-B||X>c+B||(v(Xe,X-.072*B,j-1.8*B,.144*B,1.8*B),v(yi,X-.085*B,j-1.56*B,.17*B,.38*B),v(Wr,X-.085*B,j-1.84*B,.17*B,.31*B),C%48===0&&(v(Xe,X-.04*B,j-4.9*B,.08*B,3.46*B),_(Wr,X,j-4.9*B,X+N*B,j-4.75*B,X+N*B,j-2.5*B,X,j-2.72*B),_(yi,X,j-4.26*B,X+N*B,j-4.11*B,X+N*B,j-3.46*B,X,j-3.61*B)))}}function K(C){let F=xt(C),P=Ht(C)+1,[N,W,X]=Q(F,Ce(F,C),C);l.save(),l.translate(N,W),l.scale(X,X),v(Xe,-P-.48,-9.8,P*2+.96,2.19),v(Wr,-P-.48,-7.76,P*2+.96,.18);for(let j of[-1,1]){v(Xe,j*P-.48,-9.8,.96,11);for(let B=0;B<5;B++)v(Wr,j*P-.48,-7+B*1.54,.96,.66);for(let B=0;B<7;B++)for(let q=0;q<4;q++)(B+q)%2&&v(yi,j*(P-.5*B)-.25,-9.8+q*.51,.51,.51)}S(C===46?"DUST  RIOT":C===dn?"FINISH":C/1e3+" KM",0,-8.12,1.71,yi),l.restore()}let ae=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],ie=!1;function ee(C){let F=xt(C),P=Ht(C),N=[],W=Ts(b.x-F);for(let X of ae){let j=Ts(X)<=16?X*P/16:X+Math.sign(X)*(P-16),B=F+(Ts(X)===450?Math.sign(X)*Wn(450,W+460):j);N.push(Q(B,Ce(B,C),C))}if(ie){let X=N[22],j=N[0],B=[];for(let q of[-1,1]){let Y=[N[11+q*5]];for(let fe=14;fe<=246;fe+=8){let de=F+q*fe;Y.push(Q(de,Ce(de,C),C))}Y.push(q<0?j:X),B.push(Y)}N.bands=B}return N}function be(C,F,P,N,W,X){let[j,B,q]=C[P],[Y,fe,de]=F[P];_(X,j+q*N,B,j+q*(N+W),B,Y+de*(N+W),fe+.65,Y+de*N,fe+.65)}function oe(C,F,P){let N=_i(C),W=xt(C),X=Ce(W,C+1)-Ce(W,C),j=Ue((C-b.s)/270,0,.79);for(let B of F.bands?[-1,0,1]:[-1]){let q=B<0?F:F.bands[B],Y=B<0?P:P.bands[B];for(let fe=B<0&&F.bands?6:0;fe<(B<0&&F.bands?16:q.length-1);fe++){let[de,te]=q[fe],[we,Z]=q[fe+1],[De,Me]=Y[fe],[Re,Ae]=Y[fe+1];if(Wn(de,we,De,Re)<0||Fi(de,we,De,Re)>c||Fi(te,Z,Me,Ae)>u)continue;let Te=B<0&&fe>=6&&fe<16,ze=we===de?0:(Z-te)/(we-de),$e=Ue(X*-.54+ze*.31+(Te?-.135:.003)+.032*En(fe*.83+C*.034)+.03*er(C),-.3,.17),Tt="rgb("+Bn(236+$e*121+N*3)+","+Bn(166+$e*144+N*51+j*24)+","+Bn(93+$e*106+N*84+j*40)+")";_(Tt,de-.75,te-.35,we+.75,Z-.35,Re+.75,Ae+1,De-.75,Me+1)}}if(z&&C-b.s<28&&F[11][1]<u&&P[11][1]>0){let B=(F[11][2]+P[11][2])*.5,q=Wn(.2,P[11][1]-F[11][1]);l.save(),l.beginPath();for(let[we,Z]of F)l.lineTo(we,Z);for(let we=P.length-1;we>=0;we--)l.lineTo(P[we][0],P[we][1]);l.clip(),l.globalCompositeOperation="overlay",l.globalAlpha=.52*(1-Ue((C-b.s)/28,0,1));let Y=c*.5-f*m-d%7*B,fe=P[11][1]+C%7*q,de=B*7/512,te=q*7/512;l.translate(Y,fe),l.scale(de,te),v(z,-Y/de,-fe/te,c/de,u/te),l.restore()}if(C-b.s<95){for(let B of[8,11,14])for(let q of[-1,1]){let Y=1.02*q+En(C*.023+B*.61)*.54;be(F,P,B,Y,.42,"#64371f37"),be(F,P,B,Y+.42,.081,"#ffe4a33f")}for(let B=0;B<(C-b.s<25?18:2);B++){let q=7+Bn(er(C*3+B)*9),[Y,fe,de]=F[q],te=er(C+11*B)*3-.6;v(B%2?"#793c2833":"#ffe1a659",Y+te*de,fe,.11*de+.1,.022*de+.35)}}if(C%5===0){let B=er(C+3)>.5?1:-1,q=W+B*(Ht(C)+1+er(C+2)*18),[Y,fe,de]=Q(q,Ce(q,C),C),te=de*(.22+er(C)*1.25);Y>-te&&Y<c+te&&(A("#9f542a8c",Y-te*.5,fe,te*1.29,te*.18),_("#794736",Y-te,fe,Y-.5*te,fe-te*.71,Y+te*.4,fe-te*.82,Y+te,fe-.11*te,Y+.47*te,fe+te*.09),_("#c77d4f",Y-.5*te,fe-te*.71,Y+.41*te,fe-te*.83,Y+te,fe-.1*te,Y-.03*te,fe-.29*te))}C%16===0&&ve(C),(C===46||C>0&&C<=dn&&C%1e3===0)&&K(C)}let J=[],G=[],re=0;function ne(C){for(let F of C.list){let P=J[F.i]??={};F.round>0&&P.round!==F.round&&(P.fired=C.t),P.round=F.round,P.age=F.round&&!F.reboot&&!F.out?Wn(0,C.t-P.fired):1/0}}function ue(C,F,P,N){if(!e||F<8)return;let W=nr(C.model),X=W==="rocket",j=W==="twin",B=J[C.i].age,q=Ko(C),Y=C.ammo?q===3?"#ffe955":q===2?"#ff9222":"#a2edff":Wr,fe=!X&&B<.068?Q(C.x+C.dx,C.y+1.91+C.dy,C.s+C.beam):null;for(let de of j&&!h?[-1,1]:[0]){let te=!de||de===(C.round%2?1:-1),we=te?Wn(0,1-B/.103):0,Z=h?1.04:P*.76+de*.99,De=h?[-1.68,-1.56,-1.47,-1.48][n]:N+(j?.1:0);if(l.save(),l.translate(Z,De),h){if(E(Xe,.09,-.19,.32,.03,-.06,.49,.22),E(Pt,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-we*.12,0),X){v(Xe,-.21,-.227,1.4,.455),v(M(-.21,.2,Pt,sn,Xe),-.18,-.21,1.42,.42);for(let Me of[-.19,.16,.83,1.16])v(Xe,Me,-.25,.11,.5);for(let Me=0;Me<3;Me++)E("#ff9c22",.05,.39+Me*.14,.081,.5+Me*.14,-.081);v(Pt,1.2,-.24,.09,.48)}else{let Me=j?.12:.19;v(Xe,-.22,-Me,.71,Me*2),v(Pt,-.19,-Me,.67,.036),v(Xe,.46,-Me*.42,.94,Me*.84),v(Pt,.59,-Me*.36,.8,.025);for(let Re=0;Re<5;Re++)v(sn,.52+.086*Re,-Me*.65,.05,Me*1.3);v(sn,1.29,-Me*.6,.19,Me*1.2);for(let Re=0;Re<4;Re++)v("#c7934e",-.15+Re*.069,-Me*.6,.042,Me)}v(Y,.19,-.054,.057,.07),l.translate(X?1.31:1.49,0)}else{let Me=j?-.57*de:0;for(let Re of[-1,1])E(Xe,.074,Re*.063,0,Me+Re*.086,.68),E(Pt,.021,Re*.063,0,Me+Re*.086,.68);if(l.translate(0,we*.082),X){v(Xe,-.32,-.28,.64,.42),A(Xe,0,-.31,.24,.2),A(Pt,0,-.31,.203,.17),A(Xe,0,-.31,.165,.136),A(sn,0,-.11,.35,.31),A(Pt,0,-.11,.29,.265),A(Xe,0,-.11,.26,.233),A("#452621",0,-.11,.21,.179);for(let Re=0;Re<8;Re++)A("#f6bd60",p1(Re*As/4)*.309,-.11+En(Re*As/4)*.273,.02);v(Y,-.1,.071,.2,.039)}else{let Re=j?.124:.22;if(v(Xe,-.084,-.38,.168,.39),v(sn,-.11,-.43,.22,.118),v(Pt,-.108,-.43,.216,.025),v(Xe,-Re,-.24,2*Re,.41),v(sn,-Re+.02,-.215,2*Re-.04,.33),v(Pt,-Re+.03,-.195,2*Re-.06,.03),v(Y,-Re*.54,-.098,Re*1.08,.046),!j)for(let Ae=0;Ae<4;Ae++)v("#ddb45d",Re+.01,-.15+Ae*.065,.101,.046)}l.translate(0,X?-.51:-.435)}if(te&&B<.068){if(fe){let Re=l.getTransform(),Ae=a.width/c;l.save(),l.setTransform(Ae,0,0,Ae,0,0),E("#ff7829c2",j?3:5,Re.e/Ae,Re.f/Ae,fe[0],fe[1]),E("#fff9be",j?1:2,Re.e/Ae,Re.f/Ae,fe[0],fe[1]),l.restore()}let Me=(X?.44:j?.19:.28)*(.66+we*.42);A("#ff862886",0,0,Me*1.32),A("#ffe05a",0,0,Me*.75),A(yi,0,0,Me*.46)}if(!X&&te&&B<.28){let Me=B,Re=de||1;l.translate(Re*(.22+3*Me)*(h?-1:1),.4-3*Me+9*Me*Me),l.rotate(Me*29),v("#f1b954",-.069,-.027,.138,.054),v(yi,-.06,-.021,.1,.012)}l.restore()}}function Pe(C,F){let P=Y=>Q(C.rx+(C.ex-C.rx)*Y,C.ry+(C.ey-C.ry)*Y,C.rs+(C.es-C.rs)*Y),N=P(F),W=P(Wn(0,F-.07));if(!N||!W)return;let[X,j,B]=N;if(X<-3*B||X>c+3*B||j<-3*B||j>u+3*B)return;l.save();for(let Y=10;Y>0;Y--){if(F<Y*.025)continue;let fe=P(F-Y*.025);if(!fe||fe[2]>u*.32)continue;let de=fe[2]*(.21+Y*.065);l.globalAlpha=(11-Y)*.066,l.drawImage(D,fe[0]-de,fe[1]-de,2*de,2*de)}l.globalAlpha=1,E("#ff622baf",Wn(2,B*.18),W[0],W[1],X,j),E("#fff496",Wn(1,B*.077),W[0],W[1],X,j),l.translate(X,j),l.rotate(Math.atan2(j-W[1],X-W[0]));let q=Wn(B,10);l.scale(q,q),_(Xe,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(Pt,-.21,-.08,.33,.057),A("#ff782195",-.2,0,.25),A(yi,-.2,0,.105),l.restore()}function ge(C,F){for(;re<C.spent.length;){let P=yn[C.spent[re++]];G.push({x:P.x,s:P.s,y:Ce(P.x,P.s),t:0})}for(let P of C.list){let N=J[P.i]??={};if(P.round&&P.rocketT>=0&&P.exploded!==P.round){let W=(C.t-P.rocketT)/.32;W>=0&&W<=1&&Pe(P,W)}if(P.exploded&&P.exploded!==N.exploded&&G.push({x:P.ex,y:P.ey,s:P.es,t:0}),N.exploded=P.exploded,P.wreck&&N.wreck!==P.wreck&&G.push({x:P.x,s:P.s,y:P.y,t:0,driver:!0}),P.det&&N.det!==P.det&&G.push({x:P.tx,s:P.ts,y:P.ty,t:0}),P.use&&N.use!==P.use&&P.used!==1&&G.push({x:P.ox,s:P.os,y:P.oy,t:0,kind:P.used}),P.used===1&&C.t-P.useT<.8){let W=Ue((C.t-P.useT)/.8,0,1),X=Q(P.ox+W*(P.tx-P.ox),P.oy+W*(P.ty-P.oy)+20*W*(1-W),P.os+W*(P.ts-P.os));X&&(A(Xe,X[0],X[1],X[2]*.24),A("#ff7821",X[0],X[1],X[2]*.17))}N.wreck=P.wreck,N.det=P.det,N.use=P.use}for(let P=G.length-1;P>=0;P--){let N=G[P],W=N.t+=F,X=N.kind===3?4:N.kind===2?.65:2.2;if(W>X){G.splice(P,1);continue}let j=Q(N.x,N.y,N.s);if(!j)continue;let[B,q,Y]=j;if(!(B<-6*Y||B>c+6*Y||Y>u*.5)){if(l.save(),l.translate(B,q),l.scale(Y,Y),l.globalAlpha=Ue((X-W)*1.7,0,1),N.kind===2)l.beginPath(),l.ellipse(0,0,22*W,4*W,0,0,As*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let fe=0;fe<16;fe++){let de=(1+er(23*fe))*Fi(1,.2+4*W),te=p1(fe*2.4)*de*1.2,we=-de*(1+.6*En(fe))-W*2,Z=l.createRadialGradient(te,we,0,te,we,de*1.8);!N.kind&&W<.5+.18*er(fe)?(Z.addColorStop(0,"#fffadc"),Z.addColorStop(.38,"#ffb911"),Z.addColorStop(.72,"#fc4300bd")):(Z.addColorStop(0,"#26242bd9"),Z.addColorStop(.51,"#504b49b3")),Z.addColorStop(1,"#52453700"),A(Z,te,we,de*1.8)}if(N.driver){l.translate(6*W,-1.3-Wn(0,W*(10-6*W))),l.rotate(W*6),E(Xe,.36,0,-.3,0,.37),A(Pt,0,-.57,.22);for(let fe of[-1,1])E(Xe,.145,0,-.21,fe*.52,-.36,fe*.73,.06),E(sn,.18,0,.27,fe*.32,.61,fe*.46,1.02)}}l.restore()}}}function U(C){let[F,P,N]=Q(C.x,C.y,C.s),W=m1[C.model],X=Ce(C.x,C.s),j=Q(C.x,X,C.s);if(F<-4*N||F>c+4*N||P<0||P>u+4*N)return;l.save(),l.translate(...j.slice(0,2)),l.scale(N,N),l.globalAlpha=Ue(.71-(C.y-X)*.11,.1,.7),A("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(F,P),l.scale(N,N);let B=Ue(C.roll,-.28,.28),q=C.model===2?.21:C.model===1||C.model===3?-.12:0,Y=Ue((C.vx/Wn(8,C.v)-m)*.58,-.33,.33),fe=.27*C.land*En(C.land*14)+.025*En(C.s*1.9)-Fi(.13,C.air*.7);for(let te of[-1,1]){l.save(),l.translate(te*1.24,-.53-B*te),l.rotate(-B*.55),v(Xe,-.34,-.45,.68,.96),v(sn,-.24,-.47,.49,.95);for(let we=0;we<10;we++){let Z=-.46+(C.s*.78+we*.1)%.98;_("#1a1a1e",-.35,Z,0,Z+.06,.35,Z,.35,Z+.064,0,Z+.117,-.35,Z+.064),E("#5f554a",.012,-.3,Z,0,Z+.06,.3,Z)}v("#c8995d6b",.26,-.41,.035,.82),l.restore(),E(Xe,.083,te*.35,-.45,te*1.29,-.51-B*te,te*.67,-1.05),E(Pt,.033,te*.35,-.47,te*1.29,-.53-B*te),E(Xe,.118,te*1.2,-.58-B*te,te*.76,-1.25+fe);for(let we=0;we<7;we++){let Z=we/7;E(we%3?s(C):Pt,.044,te*(1.14-.44*Z),-.58-B*te*(1-Z)-Z*(.65-fe),te*(1.25-.44*Z),-.65-B*te*(1-Z)-Z*(.65-fe))}}if(l.translate(0,fe),l.rotate(-B),n&&r){ue(C,N,Y,n===1?-2.49:n===2?-2.02:C.model===0?-2.67:-2.31),o(C,!1);for(let te of[-1,1]){let we=te*(n===1?.46:n===2?.164:.68);if(C.boost&&(_("#51e9ff",we-.09,-.81,we,.04+En(C.s)*.08,we+.09,-.81),_(yi,we-.05,-.81,we,-.32,we+.05,-.81)),C.ram>1.34&&C.dir===te){let Z=te*(1+2.6*En((1.8-C.ram)*6.82));v(sn,0,-.89,Z,.16),v(W,Z-.19,-1.1,.38,.62)}}l.restore();return}let de=-1.88-q;ue(C,N,Y,de-.07),v(Xe,-.88,-1.17,1.76,.74),_(W,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,Y-.69,de,Y+.69,de,.83,-1.27),_("#275063",Y-.67,de,Y+.4,de,-.78,-1.28);for(let te of[-1,1])if(E(Xe,.1,.86*te,-1.13,Y+te*.68,de),E(Xe,.065,-.66*te,-1.25,Y+te*.62,de),E(Pt,.019,.89*te,-1.21,Y+.71*te,de),v(Xe,te*.83-.2,-1.15,.4,.22),v("#ff2312",te*.83-.16,-1.11,.32,.105),v("#ffc477",te*.83-.14,-1.1,.25,.026),A(Pt,te*.6,-.71,.133),A(Xe,te*.6,-.71,.097),C.boost&&(_("#51e9ff",te*.69,-.7,te*.6,-.12+En(C.s)*.08,te*.49,-.7),_(yi,te*.65,-.7,te*.6,-.32,te*.55,-.7)),C.ram>1.34&&C.dir===te){let we=te*(1+2.6*En((1.8-C.ram)*6.82));v(sn,0,-.89,we,.16),v(W,we-.19,-1.1,.38,.62)}v(Xe,-.54,-1.23,1.08,.39);for(let te=-4;te<=4;te++)v(Pt,te*.107-.014,-1.17,.029,.27);if(v(sn,-.84,-.61,1.68,.102),v(Pt,-.84,-.62,1.68,.028),v(Xe,Y-.82,de-.12,1.64,.17),v(W,Y-.8,de-.099,1.6,.084),[1,3,4].includes(C.model)){for(let te of[-1,1])v(te===1?sn:Xe,te*.72,-1.64,.084,.33);v(Xe,-1.18,-1.76,2.36,.17),v(W,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),S(g1[C.model],0,-1.33,.33,yi),E(Pt,.018,-.86,-1.37,-.22,-1.37),E("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let te of[-1,1]){E(Xe,.032,te*.49,-.48,te*.79,-.78,te*1.11,-.78),E(Pt,.025,te*.53,-.48,te*.83,-.78),v("#e13a09",te*.84-.15,-1.04,.29,.032),v(sn,Y+te*.72-.06,de-.17,.12,.088);for(let we=0;we<4;we++)A(Pt,te*(.31+.08*we),-.53,.017)}if(E(Xe,.022,.82,-1.29,.97,-2.72),_(Wr,.97,-2.72,1.51+En(C.s*.54)*.07,-2.49,.94,-2.38),C.model===0||C.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let te=M(-.5,.46,"#4f4842","#18181c","#352f2b");A(te,0,0,.49);for(let we=0;we<24;we++)l.rotate(As/12),v(we%2?"#242429":"#393736",-.047,-.507,.093,.075);A(sn,0,0,.31),A(Xe,0,0,.253);for(let we=0;we<8;we++)l.rotate(As/4),E(Pt,.023,0,0,0,.227);A("#676157",0,0,.112),A(Xe,0,0,.059);for(let we of[-1,1])E("#a0804e",.04,-.42,we*.41,.42,-we*.41);l.restore()}C.hit>.29&&(l.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),l.restore()}function ce(C){let[F,P,N]=Q(C.x,C.y,C.s),W=m1[C.model];l.save(),l.translate(F,P),l.scale(N,N),l.rotate(-C.pitch);let X=.42*C.land*En(C.land*14);for(let j of[-1,1]){let B=1.45*j;E(Xe,.12,B,-.58,j*.62,-1.29+X);for(let q=0;q<7;q++)E(q%3?s(C):Pt,.06,B-j*(q*.11),-.66-q*(.1-X/7),B-j*(q*.11+.11),-.51-q*(.1-X/7))}l.save(),l.translate(0,X),n&&r?o(C,!0):(_(Xe,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),E(Xe,.07,-.59,-1.96,.24,-1.34),_(W,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_(Xe,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),E(Pt,.06,-.91,-.69,.83,-.69),v(W,-.86,-2.09,1.38,.092),v(yi,1.93,-1.2,.209,.122),v(Wr,-1.91,-1.28,.14,.12),E(Xe,.026,-1.41,-1.14,-1.55,-2.93),_(Wr,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),S(g1[C.model],-.21,-.94,.41,yi)),ue(C,N,0,0),l.restore();for(let j of[-1,1]){l.save(),l.translate(j*1.45,-.56+Fi(.1,C.air)),l.rotate(C.s*1.7),A(Xe,0,0,.58),A(sn,0,0,.47),A(Xe,0,0,.41),A(W,0,0,.32),A(Xe,0,0,.27);for(let B=0;B<18;B++)l.rotate(As/9),v("#363338",-.079,-.61,.164,.08),B%2===0&&E(Pt,.028,0,0,0,.26);A(W,0,0,.088),l.restore()}l.restore()}let he=[],xe=[];function ye(C,F){let P=C.land>.19&&C.land>(xe[C.i]||0)+.035;if(xe[C.i]=C.land,!F||C.v<2||C.air>.06)return;let N=Ts(C.s-b.s)<16,W=(1-_i(C.s)*.52)*(.23+C.v/43+Ts(C.steer)*.6),X=P?N?95:13:Bn(vi()+F*(N?122:25)*W);for(let j=0;j<X;j++){let B=vi()>.5?1:-1,q=N&&vi()<.69,Y=(P?8.8:4.2*W)*vi(),fe=C.x+B*1.23,de=C.s-1.38+vi()*.39;he.push({x:fe,s:de,y:Ce(fe,de)+.15,vx:C.vx*.37+B*(1+Y),vy:Y*(q?1:.38),vs:h?C.v*(P?.54:.34)-vi()*5:-vi()*3,t:0,r:q?.014+vi()*.045:.72+vi()*.66,grit:q})}}function Ie(C){let F=[];for(let P of he){if(P.t+=C,P.t>1.24||P.s<b.s-36||P.grit&&P.y<Ce(P.x,P.s))continue;P.x+=P.vx*C,P.y+=P.vy*C,P.s+=P.vs*C,P.vy-=C*(P.grit?9.81:1.25);let N=Q(P.x,P.y,P.s);if(!N||P.s>b.s+164)continue;F.push(P);let[W,X,j]=N,B=j*(P.r+(P.grit?0:P.t*2.51));X-B>u||W+B<0||W-B>c||(P.grit?(l.globalAlpha=.8*(1-P.t/1.24),A("#8a441e",W,X,Fi(2.2,B*.47),Fi(1.5,B*.3))):(l.globalAlpha=(1-P.t/1.24)**2*(h?.57:.42),l.drawImage(D,W-B,X-B,2*B,2*B)))}he=F,l.globalAlpha=1}function Ee(C){let F=Wn(0,C.y-Ce(C.x,C.s));w=Fi(c/10.6,u/(7.25+.8*F)),g=u*(.68-.36*Ue(F/8,0,1)),y=u*.49-F*w*.29,V();let P=c/w;for(let N=Bn(C.s-P);N<=C.s+P;N++){let W=Q(C.x,Ce(C.x,N),N),X=Q(C.x,Ce(C.x,N+1),N+1),j=(W[1]-X[1])/w,B=Ue(j*1.9,-.75,.75);_("rgb("+Bn(232+22*B)+","+Bn(156+38*B)+","+Bn(75+31*B)+")",W[0]-.6,W[1],X[0]+.6,X[1],X[0]+.6,u,W[0]-.6,u),E("#ffdb8d",2,W[0],W[1],X[0],X[1]);for(let q=1;q<16;q++){let Y=er(N+q*2.16);v(q%2?"#893d272c":"#ffcd7888",W[0]+Y*w,W[1]+(X[1]-W[1])*Y+er(N*q*.06)*u*.44,w*.062,1.6)}}if(z){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let N=w*8/512,W=C.s%8*w;l.translate(-W,g),l.scale(N,N*.43),v(z,W/N,0,c/N,(u-g)/(N*.43)),l.restore()}A("#59311d6e",c*.51,g+F*w,w*2.4,w*.092),ce(C)}function Se(C){let F=Q(C.x,Ce(C.x,C.s),C.s);if(!F)return;let[P,N,W]=F;if(P<-W*3||P>c+W*3||N<-W*4)return;let X={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[C.kind],j=Ue((C.s-b.s)*.014,1,2.5);if(l.save(),l.translate(P,N),l.scale(W,W),A("#491c1088",0,.04,1.45,.22),X){v(X+"33",-.49,-6,.98,5),v(Xe,-.8,-1.35,1.6,1.35);for(let B of[-1,1])v(sn,B*.66-.07,-1.33,.14,1.28),v(X,B*.49-.035,-1.27,.07,1.16);v(X,-.81,-1.3,1.62,.14),A(Xe,0,-2.4*j,.75*j),A(X,0,-2.4*j,.68*j),S({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[C.kind],0,-2.09*j,.87*j,Xe)}else{if(C.kind==="tires")for(let B=0;B<3;B++)v(B===1?"#38373a":Xe,-.85,-.36*(B+1),1.7,.33),A(sn,0,-.36*(B+1),.85,.079);else if(C.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),A(sn,0,-1.24,.56,.1);for(let B of[.3,.93])v(Pt,-.58,-B,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(sn,-.66,-1.22,1,.42);for(let B=-3;B<=3;B++)v(Pt,B*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*j,.73*j,-1.53*j,-.73*j,-1.53*j),S("!",0,-1.71*j,.91*j,Xe)}l.restore()}function Ge(C){for(let F of[-1,1]){let P=xt(C.s)+F*Ht(C.s),N=Q(P,Ce(P,C.s),C.s);if(!N)continue;let[W,X,j]=N;v(Xe,W-.12*j,X-4*j,.24*j,4*j),v("#ffbb26",W-.65*j,X-4*j,1.3*j,2.3*j);for(let B of[3.8,3])E(Xe,j*.24,W-.54*j,X-(B-.52)*j,W,X-B*j),E(Xe,j*.24,W,X-B*j,W+.54*j,X-(B-.52)*j)}}function qe(C,F,P){let N=P===3?18:P===1?13.8:P===4?7.8:10.25,W=P===3?2.68:P===1?6.18:P===4?3.13:4.15;f=P===3?Fi(c*1.66,u*2.18):Fi(c*.89,u*.93)*(1-F.v*.00155-F.boost*.041),d=F.x-N*m,p=F.s-N;let X=Ue(F.pitch,-.25,.24)*.56;x=Wn(F.y+W-X*N,Ce(d,p)+1.6),y=u*(P===3?.75:.787)-(x-F.y)*f/N,V();let j=C.list.filter(Y=>!Y.out&&!Y.reboot&&Y.s>p+2.4&&Y.s<b.s+278&&(!Y.done||Y===F)).sort((Y,fe)=>Y.s-fe.s);if(!C.test){for(let Y=F.cursor;Y<yn.length&&yn[Y].s-F.s<210;Y++)C.spent.includes(Y)||j.push(yn[Y]);for(let[Y,,fe]of oi){let de=Y-fe*.57;de>F.s-5&&de<F.s+212&&j.push({kind:"jump",s:de})}j.sort((Y,fe)=>Y.s-fe.s)}ie=Ts(F.x-xt(F.s))>12;let B=Bn(F.s+280),q=ee(B);for(let Y=B-1;Y>p+.29;Y--){let fe=Y-F.s,de=fe>130?8:fe>60?4:fe>24?2:1;if(Y%de&&Y!==46)continue;let te=ee(Y);for(oe(Y,q,te),q=te;j.length&&j[j.length-1].s>=Y;){let we=j.pop();we.kind==="jump"?Ge(we):we.kind?Se(we):U(we)}}}function k(C,F,P,N){n=C.series||0,c=innerWidth,u=innerHeight;let W=Fi(devicePixelRatio,1.6,2048/c);(a.width!==Bn(c*W)||a.height!==Bn(u*W))&&(a.width=Bn(c*W),a.height=Bn(u*W)),l.setTransform(W,0,0,W,0,0),b=F,h=N===2,m+=(Math.tan(F.yaw*.89)-m)*(1-Math.exp(-P*7.2)),f=u*.91,l.save(),e&&ne(C),h?Ee(F):qe(C,F,N);for(let j of C.list)!j.out&&!j.reboot&&(!h||j===F)&&Ts(j.s-F.s)<125&&ye(j,P);Ie(P),e&&ge(C,P);let X=l.createRadialGradient(c*.5,u*.48,u*.25,c*.5,u*.48,Math.hypot(c,u)*.55);X.addColorStop(0,"#06101d00"),X.addColorStop(1,"#07101c55"),v(X,0,0,c,u),l.restore()}function L(){J.length=G.length=re=0,m=0,he=[],xe=[],b=null}return{draw:k,project:$,reset:L}}var Jh={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function v1(i,e){let t=x1(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let x of Object.keys(Jh)){let y=s[x]=new Image;y.src=x+".webp?v=15"}let o=[],a=0;function l(x){if(!o.length)for(let M=0;M<6;M++){let R=new Image;R.src="crawl-"+M+".webp",o.push(R)}let y=r.idx,m=r.time%1.4,h=m<.14||m>.24&&m<.35,b=0;r.deployed&&(r.done&&r.cheer>.05?b=61+Math.floor(r.time*11)%5:r.done?b=65:r.moving?b=[1,23,41][y]+Math.floor(r.travel*(y?10:14)):b=15+18*y+(r.hit>.02?1+Math.round(r.hit*6):h?0:1)),o[Math.floor(b/12)]?.naturalWidth||(b=a);let w=o[Math.floor(b/12)];if(!w?.naturalWidth)return;a=b;let g=innerWidth,v=innerHeight,_=Math.min(Math.max(v,g*9/16),g*1.22),E=_*16/9,A=(g-E)*.5,S=v-_+Math.sin(x.s*.47)*v*.003;n.save(),n.setTransform(n.canvas.width/g,0,0,n.canvas.height/v,0,0),n.drawImage(w,b%3*864,Math.floor(b%12/3)*486,864,486,A,S,E,_),n.restore()}let c=d1(i,r),u=e.sim.list.slice(1),f=null,d=1;function p(x,y,m){let h=r.mode==="eyes",b=r.mode==="drive";if(t.draw({...x,test:!0,list:b?x.list:u},y,m,b?0:4),c()){f=null;return}if(r.crew){r.marks=[],f=null,l(y);return}if(b){r.marks=[],f=null;return}let w=(h?"visor":"unit")+r.idx,g=s[w],v=innerWidth,_=innerHeight,E=Math.max(_,v*9/16),A=E*16/9,S=(v-A)*.5-(h?r.turn*v*.1:0),M=(_-E)*.5+Math.sin(y.s*.47)*_*.003+(h?r.look*_*.9:0);if(r.marks=Jh[w].map(([D,T,I])=>[(S+A*D*.01)*100/v,(M+E*T*.01)*100/_,I]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/v,0,0,n.canvas.height/_,0,0),!g.naturalWidth){n.fillStyle="#101820",n.fillRect(v*.34,_*.4,v*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",v/2,_*.4+29),n.restore();return}let R=Math.round(r.hit*5);f!==w&&(d=0,f=w),d=Math.min(1,d+m*9),n.drawImage(g,R%2*800,Math.floor(R/2)*450,800,450,S,M+_*(1-d)*.028,A,E);for(let[D,[T,I]]of r.marks.entries())r.fix[D]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(T*v/100,I*_/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",T*v/100,I*_/100+6));n.restore()}return{draw:p,replay:t.reset,reset:t.reset}}function y1(){let i,e,t,n,r,s=!1,o=0,a=1;function l(m){s=!!m,e&&e.gain.setTargetAtTime(s?0:.69,i.currentTime,.012)}function c(){let m=globalThis.AudioContext||globalThis.webkitAudioContext;if(m){if(!i)try{i=new m({latencyHint:"interactive"});let h=i.createDynamicsCompressor();h.threshold.value=-13,h.knee.value=7,h.ratio.value=7,h.attack.value=.002,h.release.value=.095,e=i.createGain(),e.gain.value=0,e.connect(h).connect(i.destination);let b=(g,v)=>{let _=i.createBuffer(1,Math.round(g*i.sampleRate),i.sampleRate),E=_.getChannelData(0);for(let A=0;A<E.length;A++)E[A]=v(A/E.length);return _};r=b(2,()=>2*Math.random()-1);let w=(g,v)=>{let _=i.createBufferSource(),E=i.createBiquadFilter(),A=i.createGain();return A.gain.value=0,E.frequency.value=v,_.buffer=g,_.loop=!0,_.connect(E).connect(A).connect(e),_.start(),{gain:A.gain,rate:_.playbackRate,cut:E.frequency}};t=w(b(.32,g=>{let v=2*Math.PI*32*g+.105*Math.sin(g*16*Math.PI);return Math.tanh(Math.sin(v)+.6*Math.sin(.5*v)+.32*Math.sin(2*v)+.21*Math.sin(3.5*v))}),480),n=w(r,830),l(s)}catch{i?.close().catch(()=>{}),i=e=null;return}i.state!=="running"&&i.resume().catch(()=>{})}}function u(m,h,b,w,g,v=0,_=0){if(!i||s||i.state!=="running")return;let E=i.currentTime+_,A=m==="bandpass",S=A?i.createBufferSource():i.createOscillator(),M=A?i.createBiquadFilter():S;A&&(S.buffer=r,S.connect(M)),M.type=m,M.frequency.setValueAtTime(h,E),M.frequency.exponentialRampToValueAtTime(b,E+g);let R=i.createGain(),D=i.createStereoPanner();D.pan.value=v,R.gain.setValueAtTime(0,E),R.gain.linearRampToValueAtTime(w,E+.002),R.gain.exponentialRampToValueAtTime(1e-4,E+g),M.connect(R).connect(D).connect(e),A?S.start(E,Math.random()):S.start(E),S.stop(E+g+.005)}function f(m,h,b,w,g=0,v=0,_=.084){if(!i||s||i.state!=="running")return;let E=i.currentTime+v,A=.965+Math.random()*.07,S=i.createGain(),M=i.createStereoPanner();S.connect(M).connect(e),M.pan.value=g,S.gain.setValueAtTime(1e-4,E),S.gain.linearRampToValueAtTime(_,E+.014),S.gain.exponentialRampToValueAtTime(_*.44,E+w*.68),S.gain.exponentialRampToValueAtTime(1e-4,E+w);for(let R of[1,2.06]){let D=i.createOscillator(),T=i.createGain();T.gain.value=R===1?1:.19,D.type=R===1?"sine":"triangle";let I=D.frequency;I.setValueAtTime(m*R*A,E),I.exponentialRampToValueAtTime(h*R*A,E+.38*w),I.exponentialRampToValueAtTime(b*R*A,E+w),D.connect(T).connect(S),D.start(E),D.stop(E+w+.01)}}function d(m){m==="out"?(u("bandpass",2200,420,.45,.13),f(490,1520,1190,.19,-.14,.042),f(1270,813,1880,.24,.15,.23)):m==="home"?f(1520,760,280,.35,.2):f(570,1040,640,.12,-.22,0,.054)}function p(m=0,h=0){if(!i||i.state!=="running")return;let b=i.currentTime,w=Math.min(1,Math.abs(m)/54),g=.54+1.29*w+.014*Math.sin(21*b)+.009*Math.sin(13*b);if(t.rate.setTargetAtTime(g,b,.06),t.cut.setTargetAtTime(205+w*610,b,.08),t.gain.setTargetAtTime(.069+.066*w,b,.05),n.cut.setTargetAtTime(460+w*1250,b,.12),n.gain.setTargetAtTime(.019+.245*w,b,.1),h>.025&&b>=o){o=b+.28-.12*h,a*=-1;let v=.32*a,_=.38+.62*h;a>0&&f(620,920+Math.random()*440,490,.142,v,.014,.031*_),u("triangle",380+42*a,1130,.034*_,.175,v),u("bandpass",1220,3300,.094*_,.136,v),u("sine",413,191,.078*_,.088,v,.098),u("bandpass",3800,1840,.17*_,.074,v,.098)}}function x(){let m=.95+.1*Math.random();u("sine",157*m,47,.56,.174),u("bandpass",954,260,.48,.135),u("bandpass",2580,1080,.18,.068,.15);for(let[h,b,w,g]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])u("sine",h*m,h*m*.987,b,w,g);u("bandpass",3900,1560,.094,.079,-.22,.045),f(340,665,420,.1,.16,.073,.037)}function y(){f(890,1320,880,.112,-.17,.08),f(1080,1980,1680,.218,.15,.19)}return{start:c,update:p,hammer:x,success:y,mute:l,call:d}}var Ou=H,{sin:On,cos:Sr,PI:Bu}=Math,_1=new Ou(0,1,0);function b1(){let i=new It;i.name="42";function e(U,ce=.55,he=.34){return new ft({color:U,metalness:ce,roughness:he})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new yt({color:5303551}),f=new yt({color:16121855}),d=new yt({color:16731672}),p=new Map;function x(U,ce=0,he=0,xe=0){let ye=new It;return ye.position.set(ce,he,xe),U.add(ye),ye}function y(U,ce,he,xe,ye,Ie){let Ee=new et(ce,he);return Ee.position.set(xe,ye,Ie),U.add(Ee),Ee.castShadow=!he.isMeshBasicMaterial,Ee.receiveShadow=!0,Ee}function m(U,ce){return p.has(U)||p.set(U,ce()),p.get(U)}function h(U,ce,he,xe,ye,Ie,Ee,Se,Ge=0){let qe=Ge?m([Ie,Ee,Se,Ge].join(),()=>new Nr(Ie,Ee,Se,2,Ge)):m("cube",()=>new an),k=y(U,qe,ce,he,xe,ye);return Ge||k.scale.set(Ie,Ee,Se),k}function b(U,ce,he,xe,ye,Ie,Ee,Se="y",Ge=16){let qe=y(U,m("tube"+Ge,()=>new Hi(1,1,1,Ge)),ce,he,xe,ye);return qe.scale.set(Ie,Ee,Ie),Se==="x"&&(qe.rotation.z=Bu/2),Se==="z"&&(qe.rotation.x=Bu/2),qe}function w(U,ce,he,xe,ye,Ie){let Ee=y(U,m("sphere",()=>new $t(1,18,12)),ce,he,xe,ye);return Ee.scale.setScalar(Ie),Ee}function g(U,ce,he){U.position.copy(ce),U.scale.y=U.position.distanceTo(he),U.quaternion.setFromUnitVectors(_1,v.subVectors(he,ce).normalize())}let v=new Ou;function _(U,ce,he=t){let xe=x(U);return b(xe,s,0,.5,0,ce*.65,1),b(xe,r,0,.42,0,ce,.67),b(xe,he,0,.36,0,ce*1.08,.42),b(xe,l,0,.68,0,ce*1.09,.065),xe}let E=x(i),A=x(E),S=x(A,0,.148,-.028);b(A,r,0,-.101,0,.077,.081),b(A,s,0,-.114,0,.083,.015),h(A,o,0,0,0,.202,.185,.161,.042),h(A,t,0,.009,-.027,.211,.153,.148,.035),h(A,r,0,-.061,-.099,.092,.021,.016,.005);for(let U=0;U<4;U++)h(A,U===3?n:u,-.029+.019*U,-.061,-.109,.011,.015,.003);h(A,r,0,.015,.081,.16,.14,.056,.012);for(let U=-2;U<=2;U++)h(A,s,0,.019+U*.018,.109,.113,.007,.013);for(let U of[-1,1])b(A,l,U*.076,.01,.084,.019,.143),b(A,o,U*.076,.054,.084,.022,.019),b(A,s,U*.112,.025,0,.039,.048,"x"),b(A,r,U*.14,.025,0,.035,.012,"x");b(A,r,0,.102,-.025,.058,.071),b(A,l,0,.105,-.025,.062,.016),h(S,r,0,.035,0,.291,.145,.143,.036),h(S,t,0,.059,.013,.31,.141,.142,.038),h(S,n,0,.108,-.041,.311,.026,.114,.012),h(S,r,0,.074,.083,.195,.052,.012,.005);for(let U=-3;U<=3;U++)h(S,U===-3?d:U===3?u:o,U*.023,.073,.09,.012,.026,.004);let M=[];for(let U of[-1,1]){let ce=x(S,U*.073,.032,-.066);b(ce,r,0,0,0,.072,.065,"z",32),b(ce,s,0,0,-.028,.065,.018,"z",32),b(ce,o,0,0,-.039,.059,.009,"z",32),b(ce,c,0,0,-.044,.053,.009,"z",32);let he=x(ce,0,0,-.049);M.push(he),b(he,u,0,0,0,.034,.006,"z",32),b(he,r,0,0,-.004,.026,.005,"z",32),b(he,c,0,0,-.007,.018,.005,"z"),w(he,f,-.011,.014,-.011,.008),w(he,f,.007,-.004,-.011,.003),h(ce,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=U*.089,b(S,o,U*.155,.038,.009,.042,.025,"x"),b(S,s,U*.17,.038,.009,.028,.013,"x"),b(S,r,U*.18,.038,.009,.012,.013,"x",6)}let R=x(A,-.095,.069,.108);b(R,s,0,.034,0,.018,.042);for(let U=0;U<6;U++)b(R,r,0,.061+U*.009,0,.013,.006);b(R,s,0,.202,0,.004,.222),b(R,r,0,.313,0,.012,.031);let D=new yt({color:16729606}),T=w(R,D,0,.34,0,.019),I=w(R,new yt({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),z=["101101111001001","111001111100111"];function V(U,ce,he,xe,ye){for(let Ie=0;Ie<2;Ie++)for(let Ee=0;Ee<15;Ee++)z[Ie][Ee]==="1"&&h(U,f,ce-(Ie*4+Ee%3-3)*ye,he+(2-Math.floor(Ee/3))*ye,xe,ye*1.02,ye*1.02,.002)}h(A,n,0,.021,-.102,.113,.091,.012,.004),V(A,0,.021,-.11,.012),h(S,n,0,.114,-.1,.081,.049,.009,.004),V(S,0,.114,-.106,.008);let Q=[];for(let U of[-1,1])for(let ce of[-1,1]){let he=x(E);h(he,a,0,.011,0,.083,.022,.103,.008),h(he,t,0,.027,0,.08,.028,.091,.009);for(let ye of[-1,1])h(he,s,.023*ye,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(he,r,0,.049,0,.023);let xe=x(E);b(xe,o,0,0,0,.033,.054,"x"),b(xe,s,U*.028,0,0,.022,.013,"x"),b(xe,r,U*.037,0,0,.011,.006,"x",6),Q.push({s:U,front:ce,foot:he,knee:xe,upper:_(E,.019,o),lower:_(E,.021)})}let $=x(i),ve=e(1645342,.025,.76),K=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y($,new Ei(K.map(([U,ce])=>new Fe(U,ce)),48),ve,0,0,0);let ae=e(16777215,.02,.53),ie=256,ee=512,be=new Uint8Array(ie*ee*4);for(let U=0;U<ee;U++)for(let ce=0;ce<ie;ce++){let he=ce/ie*Bu*2,xe=(U*ie+ce)*4,ye=he*17+.74*On(U*.021+2*he)+.12*Sr(U*.013+6*he),Ie=9*On(ye)+5*On(ye*3+.38)+2*On(ye*6)+4*Sr(he*32+U*.014)+5*Sr(he*87+U*.07);be.set([196+Ie,135+Ie,72+Ie,255],xe)}ae.map=new Pn(be,ie,ee),ae.map.colorSpace=vt,ae.map.magFilter=Wt,ae.map.minFilter=Wf,ae.map.generateMipmaps=!0,ae.map.needsUpdate=!0;let oe=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y($,new Ei(oe.map(([U,ce])=>new Fe(U,ce)),32),ae,0,0,0).rotation.x=Bu/2;let J=[];for(let U of[-1,1]){let ce=x(i),he=x(i);b(he,o,0,0,0,.032,.054,"x"),b(he,l,U*.03,0,0,.024,.012,"x"),h(ce,r,0,0,0,.069,.054,.061,.014);for(let xe=-1;xe<=1;xe++)h(ce,s,-U*.014,.011,xe*.023,.056,.031,.019,.005),h(ce,o,-U*.041,-.004,xe*.023,.018,.027,.019,.005);h(ce,t,U*.029,0,0,.025,.05,.06,.009),h(ce,n,0,.034,0,.069,.02,.073,.009);for(let xe=-1;xe<=1;xe++)h(ce,t,-U*.024,.03,xe*.023,.033,.014,.019,.004),b(ce,r,U*.031,.016,.021*xe,.006,.016,"x",8);h(ce,u,U*.018,.045,0,.006,.003,.05),b(he,n,U*.025,0,0,.034,.013,"x"),b(he,s,U*.036,0,0,.017,.008,"x",8),J.push({hand:ce,elbow:he,s:U,upper:_(i,.022,o),fore:_(i,.024)})}let G=[];for(let U=0;U<18;U++){let ce=h(i,U%3?n:f,0,0,0,.003,.025,.003);ce.material=U%3?d:f,ce.castShadow=!1,G.push(ce)}let re=new ls(16752949,0,.73,2);re.position.set(.037,.075,-.36),i.add(re);let ne=new Ou,ue=new Ou;function Pe(U,ce,he,xe,ye=0){let Ie=U*15,Ee=On(Ie),Se=Ee*xe;E.visible=!he,A.position.set(.014*Se,.342-.044*ce+.012*xe*Sr(Ie*2)+.003*On(U*4),-.05*ce),A.rotation.set(-.13*ce-.08*xe,.12*Se,.058*Se),S.rotation.set(-.18-.24*ce+.038*On(U*5),.16*On(U*3.4),-.07*Se+.047*On(U*3));let Ge=U%1.4,qe=Ge<.14||Ge>.24&&Ge<.35||ye>0;D.color.setHex(qe?16736272:7673607),I.visible=qe,T.scale.setScalar(qe?.021:.017),ye&&(A.position.y+=.038*ye,A.rotation.z+=.21*On(U*13)*ye,S.rotation.y+=.27*Sr(U*13)*ye),R.rotation.set(.22+.21*xe+.16*On(U*17),0,.15*On(U*12));for(let L of M)L.position.x=.009*On(U*3.4),L.position.y=-.005-.006*ce,L.scale.y=1-.92*Math.pow(Math.max(0,Sr(U*2.6)),170);for(let{s:L,front:C,foot:F,knee:P,upper:N,lower:W}of Q){let X=L*C*xe,j=.057*ge(Ee*X);F.position.set(.153*L,j,.117*C+.061*Sr(Ie)*X),P.position.set(.195*L,.169+.51*j-.023*ce,.092*C+.042*Sr(Ie)*X),ne.set(.048*L,-.105,.05*C).applyQuaternion(A.quaternion).add(A.position),g(N,ne,P.position),ue.copy(F.position),ue.y+=.049,g(W,P.position,ue)}$.position.set(.038+.087*(1-ce),.109+.286*(1-ce)+.008*Se+.17*ye,-.364+.089*(1-ce)),$.rotation.set(.96-1.04*ce+.59*ye,.41,0,"YXZ");for(let{s:L,elbow:C,hand:F,upper:P,fore:N}of J)ne.set(L*.126,.025,0).applyQuaternion(A.quaternion).add(A.position),L===1?(F.position.set(.013,0,.215).applyQuaternion($.quaternion).add($.position),F.quaternion.copy($.quaternion),C.position.set(.231,.239-.091*ce,-.039+.024*Se)):(F.position.set(-.148,.058+.054*(1-ce)+.023*Se,-.241+.048*Se),F.rotation.set(-.24+.09*Se,.4,.76),C.position.set(-.235,.216-.057*ce,-.071+.025*Se)),g(P,ne,C.position),g(N,C.position,F.position);let k=Math.max(0,ce*10-9);re.intensity=.19*k;for(let L=0;L<G.length;L++){let C=G[L],F=(U*7+.378*L)%1,P=L*2.4;C.visible=k>.005,C.visible&&(v.set(Sr(P),.5+On(L*21)*.4,On(P)),C.position.copy(v).multiplyScalar(F*.19).add(ne.set(.038,.018-.049*F*F,-.365)),C.quaternion.setFromUnitVectors(_1,v.normalize()),C.scale.set(.003,.028,.003).multiplyScalar(k*(1-F)))}}function ge(U){return Math.max(0,U)}return Pe(0,0,!1,0),{group:i,update:Pe}}var{sin:ni,cos:ed,atan:Kh,hypot:C_,exp:zu,max:$h,min:jh}=Math,Xn=i=>i<=0?0:i>=1?1:i*i*(3-2*i),Qh=H;function R_(i){let e=new It,[t,n]=Zn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,d,p,x,y,m){let h=new et(new an(f,d,p),new ft({color:u,metalness:.62,roughness:.38}));return h.position.set(x,y,m),h.castShadow=h.receiveShadow=!0,e.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new yt({color:16740373,transparent:!0,depthWrite:!1}),l=new et(new Ra(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,d){l.visible=d&&f<3,l.scale.setScalar(1+.056*ni(u*7)),a.color.setHex(f===3?5701083:d?16757270:16726018),a.opacity=d?.88+.12*ed(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((p,x)=>{p.rotation.y=ni(x*4)*(3-f)*.067,p.position.y=.047+.007*(3-f)})}}}function M1(i){let e=gd([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=b1(),r=Zn.map((K,ae)=>R_(ae)),s=new It;s.add(n.group,...r.map(K=>K.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,d=0,p=0,x=0,y=-1,m=0,h=0,b=0,w=!1,g=-1,v=0,_=0,E=0,A=0,S=0,M=vd(o,t,i),R=[0,2,1];function D(K=!0){_=0,a=e.t=0,l=c=-10,y=-1,u=f=h=m=S=b=0,w=!1,M.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:K,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),E=-.11,A=-.675,t.s=38,t.hp=19,t.v=25,T(0)}function T(K){K<0||K>2||(_=0,y=-1,o.idx=K,p=E,x=A,d=a,f=.32+C_(Zn[K][0]-.11-E,Zn[K][1]+.36-A)*.71,m=a+f,o.turn=o.look=0)}function I(K){if(K==="demo"){D(!0);return}if(K==="restart"){D(!1);return}if(K==="standby"){D(!1),o.crew=!0,o.loop=1,u=0;return}if(K==="deploy"){if((o.demo||o.done)&&I("standby"),o.crew&&o.deployed){o.deployed=!1,_=0,y=-1,u=0,i.call?.("home");return}o.pilot&&(M.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,g=-1,o.look=o.turn=0,u=1,E=-.13,A=-.34,n.group.rotation.y=0,T(o.fix.findIndex(ie=>ie<3)),f=1.52,m=a+f,v=a,i.call?.("out");return}if(o.crew&&K!=="pilot"&&K!=="drive")return;if(K==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,M.init(),o.x=E,o.z=A,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&D(!1),o.pilot||M.init(),_=0,y=-1,u=1,M.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){K==="drive"?(M.stop(),o.mode="drive",n.group.visible=!1):K==="camera"?o.mode="eyes":K==="center"?M.center():K==="strike"&&o.mode==="eyes"&&M.strike();return}if(K==="strike"||K==="repair"){if(o.demo&&o.done&&D(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let ie=o.fix.findIndex(ee=>ee<3);if(ie<0)return;T(ie)}_=jh(3-o.fix[o.idx],K==="repair"?3:_+1);return}if(K==="drive"){o.crew&&(o.pilot=!0,M.init(),M.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,_=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let ae=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}ae&&K!=="camera"&&(o.mode="eyes"),K==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(K==="left"||K==="right")&&T((o.idx+(K==="left"?2:1))%3),typeof K=="number"&&o.idx!==K&&T(K)}D();function z(K,ae={}){a+=K,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?D(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=Xn((a-4.15)/.6)*(1-Xn((a-5.25)/.6)),(S===0&&a>5.72||S===1&&a>8.64)&&(S++,T(R[S]))):b=0;let ie=o.mode==="drive",ee=0;if(o.pilot)ie||(ee=M.walk(K,ae,a,n));else{let G=o.crew&&o.deployed;G&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(T(o.fix.findIndex(xe=>xe<3)),f=1.06,m=a+f,i.call?.("move")),o.look+=((o.crew?0:ae.look||b||0)-o.look)*(1-zu(-K*9)),o.turn+=((o.crew?0:ae.turn||0)-o.turn)*(1-zu(-K*8)),u=Ue(u+(ie?-K:K)*1.38,0,1);let re=Zn[o.idx],ne=Xn((a-d)/f);E=p+(re[0]-.038-p)*ne,A=x+(re[1]+.36-x)*ne;let ue=(!o.crew||G)&&!ie&&ne===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,Pe=G?a>m+.24:o.demo?a>1.79&&a>m+.24:ae.hit||_>0;ue||(y=-1),ue&&Pe&&a-l>(G?.62:.354)&&o.fix[o.idx]<3&&y<0&&(y=a),y>=0&&a-y>=.127&&(y=-1,c=l=a,i.hammer(),_=$h(0,_-1),o.fix[o.idx]++,t.hp=jh(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0,g=a));let ge=y>=0?.88*Xn((a-y)/.127):1-Xn((a-c)/.276);o.busy=_>0||y>=0,o.hit=ge,o.done=w,o.moving=ne<1||u<1,o.label=re[2],ee=o.moving?1:0;let U=Xn(u),ce=-.31+(A+.31)*U,he=.102*(1-Xn((Math.abs(E)-.26)/.13))*(1-Xn((-ce-1.03)/.22));if(n.group.position.set(E*U,1.133+.063*(ce+1.5)+he+.012*ee*ni(24*a),ce),o.travel=ne,o.cheer=G&&o.done?Xn((a-g-.28)*3)*(1-Xn((a-g-1.72)*2)):0,o.crew){let xe=1-Xn((a-v)/1.38);n.group.position.y+=.135*xe+.018*ni(a*15)*ee,n.group.rotation.y=.1*ni(14*a)*ee-.44*o.cheer,n.group.rotation.x=-.2*ee,G||(ee=0)}else n.group.rotation.x=0;n.group.visible=u>.015&&(!o.crew||G),n.group.scale.setScalar($h(.01,U)),n.update(a,ge,o.mode==="eyes"&&u>.8,ee,o.cheer)}r.forEach((G,re)=>G.update(a,o.fix[re],re===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,ie&&!o.demo?(h=Ue(h+(ae.steer||0)*K*7,-6.3,6.3),t.v=Ue(t.v+(ae.gas?10:ae.brake?-14:0)*K,12,39)):(h*=zu(-K*1.5),t.v+=(25+2*ni(a*.85)-t.v)*(1-zu(-K*1.5))),t.s+=K*t.v,o.distance=jh(900,t.s-38);let be=a%36,oe=[h,-4.8,4.8,-4.4],J=[0,-35+be*6,46-be*4,28+be*2];for(let G of e.list){let re=G.i;G.s=t.s+J[re],re&&(G.v=t.v+[0,6,-4,2][re]),G.x=xt(G.s)+oe[re]+(re?.36*ni(a+re):0),G.y=Ce(G.x,G.s),G.yaw=Kh(bi(G.s))+(re||!ie?0:(ae.steer||0)*.113),G.pitch=Kh((Ce(G.x,G.s+1)-Ce(G.x,G.s-1))*.5),G.roll=Kh((Ce(G.x+.9,G.s)-Ce(G.x-.9,G.s))*.556),G.vx=G.v*ni(G.yaw),G.steer=Ue(bi(G.s+6)-bi(G.s-6),-.5,.5)}i.update(t.v,ee*(ie?0:1))}let V=new Qh,Q=new Qh,$=new Qh;function ve(K,ae,ie){let ee=ie.children[0];if(s.parent!==ee&&ee.add(s),ee.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let oe=n.group.position;if(o.pilot){let J=ni(o.yaw),G=ed(o.yaw),re=ed(o.pitch);V.set(oe.x-.065*J,oe.y+.51,oe.z+.065*G),Q.set(V.x+J*re,V.y-ni(o.pitch),V.z-G*re)}else V.set(oe.x,oe.y+.51+.004*ni(a*19),oe.z+.065),Q.set(oe.x+.032+.6*o.turn,oe.y+.113+.455*o.look,oe.z-.382);K.fov=70,K.near=.026}else if(o.crew){let oe=o.deployed?Xn((a-v)/1.37):0,J=n.group.position,G=$h(0,.94-K.aspect)*1.85,re=J.x*oe,ne=-1.06+(J.z+1.1)*oe;V.set(re-1.43+.38*oe+.15*ni(a*.71),2.39-.37*oe+G*.39,ne-3.18+1.4*oe-G),Q.set(re*.89,1.43+oe*.023,ne-.062),K.fov=35+G*7,K.near=.056}else if(o.mode==="drive")V.set(0,3.54,7.4),Q.set(0,1.16,-7.8),K.fov=57,K.near=.14;else{let oe=o.demo?1-Xn((a-.22)/2.04)+Xn((a-12.1)/2.6):.105,J=ni(a*.43)*.27;V.set(-1.71-1.7*oe+J,2.03+.58*oe,-3.33-2.72*oe),Q.set(-.075,1.395-.32*oe,-1.03+.96*oe),K.fov=37,K.near=.074}K.position.copy(ee.localToWorld(V)),ae.copy(ee.localToWorld(Q)),K.lookAt(ae),K.updateProjectionMatrix(),K.updateMatrixWorld(),o.marks=r.map(({part:oe})=>($.set(0,.104,0),oe.localToWorld($).project(K),[(1+$.x)*50,(1-$.y)*50,$.z]))}return{sim:e,p:t,state:o,view:ve,update:z,act:I,bot:n}}var Je=i=>document.getElementById(i),Xu=[...document.querySelectorAll(".mark")],S1=[...document.querySelectorAll(".panelButton")],sl=new Set,Es=i=>sl.has(i),Yu=y1(),Dt=M1(Yu),_e=Dt.state,Vu=["Left intake","Nose plate","Right intake"],Xr=!1,nd=!1,id=!1,Rs=!1,qr=!1,Gu=new URLSearchParams(location.search),I_=ud(),Ni=fd(Je,_e,ol,Gu),Is,Hu,qu=!1,td=0,Wu=0,mt=(i,e)=>{Je(i).textContent!==String(e)&&(Je(i).textContent=e)};function ol(){if(!nd){nd=!0,Xr=!0;try{Yu.start()}catch{Xr=!1}mt("sound",Xr?"Sound on":"Sound off")}}function Cs(){qu||(qu=!0,Is=v1(Je("road"),Dt),Is.reset(),Hu?.dispose(),Je("quality").hidden=!0,mt("renderer","Lite"))}function P_(){if(new URLSearchParams(location.search).has("lite"))return Cs();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return Cs();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return Cs();i.addEventListener("webglcontextlost",Cs),Hu=new Ga({canvas:i,context:e,antialias:!1,alpha:!1}),Hu.setSize(innerWidth,innerHeight,!1),Is=h1(Je("road"),Hu,Dt),Is.reset(Dt.sim)}catch{Cs()}}function qt(i){ol(),qr=!1,_e.crew&&i==="reset"?Dt.act("standby"):_e.crew&&i==="cycle"?Dt.act("drive"):_e.pilot&&i==="reset"?(Dt.act("restart"),Dt.act("pilot")):_e.pilot&&typeof i=="number"?Dt.act("strike"):i==="try"||i==="reset"?(Dt.act("restart"),Dt.act("camera"),i==="try"&&Dt.act("repair")):i==="cycle"?Dt.act(_e.mode==="drive"?"camera":"drive"):typeof i=="number"?(_e.mode==="drive"&&Dt.act("camera"),Dt.act(i),Dt.act("repair")):Dt.act(i),mt("status",i==="demo"?"Replaying demo":i==="cycle"&&_e.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+Vu[_e.idx]:"Switching view")}Je("sound").onclick=()=>{if(!nd){ol();return}Xr=!Xr,Yu.mute(!Xr),mt("sound",Xr?"Sound on":"Sound off")};Je("deploy").onclick=()=>qt("deploy");Je("pilot").onclick=()=>qt("pilot");Je("replay").onclick=()=>qt("demo");Je("reset").onclick=()=>qt("reset");Je("eye").onclick=()=>qt("camera");Je("exit").onclick=()=>qt("cycle");Je("look").onclick=()=>{if(_e.pilot)return qt("center");ol(),qr=!qr};var w1=-1/0;Je("primary").onpointerdown=i=>{i.pointerType!=="touch"||!_e.pilot||_e.mode!=="eyes"||_e.done||(i.preventDefault(),w1=performance.now(),qt("strike"))};Je("primary").onclick=i=>{i.detail&&performance.now()-w1<650||(_e.crew?qt(_e.done?"standby":"deploy"):_e.pilot?qt(_e.mode==="drive"?"pilot":_e.done?"drive":"strike"):_e.demo||_e.mode==="drive"&&_e.done?qt("try"):_e.mode==="drive"?qt("camera"):_e.done?qt("drive"):qt("repair"))};for(let i of[Xu,S1])i.forEach((e,t)=>e.onclick=()=>qt(t));Je("road").onclick=i=>{if(_e.pilot||_e.crew)return;if(_e.demo){qt("try");return}if(_e.mode==="drive"||_e.done)return;if(qr){qr=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=_e.idx;for(let[s,[o,a,l]]of(_e.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?qt(r):qt("strike")};var ku={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!ku[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(sl.add(e),ol(),_e.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&qt(t);return}if(_e.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&qt(t);return}_e.mode==="drive"&&["left","right"].includes(ku[e])||ku[e]&&qt(ku[e])}});addEventListener("keyup",i=>sl.delete(i.code));addEventListener("blur",()=>{sl.clear(),Ni.reset()});document.addEventListener("visibilitychange",()=>{id=document.hidden,Yu.mute(id||!Xr),sl.clear(),Ni.reset(),Wu=0});function D_(){let i;try{i=navigator.getGamepads?.()}catch{}let e=I_(i,_e,qt),t=Ni.axes;Rs=e.connected;let n=(l,c)=>Number(Es(l))-Number(Es(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:Es("Space")||e.hit,look:Es("KeyW")||Es("ArrowUp")||e.up||qr?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||Es("ArrowUp")||e.gas,brake:s>.23||Es("ArrowDown")||e.brake}}function L_(i){let e=Ni.enabled;mt("mode",i?"Manual drive":"Autodrive  /  "+(Rs?"Pad online":e?"Touch":"Manual bot")),mt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=_e.target>=0,n=i?"You have the wheel":_e.done?"Armor restored":_e.notice>0?_e.feedback:_e.label+"  \xB7  "+(t?_e.fix[_e.idx]+"/3  \xB7  In reach":_e.pitch<=.32?"Look down":_e.range<.45?"Step closer":"Follow the orange dots");mt("status",n),mt("help",i?e?"Move stick up for gas, down to brake":Rs?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":_e.done?"Take the wheel or reset to practice again":e?(Ni.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":Rs?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),mt("primary",i?"Pilot 42":_e.done?"Drive":"Hammer"),Je("primary").disabled=!1,Je("primary").classList.toggle("armed",t&&!_e.done&&!i),Je("primary").classList.toggle("swing",_e.hit>.48),Je("eye").hidden=Je("stations").hidden=!0,Je("look").hidden=i,Je("exit").hidden=i||_e.done,mt("look","Center");let r=Je("pointer").style;r.left=50+_e.x*53+"%",r.top=50+_e.z*23+"%",r.transform="translate(-50%,-50%) rotate("+_e.yaw+"rad)",Zn.forEach(([s,o],a)=>{let l=Je("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=_e.fix[a]===3?"fixed":a===_e.target?"hot":""}),Je("scope").hidden=i}function U_(){Je("scope").hidden=Je("stations").hidden=Je("eye").hidden=Je("look").hidden=!0,Je("exit").hidden=Je("reset").hidden=!1,Je("primary").disabled=!1;for(let i of Xu)i.hidden=!0;mt("primary",_e.done?"Reset track":_e.deployed?"Recall 42":"Deploy 42"),mt("exit","Drive"),mt("view","42   /   Exterior"),mt("mode","Autodrive  /  "+(_e.deployed?_e.done?"All clear":"Repairing":"Standby")),mt("status",_e.done?"42  /  Armor restored":_e.deployed?_e.label+"  \xB7  "+(_e.moving?"Crawling":_e.fix[_e.idx]===3?"Repaired":_e.fix[_e.idx]+" / 3 hits"):"42 ready  /  "+(3-_e.fix.filter(i=>i===3).length)+" panels left"),mt("help",_e.done?"Drive or reset the repair loop":Rs?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function F_(){let i=_e.mode==="drive",e=_e.mode==="eyes",t=_e.fix.filter(r=>r===3).length;if(Ni.refresh(),document.body.classList.toggle("crew",_e.crew),Je("deploy").hidden=_e.crew||_e.done&&_e.pilot,mt("pilot","Pilot 42"),mt("reset","Reset"),Je("pilot").hidden=_e.pilot,Je("layout").hidden=!(_e.pilot&&Ni.enabled),Je("quality").href=_e.pilot?"?lite=1&pilot=1"+(Ni.enabled?"&layout="+Ni.layout:""):_e.crew?"?lite=1&crew=1":"?lite=1",mt("hp",Dt.p.hp),mt("repaired",t+" / 3 repaired"),Je("bar").firstElementChild.style.cssText="width:"+Dt.p.hp+"%;background:"+(_e.done?"var(--mint)":"var(--orange)"),mt("mph",Math.round(Dt.p.v*2.237)),mt("lap","Loop "+String(_e.loop).padStart(2,"0")+"  \xB7  "+Math.floor(_e.distance)+" / 900 m"),_e.crew){U_();return}if(_e.pilot){Je("reset").hidden=!1,mt("exit","Drive");for(let r of Xu)r.hidden=!0;L_(i);return}Je("scope").hidden=!0;let n=_e.fix[_e.idx]<3?_e.idx:_e.fix.findIndex(r=>r<3);mt("mode",_e.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),mt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),mt("status",_e.done?"Armor restored":i?"You have the wheel":_e.look>.55?"Road ahead":_e.label+"   /   "+(_e.moving?"Moving":_e.fix[_e.idx]===3?"Repaired":_e.fix[_e.idx]+" of 3 strikes")),mt("help",_e.demo?"Click Start repair to fix the first panel.":i?Rs?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":_e.done?"All panels repaired. Take the wheel or reset.":Rs?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),mt("primary",_e.demo||i&&_e.done?"Start repair":i?"Pilot 42":_e.done?"Drive":_e.busy?"Repairing\u2026":"Repair "+Vu[n]),Je("primary").disabled=!!(_e.busy&&!_e.demo&&!i&&!_e.done),Je("eye").hidden=i||_e.demo,Je("look").hidden=!e||_e.demo,Je("exit").hidden=i||_e.done||_e.demo,Je("reset").hidden=_e.demo,Je("stations").hidden=_e.demo||i||_e.done,mt("look",qr?"Look down":"Look up"),mt("eye",e?"Exterior":"Bot view"),mt("exit","Drive"),Je("primary").classList.remove("armed","swing"),S1.forEach((r,s)=>{r.textContent=Vu[s]+"  "+(_e.fix[s]===3?"\u2713":_e.fix[s]+"/3"),r.className="panelButton "+(_e.fix[s]===3?"fixed":s===_e.idx?"active":""),r.disabled=_e.fix[s]===3}),Xu.forEach((r,s)=>{let[o,a,l]=_e.marks?.[s]||[0,0,2];r.hidden=i||_e.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||_e.fix[s]===3||_e.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===_e.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+_e.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+Vu[s]))})}function T1(i){let e=Wu?(i-Wu)*.001:.016;if(Wu=i,!id){qu||(td=e>.18?td+1:0,(td>=3||e>1.5)&&Cs());let t=D_(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);Dt.update(r,t),n-=r,(_e.wrapped||_e.time<.07)&&(qr=!1,Is.replay())}while(n>1e-5);try{Is.draw(Dt.sim,Dt.p,Math.min(e,.064),0)}catch(r){if(qu)throw r;Cs(),Is.draw(Dt.sim,Dt.p,.016,0)}F_(),Je("load").hidden=!0}requestAnimationFrame(T1)}Gu.has("pilot")||Gu.has("layout")?Dt.act("pilot"):Gu.has("crew")&&Dt.act("standby");Je("load").querySelector("a").href=_e.pilot?"?lite=1&pilot=1"+(Ni.enabled?"&layout="+Ni.layout:""):_e.crew?"?lite=1&crew=1":"?lite=1";P_();requestAnimationFrame(T1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
