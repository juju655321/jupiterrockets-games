(()=>{function hd(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=t(a?.axes[0]),p=t(a?.axes[1]),d=t(a?.axes[2]),x=t(a?.axes[3]),y=c[14]?-1:c[15]?1:f,m=c[12]?-1:c[13]?1:p;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=y<-.65,c[18]=y>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:y,dy:m,pan:d,tilt:x,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function dd(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let m of u)m();a=null}for(let[m,h,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let _=function(){v=null,c[h]=c[b]=0,g.style.transform=""},A=function(T){if(v!==T.pointerId)return;let M=w.getBoundingClientRect(),S=M.width*.36,R=T.clientX-M.left-M.width/2,P=T.clientY-M.top-M.height/2,E=S/Math.max(S,Math.hypot(R,P));c[h]=R*E/S,c[b]=P*E/S,g.style.transform="translate("+R*E+"px,"+P*E+"px)"},w=i(m),g=w.firstElementChild,v;u.push(_),w.onpointerdown=T=>{v==null&&(T.preventDefault(),t(),v=T.pointerId,w.setPointerCapture?.(v),A(T))},w.onpointermove=A,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===v&&_()}}let p=i("road");p.onpointerdown=m=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:m.pointerId,x:m.clientX,y:m.clientY},p.setPointerCapture?.(m.pointerId))},p.onpointermove=m=>{if(a?.id!==m.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(m.clientX-a.x)*h,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(m.clientY-a.y)*h)),a.x=m.clientX,a.y=m.clientY},p.onpointerup=p.onpointercancel=p.onlostpointercapture=m=>{a?.id===m.pointerId&&(a=null)};function d(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],d();try{localStorage.setItem("dust.repair.layout",o)}catch{}},d();let x="";function y(){let m=e.pilot?e.mode:"guided";x!==m&&(f(),x=m,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",m==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=m==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:y,reset:f,enabled:l,get layout(){return o}}}var U1=["twin","heavy","rocket","twin","heavy"],ir=i=>U1[i]||"twin";var pd=i=>ir(i.model)==="rocket"?1:36;function jo(i){return ir(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var fl=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var F1=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function md(i){return[i,...F1.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Us=[16735235,40959,16759809,16716581,13511935,63642];var $r=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],xd=md($r),pn=12e3;var{sin:Qt,cos:Fs,abs:ea,atan:$_,exp:j_,max:N1,min:ju}=Math,Ue=(i,e,t)=>N1(e,ju(i,t));function Ns(i){return i=Ue(i,0,1),i*i*(3-2*i)}var yi=i=>Ns(ju((i-3920)/260,(6110-i)/260)),Ht=i=>9.64+.55*Qt(i/131)+.32*Qt(i/64)+yi(i)*1.2-.79*Ns(ju((i-6e3)/250,(8050-i)/240)),Kr=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],dl=new Float32Array(pn+1);function gd(i){if(!i||i===Kr.length-1)return 0;let[e,t]=Kr[i],[n,r]=Kr[i-1],[s,o]=Kr[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Kr.length;i++){let[e,t]=Kr[i-1],[n,r]=Kr[i],s=n-e,o=gd(i-1)*s,a=gd(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;dl[l]=t+(r-t)*Ns(c)+c*(1-c)*(o*(1-c)-a*c)}}function vt(i){if(i<=0||i>=pn)return 0;let e=Math.floor(i);return dl[e]+(i-e)*(dl[e+1]-dl[e])}var _i=i=>(vt(i+2)-vt(i-2))*.25,si=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],hl=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],_n=[];function ri(i,e,t){_n.push({s:i,x:vt(i)+e,kind:t})}ri(65,-2.65,"nitro");ri(65,2.65,"shield");for(let i=0;i<si.length;i++){let[e]=si[i],t=i%2?1:-1,n=si[i+1]?.[0]??pn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(ri(e+25,s,hl[i%3]),i%4===2&&ri(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);ri(o,-a,hl[(i+1)%3]),ri(o,a,hl[3+[2,3,1,0,1,3][i%6]])}i+1<si.length&&r>270&&ri(n-76,-t*(i%4===1?.25:2.8),hl[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;_n.every(t=>ea(t.s-e)>14)&&si.every(t=>ea(t[0]-e)>22)&&ri(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(_n.some(r=>ea(r.s-n)<14)||si.some(r=>n>=r[0]-13&&n<r[0]+48))){ri(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}ri(87,-1.2,"fury");ri(245,0,"fury");var Qo=_n.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<Qo.length;i++){let e=Math.round((Qo[i]+Qo[i-1])/2);if(!(Qo[i]-Qo[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(_n.some(r=>ea(r.s-n)<18)||si.some(r=>n>=r[0]-15&&n<r[0]+70))){ri(n,0,"fury");break}}}_n.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var pl=new Float32Array(pn+1);for(let[i,e,t]of si)for(let n=-t;n<=t;n++)pl[i+n]=e*.5*(1+Fs(n*Math.PI/t));function B1(i){let e=Math.floor(i);return(i>0&&i<pn?pl[e]+(i-e)*(pl[e+1]-pl[e]):0)+(1-yi(i))*(3.5*Qt(i*.011)+1.3*Qt(i*.023)+.28*Qt(i*.047))+.19*Qt(i*.031)}function Re(i,e){let t=i-vt(e),n=ea(t);if(n>=240)return 0;let r=1-yi(e),s=0;if(n<84){s=B1(e)+r*(t*.019*Qt(e*.026)+.067*Qt(e*.095+i*.22)+.028*Fs(e*.159-i*.16));let x=Ns((n-Ht(e)+1.1)/51);if(x&&(s+=x*(13+8*Qt(e/48+i/26)+3*Qt(i/11+e/17)+6*Fs(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*Qt(.024*e-.013*i)+.15*Qt(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Fs(e*.052+i*.017),l=.058*i-.019*e+.81*Qt(.018*i+.027*e),c=Qt(o+.24*Fs(2*o)+.065*Qt(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=Qt(l*.73+Qt(o)*1.23),p=1.1-1.09*Math.sqrt(f*f+.018),d=1.7+(.09+.91*r)*(u*(16.8+6.5*Fs(a))+5.2*Qt(a*.73)+2.3*Qt(.041*i+.023*e)+p*(2.3+2.8*u));return n<84?s+Ns((n-20)/64)*(d-s):d*(1-Ns((n-120)/120))}var O1=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function z1(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||O1[i],model:n,bot:!e.name,x:s,s:r,y:Re(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:pd({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function vd(i=[],e=!1){let t=e?1:Ue(i.length,2,10),n=Array.from({length:t},(r,s)=>z1(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var{sin:Qu,cos:k1,hypot:ef,abs:yd,min:ta,max:nf}=Math,Yn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],tf=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function V1(i,e){let t=tf.findIndex(l=>l[0]>=e),[n,r]=tf[t-1],[s,o]=tf[t],a=Ue((.39-yd(i))*10,0,1)*Ue(ta(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*nf(0,1-yd(e-.11)*6)}function _d(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=ta(2,r+1))}function c(u,f,p,d){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Ue(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let x=Qu(i.yaw),y=k1(i.yaw),m=f.dx||0,h=f.dy||0,b=.78*u/nf(1,ef(m,h)),w=Ue(i.z+b*(x*m+y*h),-1.66,1.52),g=.58-.16*Ue(ta(w+.44,1.53-w)*3,0,1),v=Ue(i.x+b*(y*m-x*h),-g,g),_=ta(1,ef(v-i.x,w-i.z)/b);i.x=v,i.z=w,i.moving=_>.03,i.notice-=u;let A=v+x*.364+y*.038,T=w-y*.364+x*.038,M=1/0;for(let[S,[R,P]]of Yn.entries()){let E=ef(R-A,P-T);i.fix[S]<3&&E<M&&(M=E,i.idx=S)}return i.target=M<=.198&&i.pitch>.32?i.idx:-1,i.label=Yn[i.idx][2],i.range=M,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=ta(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:nf(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*_*Qu(24*p)+.003*Qu(p*19),d.group.position.set(v,V1(v,w)+i.bob,w),d.group.rotation.y=-i.yaw,d.group.scale.setScalar(1),d.group.visible=!0,d.update(p,i.hit,!0,_),_}return{init:o,stop:a,center:s,strike:l,walk:c}}var jd=0,Gf=1,Qd=2;var Na=1,ep=2,Xi=3,Ti=0,gn=1,pt=2,dr=0,is=1,Vn=2,Hf=3,Wf=4,tp=5,Dr=100,np=101,ip=102,rp=103,sp=104,op=200,ap=201,lp=202,cp=203,Xl=204,ql=205,up=206,fp=207,hp=208,dp=209,pp=210,mp=211,gp=212,xp=213,vp=214,wc=0,Tc=1,Ac=2,rs=3,Ec=4,Cc=5,Rc=6,Ic=7,Pc=0,yp=1,_p=2,pr=0,bp=1,Mp=2,Sp=3,wp=4,Tp=5,Ap=6,Ep=7;var Xf=300,fs=301,hs=302,xo=303,Dc=304,Ba=306,Pn=1e3,Ir=1001,Vi=1002,kn=1003,Cp=1004;var Oa=1005;var Wt=1006,Lc=1007;var xn=1008,qf=1008,Ei=1009,Yf=1010,Zf=1011,vo=1012,Uc=1013,qi=1014,Ci=1015,yo=1016,Fc=1017,Nc=1018,_o=1020,Jf=35902,Kf=35899,$f=1021,jf=1022,Ln=1023,no=1026,bo=1027,Bc=1028,Oc=1029,Qf=1030,zc=1031;var kc=1033,za=33776,ka=33777,Va=33778,Ga=33779,Vc=35840,Gc=35841,Hc=35842,Wc=35843,Xc=36196,qc=37492,Yc=37496,Zc=37808,Jc=37809,Kc=37810,$c=37811,jc=37812,Qc=37813,eu=37814,tu=37815,nu=37816,iu=37817,ru=37818,su=37819,ou=37820,au=37821,lu=36492,cu=36494,uu=36495,fu=36283,hu=36284,du=36285,pu=36286;var ma=2300,Yl=2301,Hl=2302,Uf=2400,Ff=2401,Nf=2402;var Rp=3200,Ip=3201;var mu=0,Pp=1,Ri="",yt="srgb",ss="srgb-linear",ga="linear",wt="srgb";var ns=7680;var Bf=519,Dp=512,Lp=513,Up=514,eh=515,Fp=516,Np=517,Bp=518,Op=519,Zl=35044,Ct=35048;var th="300 es",wi=2e3,xa=2001;var fr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},bn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var rf=Math.PI/180,Jl=180/Math.PI;function Pr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(bn[i&255]+bn[i>>8&255]+bn[i>>16&255]+bn[i>>24&255]+"-"+bn[e&255]+bn[e>>8&255]+"-"+bn[e>>16&15|64]+bn[e>>24&255]+"-"+bn[t&63|128]+bn[t>>8&255]+"-"+bn[t>>16&255]+bn[t>>24&255]+bn[n&255]+bn[n>>8&255]+bn[n>>16&255]+bn[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function G1(i,e){return(i%e+e)%e}function sf(i,e,t){return(1-t)*i+t*e}function ki(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Et(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Fe=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],p=s[o+0],d=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=p,e[t+1]=d,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==p||c!==d||u!==x){let m=1-a,h=l*p+c*d+u*x+f*y,b=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let v=Math.sqrt(w),_=Math.atan2(v,h*b);m=Math.sin(m*_)/v,a=Math.sin(a*_)/v}let g=a*b;if(l=l*m+p*g,c=c*m+d*g,u=u*m+x*g,f=f*m+y*g,m===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],p=s[o+1],d=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*d-c*p,e[t+1]=l*x+u*p+c*f-a*d,e[t+2]=c*x+u*d+a*p-l*f,e[t+3]=u*x-a*f-l*p-c*d,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),p=l(n/2),d=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"YXZ":this._x=p*u*f+c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"ZXY":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f-p*d*x;break;case"ZYX":this._x=p*u*f-c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f+p*d*x;break;case"YZX":this._x=p*u*f+c*d*x,this._y=c*d*f+p*u*x,this._z=c*u*x-p*d*f,this._w=c*u*f-p*d*x;break;case"XZY":this._x=p*u*f-c*d*x,this._y=c*d*f-p*u*x,this._z=c*u*x+p*d*f,this._w=c*u*f+p*d*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],p=n+a+f;if(p>0){let d=.5/Math.sqrt(p+1);this._w=.25/d,this._x=(u-l)*d,this._y=(s-c)*d,this._z=(o-r)*d}else if(n>a&&n>f){let d=2*Math.sqrt(1+n-a-f);this._w=(u-l)/d,this._x=.25*d,this._y=(r+o)/d,this._z=(s+c)/d}else if(a>f){let d=2*Math.sqrt(1+a-n-f);this._w=(s-c)/d,this._x=(r+o)/d,this._y=.25*d,this._z=(l+u)/d}else{let d=2*Math.sqrt(1+f-n-a);this._w=(o-r)/d,this._x=(s+c)/d,this._y=(l+u)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let d=1-t;return this._w=d*o+t*this._w,this._x=d*n+t*this._x,this._y=d*r+t*this._y,this._z=d*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,p=Math.sin(t*u)/c;return this._w=o*f+this._w*p,this._x=n*f+this._x*p,this._y=r*f+this._y*p,this._z=s*f+this._z*p,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},W=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(bd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(bd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return of.copy(this).projectOnVector(e),this.sub(of)}reflect(e){return this.sub(of.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},of=new W,bd=new Yt,nt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],p=n[2],d=n[5],x=n[8],y=r[0],m=r[3],h=r[6],b=r[1],w=r[4],g=r[7],v=r[2],_=r[5],A=r[8];return s[0]=o*y+a*b+l*v,s[3]=o*m+a*w+l*_,s[6]=o*h+a*g+l*A,s[1]=c*y+u*b+f*v,s[4]=c*m+u*w+f*_,s[7]=c*h+u*g+f*A,s[2]=p*y+d*b+x*v,s[5]=p*m+d*w+x*_,s[8]=p*h+d*g+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,p=a*l-u*s,d=c*s-o*l,x=t*f+n*p+r*d;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=p*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=d*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(af.makeScale(e,t)),this}rotate(e){return this.premultiply(af.makeRotation(-e)),this}translate(e,t){return this.premultiply(af.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},af=new nt;function nh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function io(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function zp(){let i=io("canvas");return i.style.display="block",i}var Md={};function ro(i){i in Md||(Md[i]=!0,console.warn(i))}function kp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Sd=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),wd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function H1(){let i={enabled:!0,workingColorSpace:ss,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===wt&&(r.r=ur(r.r),r.g=ur(r.g),r.b=ur(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===wt&&(r.r=to(r.r),r.g=to(r.g),r.b=to(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Ri?ga:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return ro("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return ro("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ss]:{primaries:e,whitePoint:n,transfer:ga,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:wt,toXYZ:Sd,fromXYZ:wd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var ht=H1();function ur(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function to(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Bs,Kl=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Bs===void 0&&(Bs=io("canvas")),Bs.width=e.width,Bs.height=e.height;let r=Bs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Bs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=io("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=ur(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(ur(t[n]/255)*255):t[n]=ur(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},W1=0,so=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:W1++}),this.uuid=Pr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(lf(r[o].image)):s.push(lf(r[o]))}else s=lf(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function lf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Kl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var X1=0,cf=new W,Sn=class i extends fr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Ir,r=Ir,s=Wt,o=xn,a=Ln,l=Ei,c=i.DEFAULT_ANISOTROPY,u=Ri){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:X1++}),this.uuid=Pr(),this.name="",this.source=new so(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Fe(0,0),this.repeat=new Fe(1,1),this.center=new Fe(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(cf).x}get height(){return this.source.getSize(cf).y}get depth(){return this.source.getSize(cf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==Xf)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Pn:e.x=e.x-Math.floor(e.x);break;case Ir:e.x=e.x<0?0:1;break;case Vi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Pn:e.y=e.y-Math.floor(e.y);break;case Ir:e.y=e.y<0?0:1;break;case Vi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Sn.DEFAULT_IMAGE=null;Sn.DEFAULT_MAPPING=Xf;Sn.DEFAULT_ANISOTROPY=1;var St=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],p=l[1],d=l[5],x=l[9],y=l[2],m=l[6],h=l[10];if(Math.abs(u-p)<.01&&Math.abs(f-y)<.01&&Math.abs(x-m)<.01){if(Math.abs(u+p)<.1&&Math.abs(f+y)<.1&&Math.abs(x+m)<.1&&Math.abs(c+d+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,g=(d+1)/2,v=(h+1)/2,_=(u+p)/4,A=(f+y)/4,T=(x+m)/4;return w>g&&w>v?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=_/n,s=A/n):g>v?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=_/r,s=T/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=A/s,r=T/s),this.set(n,r,s,t),this}let b=Math.sqrt((m-x)*(m-x)+(f-y)*(f-y)+(p-u)*(p-u));return Math.abs(b)<.001&&(b=1),this.x=(m-x)/b,this.y=(f-y)/b,this.z=(p-u)/b,this.w=Math.acos((c+d+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},$l=class extends fr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Wt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new St(0,0,e,t),this.scissorTest=!1,this.viewport=new St(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Sn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Wt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new so(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},ai=class extends $l{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},va=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var jl=class extends Sn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=kn,this.minFilter=kn,this.wrapR=Ir,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Gi=class{constructor(e=new W(1/0,1/0,1/0),t=new W(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(bi.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(bi.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=bi.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,bi):bi.fromBufferAttribute(s,o),bi.applyMatrix4(e.matrixWorld),this.expandByPoint(bi);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),gl.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),gl.copy(n.boundingBox)),gl.applyMatrix4(e.matrixWorld),this.union(gl)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,bi),bi.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(na),xl.subVectors(this.max,na),Os.subVectors(e.a,na),zs.subVectors(e.b,na),ks.subVectors(e.c,na),wr.subVectors(zs,Os),Tr.subVectors(ks,zs),jr.subVectors(Os,ks);let t=[0,-wr.z,wr.y,0,-Tr.z,Tr.y,0,-jr.z,jr.y,wr.z,0,-wr.x,Tr.z,0,-Tr.x,jr.z,0,-jr.x,-wr.y,wr.x,0,-Tr.y,Tr.x,0,-jr.y,jr.x,0];return!uf(t,Os,zs,ks,xl)||(t=[1,0,0,0,1,0,0,0,1],!uf(t,Os,zs,ks,xl))?!1:(vl.crossVectors(wr,Tr),t=[vl.x,vl.y,vl.z],uf(t,Os,zs,ks,xl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,bi).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(bi).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(rr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),rr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),rr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),rr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),rr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),rr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),rr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),rr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(rr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},rr=[new W,new W,new W,new W,new W,new W,new W,new W],bi=new W,gl=new Gi,Os=new W,zs=new W,ks=new W,wr=new W,Tr=new W,jr=new W,na=new W,xl=new W,vl=new W,Qr=new W;function uf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Qr.fromArray(i,s);let a=r.x*Math.abs(Qr.x)+r.y*Math.abs(Qr.y)+r.z*Math.abs(Qr.z),l=e.dot(Qr),c=t.dot(Qr),u=n.dot(Qr);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var q1=new Gi,ia=new W,ff=new W,Hi=class{constructor(e=new W,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):q1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;ia.subVectors(e,this.center);let t=ia.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(ia,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(ff.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(ia.copy(e.center).add(ff)),this.expandByPoint(ia.copy(e.center).sub(ff))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},sr=new W,hf=new W,yl=new W,Ar=new W,df=new W,_l=new W,pf=new W,oo=class{constructor(e=new W,t=new W(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,sr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=sr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(sr.copy(this.origin).addScaledVector(this.direction,t),sr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){hf.copy(e).add(t).multiplyScalar(.5),yl.copy(t).sub(e).normalize(),Ar.copy(this.origin).sub(hf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(yl),a=Ar.dot(this.direction),l=-Ar.dot(yl),c=Ar.lengthSq(),u=Math.abs(1-o*o),f,p,d,x;if(u>0)if(f=o*l-a,p=o*a-l,x=s*u,f>=0)if(p>=-x)if(p<=x){let y=1/u;f*=y,p*=y,d=f*(f+o*p+2*a)+p*(o*f+p+2*l)+c}else p=s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p=-s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;else p<=-x?(f=Math.max(0,-(-o*s+a)),p=f>0?-s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c):p<=x?(f=0,p=Math.min(Math.max(-s,-l),s),d=p*(p+2*l)+c):(f=Math.max(0,-(o*s+a)),p=f>0?s:Math.min(Math.max(-s,-l),s),d=-f*f+p*(p+2*l)+c);else p=o>0?-s:s,f=Math.max(0,-(o*p+a)),d=-f*f+p*(p+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(hf).addScaledVector(yl,p),d}intersectSphere(e,t){sr.subVectors(e.center,this.origin);let n=sr.dot(this.direction),r=sr.dot(sr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,p=this.origin;return c>=0?(n=(e.min.x-p.x)*c,r=(e.max.x-p.x)*c):(n=(e.max.x-p.x)*c,r=(e.min.x-p.x)*c),u>=0?(s=(e.min.y-p.y)*u,o=(e.max.y-p.y)*u):(s=(e.max.y-p.y)*u,o=(e.min.y-p.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-p.z)*f,l=(e.max.z-p.z)*f):(a=(e.max.z-p.z)*f,l=(e.min.z-p.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,sr)!==null}intersectTriangle(e,t,n,r,s){df.subVectors(t,e),_l.subVectors(n,e),pf.crossVectors(df,_l);let o=this.direction.dot(pf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Ar.subVectors(this.origin,e);let l=a*this.direction.dot(_l.crossVectors(Ar,_l));if(l<0)return null;let c=a*this.direction.dot(df.cross(Ar));if(c<0||l+c>o)return null;let u=-a*Ar.dot(pf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,m)}set(e,t,n,r,s,o,a,l,c,u,f,p,d,x,y,m){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=p,h[3]=d,h[7]=x,h[11]=y,h[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Vs.setFromMatrixColumn(e,0).length(),s=1/Vs.setFromMatrixColumn(e,1).length(),o=1/Vs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let p=o*u,d=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=d+x*c,t[5]=p-y*c,t[9]=-a*l,t[2]=y-p*c,t[6]=x+d*c,t[10]=o*l}else if(e.order==="YXZ"){let p=l*u,d=l*f,x=c*u,y=c*f;t[0]=p+y*a,t[4]=x*a-d,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=d*a-x,t[6]=y+p*a,t[10]=o*l}else if(e.order==="ZXY"){let p=l*u,d=l*f,x=c*u,y=c*f;t[0]=p-y*a,t[4]=-o*f,t[8]=x+d*a,t[1]=d+x*a,t[5]=o*u,t[9]=y-p*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let p=o*u,d=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=x*c-d,t[8]=p*c+y,t[1]=l*f,t[5]=y*c+p,t[9]=d*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let p=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-p*f,t[8]=x*f+d,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=d*f+x,t[10]=p-y*f}else if(e.order==="XZY"){let p=o*l,d=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=p*f+y,t[5]=o*u,t[9]=d*f-x,t[2]=x*f-d,t[6]=a*u,t[10]=y*f+p}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Y1,e,Z1)}lookAt(e,t,n){let r=this.elements;return Zn.subVectors(e,t),Zn.lengthSq()===0&&(Zn.z=1),Zn.normalize(),Er.crossVectors(n,Zn),Er.lengthSq()===0&&(Math.abs(n.z)===1?Zn.x+=1e-4:Zn.z+=1e-4,Zn.normalize(),Er.crossVectors(n,Zn)),Er.normalize(),bl.crossVectors(Zn,Er),r[0]=Er.x,r[4]=bl.x,r[8]=Zn.x,r[1]=Er.y,r[5]=bl.y,r[9]=Zn.y,r[2]=Er.z,r[6]=bl.z,r[10]=Zn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],p=n[9],d=n[13],x=n[2],y=n[6],m=n[10],h=n[14],b=n[3],w=n[7],g=n[11],v=n[15],_=r[0],A=r[4],T=r[8],M=r[12],S=r[1],R=r[5],P=r[9],E=r[13],I=r[2],z=r[6],k=r[10],Q=r[14],j=r[3],xe=r[7],$=r[11],ce=r[15];return s[0]=o*_+a*S+l*I+c*j,s[4]=o*A+a*R+l*z+c*xe,s[8]=o*T+a*P+l*k+c*$,s[12]=o*M+a*E+l*Q+c*ce,s[1]=u*_+f*S+p*I+d*j,s[5]=u*A+f*R+p*z+d*xe,s[9]=u*T+f*P+p*k+d*$,s[13]=u*M+f*E+p*Q+d*ce,s[2]=x*_+y*S+m*I+h*j,s[6]=x*A+y*R+m*z+h*xe,s[10]=x*T+y*P+m*k+h*$,s[14]=x*M+y*E+m*Q+h*ce,s[3]=b*_+w*S+g*I+v*j,s[7]=b*A+w*R+g*z+v*xe,s[11]=b*T+w*P+g*k+v*$,s[15]=b*M+w*E+g*Q+v*ce,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],p=e[10],d=e[14],x=e[3],y=e[7],m=e[11],h=e[15];return x*(+s*l*f-r*c*f-s*a*p+n*c*p+r*a*d-n*l*d)+y*(+t*l*d-t*c*p+s*o*p-r*o*d+r*c*u-s*l*u)+m*(+t*c*f-t*a*d-s*o*f+n*o*d+s*a*u-n*c*u)+h*(-r*a*u-t*l*f+t*a*p+r*o*f-n*o*p+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],p=e[10],d=e[11],x=e[12],y=e[13],m=e[14],h=e[15],b=f*m*c-y*p*c+y*l*d-a*m*d-f*l*h+a*p*h,w=x*p*c-u*m*c-x*l*d+o*m*d+u*l*h-o*p*h,g=u*y*c-x*f*c+x*a*d-o*y*d-u*a*h+o*f*h,v=x*f*l-u*y*l-x*a*p+o*y*p+u*a*m-o*f*m,_=t*b+n*w+r*g+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=b*A,e[1]=(y*p*s-f*m*s-y*r*d+n*m*d+f*r*h-n*p*h)*A,e[2]=(a*m*s-y*l*s+y*r*c-n*m*c-a*r*h+n*l*h)*A,e[3]=(f*l*s-a*p*s-f*r*c+n*p*c+a*r*d-n*l*d)*A,e[4]=w*A,e[5]=(u*m*s-x*p*s+x*r*d-t*m*d-u*r*h+t*p*h)*A,e[6]=(x*l*s-o*m*s-x*r*c+t*m*c+o*r*h-t*l*h)*A,e[7]=(o*p*s-u*l*s+u*r*c-t*p*c-o*r*d+t*l*d)*A,e[8]=g*A,e[9]=(x*f*s-u*y*s-x*n*d+t*y*d+u*n*h-t*f*h)*A,e[10]=(o*y*s-x*a*s+x*n*c-t*y*c-o*n*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*d-t*a*d)*A,e[12]=v*A,e[13]=(u*y*r-x*f*r+x*n*p-t*y*p-u*n*m+t*f*m)*A,e[14]=(x*a*r-o*y*r-x*n*l+t*y*l+o*n*m-t*a*m)*A,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*p+t*a*p)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,p=s*c,d=s*u,x=s*f,y=o*u,m=o*f,h=a*f,b=l*c,w=l*u,g=l*f,v=n.x,_=n.y,A=n.z;return r[0]=(1-(y+h))*v,r[1]=(d+g)*v,r[2]=(x-w)*v,r[3]=0,r[4]=(d-g)*_,r[5]=(1-(p+h))*_,r[6]=(m+b)*_,r[7]=0,r[8]=(x+w)*A,r[9]=(m-b)*A,r[10]=(1-(p+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Vs.set(r[0],r[1],r[2]).length(),o=Vs.set(r[4],r[5],r[6]).length(),a=Vs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Mi.copy(this);let c=1/s,u=1/o,f=1/a;return Mi.elements[0]*=c,Mi.elements[1]*=c,Mi.elements[2]*=c,Mi.elements[4]*=u,Mi.elements[5]*=u,Mi.elements[6]*=u,Mi.elements[8]*=f,Mi.elements[9]*=f,Mi.elements[10]*=f,t.setFromRotationMatrix(Mi),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=wi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),p=(t+e)/(t-e),d=(n+r)/(n-r),x,y;if(l)x=s/(o-s),y=o*s/(o-s);else if(a===wi)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===xa)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=p,c[12]=0,c[1]=0,c[5]=f,c[9]=d,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=wi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),p=-(t+e)/(t-e),d=-(n+r)/(n-r),x,y;if(l)x=1/(o-s),y=o/(o-s);else if(a===wi)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===xa)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=p,c[1]=0,c[5]=f,c[9]=0,c[13]=d,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Vs=new W,Mi=new lt,Y1=new W(0,0,0),Z1=new W(1,1,1),Er=new W,bl=new W,Zn=new W,Td=new lt,Ad=new Yt,wn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],p=r[6],d=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,d),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(p,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(p,-1,1)),Math.abs(p)<.9999999?(this._y=Math.atan2(-f,d),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(p,d),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,d));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(p,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Td.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Td,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Ad.setFromEuler(this),this.setFromQuaternion(Ad,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};wn.DEFAULT_ORDER="XYZ";var ya=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},J1=0,Ed=new W,Gs=new Yt,or=new lt,Ml=new W,ra=new W,K1=new W,$1=new Yt,Cd=new W(1,0,0),Rd=new W(0,1,0),Id=new W(0,0,1),Pd={type:"added"},j1={type:"removed"},Hs={type:"childadded",child:null},mf={type:"childremoved",child:null},Tt=class i extends fr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:J1++}),this.uuid=Pr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new W,t=new wn,n=new Yt,r=new W(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new nt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new ya,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.multiply(Gs),this}rotateOnWorldAxis(e,t){return Gs.setFromAxisAngle(e,t),this.quaternion.premultiply(Gs),this}rotateX(e){return this.rotateOnAxis(Cd,e)}rotateY(e){return this.rotateOnAxis(Rd,e)}rotateZ(e){return this.rotateOnAxis(Id,e)}translateOnAxis(e,t){return Ed.copy(e).applyQuaternion(this.quaternion),this.position.add(Ed.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Cd,e)}translateY(e){return this.translateOnAxis(Rd,e)}translateZ(e){return this.translateOnAxis(Id,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(or.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Ml.copy(e):Ml.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ra.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?or.lookAt(ra,Ml,this.up):or.lookAt(Ml,ra,this.up),this.quaternion.setFromRotationMatrix(or),r&&(or.extractRotation(r.matrixWorld),Gs.setFromRotationMatrix(or),this.quaternion.premultiply(Gs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Pd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(j1),mf.child=e,this.dispatchEvent(mf),mf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),or.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),or.multiply(e.parent.matrixWorld)),e.applyMatrix4(or),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Pd),Hs.child=e,this.dispatchEvent(Hs),Hs.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,e,K1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ra,$1,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),p=o(e.skeletons),d=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),p.length>0&&(n.skeletons=p),d.length>0&&(n.animations=d),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Tt.DEFAULT_UP=new W(0,1,0);Tt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Tt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Si=new W,ar=new W,gf=new W,lr=new W,Ws=new W,Xs=new W,Dd=new W,xf=new W,vf=new W,yf=new W,_f=new St,bf=new St,Mf=new St,cr=class i{constructor(e=new W,t=new W,n=new W){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Si.subVectors(e,t),r.cross(Si);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Si.subVectors(r,t),ar.subVectors(n,t),gf.subVectors(e,t);let o=Si.dot(Si),a=Si.dot(ar),l=Si.dot(gf),c=ar.dot(ar),u=ar.dot(gf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let p=1/f,d=(c*l-a*u)*p,x=(o*u-a*l)*p;return s.set(1-d-x,x,d)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,lr)===null?!1:lr.x>=0&&lr.y>=0&&lr.x+lr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,lr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,lr.x),l.addScaledVector(o,lr.y),l.addScaledVector(a,lr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return _f.setScalar(0),bf.setScalar(0),Mf.setScalar(0),_f.fromBufferAttribute(e,t),bf.fromBufferAttribute(e,n),Mf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(_f,s.x),o.addScaledVector(bf,s.y),o.addScaledVector(Mf,s.z),o}static isFrontFacing(e,t,n,r){return Si.subVectors(n,t),ar.subVectors(e,t),Si.cross(ar).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Si.subVectors(this.c,this.b),ar.subVectors(this.a,this.b),Si.cross(ar).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;Ws.subVectors(r,n),Xs.subVectors(s,n),xf.subVectors(e,n);let l=Ws.dot(xf),c=Xs.dot(xf);if(l<=0&&c<=0)return t.copy(n);vf.subVectors(e,r);let u=Ws.dot(vf),f=Xs.dot(vf);if(u>=0&&f<=u)return t.copy(r);let p=l*f-u*c;if(p<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(Ws,o);yf.subVectors(e,s);let d=Ws.dot(yf),x=Xs.dot(yf);if(x>=0&&d<=x)return t.copy(s);let y=d*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(Xs,a);let m=u*x-d*f;if(m<=0&&f-u>=0&&d-x>=0)return Dd.subVectors(s,r),a=(f-u)/(f-u+(d-x)),t.copy(r).addScaledVector(Dd,a);let h=1/(m+y+p);return o=y*h,a=p*h,t.copy(n).addScaledVector(Ws,o).addScaledVector(Xs,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Vp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Cr={h:0,s:0,l:0},Sl={h:0,s:0,l:0};function Sf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ve=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,ht.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=ht.workingColorSpace){return this.r=e,this.g=t,this.b=n,ht.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=ht.workingColorSpace){if(e=G1(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Sf(o,s,e+1/3),this.g=Sf(o,s,e),this.b=Sf(o,s,e-1/3)}return ht.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Vp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ur(e.r),this.g=ur(e.g),this.b=ur(e.b),this}copyLinearToSRGB(e){return this.r=to(e.r),this.g=to(e.g),this.b=to(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return ht.workingToColorSpace(Mn.copy(this),e),Math.round(st(Mn.r*255,0,255))*65536+Math.round(st(Mn.g*255,0,255))*256+Math.round(st(Mn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=ht.workingColorSpace){ht.workingToColorSpace(Mn.copy(this),t);let n=Mn.r,r=Mn.g,s=Mn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=ht.workingColorSpace){return ht.workingToColorSpace(Mn.copy(this),t),e.r=Mn.r,e.g=Mn.g,e.b=Mn.b,e}getStyle(e=yt){ht.workingToColorSpace(Mn.copy(this),e);let t=Mn.r,n=Mn.g,r=Mn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Cr),this.setHSL(Cr.h+e,Cr.s+t,Cr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Cr),e.getHSL(Sl);let n=sf(Cr.h,Sl.h,t),r=sf(Cr.s,Sl.s,t),s=sf(Cr.l,Sl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Mn=new Ve;Ve.NAMES=Vp;var Q1=0,li=class extends fr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Q1++}),this.uuid=Pr(),this.name="",this.type="Material",this.blending=is,this.side=Ti,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Xl,this.blendDst=ql,this.blendEquation=Dr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ve(0,0,0),this.blendAlpha=0,this.depthFunc=rs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Bf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=ns,this.stencilZFail=ns,this.stencilZPass=ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==is&&(n.blending=this.blending),this.side!==Ti&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Xl&&(n.blendSrc=this.blendSrc),this.blendDst!==ql&&(n.blendDst=this.blendDst),this.blendEquation!==Dr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==rs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Bf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},_t=class extends li{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var Kt=new W,wl=new Fe,em=0,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:em++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=Zl,this.updateRanges=[],this.gpuType=Ci,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)wl.fromBufferAttribute(this,t),wl.applyMatrix3(e),this.setXY(t,wl.x,wl.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix3(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyMatrix4(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.applyNormalMatrix(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Kt.fromBufferAttribute(this,t),Kt.transformDirection(e),this.setXYZ(t,Kt.x,Kt.y,Kt.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=ki(t,this.array)),t}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=ki(t,this.array)),t}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=ki(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=ki(t,this.array)),t}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==Zl&&(e.usage=this.usage),e}};var _a=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var ba=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ye=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},tm=0,oi=new lt,wf=new Tt,qs=new W,Jn=new Gi,sa=new Gi,on=new W,Qe=class i extends fr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:tm++}),this.uuid=Pr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(nh(e)?ba:_a)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return oi.makeRotationFromQuaternion(e),this.applyMatrix4(oi),this}rotateX(e){return oi.makeRotationX(e),this.applyMatrix4(oi),this}rotateY(e){return oi.makeRotationY(e),this.applyMatrix4(oi),this}rotateZ(e){return oi.makeRotationZ(e),this.applyMatrix4(oi),this}translate(e,t,n){return oi.makeTranslation(e,t,n),this.applyMatrix4(oi),this}scale(e,t,n){return oi.makeScale(e,t,n),this.applyMatrix4(oi),this}lookAt(e){return wf.lookAt(e),wf.updateMatrix(),this.applyMatrix4(wf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(qs).negate(),this.translate(qs.x,qs.y,qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ye(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Gi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new W(-1/0,-1/0,-1/0),new W(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Jn.setFromBufferAttribute(s),this.morphTargetsRelative?(on.addVectors(this.boundingBox.min,Jn.min),this.boundingBox.expandByPoint(on),on.addVectors(this.boundingBox.max,Jn.max),this.boundingBox.expandByPoint(on)):(this.boundingBox.expandByPoint(Jn.min),this.boundingBox.expandByPoint(Jn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Hi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new W,1/0);return}if(e){let n=this.boundingSphere.center;if(Jn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];sa.setFromBufferAttribute(a),this.morphTargetsRelative?(on.addVectors(Jn.min,sa.min),Jn.expandByPoint(on),on.addVectors(Jn.max,sa.max),Jn.expandByPoint(on)):(Jn.expandByPoint(sa.min),Jn.expandByPoint(sa.max))}Jn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)on.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(on));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)on.fromBufferAttribute(a,c),l&&(qs.fromBufferAttribute(e,c),on.add(qs)),r=Math.max(r,n.distanceToSquared(on))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new W,l[T]=new W;let c=new W,u=new W,f=new W,p=new Fe,d=new Fe,x=new Fe,y=new W,m=new W;function h(T,M,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,M),f.fromBufferAttribute(n,S),p.fromBufferAttribute(s,T),d.fromBufferAttribute(s,M),x.fromBufferAttribute(s,S),u.sub(c),f.sub(c),d.sub(p),x.sub(p);let R=1/(d.x*x.y-x.x*d.y);isFinite(R)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-d.y).multiplyScalar(R),m.copy(f).multiplyScalar(d.x).addScaledVector(u,-x.x).multiplyScalar(R),a[T].add(y),a[M].add(y),a[S].add(y),l[T].add(m),l[M].add(m),l[S].add(m))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,M=b.length;T<M;++T){let S=b[T],R=S.start,P=S.count;for(let E=R,I=R+P;E<I;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new W,g=new W,v=new W,_=new W;function A(T){v.fromBufferAttribute(r,T),_.copy(v);let M=a[T];w.copy(M),w.sub(v.multiplyScalar(v.dot(M))).normalize(),g.crossVectors(_,M);let R=g.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,R)}for(let T=0,M=b.length;T<M;++T){let S=b[T],R=S.start,P=S.count;for(let E=R,I=R+P;E<I;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let p=0,d=n.count;p<d;p++)n.setXYZ(p,0,0,0);let r=new W,s=new W,o=new W,a=new W,l=new W,c=new W,u=new W,f=new W;if(e)for(let p=0,d=e.count;p<d;p+=3){let x=e.getX(p+0),y=e.getX(p+1),m=e.getX(p+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,m),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,m),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let p=0,d=t.count;p<d;p+=3)r.fromBufferAttribute(t,p+0),s.fromBufferAttribute(t,p+1),o.fromBufferAttribute(t,p+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(p+0,u.x,u.y,u.z),n.setXYZ(p+1,u.x,u.y,u.z),n.setXYZ(p+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)on.fromBufferAttribute(e,t),on.normalize(),e.setXYZ(t,on.x,on.y,on.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,p=new c.constructor(l.length*u),d=0,x=0;for(let y=0,m=l.length;y<m;y++){a.isInterleavedBufferAttribute?d=l[y]*a.data.stride+a.offset:d=l[y]*u;for(let h=0;h<u;h++)p[x++]=c[d++]}return new tt(p,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let p=c[u],d=e(p,n);l.push(d)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,p=c.length;f<p;f++){let d=c[f];u.push(d.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let p=0,d=f.length;p<d;p++)u.push(f[p].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ld=new lt,es=new oo,Tl=new Hi,Ud=new W,Al=new W,El=new W,Cl=new W,Tf=new W,Rl=new W,Fd=new W,Il=new W,et=class extends Tt{constructor(e=new Qe,t=new _t){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Rl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Tf.fromBufferAttribute(f,e),o?Rl.addScaledVector(Tf,u):Rl.addScaledVector(Tf.sub(t),u))}t.add(Rl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Tl.copy(n.boundingSphere),Tl.applyMatrix4(s),es.copy(e.ray).recast(e.near),!(Tl.containsPoint(es.origin)===!1&&(es.intersectSphere(Tl,Ud)===null||es.origin.distanceToSquared(Ud)>(e.far-e.near)**2))&&(Ld.copy(s).invert(),es.copy(e.ray).applyMatrix4(Ld),!(n.boundingBox!==null&&es.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,es)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,p=s.groups,d=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let m=p[x],h=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(a.count,Math.min(m.start+m.count,d.start+d.count));for(let g=b,v=w;g<v;g+=3){let _=a.getX(g),A=a.getX(g+1),T=a.getX(g+2);r=Pl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(a.count,d.start+d.count);for(let m=x,h=y;m<h;m+=3){let b=a.getX(m),w=a.getX(m+1),g=a.getX(m+2);r=Pl(this,o,e,n,c,u,f,b,w,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=p.length;x<y;x++){let m=p[x],h=o[m.materialIndex],b=Math.max(m.start,d.start),w=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let g=b,v=w;g<v;g+=3){let _=g,A=g+1,T=g+2;r=Pl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=m.materialIndex,t.push(r))}}else{let x=Math.max(0,d.start),y=Math.min(l.count,d.start+d.count);for(let m=x,h=y;m<h;m+=3){let b=m,w=m+1,g=m+2;r=Pl(this,o,e,n,c,u,f,b,w,g),r&&(r.faceIndex=Math.floor(m/3),t.push(r))}}}};function nm(i,e,t,n,r,s,o,a){let l;if(e.side===gn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ti,a),l===null)return null;Il.copy(a),Il.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Il);return c<t.near||c>t.far?null:{distance:c,point:Il.clone(),object:i}}function Pl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Al),i.getVertexPosition(l,El),i.getVertexPosition(c,Cl);let u=nm(i,e,t,n,Al,El,Cl,Fd);if(u){let f=new W;cr.getBarycoord(Fd,Al,El,Cl,f),r&&(u.uv=cr.getInterpolatedAttribute(r,a,l,c,f,new Fe)),s&&(u.uv1=cr.getInterpolatedAttribute(s,a,l,c,f,new Fe)),o&&(u.normal=cr.getInterpolatedAttribute(o,a,l,c,f,new W),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let p={a,b:l,c,normal:new W,materialIndex:0};cr.getNormal(Al,El,Cl,p.normal),u.face=p,u.barycoord=f}return u}var an=class i extends Qe{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],p=0,d=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ye(c,3)),this.setAttribute("normal",new Ye(u,3)),this.setAttribute("uv",new Ye(f,2));function x(y,m,h,b,w,g,v,_,A,T,M){let S=g/A,R=v/T,P=g/2,E=v/2,I=_/2,z=A+1,k=T+1,Q=0,j=0,xe=new W;for(let $=0;$<k;$++){let ce=$*R-E;for(let ie=0;ie<z;ie++){let te=ie*S-P;xe[y]=te*b,xe[m]=ce*w,xe[h]=I,c.push(xe.x,xe.y,xe.z),xe[y]=0,xe[m]=0,xe[h]=_>0?1:-1,u.push(xe.x,xe.y,xe.z),f.push(ie/A),f.push(1-$/T),Q+=1}}for(let $=0;$<T;$++)for(let ce=0;ce<A;ce++){let ie=p+ce+z*$,te=p+ce+z*($+1),Se=p+(ce+1)+z*($+1),oe=p+(ce+1)+z*$;l.push(ie,te,oe),l.push(te,Se,oe),j+=6}a.addGroup(d,j,M),d+=j,p+=Q}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ds(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Tn(i){let e={};for(let t=0;t<i.length;t++){let n=ds(i[t]);for(let r in n)e[r]=n[r]}return e}function im(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function ih(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:ht.workingColorSpace}var Gp={clone:ds,merge:Tn},rm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,sm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,bt=class extends li{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=rm,this.fragmentShader=sm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ds(e.uniforms),this.uniformsGroups=im(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ma=class extends Tt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=wi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Rr=new W,Nd=new Fe,Bd=new Fe,mn=class extends Ma{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=Jl*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(rf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return Jl*2*Math.atan(Math.tan(rf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Rr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z),Rr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Rr.x,Rr.y).multiplyScalar(-e/Rr.z)}getViewSize(e,t){return this.getViewBounds(e,Nd,Bd),t.subVectors(Bd,Nd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(rf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},Ys=-90,Zs=1,Ql=class extends Tt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new mn(Ys,Zs,e,t);r.layers=this.layers,this.add(r);let s=new mn(Ys,Zs,e,t);s.layers=this.layers,this.add(s);let o=new mn(Ys,Zs,e,t);o.layers=this.layers,this.add(o);let a=new mn(Ys,Zs,e,t);a.layers=this.layers,this.add(a);let l=new mn(Ys,Zs,e,t);l.layers=this.layers,this.add(l);let c=new mn(Ys,Zs,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===wi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===xa)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),p=e.getActiveCubeFace(),d=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,p,d),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Sa=class extends Sn{constructor(e=[],t=fs,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},ec=class extends ai{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Sa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new an(5,5,5),s=new bt({name:"CubemapFromEquirect",uniforms:ds(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:gn,blending:dr});s.uniforms.tEquirect.value=t;let o=new et(r,s),a=t.minFilter;return t.minFilter===xn&&(t.minFilter=Wt),new Ql(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},It=class extends Tt{constructor(){super(),this.isGroup=!0,this.type="Group"}},om={type:"move"},ao=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new It,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new It,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new W,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new W),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new It,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new W,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new W),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let m=t.getJointPose(y,n),h=this._getHandJoint(c,y);m!==null&&(h.matrix.fromArray(m.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=m.radius),h.visible=m!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],p=u.position.distanceTo(f.position),d=.02,x=.005;c.inputState.pinching&&p>d+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&p<=d-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(om)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new It;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},wa=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ve(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var lo=class extends Tt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new wn,this.environmentIntensity=1,this.environmentRotation=new wn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Ta=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=Zl,this.updateRanges=[],this.version=0,this.uuid=Pr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Pr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},In=new W,co=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyMatrix4(e),this.setXYZ(t,In.x,In.y,In.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.applyNormalMatrix(e),this.setXYZ(t,In.x,In.y,In.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)In.fromBufferAttribute(this,t),In.transformDirection(e),this.setXYZ(t,In.x,In.y,In.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=ki(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Et(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Et(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=ki(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=ki(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=ki(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=ki(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Et(t,this.array),n=Et(n,this.array),r=Et(r,this.array),s=Et(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},uo=class extends li{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Js,oa=new W,Ks=new W,$s=new W,js=new Fe,aa=new Fe,Hp=new lt,Dl=new W,la=new W,Ll=new W,Od=new Fe,Af=new Fe,zd=new Fe,Aa=class extends Tt{constructor(e=new uo){if(super(),this.isSprite=!0,this.type="Sprite",Js===void 0){Js=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Ta(t,5);Js.setIndex([0,1,2,0,2,3]),Js.setAttribute("position",new co(n,3,0,!1)),Js.setAttribute("uv",new co(n,2,3,!1))}this.geometry=Js,this.material=e,this.center=new Fe(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Ks.setFromMatrixScale(this.matrixWorld),Hp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),$s.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Ks.multiplyScalar(-$s.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ul(Dl.set(-.5,-.5,0),$s,o,Ks,r,s),Ul(la.set(.5,-.5,0),$s,o,Ks,r,s),Ul(Ll.set(.5,.5,0),$s,o,Ks,r,s),Od.set(0,0),Af.set(1,0),zd.set(1,1);let a=e.ray.intersectTriangle(Dl,la,Ll,!1,oa);if(a===null&&(Ul(la.set(-.5,.5,0),$s,o,Ks,r,s),Af.set(0,1),a=e.ray.intersectTriangle(Dl,Ll,la,!1,oa),a===null))return;let l=e.ray.origin.distanceTo(oa);l<e.near||l>e.far||t.push({distance:l,point:oa.clone(),uv:cr.getInterpolation(oa,Dl,la,Ll,Od,Af,zd,new Fe),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Ul(i,e,t,n,r,s){js.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(aa.x=s*js.x-r*js.y,aa.y=r*js.x+s*js.y):aa.copy(js),i.copy(e),i.x+=aa.x,i.y+=aa.y,i.applyMatrix4(Hp)}var Dn=class extends Sn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=kn,u=kn,f,p){super(null,o,a,l,c,u,r,s,f,p),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ln=class extends tt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},Qs=new lt,kd=new lt,Fl=[],Vd=new Gi,am=new lt,ca=new et,ua=new Hi,cn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new ln(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,am)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Gi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),Vd.copy(e.boundingBox).applyMatrix4(Qs),this.boundingBox.union(Vd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Hi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,Qs),ua.copy(e.boundingSphere).applyMatrix4(Qs),this.boundingSphere.union(ua)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ca.geometry=this.geometry,ca.material=this.material,ca.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),ua.copy(this.boundingSphere),ua.applyMatrix4(n),e.ray.intersectsSphere(ua)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,Qs),kd.multiplyMatrices(n,Qs),ca.matrixWorld=kd,ca.raycast(e,Fl);for(let o=0,a=Fl.length;o<a;o++){let l=Fl[o];l.instanceId=s,l.object=this,t.push(l)}Fl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new ln(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new Dn(new Float32Array(r*this.count),r,this.count,Bc,Ci));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Ef=new W,lm=new W,cm=new nt,zi=class{constructor(e=new W(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Ef.subVectors(n,t).cross(lm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Ef),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||cm.getNormalMatrix(e),r=this.coplanarPoint(Ef).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},ts=new Hi,um=new Fe(.5,.5),Nl=new W,fo=class{constructor(e=new zi,t=new zi,n=new zi,r=new zi,s=new zi,o=new zi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=wi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],p=s[6],d=s[7],x=s[8],y=s[9],m=s[10],h=s[11],b=s[12],w=s[13],g=s[14],v=s[15];if(r[0].setComponents(c-o,d-u,h-x,v-b).normalize(),r[1].setComponents(c+o,d+u,h+x,v+b).normalize(),r[2].setComponents(c+a,d+f,h+y,v+w).normalize(),r[3].setComponents(c-a,d-f,h-y,v-w).normalize(),n)r[4].setComponents(l,p,m,g).normalize(),r[5].setComponents(c-l,d-p,h-m,v-g).normalize();else if(r[4].setComponents(c-l,d-p,h-m,v-g).normalize(),t===wi)r[5].setComponents(c+l,d+p,h+m,v+g).normalize();else if(t===xa)r[5].setComponents(l,p,m,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),ts.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),ts.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(ts)}intersectsSprite(e){ts.center.set(0,0,0);let t=um.distanceTo(e.center);return ts.radius=.7071067811865476+t,ts.applyMatrix4(e.matrixWorld),this.intersectsSphere(ts)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Nl.x=r.normal.x>0?e.max.x:e.min.x,Nl.y=r.normal.y>0?e.max.y:e.min.y,Nl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Nl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var ho=class extends li{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ve(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},tc=new W,nc=new W,Gd=new lt,fa=new oo,Bl=new Hi,Cf=new W,Hd=new W,ic=class extends Tt{constructor(e=new Qe,t=new ho){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)tc.fromBufferAttribute(t,r-1),nc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=tc.distanceTo(nc);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Bl.copy(n.boundingSphere),Bl.applyMatrix4(r),Bl.radius+=s,e.ray.intersectsSphere(Bl)===!1)return;Gd.copy(r).invert(),fa.copy(e.ray).applyMatrix4(Gd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,p=n.attributes.position;if(u!==null){let d=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=d,m=x-1;y<m;y+=c){let h=u.getX(y),b=u.getX(y+1),w=Ol(this,e,fa,l,h,b,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(x-1),m=u.getX(d),h=Ol(this,e,fa,l,y,m,x-1);h&&t.push(h)}}else{let d=Math.max(0,o.start),x=Math.min(p.count,o.start+o.count);for(let y=d,m=x-1;y<m;y+=c){let h=Ol(this,e,fa,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=Ol(this,e,fa,l,x-1,d,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ol(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(tc.fromBufferAttribute(a,r),nc.fromBufferAttribute(a,s),t.distanceSqToSegment(tc,nc,Cf,Hd)>n)return;Cf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cf);if(!(c<e.near||c>e.far))return{distance:c,point:Hd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Wd=new W,Xd=new W,Ea=class extends ic{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Wd.fromBufferAttribute(t,r),Xd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Wd.distanceTo(Xd);e.setAttribute("lineDistance",new Ye(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var po=class extends li{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ve(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},qd=new lt,Of=new oo,zl=new Hi,kl=new W,hr=class extends Tt{constructor(e=new Qe,t=new po){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(r),zl.radius+=s,e.ray.intersectsSphere(zl)===!1)return;qd.copy(r).invert(),Of.copy(e.ray).applyMatrix4(qd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let p=Math.max(0,o.start),d=Math.min(c.count,o.start+o.count);for(let x=p,y=d;x<y;x++){let m=c.getX(x);kl.fromBufferAttribute(f,m),Yd(kl,m,l,r,e,t,this)}}else{let p=Math.max(0,o.start),d=Math.min(f.count,o.start+o.count);for(let x=p,y=d;x<y;x++)kl.fromBufferAttribute(f,x),Yd(kl,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Yd(i,e,t,n,r,s,o){let a=Of.distanceSqToPoint(i);if(a<t){let l=new W;Of.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var un=class extends Sn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},os=class extends Sn{constructor(e,t,n=qi,r,s,o,a=kn,l=kn,c,u=no,f=1){if(u!==no&&u!==bo)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let p={width:e,height:t,depth:f};super(p,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new so(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ca=class extends Sn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Wi=class i extends Qe{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],p=[],d=[],x=0,y=[],m=n/2,h=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(d,2));function b(){let g=new W,v=new W,_=0,A=(t-e)/n;for(let T=0;T<=s;T++){let M=[],S=T/s,R=S*(t-e)+e;for(let P=0;P<=r;P++){let E=P/r,I=E*l+a,z=Math.sin(I),k=Math.cos(I);v.x=R*z,v.y=-S*n+m,v.z=R*k,f.push(v.x,v.y,v.z),g.set(z,A,k).normalize(),p.push(g.x,g.y,g.z),d.push(E,1-S),M.push(x++)}y.push(M)}for(let T=0;T<r;T++)for(let M=0;M<s;M++){let S=y[M][T],R=y[M+1][T],P=y[M+1][T+1],E=y[M][T+1];(e>0||M!==0)&&(u.push(S,R,E),_+=3),(t>0||M!==s-1)&&(u.push(R,P,E),_+=3)}c.addGroup(h,_,0),h+=_}function w(g){let v=x,_=new Fe,A=new W,T=0,M=g===!0?e:t,S=g===!0?1:-1;for(let P=1;P<=r;P++)f.push(0,m*S,0),p.push(0,S,0),d.push(.5,.5),x++;let R=x;for(let P=0;P<=r;P++){let I=P/r*l+a,z=Math.cos(I),k=Math.sin(I);A.x=M*k,A.y=m*S,A.z=M*z,f.push(A.x,A.y,A.z),p.push(0,S,0),_.x=z*.5+.5,_.y=k*.5*S+.5,d.push(_.x,_.y),x++}for(let P=0;P<r;P++){let E=v+P,I=R+P;g===!0?u.push(I,I+1,E):u.push(I+1,I,E),T+=3}c.addGroup(h,T,g===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var ci=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],p=n[r+1]-u,d=(o-u)/p;return(r+d)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Fe:new W);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new W,r=[],s=[],o=[],a=new W,l=new lt;for(let d=0;d<=e;d++){let x=d/e;r[d]=this.getTangentAt(x,new W)}s[0]=new W,o[0]=new W;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),p=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),p<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let d=1;d<=e;d++){if(s[d]=s[d-1].clone(),o[d]=o[d-1].clone(),a.crossVectors(r[d-1],r[d]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(st(r[d-1].dot(r[d]),-1,1));s[d].applyMatrix4(l.makeRotationAxis(a,x))}o[d].crossVectors(r[d],s[d])}if(t===!0){let d=Math.acos(st(s[0].dot(s[e]),-1,1));d/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(d=-d);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],d*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Ra=class extends ci{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Fe){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),p=l-this.aX,d=c-this.aY;l=p*u-d*f+this.aX,c=p*f+d*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},rc=class extends Ra{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function rh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let p=(o-s)/c-(a-s)/(c+u)+(a-o)/u,d=(a-o)/u-(l-o)/(u+f)+(l-a)/f;p*=u,d*=u,r(o,a,p,d)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var Vl=new W,Rf=new rh,If=new rh,Pf=new rh,Kn=class extends ci{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new W){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Vl.subVectors(r[0],r[1]).add(r[0]),c=Vl);let f=r[a%s],p=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Vl.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Vl),this.curveType==="centripetal"||this.curveType==="chordal"){let d=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),d),y=Math.pow(f.distanceToSquared(p),d),m=Math.pow(p.distanceToSquared(u),d);y<1e-4&&(y=1),x<1e-4&&(x=y),m<1e-4&&(m=y),Rf.initNonuniformCatmullRom(c.x,f.x,p.x,u.x,x,y,m),If.initNonuniformCatmullRom(c.y,f.y,p.y,u.y,x,y,m),Pf.initNonuniformCatmullRom(c.z,f.z,p.z,u.z,x,y,m)}else this.curveType==="catmullrom"&&(Rf.initCatmullRom(c.x,f.x,p.x,u.x,this.tension),If.initCatmullRom(c.y,f.y,p.y,u.y,this.tension),Pf.initCatmullRom(c.z,f.z,p.z,u.z,this.tension));return n.set(Rf.calc(l),If.calc(l),Pf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new W().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function Zd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function fm(i,e){let t=1-i;return t*t*e}function hm(i,e){return 2*(1-i)*i*e}function dm(i,e){return i*i*e}function da(i,e,t,n){return fm(i,e)+hm(i,t)+dm(i,n)}function pm(i,e){let t=1-i;return t*t*t*e}function mm(i,e){let t=1-i;return 3*t*t*i*e}function gm(i,e){return 3*(1-i)*i*i*e}function xm(i,e){return i*i*i*e}function pa(i,e,t,n,r){return pm(i,e)+mm(i,t)+gm(i,n)+xm(i,r)}var sc=class extends ci{constructor(e=new Fe,t=new Fe,n=new Fe,r=new Fe){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,r.x,s.x,o.x,a.x),pa(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},oc=class extends ci{constructor(e=new W,t=new W,n=new W,r=new W){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(pa(e,r.x,s.x,o.x,a.x),pa(e,r.y,s.y,o.y,a.y),pa(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},ac=class extends ci{constructor(e=new Fe,t=new Fe){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Fe){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Fe){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},lc=class extends ci{constructor(e=new W,t=new W){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new W){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new W){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},cc=class extends ci{constructor(e=new Fe,t=new Fe,n=new Fe){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Fe){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(da(e,r.x,s.x,o.x),da(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Ia=class extends ci{constructor(e=new W,t=new W,n=new W){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new W){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(da(e,r.x,s.x,o.x),da(e,r.y,s.y,o.y),da(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},uc=class extends ci{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Fe){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Zd(a,l.x,c.x,u.x,f.x),Zd(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Fe().fromArray(r))}return this}},vm=Object.freeze({__proto__:null,ArcCurve:rc,CatmullRomCurve3:Kn,CubicBezierCurve:sc,CubicBezierCurve3:oc,EllipseCurve:Ra,LineCurve:ac,LineCurve3:lc,QuadraticBezierCurve:cc,QuadraticBezierCurve3:Ia,SplineCurve:uc});var Ai=class i extends Qe{constructor(e=[new Fe(0,-.5),new Fe(.5,0),new Fe(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new W,p=new Fe,d=new W,x=new W,y=new W,m=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,d.x=h*1,d.y=-m,d.z=h*0,y.copy(d),d.normalize(),l.push(d.x,d.y,d.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:m=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,d.x=h*1,d.y=-m,d.z=h*0,x.copy(d),d.x+=y.x,d.y+=y.y,d.z+=y.z,d.normalize(),l.push(d.x,d.y,d.z),y.copy(x)}for(let b=0;b<=t;b++){let w=n+b*u*r,g=Math.sin(w),v=Math.cos(w);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*g,f.y=e[_].y,f.z=e[_].x*v,o.push(f.x,f.y,f.z),p.x=b/t,p.y=_/(e.length-1),a.push(p.x,p.y);let A=l[3*_+0]*g,T=l[3*_+1],M=l[3*_+0]*v;c.push(A,T,M)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let g=w+b*e.length,v=g,_=g+e.length,A=g+e.length+1,T=g+1;s.push(v,_,T),s.push(A,T,_)}this.setIndex(s),this.setAttribute("position",new Ye(o,3)),this.setAttribute("uv",new Ye(a,2)),this.setAttribute("normal",new Ye(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ot=class i extends Qe{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,p=t/l,d=[],x=[],y=[],m=[];for(let h=0;h<u;h++){let b=h*p-o;for(let w=0;w<c;w++){let g=w*f-s;x.push(g,-b,0),y.push(0,0,1),m.push(w/a),m.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let w=b+c*h,g=b+c*(h+1),v=b+1+c*(h+1),_=b+1+c*h;d.push(w,g,_),d.push(g,v,_)}this.setIndex(d),this.setAttribute("position",new Ye(x,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Pa=class i extends Qe{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,p=(t-e)/r,d=new W,x=new Fe;for(let y=0;y<=r;y++){for(let m=0;m<=n;m++){let h=s+m/n*o;d.x=f*Math.cos(h),d.y=f*Math.sin(h),l.push(d.x,d.y,d.z),c.push(0,0,1),x.x=(d.x/t+1)/2,x.y=(d.y/t+1)/2,u.push(x.x,x.y)}f+=p}for(let y=0;y<r;y++){let m=y*(n+1);for(let h=0;h<n;h++){let b=h+m,w=b,g=b+n+1,v=b+n+2,_=b+1;a.push(w,g,_),a.push(g,v,_)}}this.setIndex(a),this.setAttribute("position",new Ye(l,3)),this.setAttribute("normal",new Ye(c,3)),this.setAttribute("uv",new Ye(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var $t=class i extends Qe{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new W,p=new W,d=[],x=[],y=[],m=[];for(let h=0;h<=n;h++){let b=[],w=h/n,g=0;h===0&&o===0?g=.5/t:h===n&&l===Math.PI&&(g=-.5/t);for(let v=0;v<=t;v++){let _=v/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+_*s)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),p.copy(f).normalize(),y.push(p.x,p.y,p.z),m.push(_+g,1-w),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let w=u[h][b+1],g=u[h][b],v=u[h+1][b],_=u[h+1][b+1];(h!==0||o>0)&&d.push(w,g,_),(h!==n-1||l<Math.PI)&&d.push(g,v,_)}this.setIndex(d),this.setAttribute("position",new Ye(x,3)),this.setAttribute("normal",new Ye(y,3)),this.setAttribute("uv",new Ye(m,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Mt=class i extends Qe{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new W,f=new W,p=new W;for(let d=0;d<=n;d++)for(let x=0;x<=r;x++){let y=x/r*s,m=d/n*Math.PI*2;f.x=(e+t*Math.cos(m))*Math.cos(y),f.y=(e+t*Math.cos(m))*Math.sin(y),f.z=t*Math.sin(m),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),p.subVectors(f,u).normalize(),l.push(p.x,p.y,p.z),c.push(x/r),c.push(d/n)}for(let d=1;d<=n;d++)for(let x=1;x<=r;x++){let y=(r+1)*d+x-1,m=(r+1)*(d-1)+x-1,h=(r+1)*(d-1)+x,b=(r+1)*d+x;o.push(y,m,b),o.push(m,h,b)}this.setIndex(o),this.setAttribute("position",new Ye(a,3)),this.setAttribute("normal",new Ye(l,3)),this.setAttribute("uv",new Ye(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Lr=class i extends Qe{constructor(e=new Ia(new W(-1,-1,0),new W(-1,1,0),new W(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new W,l=new W,c=new Fe,u=new W,f=[],p=[],d=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Ye(f,3)),this.setAttribute("normal",new Ye(p,3)),this.setAttribute("uv",new Ye(d,2));function y(){for(let w=0;w<t;w++)m(w);m(s===!1?t:0),b(),h()}function m(w){u=e.getPointAt(w/t,u);let g=o.normals[w],v=o.binormals[w];for(let _=0;_<=r;_++){let A=_/r*Math.PI*2,T=Math.sin(A),M=-Math.cos(A);l.x=M*g.x+T*v.x,l.y=M*g.y+T*v.y,l.z=M*g.z+T*v.z,l.normalize(),p.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=t;w++)for(let g=1;g<=r;g++){let v=(r+1)*(w-1)+(g-1),_=(r+1)*w+(g-1),A=(r+1)*w+g,T=(r+1)*(w-1)+g;x.push(v,_,T),x.push(_,A,T)}}function b(){for(let w=0;w<=t;w++)for(let g=0;g<=r;g++)c.x=w/t,c.y=g/r,d.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new vm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ft=class extends li{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ve(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Da=class extends li{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ve(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ve(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=mu,this.normalScale=new Fe(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new wn,this.combine=Pc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},fc=class extends li{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Rp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},hc=class extends li{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function Gl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function ym(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var as=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},dc=class extends as{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Uf,endingEnd:Uf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Ff:s=e,a=2*t-n;break;case Nf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ff:o=e,l=2*n-t;break;case Nf:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,p=this._weightPrev,d=this._weightNext,x=(n-t)/(r-t),y=x*x,m=y*x,h=-p*m+2*p*y-p*x,b=(1+p)*m+(-1.5-2*p)*y+(-.5+p)*x+1,w=(-1-d)*m+(1.5+d)*y+.5*x,g=d*m-d*y;for(let v=0;v!==a;++v)s[v]=h*o[u+v]+b*o[c+v]+w*o[l+v]+g*o[f+v];return s}},pc=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let p=0;p!==a;++p)s[p]=o[c+p]*f+o[l+p]*u;return s}},mc=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},$n=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=Gl(t,this.TimeBufferType),this.values=Gl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:Gl(e.times,Array),values:Gl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new mc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new pc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new dc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case ma:t=this.InterpolantFactoryMethodDiscrete;break;case Yl:t=this.InterpolantFactoryMethodLinear;break;case Hl:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return ma;case this.InterpolantFactoryMethodLinear:return Yl;case this.InterpolantFactoryMethodSmooth:return Hl}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&ym(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Hl,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,p=f-n,d=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[p+x]||y!==t[d+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,p=o*n;for(let d=0;d!==n;++d)t[p+d]=t[f+d]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};$n.prototype.ValueTypeName="";$n.prototype.TimeBufferType=Float32Array;$n.prototype.ValueBufferType=Float32Array;$n.prototype.DefaultInterpolation=Yl;var Ur=class extends $n{constructor(e,t,n){super(e,t,n)}};Ur.prototype.ValueTypeName="bool";Ur.prototype.ValueBufferType=Array;Ur.prototype.DefaultInterpolation=ma;Ur.prototype.InterpolantFactoryMethodLinear=void 0;Ur.prototype.InterpolantFactoryMethodSmooth=void 0;var gc=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}};gc.prototype.ValueTypeName="color";var xc=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}};xc.prototype.ValueTypeName="number";var vc=class extends as{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yt.slerpFlat(s,0,o,c-a,o,c,l);return s}},La=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new vc(this.times,this.values,this.getValueSize(),e)}};La.prototype.ValueTypeName="quaternion";La.prototype.InterpolantFactoryMethodSmooth=void 0;var Fr=class extends $n{constructor(e,t,n){super(e,t,n)}};Fr.prototype.ValueTypeName="string";Fr.prototype.ValueBufferType=Array;Fr.prototype.DefaultInterpolation=ma;Fr.prototype.InterpolantFactoryMethodLinear=void 0;Fr.prototype.InterpolantFactoryMethodSmooth=void 0;var yc=class extends $n{constructor(e,t,n,r){super(e,t,n,r)}};yc.prototype.ValueTypeName="vector";var Wl={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},_c=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,p=c.length;f<p;f+=2){let d=c[f],x=c[f+1];if(d.global&&(d.lastIndex=0),d.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Wp=new _c,mo=class{constructor(e){this.manager=e!==void 0?e:Wp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var eo=new WeakMap,bc=class extends mo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=Wl.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=eo.get(o);f===void 0&&(f=[],eo.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=io("img");function l(){u(),t&&t(this);let f=eo.get(this)||[];for(let p=0;p<f.length;p++){let d=f[p];d.onLoad&&d.onLoad(this)}eo.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),Wl.remove(`image:${e}`);let p=eo.get(this)||[];for(let d=0;d<p.length;d++){let x=p[d];x.onError&&x.onError(f)}eo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Wl.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ls=class extends mo{constructor(e){super(e)}load(e,t,n,r){let s=new Sn,o=new bc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},go=class extends Tt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ve(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Ua=class extends go{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ve(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Df=new lt,Jd=new W,Kd=new W,Mc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Fe(512,512),this.mapType=Ei,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new fo,this._frameExtents=new Fe(1,1),this._viewportCount=1,this._viewports=[new St(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Jd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Jd),Kd.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Kd),t.updateMatrixWorld(),Df.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Df,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Df)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var $d=new lt,ha=new W,Lf=new W,zf=class extends Mc{constructor(){super(new mn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Fe(4,2),this._viewportCount=6,this._viewports=[new St(2,1,1,1),new St(0,1,1,1),new St(3,1,1,1),new St(1,1,1,1),new St(3,0,1,1),new St(1,0,1,1)],this._cubeDirections=[new W(1,0,0),new W(-1,0,0),new W(0,0,1),new W(0,0,-1),new W(0,1,0),new W(0,-1,0)],this._cubeUps=[new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,1,0),new W(0,0,1),new W(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ha.setFromMatrixPosition(e.matrixWorld),n.position.copy(ha),Lf.copy(n.position),Lf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Lf),n.updateMatrixWorld(),r.makeTranslation(-ha.x,-ha.y,-ha.z),$d.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix($d,n.coordinateSystem,n.reversedDepth)}},cs=class extends go{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new zf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},us=class extends Ma{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},kf=class extends Mc{constructor(){super(new us(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Fa=class extends go{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Tt.DEFAULT_UP),this.updateMatrix(),this.target=new Tt,this.shadow=new kf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var ui=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Sc=class extends mn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var sh="\\[\\]\\.:\\/",_m=new RegExp("["+sh+"]","g"),oh="[^"+sh+"]",bm="[^"+sh.replace("\\.","")+"]",Mm=/((?:WC+[\/:])*)/.source.replace("WC",oh),Sm=/(WCOD+)?/.source.replace("WCOD",bm),wm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",oh),Tm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",oh),Am=new RegExp("^"+Mm+Sm+wm+Tm+"$"),Em=["material","materials","bones","map"],Vf=class{constructor(e,t,n){let r=n||Bt.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Bt=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(_m,"")}static parseTrackName(e){let t=Am.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Em.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Bt.Composite=Vf;Bt.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Bt.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Bt.prototype.GetterByBindingType=[Bt.prototype._getValue_direct,Bt.prototype._getValue_array,Bt.prototype._getValue_arrayElement,Bt.prototype._getValue_toArray];Bt.prototype.SetterByBindingTypeAndVersioning=[[Bt.prototype._setValue_direct,Bt.prototype._setValue_direct_setNeedsUpdate,Bt.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_array,Bt.prototype._setValue_array_setNeedsUpdate,Bt.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_arrayElement,Bt.prototype._setValue_arrayElement_setNeedsUpdate,Bt.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Bt.prototype._setValue_fromArray,Bt.prototype._setValue_fromArray_setNeedsUpdate,Bt.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var n3=new Float32Array(1);function ah(i,e,t,n){let r=Cm(n);switch(t){case $f:return i*e;case Bc:return i*e/r.components*r.byteLength;case Oc:return i*e/r.components*r.byteLength;case Qf:return i*e*2/r.components*r.byteLength;case zc:return i*e*2/r.components*r.byteLength;case jf:return i*e*3/r.components*r.byteLength;case Ln:return i*e*4/r.components*r.byteLength;case kc:return i*e*4/r.components*r.byteLength;case za:case ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Va:case Ga:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Gc:case Wc:return Math.max(i,16)*Math.max(e,8)/4;case Vc:case Hc:return Math.max(i,8)*Math.max(e,8)/2;case Xc:case qc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case Yc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Zc:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case Jc:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case Kc:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case $c:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case jc:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case Qc:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case eu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case tu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case nu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case iu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case ru:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case su:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case ou:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case au:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case lu:case cu:case uu:return Math.ceil(i/4)*Math.ceil(e/4)*16;case fu:case hu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case du:case pu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Cm(i){switch(i){case Ei:case Yf:return{byteLength:1,components:1};case vo:case Zf:case yo:return{byteLength:2,components:1};case Fc:case Nc:return{byteLength:2,components:4};case qi:case Uc:case Ci:return{byteLength:4,components:1};case Jf:case Kf:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function p0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Lm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,p=i.createBuffer();i.bindBuffer(l,p),i.bufferData(l,c,u),a.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)d=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:p,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((d,x)=>d.start-x.start);let p=0;for(let d=1;d<f.length;d++){let x=f[p],y=f[d];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++p,f[p]=y)}f.length=p+1;for(let d=0,x=f.length;d<x;d++){let y=f[d];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Um=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Fm=`#ifdef USE_ALPHAHASH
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
#endif`,Nm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Bm=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Om=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,zm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,km=`#ifdef USE_AOMAP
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
#endif`,Vm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Gm=`#ifdef USE_BATCHING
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
#endif`,Hm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Wm=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Xm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,qm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ym=`#ifdef USE_IRIDESCENCE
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
#endif`,Zm=`#ifdef USE_BUMPMAP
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
#endif`,Jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Km=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,$m=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Qm=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,eg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,tg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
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
#endif`,ig=`#define PI 3.141592653589793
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
} // validated`,rg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,sg=`vec3 transformedNormal = objectNormal;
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
#endif`,og=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ag=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,lg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,cg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ug="gl_FragColor = linearToOutputTexel( gl_FragColor );",fg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,hg=`#ifdef USE_ENVMAP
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
#endif`,dg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,pg=`#ifdef USE_ENVMAP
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
#endif`,mg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,gg=`#ifdef USE_ENVMAP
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
#endif`,xg=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,vg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,yg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,_g=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,bg=`#ifdef USE_GRADIENTMAP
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
}`,Mg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Sg=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,wg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Tg=`uniform bool receiveShadow;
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
#endif`,Ag=`#ifdef USE_ENVMAP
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
#endif`,Eg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Cg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Rg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ig=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Pg=`PhysicalMaterial material;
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
#endif`,Dg=`struct PhysicalMaterial {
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
}`,Lg=`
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
#endif`,Ug=`#if defined( RE_IndirectDiffuse )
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
#endif`,Fg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ng=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Bg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Og=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,zg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,kg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Vg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Gg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Hg=`#if defined( USE_POINTS_UV )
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
#endif`,Wg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Xg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,qg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Yg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Zg=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Kg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,$g=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,jg=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Qg=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ex=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,tx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,nx=`#ifdef USE_NORMALMAP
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
#endif`,ix=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,rx=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,sx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,ox=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ax=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,lx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,cx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ux=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,fx=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,hx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,dx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,px=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,mx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,gx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,xx=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,vx=`float getShadowMask() {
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
}`,yx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,_x=`#ifdef USE_SKINNING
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
#endif`,bx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Mx=`#ifdef USE_SKINNING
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
#endif`,Sx=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,wx=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Tx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Ax=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ex=`#ifdef USE_TRANSMISSION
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
#endif`,Cx=`#ifdef USE_TRANSMISSION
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
#endif`,Rx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ix=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Px=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Dx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Lx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ux=`uniform sampler2D t2D;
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
}`,Fx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Nx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Bx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ox=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,zx=`#include <common>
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
}`,kx=`#if DEPTH_PACKING == 3200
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
}`,Vx=`#define DISTANCE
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
}`,Gx=`#define DISTANCE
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
}`,Hx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Wx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Xx=`uniform float scale;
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
}`,qx=`uniform vec3 diffuse;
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
}`,Yx=`#include <common>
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
}`,Zx=`uniform vec3 diffuse;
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
}`,Jx=`#define LAMBERT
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
}`,Kx=`#define LAMBERT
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
}`,$x=`#define MATCAP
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
}`,jx=`#define MATCAP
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
}`,Qx=`#define NORMAL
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
}`,e2=`#define NORMAL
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
}`,t2=`#define PHONG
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
}`,n2=`#define PHONG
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
}`,i2=`#define STANDARD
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
}`,r2=`#define STANDARD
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
}`,s2=`#define TOON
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
}`,o2=`#define TOON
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
}`,a2=`uniform float size;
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
}`,l2=`uniform vec3 diffuse;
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
}`,c2=`#include <common>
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
}`,u2=`uniform vec3 color;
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
}`,f2=`uniform float rotation;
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
}`,h2=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Um,alphahash_pars_fragment:Fm,alphamap_fragment:Nm,alphamap_pars_fragment:Bm,alphatest_fragment:Om,alphatest_pars_fragment:zm,aomap_fragment:km,aomap_pars_fragment:Vm,batching_pars_vertex:Gm,batching_vertex:Hm,begin_vertex:Wm,beginnormal_vertex:Xm,bsdfs:qm,iridescence_fragment:Ym,bumpmap_pars_fragment:Zm,clipping_planes_fragment:Jm,clipping_planes_pars_fragment:Km,clipping_planes_pars_vertex:$m,clipping_planes_vertex:jm,color_fragment:Qm,color_pars_fragment:eg,color_pars_vertex:tg,color_vertex:ng,common:ig,cube_uv_reflection_fragment:rg,defaultnormal_vertex:sg,displacementmap_pars_vertex:og,displacementmap_vertex:ag,emissivemap_fragment:lg,emissivemap_pars_fragment:cg,colorspace_fragment:ug,colorspace_pars_fragment:fg,envmap_fragment:hg,envmap_common_pars_fragment:dg,envmap_pars_fragment:pg,envmap_pars_vertex:mg,envmap_physical_pars_fragment:Ag,envmap_vertex:gg,fog_vertex:xg,fog_pars_vertex:vg,fog_fragment:yg,fog_pars_fragment:_g,gradientmap_pars_fragment:bg,lightmap_pars_fragment:Mg,lights_lambert_fragment:Sg,lights_lambert_pars_fragment:wg,lights_pars_begin:Tg,lights_toon_fragment:Eg,lights_toon_pars_fragment:Cg,lights_phong_fragment:Rg,lights_phong_pars_fragment:Ig,lights_physical_fragment:Pg,lights_physical_pars_fragment:Dg,lights_fragment_begin:Lg,lights_fragment_maps:Ug,lights_fragment_end:Fg,logdepthbuf_fragment:Ng,logdepthbuf_pars_fragment:Bg,logdepthbuf_pars_vertex:Og,logdepthbuf_vertex:zg,map_fragment:kg,map_pars_fragment:Vg,map_particle_fragment:Gg,map_particle_pars_fragment:Hg,metalnessmap_fragment:Wg,metalnessmap_pars_fragment:Xg,morphinstance_vertex:qg,morphcolor_vertex:Yg,morphnormal_vertex:Zg,morphtarget_pars_vertex:Jg,morphtarget_vertex:Kg,normal_fragment_begin:$g,normal_fragment_maps:jg,normal_pars_fragment:Qg,normal_pars_vertex:ex,normal_vertex:tx,normalmap_pars_fragment:nx,clearcoat_normal_fragment_begin:ix,clearcoat_normal_fragment_maps:rx,clearcoat_pars_fragment:sx,iridescence_pars_fragment:ox,opaque_fragment:ax,packing:lx,premultiplied_alpha_fragment:cx,project_vertex:ux,dithering_fragment:fx,dithering_pars_fragment:hx,roughnessmap_fragment:dx,roughnessmap_pars_fragment:px,shadowmap_pars_fragment:mx,shadowmap_pars_vertex:gx,shadowmap_vertex:xx,shadowmask_pars_fragment:vx,skinbase_vertex:yx,skinning_pars_vertex:_x,skinning_vertex:bx,skinnormal_vertex:Mx,specularmap_fragment:Sx,specularmap_pars_fragment:wx,tonemapping_fragment:Tx,tonemapping_pars_fragment:Ax,transmission_fragment:Ex,transmission_pars_fragment:Cx,uv_pars_fragment:Rx,uv_pars_vertex:Ix,uv_vertex:Px,worldpos_vertex:Dx,background_vert:Lx,background_frag:Ux,backgroundCube_vert:Fx,backgroundCube_frag:Nx,cube_vert:Bx,cube_frag:Ox,depth_vert:zx,depth_frag:kx,distanceRGBA_vert:Vx,distanceRGBA_frag:Gx,equirect_vert:Hx,equirect_frag:Wx,linedashed_vert:Xx,linedashed_frag:qx,meshbasic_vert:Yx,meshbasic_frag:Zx,meshlambert_vert:Jx,meshlambert_frag:Kx,meshmatcap_vert:$x,meshmatcap_frag:jx,meshnormal_vert:Qx,meshnormal_frag:e2,meshphong_vert:t2,meshphong_frag:n2,meshphysical_vert:i2,meshphysical_frag:r2,meshtoon_vert:s2,meshtoon_frag:o2,points_vert:a2,points_frag:l2,shadow_vert:c2,shadow_frag:u2,sprite_vert:f2,sprite_frag:h2},Ne={common:{diffuse:{value:new Ve(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Fe(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ve(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ve(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ve(16777215)},opacity:{value:1},center:{value:new Fe(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Yi={basic:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Tn([Ne.common,Ne.specularmap,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},specular:{value:new Ve(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Tn([Ne.common,Ne.envmap,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.roughnessmap,Ne.metalnessmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Tn([Ne.common,Ne.aomap,Ne.lightmap,Ne.emissivemap,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.gradientmap,Ne.fog,Ne.lights,{emissive:{value:new Ve(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,Ne.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Tn([Ne.points,Ne.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Tn([Ne.common,Ne.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Tn([Ne.common,Ne.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Tn([Ne.common,Ne.bumpmap,Ne.normalmap,Ne.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Tn([Ne.sprite,Ne.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Tn([Ne.common,Ne.displacementmap,{referencePosition:{value:new W},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Tn([Ne.lights,Ne.fog,{color:{value:new Ve(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Yi.physical={uniforms:Tn([Yi.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Fe(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ve(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Fe},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ve(0)},specularColor:{value:new Ve(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Fe},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var gu={r:0,b:0,g:0},ps=new wn,d2=new lt;function p2(i,e,t,n,r,s,o){let a=new Ve(0),l=s===!0?0:1,c,u,f=null,p=0,d=null;function x(w){let g=w.isScene===!0?w.background:null;return g&&g.isTexture&&(g=(w.backgroundBlurriness>0?t:e).get(g)),g}function y(w){let g=!1,v=x(w);v===null?h(a,l):v&&v.isColor&&(h(v,1),g=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(w,g){let v=x(g);v&&(v.isCubeTexture||v.mapping===Ba)?(u===void 0&&(u=new et(new an(1,1,1),new bt({name:"BackgroundCubeMaterial",uniforms:ds(Yi.backgroundCube.uniforms),vertexShader:Yi.backgroundCube.vertexShader,fragmentShader:Yi.backgroundCube.fragmentShader,side:gn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),ps.copy(g.backgroundRotation),ps.x*=-1,ps.y*=-1,ps.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ps.y*=-1,ps.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(d2.makeRotationFromEuler(ps)),u.material.toneMapped=ht.getTransfer(v.colorSpace)!==wt,(f!==v||p!==v.version||d!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,p=v.version,d=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new et(new Ot(2,2),new bt({name:"BackgroundMaterial",uniforms:ds(Yi.background.uniforms),vertexShader:Yi.background.vertexShader,fragmentShader:Yi.background.fragmentShader,side:Ti,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=ht.getTransfer(v.colorSpace)!==wt,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||p!==v.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,p=v.version,d=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,g){w.getRGB(gu,ih(i)),n.buffers.color.setClear(gu.r,gu.g,gu.b,g,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,g=1){a.set(w),l=g,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:y,addToRenderList:m,dispose:b}}function m2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=p(null),s=r,o=!1;function a(S,R,P,E,I){let z=!1,k=f(E,P,R);s!==k&&(s=k,c(s.object)),z=d(S,E,P,I),z&&x(S,E,P,I),I!==null&&e.update(I,i.ELEMENT_ARRAY_BUFFER),(z||o)&&(o=!1,g(S,R,P,E),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(I).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,R,P){let E=P.wireframe===!0,I=n[S.id];I===void 0&&(I={},n[S.id]=I);let z=I[R.id];z===void 0&&(z={},I[R.id]=z);let k=z[E];return k===void 0&&(k=p(l()),z[E]=k),k}function p(S){let R=[],P=[],E=[];for(let I=0;I<t;I++)R[I]=0,P[I]=0,E[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:P,attributeDivisors:E,object:S,attributes:{},index:null}}function d(S,R,P,E){let I=s.attributes,z=R.attributes,k=0,Q=P.getAttributes();for(let j in Q)if(Q[j].location>=0){let $=I[j],ce=z[j];if(ce===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&(ce=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&(ce=S.instanceColor)),$===void 0||$.attribute!==ce||ce&&$.data!==ce.data)return!0;k++}return s.attributesNum!==k||s.index!==E}function x(S,R,P,E){let I={},z=R.attributes,k=0,Q=P.getAttributes();for(let j in Q)if(Q[j].location>=0){let $=z[j];$===void 0&&(j==="instanceMatrix"&&S.instanceMatrix&&($=S.instanceMatrix),j==="instanceColor"&&S.instanceColor&&($=S.instanceColor));let ce={};ce.attribute=$,$&&$.data&&(ce.data=$.data),I[j]=ce,k++}s.attributes=I,s.attributesNum=k,s.index=E}function y(){let S=s.newAttributes;for(let R=0,P=S.length;R<P;R++)S[R]=0}function m(S){h(S,0)}function h(S,R){let P=s.newAttributes,E=s.enabledAttributes,I=s.attributeDivisors;P[S]=1,E[S]===0&&(i.enableVertexAttribArray(S),E[S]=1),I[S]!==R&&(i.vertexAttribDivisor(S,R),I[S]=R)}function b(){let S=s.newAttributes,R=s.enabledAttributes;for(let P=0,E=R.length;P<E;P++)R[P]!==S[P]&&(i.disableVertexAttribArray(P),R[P]=0)}function w(S,R,P,E,I,z,k){k===!0?i.vertexAttribIPointer(S,R,P,I,z):i.vertexAttribPointer(S,R,P,E,I,z)}function g(S,R,P,E){y();let I=E.attributes,z=P.getAttributes(),k=R.defaultAttributeValues;for(let Q in z){let j=z[Q];if(j.location>=0){let xe=I[Q];if(xe===void 0&&(Q==="instanceMatrix"&&S.instanceMatrix&&(xe=S.instanceMatrix),Q==="instanceColor"&&S.instanceColor&&(xe=S.instanceColor)),xe!==void 0){let $=xe.normalized,ce=xe.itemSize,ie=e.get(xe);if(ie===void 0)continue;let te=ie.buffer,Se=ie.type,oe=ie.bytesPerElement,K=Se===i.INT||Se===i.UNSIGNED_INT||xe.gpuType===Uc;if(xe.isInterleavedBufferAttribute){let G=xe.data,re=G.stride,ne=xe.offset;if(G.isInstancedInterleavedBuffer){for(let ue=0;ue<j.locationSize;ue++)h(j.location+ue,G.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=G.meshPerAttribute*G.count)}else for(let ue=0;ue<j.locationSize;ue++)m(j.location+ue);i.bindBuffer(i.ARRAY_BUFFER,te);for(let ue=0;ue<j.locationSize;ue++)w(j.location+ue,ce/j.locationSize,Se,$,re*oe,(ne+ce/j.locationSize*ue)*oe,K)}else{if(xe.isInstancedBufferAttribute){for(let G=0;G<j.locationSize;G++)h(j.location+G,xe.meshPerAttribute);S.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=xe.meshPerAttribute*xe.count)}else for(let G=0;G<j.locationSize;G++)m(j.location+G);i.bindBuffer(i.ARRAY_BUFFER,te);for(let G=0;G<j.locationSize;G++)w(j.location+G,ce/j.locationSize,Se,$,ce*oe,ce/j.locationSize*G*oe,K)}}else if(k!==void 0){let $=k[Q];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(j.location,$);break;case 3:i.vertexAttrib3fv(j.location,$);break;case 4:i.vertexAttrib4fv(j.location,$);break;default:i.vertexAttrib1fv(j.location,$)}}}}b()}function v(){T();for(let S in n){let R=n[S];for(let P in R){let E=R[P];for(let I in E)u(E[I].object),delete E[I];delete R[P]}delete n[S]}}function _(S){if(n[S.id]===void 0)return;let R=n[S.id];for(let P in R){let E=R[P];for(let I in E)u(E[I].object),delete E[I];delete R[P]}delete n[S.id]}function A(S){for(let R in n){let P=n[R];if(P[S.id]===void 0)continue;let E=P[S.id];for(let I in E)u(E[I].object),delete E[I];delete P[S.id]}}function T(){M(),o=!0,s!==r&&(s=r,c(s.object))}function M(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:M,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:m,disableUnusedAttributes:b}}function g2(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let d=0;for(let x=0;x<f;x++)d+=u[x];t.update(d,n,1)}function l(c,u,f,p){if(f===0)return;let d=e.get("WEBGL_multi_draw");if(d===null)for(let x=0;x<c.length;x++)o(c[x],u[x],p[x]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,u,0,p,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*p[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function x2(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===yo&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Ei&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Ci&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,p=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:p,maxTextures:d,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:m,maxAttributes:h,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:g,vertexTextures:v,maxSamples:_}}function v2(i){let e=this,t=null,n=0,r=!1,s=!1,o=new zi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,p){let d=f.length!==0||p||n!==0||r;return r=p,n=f.length,d},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,p){t=u(f,p,0)},this.setState=function(f,p,d){let x=f.clippingPlanes,y=f.clipIntersection,m=f.clipShadows,h=i.get(f);if(!r||x===null||x.length===0||s&&!m)s?u(null):c();else{let b=s?0:n,w=b*4,g=h.clippingState||null;l.value=g,g=u(x,p,w,d);for(let v=0;v!==w;++v)g[v]=t[v];h.clippingState=g,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,p,d,x){let y=f!==null?f.length:0,m=null;if(y!==0){if(m=l.value,x!==!0||m===null){let h=d+y*4,b=p.matrixWorldInverse;a.getNormalMatrix(b),(m===null||m.length<h)&&(m=new Float32Array(h));for(let w=0,g=d;w!==y;++w,g+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(m,g),m[g+3]=o.constant}l.value=m,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,m}}function y2(i){let e=new WeakMap;function t(o,a){return a===xo?o.mapping=fs:a===Dc&&(o.mapping=hs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===xo||a===Dc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new ec(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var So=4,Xp=[.125,.215,.35,.446,.526,.582],xs=20,lh=new us,qp=new Ve,ch=null,uh=0,fh=0,hh=!1,gs=(1+Math.sqrt(5))/2,Mo=1/gs,Yp=[new W(-gs,Mo,0),new W(gs,Mo,0),new W(-Mo,0,gs),new W(Mo,0,gs),new W(0,gs,-Mo),new W(0,gs,Mo),new W(-1,1,-1),new W(1,1,-1),new W(-1,1,1),new W(1,1,1)],_2=new W,yu=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=_2}=s;ch=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Kp(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Jp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(ch,uh,fh),this._renderer.xr.enabled=hh,e.scissorTest=!1,xu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===fs||e.mapping===hs?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),ch=this._renderer.getRenderTarget(),uh=this._renderer.getActiveCubeFace(),fh=this._renderer.getActiveMipmapLevel(),hh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Wt,minFilter:Wt,generateMipmaps:!1,type:yo,format:Ln,colorSpace:ss,depthBuffer:!1},r=Zp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Zp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=b2(s)),this._blurMaterial=M2(s,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,lh)}_sceneToCubeUV(e,t,n,r,s){let l=new mn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,p=f.autoClear,d=f.toneMapping;f.getClearColor(qp),f.toneMapping=pr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new _t({name:"PMREM.Background",side:gn,depthWrite:!1,depthTest:!1}),m=new et(new an,y),h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(qp),h=!0);for(let w=0;w<6;w++){let g=w%3;g===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):g===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let v=this._cubeSize;xu(r,g*v,w>2?v:0,v,v),f.setRenderTarget(r),h&&f.render(m,l),f.render(e,l)}m.geometry.dispose(),m.material.dispose(),f.toneMapping=d,f.autoClear=p,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===fs||e.mapping===hs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=Kp()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Jp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;xu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,lh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Yp[(r-s-1)%Yp.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new et(this._lodPlanes[r],c),p=c.uniforms,d=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*d):2*Math.PI/(2*xs-1),y=s/x,m=isFinite(s)?1+Math.floor(u*y):xs;m>xs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${xs}`);let h=[],b=0;for(let A=0;A<xs;++A){let T=A/y,M=Math.exp(-T*T/2);h.push(M),A===0?b+=M:A<m&&(b+=2*M)}for(let A=0;A<h.length;A++)h[A]=h[A]/b;p.envMap.value=e.texture,p.samples.value=m,p.weights.value=h,p.latitudinal.value=o==="latitudinal",a&&(p.poleAxis.value=a);let{_lodMax:w}=this;p.dTheta.value=x,p.mipInt.value=w-n;let g=this._sizeLods[r],v=3*g*(r>w-So?r-w+So:0),_=4*(this._cubeSize-g);xu(t,v,_,3*g,2*g),l.setRenderTarget(t),l.render(f,lh)}};function b2(i){let e=[],t=[],n=[],r=i,s=i-So+1+Xp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-So?l=Xp[o-i+So-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,p=[u,u,f,u,f,f,u,u,f,f,u,f],d=6,x=6,y=3,m=2,h=1,b=new Float32Array(y*x*d),w=new Float32Array(m*x*d),g=new Float32Array(h*x*d);for(let _=0;_<d;_++){let A=_%3*2/3-1,T=_>2?0:-1,M=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];b.set(M,y*x*_),w.set(p,m*x*_);let S=[_,_,_,_,_,_];g.set(S,h*x*_)}let v=new Qe;v.setAttribute("position",new tt(b,y)),v.setAttribute("uv",new tt(w,m)),v.setAttribute("faceIndex",new tt(g,h)),e.push(v),r>So&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function Zp(i,e,t){let n=new ai(i,e,t);return n.texture.mapping=Ba,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function xu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function M2(i,e,t){let n=new Float32Array(xs),r=new W(0,1,0);return new bt({name:"SphericalGaussianBlur",defines:{n:xs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Jp(){return new bt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Mh(),fragmentShader:`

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
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Kp(){return new bt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Mh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:dr,depthTest:!1,depthWrite:!1})}function Mh(){return`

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
	`}function S2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===xo||l===Dc,u=l===fs||l===hs;if(c||u){let f=e.get(a),p=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==p)return t===null&&(t=new yu(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let d=a.image;return c&&d&&d.height>0||u&&d&&r(d)?(t===null&&(t=new yu(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function w2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&ro("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function T2(i,e,t,n){let r={},s=new WeakMap;function o(f){let p=f.target;p.index!==null&&e.remove(p.index);for(let x in p.attributes)e.remove(p.attributes[x]);p.removeEventListener("dispose",o),delete r[p.id];let d=s.get(p);d&&(e.remove(d),s.delete(p)),n.releaseStatesOfGeometry(p),p.isInstancedBufferGeometry===!0&&delete p._maxInstanceCount,t.memory.geometries--}function a(f,p){return r[p.id]===!0||(p.addEventListener("dispose",o),r[p.id]=!0,t.memory.geometries++),p}function l(f){let p=f.attributes;for(let d in p)e.update(p[d],i.ARRAY_BUFFER)}function c(f){let p=[],d=f.index,x=f.attributes.position,y=0;if(d!==null){let b=d.array;y=d.version;for(let w=0,g=b.length;w<g;w+=3){let v=b[w+0],_=b[w+1],A=b[w+2];p.push(v,_,_,A,A,v)}}else if(x!==void 0){let b=x.array;y=x.version;for(let w=0,g=b.length/3-1;w<g;w+=3){let v=w+0,_=w+1,A=w+2;p.push(v,_,_,A,A,v)}}else return;let m=new(nh(p)?ba:_a)(p,1);m.version=y;let h=s.get(f);h&&e.remove(h),s.set(f,m)}function u(f){let p=s.get(f);if(p){let d=f.index;d!==null&&p.version<d.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function A2(i,e,t){let n;function r(p){n=p}let s,o;function a(p){s=p.type,o=p.bytesPerElement}function l(p,d){i.drawElements(n,d,s,p*o),t.update(d,n,1)}function c(p,d,x){x!==0&&(i.drawElementsInstanced(n,d,s,p*o,x),t.update(d,n,x))}function u(p,d,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,s,p,0,x);let m=0;for(let h=0;h<x;h++)m+=d[h];t.update(m,n,1)}function f(p,d,x,y){if(x===0)return;let m=e.get("WEBGL_multi_draw");if(m===null)for(let h=0;h<p.length;h++)c(p[h]/o,d[h],y[h]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,s,p,0,y,0,x);let h=0;for(let b=0;b<x;b++)h+=d[b]*y[b];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function E2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function C2(i,e,t){let n=new WeakMap,r=new St;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,p=n.get(a);if(p===void 0||p.count!==f){let M=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",M)};p!==void 0&&p.texture.dispose();let d=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,m=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;d===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let g=a.attributes.position.count*w,v=1;g>e.maxTextureSize&&(v=Math.ceil(g/e.maxTextureSize),g=e.maxTextureSize);let _=new Float32Array(g*v*4*f),A=new va(_,g,v,f);A.type=Ci,A.needsUpdate=!0;let T=w*4;for(let S=0;S<f;S++){let R=m[S],P=h[S],E=b[S],I=g*v*4*S;for(let z=0;z<R.count;z++){let k=z*T;d===!0&&(r.fromBufferAttribute(R,z),_[I+k+0]=r.x,_[I+k+1]=r.y,_[I+k+2]=r.z,_[I+k+3]=0),x===!0&&(r.fromBufferAttribute(P,z),_[I+k+4]=r.x,_[I+k+5]=r.y,_[I+k+6]=r.z,_[I+k+7]=0),y===!0&&(r.fromBufferAttribute(E,z),_[I+k+8]=r.x,_[I+k+9]=r.y,_[I+k+10]=r.z,_[I+k+11]=E.itemSize===4?r.w:1)}}p={count:f,texture:A,size:new Fe(g,v)},n.set(a,p),a.addEventListener("dispose",M)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let d=0;for(let y=0;y<c.length;y++)d+=c[y];let x=a.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",p.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",p.size)}return{update:s}}function R2(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let p=l.skeleton;r.get(p)!==c&&(p.update(),r.set(p,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var m0=new Sn,$p=new os(1,1),g0=new va,x0=new jl,v0=new Sa,jp=[],Qp=[],e0=new Float32Array(16),t0=new Float32Array(9),n0=new Float32Array(4);function To(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=jp[r];if(s===void 0&&(s=new Float32Array(r),jp[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function en(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function tn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function _u(i,e){let t=Qp[e];t===void 0&&(t=new Int32Array(e),Qp[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function I2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function P2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2fv(this.addr,e),tn(t,e)}}function D2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(en(t,e))return;i.uniform3fv(this.addr,e),tn(t,e)}}function L2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4fv(this.addr,e),tn(t,e)}}function U2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;n0.set(n),i.uniformMatrix2fv(this.addr,!1,n0),tn(t,n)}}function F2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;t0.set(n),i.uniformMatrix3fv(this.addr,!1,t0),tn(t,n)}}function N2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(en(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),tn(t,e)}else{if(en(t,n))return;e0.set(n),i.uniformMatrix4fv(this.addr,!1,e0),tn(t,n)}}function B2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function O2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2iv(this.addr,e),tn(t,e)}}function z2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3iv(this.addr,e),tn(t,e)}}function k2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4iv(this.addr,e),tn(t,e)}}function V2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(en(t,e))return;i.uniform2uiv(this.addr,e),tn(t,e)}}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(en(t,e))return;i.uniform3uiv(this.addr,e),tn(t,e)}}function W2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(en(t,e))return;i.uniform4uiv(this.addr,e),tn(t,e)}}function X2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?($p.compareFunction=eh,s=$p):s=m0,t.setTexture2D(e||s,r)}function q2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||x0,r)}function Y2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||v0,r)}function Z2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||g0,r)}function J2(i){switch(i){case 5126:return I2;case 35664:return P2;case 35665:return D2;case 35666:return L2;case 35674:return U2;case 35675:return F2;case 35676:return N2;case 5124:case 35670:return B2;case 35667:case 35671:return O2;case 35668:case 35672:return z2;case 35669:case 35673:return k2;case 5125:return V2;case 36294:return G2;case 36295:return H2;case 36296:return W2;case 35678:case 36198:case 36298:case 36306:case 35682:return X2;case 35679:case 36299:case 36307:return q2;case 35680:case 36300:case 36308:case 36293:return Y2;case 36289:case 36303:case 36311:case 36292:return Z2}}function K2(i,e){i.uniform1fv(this.addr,e)}function $2(i,e){let t=To(e,this.size,2);i.uniform2fv(this.addr,t)}function j2(i,e){let t=To(e,this.size,3);i.uniform3fv(this.addr,t)}function Q2(i,e){let t=To(e,this.size,4);i.uniform4fv(this.addr,t)}function ev(i,e){let t=To(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function tv(i,e){let t=To(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function nv(i,e){let t=To(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function iv(i,e){i.uniform1iv(this.addr,e)}function rv(i,e){i.uniform2iv(this.addr,e)}function sv(i,e){i.uniform3iv(this.addr,e)}function ov(i,e){i.uniform4iv(this.addr,e)}function av(i,e){i.uniform1uiv(this.addr,e)}function lv(i,e){i.uniform2uiv(this.addr,e)}function cv(i,e){i.uniform3uiv(this.addr,e)}function uv(i,e){i.uniform4uiv(this.addr,e)}function fv(i,e,t){let n=this.cache,r=e.length,s=_u(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||m0,s[o])}function hv(i,e,t){let n=this.cache,r=e.length,s=_u(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||x0,s[o])}function dv(i,e,t){let n=this.cache,r=e.length,s=_u(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||v0,s[o])}function pv(i,e,t){let n=this.cache,r=e.length,s=_u(t,r);en(n,s)||(i.uniform1iv(this.addr,s),tn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||g0,s[o])}function mv(i){switch(i){case 5126:return K2;case 35664:return $2;case 35665:return j2;case 35666:return Q2;case 35674:return ev;case 35675:return tv;case 35676:return nv;case 5124:case 35670:return iv;case 35667:case 35671:return rv;case 35668:case 35672:return sv;case 35669:case 35673:return ov;case 5125:return av;case 36294:return lv;case 36295:return cv;case 36296:return uv;case 35678:case 36198:case 36298:case 36306:case 35682:return fv;case 35679:case 36299:case 36307:return hv;case 35680:case 36300:case 36308:case 36293:return dv;case 36289:case 36303:case 36311:case 36292:return pv}}var ph=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=J2(t.type)}},mh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=mv(t.type)}},gh=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},dh=/(\w+)(\])?(\[|\.)?/g;function i0(i,e){i.seq.push(e),i.map[e.id]=e}function gv(i,e,t){let n=i.name,r=n.length;for(dh.lastIndex=0;;){let s=dh.exec(n),o=dh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){i0(t,c===void 0?new ph(a,i,e):new mh(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new gh(a),i0(t,f)),t=f}}}var wo=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);gv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function r0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var xv=37297,vv=0;function yv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var s0=new nt;function _v(i){ht._getMatrix(s0,ht.workingColorSpace,i);let e=`mat3( ${s0.elements.map(t=>t.toFixed(4))} )`;switch(ht.getTransfer(i)){case ga:return[e,"LinearTransferOETF"];case wt:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function o0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+yv(i.getShaderSource(e),a)}else return s}function bv(i,e){let t=_v(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Mv(i,e){let t;switch(e){case bp:t="Linear";break;case Mp:t="Reinhard";break;case Sp:t="Cineon";break;case wp:t="ACESFilmic";break;case Ap:t="AgX";break;case Ep:t="Neutral";break;case Tp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var vu=new W;function Sv(){ht.getLuminanceCoefficients(vu);let i=vu.x.toFixed(4),e=vu.y.toFixed(4),t=vu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function wv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Ha).join(`
`)}function Tv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Av(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Ha(i){return i!==""}function a0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function l0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Ev=/^[ \t]*#include +<([\w\d./]+)>/gm;function xh(i){return i.replace(Ev,Rv)}var Cv=new Map;function Rv(i,e){let t=it[e];if(t===void 0){let n=Cv.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return xh(t)}var Iv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function c0(i){return i.replace(Iv,Pv)}function Pv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function u0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Dv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Na?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===ep?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Xi&&(e="SHADOWMAP_TYPE_VSM"),e}function Lv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case fs:case hs:e="ENVMAP_TYPE_CUBE";break;case Ba:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Uv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===hs&&(e="ENVMAP_MODE_REFRACTION"),e}function Fv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Pc:e="ENVMAP_BLENDING_MULTIPLY";break;case yp:e="ENVMAP_BLENDING_MIX";break;case _p:e="ENVMAP_BLENDING_ADD";break}return e}function Nv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Bv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Dv(t),c=Lv(t),u=Uv(t),f=Fv(t),p=Nv(t),d=wv(t),x=Tv(s),y=r.createProgram(),m,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(m=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ha).join(`
`),m.length>0&&(m+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Ha).join(`
`),h.length>0&&(h+=`
`)):(m=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Ha).join(`
`),h=[u0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",p?"#define CUBEUV_TEXEL_WIDTH "+p.texelWidth:"",p?"#define CUBEUV_TEXEL_HEIGHT "+p.texelHeight:"",p?"#define CUBEUV_MAX_MIP "+p.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==pr?"#define TONE_MAPPING":"",t.toneMapping!==pr?it.tonemapping_pars_fragment:"",t.toneMapping!==pr?Mv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,bv("linearToOutputTexel",t.outputColorSpace),Sv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Ha).join(`
`)),o=xh(o),o=a0(o,t),o=l0(o,t),a=xh(a),a=a0(a,t),a=l0(a,t),o=c0(o),a=c0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,h=["#define varying in",t.glslVersion===th?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===th?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=b+m+o,g=b+h+a,v=r0(r,r.VERTEX_SHADER,w),_=r0(r,r.FRAGMENT_SHADER,g);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(R){if(i.debug.checkShaderErrors){let P=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(v)||"",I=r.getShaderInfoLog(_)||"",z=P.trim(),k=E.trim(),Q=I.trim(),j=!0,xe=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,v,_);else{let $=o0(r,v,"vertex"),ce=o0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+z+`
`+$+`
`+ce)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(k===""||Q==="")&&(xe=!1);xe&&(R.diagnostics={runnable:j,programLog:z,vertexShader:{log:k,prefix:m},fragmentShader:{log:Q,prefix:h}})}r.deleteShader(v),r.deleteShader(_),T=new wo(r,y),M=Av(r,y)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let M;this.getAttributes=function(){return M===void 0&&A(this),M};let S=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(y,xv)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=vv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var Ov=0,vh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new yh(e),t.set(e,n)),n}},yh=class{constructor(e){this.id=Ov++,this.code=e,this.usedTimes=0}};function zv(i,e,t,n,r,s,o){let a=new ya,l=new vh,c=new Set,u=[],f=r.logarithmicDepthBuffer,p=r.vertexTextures,d=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(M){return c.add(M),M===0?"uv":`uv${M}`}function m(M,S,R,P,E){let I=P.fog,z=E.geometry,k=M.isMeshStandardMaterial?P.environment:null,Q=(M.isMeshStandardMaterial?t:e).get(M.envMap||k),j=Q&&Q.mapping===Ba?Q.image.height:null,xe=x[M.type];M.precision!==null&&(d=r.getMaxPrecision(M.precision),d!==M.precision&&console.warn("THREE.WebGLProgram.getParameters:",M.precision,"not supported, using",d,"instead."));let $=z.morphAttributes.position||z.morphAttributes.normal||z.morphAttributes.color,ce=$!==void 0?$.length:0,ie=0;z.morphAttributes.position!==void 0&&(ie=1),z.morphAttributes.normal!==void 0&&(ie=2),z.morphAttributes.color!==void 0&&(ie=3);let te,Se,oe,K;if(xe){let xt=Yi[xe];te=xt.vertexShader,Se=xt.fragmentShader}else te=M.vertexShader,Se=M.fragmentShader,l.update(M),oe=l.getVertexShaderID(M),K=l.getFragmentShaderID(M);let G=i.getRenderTarget(),re=i.state.buffers.depth.getReversed(),ne=E.isInstancedMesh===!0,ue=E.isBatchedMesh===!0,Pe=!!M.map,ge=!!M.matcap,L=!!Q,le=!!M.aoMap,he=!!M.lightMap,ve=!!M.bumpMap,ye=!!M.normalMap,De=!!M.displacementMap,Ee=!!M.emissiveMap,we=!!M.metalnessMap,Ge=!!M.roughnessMap,qe=M.anisotropy>0,V=M.clearcoat>0,F=M.dispersion>0,C=M.iridescence>0,U=M.sheen>0,D=M.transmission>0,B=qe&&!!M.anisotropyMap,X=V&&!!M.clearcoatMap,Y=V&&!!M.clearcoatNormalMap,J=V&&!!M.clearcoatRoughnessMap,N=C&&!!M.iridescenceMap,H=C&&!!M.iridescenceThicknessMap,q=U&&!!M.sheenColorMap,fe=U&&!!M.sheenRoughnessMap,de=!!M.specularMap,ee=!!M.specularColorMap,_e=!!M.specularIntensityMap,Z=D&&!!M.transmissionMap,Ie=D&&!!M.thicknessMap,be=!!M.gradientMap,Ce=!!M.alphaMap,Ae=M.alphaTest>0,Te=!!M.alphaHash,Oe=!!M.extensions,Ze=pr;M.toneMapped&&(G===null||G.isXRRenderTarget===!0)&&(Ze=i.toneMapping);let gt={shaderID:xe,shaderType:M.type,shaderName:M.name,vertexShader:te,fragmentShader:Se,defines:M.defines,customVertexShaderID:oe,customFragmentShaderID:K,isRawShaderMaterial:M.isRawShaderMaterial===!0,glslVersion:M.glslVersion,precision:d,batching:ue,batchingColor:ue&&E._colorsTexture!==null,instancing:ne,instancingColor:ne&&E.instanceColor!==null,instancingMorph:ne&&E.morphTexture!==null,supportsVertexTextures:p,outputColorSpace:G===null?i.outputColorSpace:G.isXRRenderTarget===!0?G.texture.colorSpace:ss,alphaToCoverage:!!M.alphaToCoverage,map:Pe,matcap:ge,envMap:L,envMapMode:L&&Q.mapping,envMapCubeUVHeight:j,aoMap:le,lightMap:he,bumpMap:ve,normalMap:ye,displacementMap:p&&De,emissiveMap:Ee,normalMapObjectSpace:ye&&M.normalMapType===Pp,normalMapTangentSpace:ye&&M.normalMapType===mu,metalnessMap:we,roughnessMap:Ge,anisotropy:qe,anisotropyMap:B,clearcoat:V,clearcoatMap:X,clearcoatNormalMap:Y,clearcoatRoughnessMap:J,dispersion:F,iridescence:C,iridescenceMap:N,iridescenceThicknessMap:H,sheen:U,sheenColorMap:q,sheenRoughnessMap:fe,specularMap:de,specularColorMap:ee,specularIntensityMap:_e,transmission:D,transmissionMap:Z,thicknessMap:Ie,gradientMap:be,opaque:M.transparent===!1&&M.blending===is&&M.alphaToCoverage===!1,alphaMap:Ce,alphaTest:Ae,alphaHash:Te,combine:M.combine,mapUv:Pe&&y(M.map.channel),aoMapUv:le&&y(M.aoMap.channel),lightMapUv:he&&y(M.lightMap.channel),bumpMapUv:ve&&y(M.bumpMap.channel),normalMapUv:ye&&y(M.normalMap.channel),displacementMapUv:De&&y(M.displacementMap.channel),emissiveMapUv:Ee&&y(M.emissiveMap.channel),metalnessMapUv:we&&y(M.metalnessMap.channel),roughnessMapUv:Ge&&y(M.roughnessMap.channel),anisotropyMapUv:B&&y(M.anisotropyMap.channel),clearcoatMapUv:X&&y(M.clearcoatMap.channel),clearcoatNormalMapUv:Y&&y(M.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:J&&y(M.clearcoatRoughnessMap.channel),iridescenceMapUv:N&&y(M.iridescenceMap.channel),iridescenceThicknessMapUv:H&&y(M.iridescenceThicknessMap.channel),sheenColorMapUv:q&&y(M.sheenColorMap.channel),sheenRoughnessMapUv:fe&&y(M.sheenRoughnessMap.channel),specularMapUv:de&&y(M.specularMap.channel),specularColorMapUv:ee&&y(M.specularColorMap.channel),specularIntensityMapUv:_e&&y(M.specularIntensityMap.channel),transmissionMapUv:Z&&y(M.transmissionMap.channel),thicknessMapUv:Ie&&y(M.thicknessMap.channel),alphaMapUv:Ce&&y(M.alphaMap.channel),vertexTangents:!!z.attributes.tangent&&(ye||qe),vertexColors:M.vertexColors,vertexAlphas:M.vertexColors===!0&&!!z.attributes.color&&z.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!z.attributes.uv&&(Pe||Ce),fog:!!I,useFog:M.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:M.flatShading===!0&&M.wireframe===!1,sizeAttenuation:M.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:re,skinning:E.isSkinnedMesh===!0,morphTargets:z.morphAttributes.position!==void 0,morphNormals:z.morphAttributes.normal!==void 0,morphColors:z.morphAttributes.color!==void 0,morphTargetsCount:ce,morphTextureStride:ie,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:M.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Ze,decodeVideoTexture:Pe&&M.map.isVideoTexture===!0&&ht.getTransfer(M.map.colorSpace)===wt,decodeVideoTextureEmissive:Ee&&M.emissiveMap.isVideoTexture===!0&&ht.getTransfer(M.emissiveMap.colorSpace)===wt,premultipliedAlpha:M.premultipliedAlpha,doubleSided:M.side===pt,flipSided:M.side===gn,useDepthPacking:M.depthPacking>=0,depthPacking:M.depthPacking||0,index0AttributeName:M.index0AttributeName,extensionClipCullDistance:Oe&&M.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Oe&&M.extensions.multiDraw===!0||ue)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:M.customProgramCacheKey()};return gt.vertexUv1s=c.has(1),gt.vertexUv2s=c.has(2),gt.vertexUv3s=c.has(3),c.clear(),gt}function h(M){let S=[];if(M.shaderID?S.push(M.shaderID):(S.push(M.customVertexShaderID),S.push(M.customFragmentShaderID)),M.defines!==void 0)for(let R in M.defines)S.push(R),S.push(M.defines[R]);return M.isRawShaderMaterial===!1&&(b(S,M),w(S,M),S.push(i.outputColorSpace)),S.push(M.customProgramCacheKey),S.join()}function b(M,S){M.push(S.precision),M.push(S.outputColorSpace),M.push(S.envMapMode),M.push(S.envMapCubeUVHeight),M.push(S.mapUv),M.push(S.alphaMapUv),M.push(S.lightMapUv),M.push(S.aoMapUv),M.push(S.bumpMapUv),M.push(S.normalMapUv),M.push(S.displacementMapUv),M.push(S.emissiveMapUv),M.push(S.metalnessMapUv),M.push(S.roughnessMapUv),M.push(S.anisotropyMapUv),M.push(S.clearcoatMapUv),M.push(S.clearcoatNormalMapUv),M.push(S.clearcoatRoughnessMapUv),M.push(S.iridescenceMapUv),M.push(S.iridescenceThicknessMapUv),M.push(S.sheenColorMapUv),M.push(S.sheenRoughnessMapUv),M.push(S.specularMapUv),M.push(S.specularColorMapUv),M.push(S.specularIntensityMapUv),M.push(S.transmissionMapUv),M.push(S.thicknessMapUv),M.push(S.combine),M.push(S.fogExp2),M.push(S.sizeAttenuation),M.push(S.morphTargetsCount),M.push(S.morphAttributeCount),M.push(S.numDirLights),M.push(S.numPointLights),M.push(S.numSpotLights),M.push(S.numSpotLightMaps),M.push(S.numHemiLights),M.push(S.numRectAreaLights),M.push(S.numDirLightShadows),M.push(S.numPointLightShadows),M.push(S.numSpotLightShadows),M.push(S.numSpotLightShadowsWithMaps),M.push(S.numLightProbes),M.push(S.shadowMapType),M.push(S.toneMapping),M.push(S.numClippingPlanes),M.push(S.numClipIntersection),M.push(S.depthPacking)}function w(M,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),M.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),M.push(a.mask)}function g(M){let S=x[M.type],R;if(S){let P=Yi[S];R=Gp.clone(P.uniforms)}else R=M.uniforms;return R}function v(M,S){let R;for(let P=0,E=u.length;P<E;P++){let I=u[P];if(I.cacheKey===S){R=I,++R.usedTimes;break}}return R===void 0&&(R=new Bv(i,S,M,s),u.push(R)),R}function _(M){if(--M.usedTimes===0){let S=u.indexOf(M);u[S]=u[u.length-1],u.pop(),M.destroy()}}function A(M){l.remove(M)}function T(){l.dispose()}return{getParameters:m,getProgramCacheKey:h,getUniforms:g,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:T}}function kv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Vv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function f0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function h0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,p,d,x,y,m){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:p,material:d,groupOrder:x,renderOrder:f.renderOrder,z:y,group:m},i[e]=h):(h.id=f.id,h.object=f,h.geometry=p,h.material=d,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=m),e++,h}function a(f,p,d,x,y,m){let h=o(f,p,d,x,y,m);d.transmission>0?n.push(h):d.transparent===!0?r.push(h):t.push(h)}function l(f,p,d,x,y,m){let h=o(f,p,d,x,y,m);d.transmission>0?n.unshift(h):d.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,p){t.length>1&&t.sort(f||Vv),n.length>1&&n.sort(p||f0),r.length>1&&r.sort(p||f0)}function u(){for(let f=e,p=i.length;f<p;f++){let d=i[f];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Gv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new h0,i.set(n,[o])):r>=s.length?(o=new h0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function Hv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new W,color:new Ve};break;case"SpotLight":t={position:new W,direction:new W,color:new Ve,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new W,color:new Ve,distance:0,decay:0};break;case"HemisphereLight":t={direction:new W,skyColor:new Ve,groundColor:new Ve};break;case"RectAreaLight":t={color:new Ve,position:new W,halfWidth:new W,halfHeight:new W};break}return i[e.id]=t,t}}}function Wv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Fe,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Xv=0;function qv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Yv(i){let e=new Hv,t=Wv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new W);let r=new W,s=new lt,o=new lt;function a(c){let u=0,f=0,p=0;for(let M=0;M<9;M++)n.probe[M].set(0,0,0);let d=0,x=0,y=0,m=0,h=0,b=0,w=0,g=0,v=0,_=0,A=0;c.sort(qv);for(let M=0,S=c.length;M<S;M++){let R=c[M],P=R.color,E=R.intensity,I=R.distance,z=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=P.r*E,f+=P.g*E,p+=P.b*E;else if(R.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(R.sh.coefficients[k],E);A++}else if(R.isDirectionalLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let Q=R.shadow,j=t.get(R);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.directionalShadow[d]=j,n.directionalShadowMap[d]=z,n.directionalShadowMatrix[d]=R.shadow.matrix,b++}n.directional[d]=k,d++}else if(R.isSpotLight){let k=e.get(R);k.position.setFromMatrixPosition(R.matrixWorld),k.color.copy(P).multiplyScalar(E),k.distance=I,k.coneCos=Math.cos(R.angle),k.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),k.decay=R.decay,n.spot[y]=k;let Q=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,Q.updateMatrices(R),R.castShadow&&_++),n.spotLightMatrix[y]=Q.matrix,R.castShadow){let j=t.get(R);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=z,g++}y++}else if(R.isRectAreaLight){let k=e.get(R);k.color.copy(P).multiplyScalar(E),k.halfWidth.set(R.width*.5,0,0),k.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=k,m++}else if(R.isPointLight){let k=e.get(R);if(k.color.copy(R.color).multiplyScalar(R.intensity),k.distance=R.distance,k.decay=R.decay,R.castShadow){let Q=R.shadow,j=t.get(R);j.shadowIntensity=Q.intensity,j.shadowBias=Q.bias,j.shadowNormalBias=Q.normalBias,j.shadowRadius=Q.radius,j.shadowMapSize=Q.mapSize,j.shadowCameraNear=Q.camera.near,j.shadowCameraFar=Q.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=z,n.pointShadowMatrix[x]=R.shadow.matrix,w++}n.point[x]=k,x++}else if(R.isHemisphereLight){let k=e.get(R);k.skyColor.copy(R.color).multiplyScalar(E),k.groundColor.copy(R.groundColor).multiplyScalar(E),n.hemi[h]=k,h++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ne.LTC_FLOAT_1,n.rectAreaLTC2=Ne.LTC_FLOAT_2):(n.rectAreaLTC1=Ne.LTC_HALF_1,n.rectAreaLTC2=Ne.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=p;let T=n.hash;(T.directionalLength!==d||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==m||T.hemiLength!==h||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==g||T.numSpotMaps!==v||T.numLightProbes!==A)&&(n.directional.length=d,n.spot.length=y,n.rectArea.length=m,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=g+v-_,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,T.directionalLength=d,T.pointLength=x,T.spotLength=y,T.rectAreaLength=m,T.hemiLength=h,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=g,T.numSpotMaps=v,T.numLightProbes=A,n.version=Xv++)}function l(c,u){let f=0,p=0,d=0,x=0,y=0,m=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let w=c[h];if(w.isDirectionalLight){let g=n.directional[f];g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),f++}else if(w.isSpotLight){let g=n.spot[d];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(m),d++}else if(w.isRectAreaLight){let g=n.rectArea[x];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),o.identity(),s.copy(w.matrixWorld),s.premultiply(m),o.extractRotation(s),g.halfWidth.set(w.width*.5,0,0),g.halfHeight.set(0,w.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let g=n.point[p];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(m),p++}else if(w.isHemisphereLight){let g=n.hemi[y];g.direction.setFromMatrixPosition(w.matrixWorld),g.direction.transformDirection(m),y++}}}return{setup:a,setupView:l,state:n}}function d0(i){let e=new Yv(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function Zv(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new d0(i),e.set(r,[a])):s>=o.length?(a=new d0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var Jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Kv=`uniform sampler2D shadow_pass;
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
}`;function $v(i,e,t){let n=new fo,r=new Fe,s=new Fe,o=new St,a=new fc({depthPacking:Ip}),l=new hc,c={},u=t.maxTextureSize,f={[Ti]:gn,[gn]:Ti,[pt]:pt},p=new bt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Fe},radius:{value:4}},vertexShader:Jv,fragmentShader:Kv}),d=p.clone();d.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new et(x,p),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Na;let h=this.type;this.render=function(_,A,T){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||_.length===0)return;let M=i.getRenderTarget(),S=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),P=i.state;P.setBlending(dr),P.buffers.depth.getReversed()===!0?P.buffers.color.setClear(0,0,0,0):P.buffers.color.setClear(1,1,1,1),P.buffers.depth.setTest(!0),P.setScissorTest(!1);let E=h!==Xi&&this.type===Xi,I=h===Xi&&this.type!==Xi;for(let z=0,k=_.length;z<k;z++){let Q=_[z],j=Q.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",Q,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let xe=j.getFrameExtents();if(r.multiply(xe),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/xe.x),r.x=s.x*xe.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/xe.y),r.y=s.y*xe.y,j.mapSize.y=s.y)),j.map===null||E===!0||I===!0){let ce=this.type!==Xi?{minFilter:kn,magFilter:kn}:{};j.map!==null&&j.map.dispose(),j.map=new ai(r.x,r.y,ce),j.map.texture.name=Q.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let $=j.getViewportCount();for(let ce=0;ce<$;ce++){let ie=j.getViewport(ce);o.set(s.x*ie.x,s.y*ie.y,s.x*ie.z,s.y*ie.w),P.viewport(o),j.updateMatrices(Q,ce),n=j.getFrustum(),g(A,T,j.camera,Q,this.type)}j.isPointLightShadow!==!0&&this.type===Xi&&b(j,T),j.needsUpdate=!1}h=this.type,m.needsUpdate=!1,i.setRenderTarget(M,S,R)};function b(_,A){let T=e.update(y);p.defines.VSM_SAMPLES!==_.blurSamples&&(p.defines.VSM_SAMPLES=_.blurSamples,d.defines.VSM_SAMPLES=_.blurSamples,p.needsUpdate=!0,d.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new ai(r.x,r.y)),p.uniforms.shadow_pass.value=_.map.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,T,p,y,null),d.uniforms.shadow_pass.value=_.mapPass.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,T,d,y,null)}function w(_,A,T,M){let S=null,R=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)S=R;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let P=S.uuid,E=A.uuid,I=c[P];I===void 0&&(I={},c[P]=I);let z=I[E];z===void 0&&(z=S.clone(),I[E]=z,A.addEventListener("dispose",v)),S=z}if(S.visible=A.visible,S.wireframe=A.wireframe,M===Xi?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let P=i.properties.get(S);P.light=T}return S}function g(_,A,T,M,S){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&S===Xi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let E=e.update(_),I=_.material;if(Array.isArray(I)){let z=E.groups;for(let k=0,Q=z.length;k<Q;k++){let j=z[k],xe=I[j.materialIndex];if(xe&&xe.visible){let $=w(_,xe,M,S);_.onBeforeShadow(i,_,A,T,E,$,j),i.renderBufferDirect(T,null,E,$,_,j),_.onAfterShadow(i,_,A,T,E,$,j)}}}else if(I.visible){let z=w(_,I,M,S);_.onBeforeShadow(i,_,A,T,E,z,null),i.renderBufferDirect(T,null,E,z,_,null),_.onAfterShadow(i,_,A,T,E,z,null)}}let P=_.children;for(let E=0,I=P.length;E<I;E++)g(P[E],A,T,M,S)}function v(_){_.target.removeEventListener("dispose",v);for(let T in c){let M=c[T],S=_.target.uuid;S in M&&(M[S].dispose(),delete M[S])}}}var jv={[wc]:Tc,[Ac]:Rc,[Ec]:Ic,[rs]:Cc,[Tc]:wc,[Rc]:Ac,[Ic]:Ec,[Cc]:rs};function Qv(i,e){function t(){let Z=!1,Ie=new St,be=null,Ce=new St(0,0,0,0);return{setMask:function(Ae){be!==Ae&&!Z&&(i.colorMask(Ae,Ae,Ae,Ae),be=Ae)},setLocked:function(Ae){Z=Ae},setClear:function(Ae,Te,Oe,Ze,gt){gt===!0&&(Ae*=Ze,Te*=Ze,Oe*=Ze),Ie.set(Ae,Te,Oe,Ze),Ce.equals(Ie)===!1&&(i.clearColor(Ae,Te,Oe,Ze),Ce.copy(Ie))},reset:function(){Z=!1,be=null,Ce.set(-1,0,0,0)}}}function n(){let Z=!1,Ie=!1,be=null,Ce=null,Ae=null;return{setReversed:function(Te){if(Ie!==Te){let Oe=e.get("EXT_clip_control");Te?Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.ZERO_TO_ONE_EXT):Oe.clipControlEXT(Oe.LOWER_LEFT_EXT,Oe.NEGATIVE_ONE_TO_ONE_EXT),Ie=Te;let Ze=Ae;Ae=null,this.setClear(Ze)}},getReversed:function(){return Ie},setTest:function(Te){Te?G(i.DEPTH_TEST):re(i.DEPTH_TEST)},setMask:function(Te){be!==Te&&!Z&&(i.depthMask(Te),be=Te)},setFunc:function(Te){if(Ie&&(Te=jv[Te]),Ce!==Te){switch(Te){case wc:i.depthFunc(i.NEVER);break;case Tc:i.depthFunc(i.ALWAYS);break;case Ac:i.depthFunc(i.LESS);break;case rs:i.depthFunc(i.LEQUAL);break;case Ec:i.depthFunc(i.EQUAL);break;case Cc:i.depthFunc(i.GEQUAL);break;case Rc:i.depthFunc(i.GREATER);break;case Ic:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ce=Te}},setLocked:function(Te){Z=Te},setClear:function(Te){Ae!==Te&&(Ie&&(Te=1-Te),i.clearDepth(Te),Ae=Te)},reset:function(){Z=!1,be=null,Ce=null,Ae=null,Ie=!1}}}function r(){let Z=!1,Ie=null,be=null,Ce=null,Ae=null,Te=null,Oe=null,Ze=null,gt=null;return{setTest:function(xt){Z||(xt?G(i.STENCIL_TEST):re(i.STENCIL_TEST))},setMask:function(xt){Ie!==xt&&!Z&&(i.stencilMask(xt),Ie=xt)},setFunc:function(xt,nr,Oi){(be!==xt||Ce!==nr||Ae!==Oi)&&(i.stencilFunc(xt,nr,Oi),be=xt,Ce=nr,Ae=Oi)},setOp:function(xt,nr,Oi){(Te!==xt||Oe!==nr||Ze!==Oi)&&(i.stencilOp(xt,nr,Oi),Te=xt,Oe=nr,Ze=Oi)},setLocked:function(xt){Z=xt},setClear:function(xt){gt!==xt&&(i.clearStencil(xt),gt=xt)},reset:function(){Z=!1,Ie=null,be=null,Ce=null,Ae=null,Te=null,Oe=null,Ze=null,gt=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},p=new WeakMap,d=[],x=null,y=!1,m=null,h=null,b=null,w=null,g=null,v=null,_=null,A=new Ve(0,0,0),T=0,M=!1,S=null,R=null,P=null,E=null,I=null,z=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,Q=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(Q=parseFloat(/^WebGL (\d)/.exec(j)[1]),k=Q>=1):j.indexOf("OpenGL ES")!==-1&&(Q=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),k=Q>=2);let xe=null,$={},ce=i.getParameter(i.SCISSOR_BOX),ie=i.getParameter(i.VIEWPORT),te=new St().fromArray(ce),Se=new St().fromArray(ie);function oe(Z,Ie,be,Ce){let Ae=new Uint8Array(4),Te=i.createTexture();i.bindTexture(Z,Te),i.texParameteri(Z,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Z,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Oe=0;Oe<be;Oe++)Z===i.TEXTURE_3D||Z===i.TEXTURE_2D_ARRAY?i.texImage3D(Ie,0,i.RGBA,1,1,Ce,0,i.RGBA,i.UNSIGNED_BYTE,Ae):i.texImage2D(Ie+Oe,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,Ae);return Te}let K={};K[i.TEXTURE_2D]=oe(i.TEXTURE_2D,i.TEXTURE_2D,1),K[i.TEXTURE_CUBE_MAP]=oe(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),K[i.TEXTURE_2D_ARRAY]=oe(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),K[i.TEXTURE_3D]=oe(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),G(i.DEPTH_TEST),o.setFunc(rs),ve(!1),ye(Gf),G(i.CULL_FACE),le(dr);function G(Z){u[Z]!==!0&&(i.enable(Z),u[Z]=!0)}function re(Z){u[Z]!==!1&&(i.disable(Z),u[Z]=!1)}function ne(Z,Ie){return f[Z]!==Ie?(i.bindFramebuffer(Z,Ie),f[Z]=Ie,Z===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=Ie),Z===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=Ie),!0):!1}function ue(Z,Ie){let be=d,Ce=!1;if(Z){be=p.get(Ie),be===void 0&&(be=[],p.set(Ie,be));let Ae=Z.textures;if(be.length!==Ae.length||be[0]!==i.COLOR_ATTACHMENT0){for(let Te=0,Oe=Ae.length;Te<Oe;Te++)be[Te]=i.COLOR_ATTACHMENT0+Te;be.length=Ae.length,Ce=!0}}else be[0]!==i.BACK&&(be[0]=i.BACK,Ce=!0);Ce&&i.drawBuffers(be)}function Pe(Z){return x!==Z?(i.useProgram(Z),x=Z,!0):!1}let ge={[Dr]:i.FUNC_ADD,[np]:i.FUNC_SUBTRACT,[ip]:i.FUNC_REVERSE_SUBTRACT};ge[rp]=i.MIN,ge[sp]=i.MAX;let L={[op]:i.ZERO,[ap]:i.ONE,[lp]:i.SRC_COLOR,[Xl]:i.SRC_ALPHA,[pp]:i.SRC_ALPHA_SATURATE,[hp]:i.DST_COLOR,[up]:i.DST_ALPHA,[cp]:i.ONE_MINUS_SRC_COLOR,[ql]:i.ONE_MINUS_SRC_ALPHA,[dp]:i.ONE_MINUS_DST_COLOR,[fp]:i.ONE_MINUS_DST_ALPHA,[mp]:i.CONSTANT_COLOR,[gp]:i.ONE_MINUS_CONSTANT_COLOR,[xp]:i.CONSTANT_ALPHA,[vp]:i.ONE_MINUS_CONSTANT_ALPHA};function le(Z,Ie,be,Ce,Ae,Te,Oe,Ze,gt,xt){if(Z===dr){y===!0&&(re(i.BLEND),y=!1);return}if(y===!1&&(G(i.BLEND),y=!0),Z!==tp){if(Z!==m||xt!==M){if((h!==Dr||g!==Dr)&&(i.blendEquation(i.FUNC_ADD),h=Dr,g=Dr),xt)switch(Z){case is:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFunc(i.ONE,i.ONE);break;case Hf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Wf:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}else switch(Z){case is:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Vn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Hf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Wf:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Z);break}b=null,w=null,v=null,_=null,A.set(0,0,0),T=0,m=Z,M=xt}return}Ae=Ae||Ie,Te=Te||be,Oe=Oe||Ce,(Ie!==h||Ae!==g)&&(i.blendEquationSeparate(ge[Ie],ge[Ae]),h=Ie,g=Ae),(be!==b||Ce!==w||Te!==v||Oe!==_)&&(i.blendFuncSeparate(L[be],L[Ce],L[Te],L[Oe]),b=be,w=Ce,v=Te,_=Oe),(Ze.equals(A)===!1||gt!==T)&&(i.blendColor(Ze.r,Ze.g,Ze.b,gt),A.copy(Ze),T=gt),m=Z,M=!1}function he(Z,Ie){Z.side===pt?re(i.CULL_FACE):G(i.CULL_FACE);let be=Z.side===gn;Ie&&(be=!be),ve(be),Z.blending===is&&Z.transparent===!1?le(dr):le(Z.blending,Z.blendEquation,Z.blendSrc,Z.blendDst,Z.blendEquationAlpha,Z.blendSrcAlpha,Z.blendDstAlpha,Z.blendColor,Z.blendAlpha,Z.premultipliedAlpha),o.setFunc(Z.depthFunc),o.setTest(Z.depthTest),o.setMask(Z.depthWrite),s.setMask(Z.colorWrite);let Ce=Z.stencilWrite;a.setTest(Ce),Ce&&(a.setMask(Z.stencilWriteMask),a.setFunc(Z.stencilFunc,Z.stencilRef,Z.stencilFuncMask),a.setOp(Z.stencilFail,Z.stencilZFail,Z.stencilZPass)),Ee(Z.polygonOffset,Z.polygonOffsetFactor,Z.polygonOffsetUnits),Z.alphaToCoverage===!0?G(i.SAMPLE_ALPHA_TO_COVERAGE):re(i.SAMPLE_ALPHA_TO_COVERAGE)}function ve(Z){S!==Z&&(Z?i.frontFace(i.CW):i.frontFace(i.CCW),S=Z)}function ye(Z){Z!==jd?(G(i.CULL_FACE),Z!==R&&(Z===Gf?i.cullFace(i.BACK):Z===Qd?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):re(i.CULL_FACE),R=Z}function De(Z){Z!==P&&(k&&i.lineWidth(Z),P=Z)}function Ee(Z,Ie,be){Z?(G(i.POLYGON_OFFSET_FILL),(E!==Ie||I!==be)&&(i.polygonOffset(Ie,be),E=Ie,I=be)):re(i.POLYGON_OFFSET_FILL)}function we(Z){Z?G(i.SCISSOR_TEST):re(i.SCISSOR_TEST)}function Ge(Z){Z===void 0&&(Z=i.TEXTURE0+z-1),xe!==Z&&(i.activeTexture(Z),xe=Z)}function qe(Z,Ie,be){be===void 0&&(xe===null?be=i.TEXTURE0+z-1:be=xe);let Ce=$[be];Ce===void 0&&(Ce={type:void 0,texture:void 0},$[be]=Ce),(Ce.type!==Z||Ce.texture!==Ie)&&(xe!==be&&(i.activeTexture(be),xe=be),i.bindTexture(Z,Ie||K[Z]),Ce.type=Z,Ce.texture=Ie)}function V(){let Z=$[xe];Z!==void 0&&Z.type!==void 0&&(i.bindTexture(Z.type,null),Z.type=void 0,Z.texture=void 0)}function F(){try{i.compressedTexImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function C(){try{i.compressedTexImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function U(){try{i.texSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function D(){try{i.texSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function B(){try{i.compressedTexSubImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function X(){try{i.compressedTexSubImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function Y(){try{i.texStorage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function J(){try{i.texStorage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function N(){try{i.texImage2D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function H(){try{i.texImage3D(...arguments)}catch(Z){console.error("THREE.WebGLState:",Z)}}function q(Z){te.equals(Z)===!1&&(i.scissor(Z.x,Z.y,Z.z,Z.w),te.copy(Z))}function fe(Z){Se.equals(Z)===!1&&(i.viewport(Z.x,Z.y,Z.z,Z.w),Se.copy(Z))}function de(Z,Ie){let be=c.get(Ie);be===void 0&&(be=new WeakMap,c.set(Ie,be));let Ce=be.get(Z);Ce===void 0&&(Ce=i.getUniformBlockIndex(Ie,Z.name),be.set(Z,Ce))}function ee(Z,Ie){let Ce=c.get(Ie).get(Z);l.get(Ie)!==Ce&&(i.uniformBlockBinding(Ie,Ce,Z.__bindingPointIndex),l.set(Ie,Ce))}function _e(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},xe=null,$={},f={},p=new WeakMap,d=[],x=null,y=!1,m=null,h=null,b=null,w=null,g=null,v=null,_=null,A=new Ve(0,0,0),T=0,M=!1,S=null,R=null,P=null,E=null,I=null,te.set(0,0,i.canvas.width,i.canvas.height),Se.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:G,disable:re,bindFramebuffer:ne,drawBuffers:ue,useProgram:Pe,setBlending:le,setMaterial:he,setFlipSided:ve,setCullFace:ye,setLineWidth:De,setPolygonOffset:Ee,setScissorTest:we,activeTexture:Ge,bindTexture:qe,unbindTexture:V,compressedTexImage2D:F,compressedTexImage3D:C,texImage2D:N,texImage3D:H,updateUBOMapping:de,uniformBlockBinding:ee,texStorage2D:Y,texStorage3D:J,texSubImage2D:U,texSubImage3D:D,compressedTexSubImage2D:B,compressedTexSubImage3D:X,scissor:q,viewport:fe,reset:_e}}function ey(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Fe,u=new WeakMap,f,p=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(V,F){return d?new OffscreenCanvas(V,F):io("canvas")}function y(V,F,C){let U=1,D=qe(V);if((D.width>C||D.height>C)&&(U=C/Math.max(D.width,D.height)),U<1)if(typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&V instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&V instanceof ImageBitmap||typeof VideoFrame<"u"&&V instanceof VideoFrame){let B=Math.floor(U*D.width),X=Math.floor(U*D.height);f===void 0&&(f=x(B,X));let Y=F?x(B,X):f;return Y.width=B,Y.height=X,Y.getContext("2d").drawImage(V,0,0,B,X),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+D.width+"x"+D.height+") to ("+B+"x"+X+")."),Y}else return"data"in V&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+D.width+"x"+D.height+")."),V;return V}function m(V){return V.generateMipmaps}function h(V){i.generateMipmap(V)}function b(V){return V.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:V.isWebGL3DRenderTarget?i.TEXTURE_3D:V.isWebGLArrayRenderTarget||V.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(V,F,C,U,D=!1){if(V!==null){if(i[V]!==void 0)return i[V];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+V+"'")}let B=F;if(F===i.RED&&(C===i.FLOAT&&(B=i.R32F),C===i.HALF_FLOAT&&(B=i.R16F),C===i.UNSIGNED_BYTE&&(B=i.R8)),F===i.RED_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.R8UI),C===i.UNSIGNED_SHORT&&(B=i.R16UI),C===i.UNSIGNED_INT&&(B=i.R32UI),C===i.BYTE&&(B=i.R8I),C===i.SHORT&&(B=i.R16I),C===i.INT&&(B=i.R32I)),F===i.RG&&(C===i.FLOAT&&(B=i.RG32F),C===i.HALF_FLOAT&&(B=i.RG16F),C===i.UNSIGNED_BYTE&&(B=i.RG8)),F===i.RG_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.RG8UI),C===i.UNSIGNED_SHORT&&(B=i.RG16UI),C===i.UNSIGNED_INT&&(B=i.RG32UI),C===i.BYTE&&(B=i.RG8I),C===i.SHORT&&(B=i.RG16I),C===i.INT&&(B=i.RG32I)),F===i.RGB_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.RGB8UI),C===i.UNSIGNED_SHORT&&(B=i.RGB16UI),C===i.UNSIGNED_INT&&(B=i.RGB32UI),C===i.BYTE&&(B=i.RGB8I),C===i.SHORT&&(B=i.RGB16I),C===i.INT&&(B=i.RGB32I)),F===i.RGBA_INTEGER&&(C===i.UNSIGNED_BYTE&&(B=i.RGBA8UI),C===i.UNSIGNED_SHORT&&(B=i.RGBA16UI),C===i.UNSIGNED_INT&&(B=i.RGBA32UI),C===i.BYTE&&(B=i.RGBA8I),C===i.SHORT&&(B=i.RGBA16I),C===i.INT&&(B=i.RGBA32I)),F===i.RGB&&(C===i.UNSIGNED_INT_5_9_9_9_REV&&(B=i.RGB9_E5),C===i.UNSIGNED_INT_10F_11F_11F_REV&&(B=i.R11F_G11F_B10F)),F===i.RGBA){let X=D?ga:ht.getTransfer(U);C===i.FLOAT&&(B=i.RGBA32F),C===i.HALF_FLOAT&&(B=i.RGBA16F),C===i.UNSIGNED_BYTE&&(B=X===wt?i.SRGB8_ALPHA8:i.RGBA8),C===i.UNSIGNED_SHORT_4_4_4_4&&(B=i.RGBA4),C===i.UNSIGNED_SHORT_5_5_5_1&&(B=i.RGB5_A1)}return(B===i.R16F||B===i.R32F||B===i.RG16F||B===i.RG32F||B===i.RGBA16F||B===i.RGBA32F)&&e.get("EXT_color_buffer_float"),B}function g(V,F){let C;return V?F===null||F===qi||F===_o?C=i.DEPTH24_STENCIL8:F===Ci?C=i.DEPTH32F_STENCIL8:F===vo&&(C=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):F===null||F===qi||F===_o?C=i.DEPTH_COMPONENT24:F===Ci?C=i.DEPTH_COMPONENT32F:F===vo&&(C=i.DEPTH_COMPONENT16),C}function v(V,F){return m(V)===!0||V.isFramebufferTexture&&V.minFilter!==kn&&V.minFilter!==Wt?Math.log2(Math.max(F.width,F.height))+1:V.mipmaps!==void 0&&V.mipmaps.length>0?V.mipmaps.length:V.isCompressedTexture&&Array.isArray(V.image)?F.mipmaps.length:1}function _(V){let F=V.target;F.removeEventListener("dispose",_),T(F),F.isVideoTexture&&u.delete(F)}function A(V){let F=V.target;F.removeEventListener("dispose",A),S(F)}function T(V){let F=n.get(V);if(F.__webglInit===void 0)return;let C=V.source,U=p.get(C);if(U){let D=U[F.__cacheKey];D.usedTimes--,D.usedTimes===0&&M(V),Object.keys(U).length===0&&p.delete(C)}n.remove(V)}function M(V){let F=n.get(V);i.deleteTexture(F.__webglTexture);let C=V.source,U=p.get(C);delete U[F.__cacheKey],o.memory.textures--}function S(V){let F=n.get(V);if(V.depthTexture&&(V.depthTexture.dispose(),n.remove(V.depthTexture)),V.isWebGLCubeRenderTarget)for(let U=0;U<6;U++){if(Array.isArray(F.__webglFramebuffer[U]))for(let D=0;D<F.__webglFramebuffer[U].length;D++)i.deleteFramebuffer(F.__webglFramebuffer[U][D]);else i.deleteFramebuffer(F.__webglFramebuffer[U]);F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer[U])}else{if(Array.isArray(F.__webglFramebuffer))for(let U=0;U<F.__webglFramebuffer.length;U++)i.deleteFramebuffer(F.__webglFramebuffer[U]);else i.deleteFramebuffer(F.__webglFramebuffer);if(F.__webglDepthbuffer&&i.deleteRenderbuffer(F.__webglDepthbuffer),F.__webglMultisampledFramebuffer&&i.deleteFramebuffer(F.__webglMultisampledFramebuffer),F.__webglColorRenderbuffer)for(let U=0;U<F.__webglColorRenderbuffer.length;U++)F.__webglColorRenderbuffer[U]&&i.deleteRenderbuffer(F.__webglColorRenderbuffer[U]);F.__webglDepthRenderbuffer&&i.deleteRenderbuffer(F.__webglDepthRenderbuffer)}let C=V.textures;for(let U=0,D=C.length;U<D;U++){let B=n.get(C[U]);B.__webglTexture&&(i.deleteTexture(B.__webglTexture),o.memory.textures--),n.remove(C[U])}n.remove(V)}let R=0;function P(){R=0}function E(){let V=R;return V>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+V+" texture units while this GPU supports only "+r.maxTextures),R+=1,V}function I(V){let F=[];return F.push(V.wrapS),F.push(V.wrapT),F.push(V.wrapR||0),F.push(V.magFilter),F.push(V.minFilter),F.push(V.anisotropy),F.push(V.internalFormat),F.push(V.format),F.push(V.type),F.push(V.generateMipmaps),F.push(V.premultiplyAlpha),F.push(V.flipY),F.push(V.unpackAlignment),F.push(V.colorSpace),F.join()}function z(V,F){let C=n.get(V);if(V.isVideoTexture&&we(V),V.isRenderTargetTexture===!1&&V.isExternalTexture!==!0&&V.version>0&&C.__version!==V.version){let U=V.image;if(U===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(U.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{K(C,V,F);return}}else V.isExternalTexture&&(C.__webglTexture=V.sourceTexture?V.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,C.__webglTexture,i.TEXTURE0+F)}function k(V,F){let C=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&C.__version!==V.version){K(C,V,F);return}t.bindTexture(i.TEXTURE_2D_ARRAY,C.__webglTexture,i.TEXTURE0+F)}function Q(V,F){let C=n.get(V);if(V.isRenderTargetTexture===!1&&V.version>0&&C.__version!==V.version){K(C,V,F);return}t.bindTexture(i.TEXTURE_3D,C.__webglTexture,i.TEXTURE0+F)}function j(V,F){let C=n.get(V);if(V.version>0&&C.__version!==V.version){G(C,V,F);return}t.bindTexture(i.TEXTURE_CUBE_MAP,C.__webglTexture,i.TEXTURE0+F)}let xe={[Pn]:i.REPEAT,[Ir]:i.CLAMP_TO_EDGE,[Vi]:i.MIRRORED_REPEAT},$={[kn]:i.NEAREST,[Cp]:i.NEAREST_MIPMAP_NEAREST,[Oa]:i.NEAREST_MIPMAP_LINEAR,[Wt]:i.LINEAR,[Lc]:i.LINEAR_MIPMAP_NEAREST,[xn]:i.LINEAR_MIPMAP_LINEAR},ce={[Dp]:i.NEVER,[Op]:i.ALWAYS,[Lp]:i.LESS,[eh]:i.LEQUAL,[Up]:i.EQUAL,[Bp]:i.GEQUAL,[Fp]:i.GREATER,[Np]:i.NOTEQUAL};function ie(V,F){if(F.type===Ci&&e.has("OES_texture_float_linear")===!1&&(F.magFilter===Wt||F.magFilter===Lc||F.magFilter===Oa||F.magFilter===xn||F.minFilter===Wt||F.minFilter===Lc||F.minFilter===Oa||F.minFilter===xn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(V,i.TEXTURE_WRAP_S,xe[F.wrapS]),i.texParameteri(V,i.TEXTURE_WRAP_T,xe[F.wrapT]),(V===i.TEXTURE_3D||V===i.TEXTURE_2D_ARRAY)&&i.texParameteri(V,i.TEXTURE_WRAP_R,xe[F.wrapR]),i.texParameteri(V,i.TEXTURE_MAG_FILTER,$[F.magFilter]),i.texParameteri(V,i.TEXTURE_MIN_FILTER,$[F.minFilter]),F.compareFunction&&(i.texParameteri(V,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(V,i.TEXTURE_COMPARE_FUNC,ce[F.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(F.magFilter===kn||F.minFilter!==Oa&&F.minFilter!==xn||F.type===Ci&&e.has("OES_texture_float_linear")===!1)return;if(F.anisotropy>1||n.get(F).__currentAnisotropy){let C=e.get("EXT_texture_filter_anisotropic");i.texParameterf(V,C.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(F.anisotropy,r.getMaxAnisotropy())),n.get(F).__currentAnisotropy=F.anisotropy}}}function te(V,F){let C=!1;V.__webglInit===void 0&&(V.__webglInit=!0,F.addEventListener("dispose",_));let U=F.source,D=p.get(U);D===void 0&&(D={},p.set(U,D));let B=I(F);if(B!==V.__cacheKey){D[B]===void 0&&(D[B]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,C=!0),D[B].usedTimes++;let X=D[V.__cacheKey];X!==void 0&&(D[V.__cacheKey].usedTimes--,X.usedTimes===0&&M(F)),V.__cacheKey=B,V.__webglTexture=D[B].texture}return C}function Se(V,F,C){return Math.floor(Math.floor(V/C)/F)}function oe(V,F,C,U){let B=V.updateRanges;if(B.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,F.width,F.height,C,U,F.data);else{B.sort((H,q)=>H.start-q.start);let X=0;for(let H=1;H<B.length;H++){let q=B[X],fe=B[H],de=q.start+q.count,ee=Se(fe.start,F.width,4),_e=Se(q.start,F.width,4);fe.start<=de+1&&ee===_e&&Se(fe.start+fe.count-1,F.width,4)===ee?q.count=Math.max(q.count,fe.start+fe.count-q.start):(++X,B[X]=fe)}B.length=X+1;let Y=i.getParameter(i.UNPACK_ROW_LENGTH),J=i.getParameter(i.UNPACK_SKIP_PIXELS),N=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,F.width);for(let H=0,q=B.length;H<q;H++){let fe=B[H],de=Math.floor(fe.start/4),ee=Math.ceil(fe.count/4),_e=de%F.width,Z=Math.floor(de/F.width),Ie=ee,be=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,_e),i.pixelStorei(i.UNPACK_SKIP_ROWS,Z),t.texSubImage2D(i.TEXTURE_2D,0,_e,Z,Ie,be,C,U,F.data)}V.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Y),i.pixelStorei(i.UNPACK_SKIP_PIXELS,J),i.pixelStorei(i.UNPACK_SKIP_ROWS,N)}}function K(V,F,C){let U=i.TEXTURE_2D;(F.isDataArrayTexture||F.isCompressedArrayTexture)&&(U=i.TEXTURE_2D_ARRAY),F.isData3DTexture&&(U=i.TEXTURE_3D);let D=te(V,F),B=F.source;t.bindTexture(U,V.__webglTexture,i.TEXTURE0+C);let X=n.get(B);if(B.version!==X.__version||D===!0){t.activeTexture(i.TEXTURE0+C);let Y=ht.getPrimaries(ht.workingColorSpace),J=F.colorSpace===Ri?null:ht.getPrimaries(F.colorSpace),N=F.colorSpace===Ri||Y===J?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,N);let H=y(F.image,!1,r.maxTextureSize);H=Ge(F,H);let q=s.convert(F.format,F.colorSpace),fe=s.convert(F.type),de=w(F.internalFormat,q,fe,F.colorSpace,F.isVideoTexture);ie(U,F);let ee,_e=F.mipmaps,Z=F.isVideoTexture!==!0,Ie=X.__version===void 0||D===!0,be=B.dataReady,Ce=v(F,H);if(F.isDepthTexture)de=g(F.format===bo,F.type),Ie&&(Z?t.texStorage2D(i.TEXTURE_2D,1,de,H.width,H.height):t.texImage2D(i.TEXTURE_2D,0,de,H.width,H.height,0,q,fe,null));else if(F.isDataTexture)if(_e.length>0){Z&&Ie&&t.texStorage2D(i.TEXTURE_2D,Ce,de,_e[0].width,_e[0].height);for(let Ae=0,Te=_e.length;Ae<Te;Ae++)ee=_e[Ae],Z?be&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ee.width,ee.height,q,fe,ee.data):t.texImage2D(i.TEXTURE_2D,Ae,de,ee.width,ee.height,0,q,fe,ee.data);F.generateMipmaps=!1}else Z?(Ie&&t.texStorage2D(i.TEXTURE_2D,Ce,de,H.width,H.height),be&&oe(F,H,q,fe)):t.texImage2D(i.TEXTURE_2D,0,de,H.width,H.height,0,q,fe,H.data);else if(F.isCompressedTexture)if(F.isCompressedArrayTexture){Z&&Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,de,_e[0].width,_e[0].height,H.depth);for(let Ae=0,Te=_e.length;Ae<Te;Ae++)if(ee=_e[Ae],F.format!==Ln)if(q!==null)if(Z){if(be)if(F.layerUpdates.size>0){let Oe=ah(ee.width,ee.height,F.format,F.type);for(let Ze of F.layerUpdates){let gt=ee.data.subarray(Ze*Oe/ee.data.BYTES_PER_ELEMENT,(Ze+1)*Oe/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,Ze,ee.width,ee.height,1,q,gt)}F.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ee.width,ee.height,H.depth,q,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Ae,de,ee.width,ee.height,H.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Z?be&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,Ae,0,0,0,ee.width,ee.height,H.depth,q,fe,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,Ae,de,ee.width,ee.height,H.depth,0,q,fe,ee.data)}else{Z&&Ie&&t.texStorage2D(i.TEXTURE_2D,Ce,de,_e[0].width,_e[0].height);for(let Ae=0,Te=_e.length;Ae<Te;Ae++)ee=_e[Ae],F.format!==Ln?q!==null?Z?be&&t.compressedTexSubImage2D(i.TEXTURE_2D,Ae,0,0,ee.width,ee.height,q,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,Ae,de,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Z?be&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,ee.width,ee.height,q,fe,ee.data):t.texImage2D(i.TEXTURE_2D,Ae,de,ee.width,ee.height,0,q,fe,ee.data)}else if(F.isDataArrayTexture)if(Z){if(Ie&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ce,de,H.width,H.height,H.depth),be)if(F.layerUpdates.size>0){let Ae=ah(H.width,H.height,F.format,F.type);for(let Te of F.layerUpdates){let Oe=H.data.subarray(Te*Ae/H.data.BYTES_PER_ELEMENT,(Te+1)*Ae/H.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Te,H.width,H.height,1,q,fe,Oe)}F.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,H.width,H.height,H.depth,q,fe,H.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,de,H.width,H.height,H.depth,0,q,fe,H.data);else if(F.isData3DTexture)Z?(Ie&&t.texStorage3D(i.TEXTURE_3D,Ce,de,H.width,H.height,H.depth),be&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,H.width,H.height,H.depth,q,fe,H.data)):t.texImage3D(i.TEXTURE_3D,0,de,H.width,H.height,H.depth,0,q,fe,H.data);else if(F.isFramebufferTexture){if(Ie)if(Z)t.texStorage2D(i.TEXTURE_2D,Ce,de,H.width,H.height);else{let Ae=H.width,Te=H.height;for(let Oe=0;Oe<Ce;Oe++)t.texImage2D(i.TEXTURE_2D,Oe,de,Ae,Te,0,q,fe,null),Ae>>=1,Te>>=1}}else if(_e.length>0){if(Z&&Ie){let Ae=qe(_e[0]);t.texStorage2D(i.TEXTURE_2D,Ce,de,Ae.width,Ae.height)}for(let Ae=0,Te=_e.length;Ae<Te;Ae++)ee=_e[Ae],Z?be&&t.texSubImage2D(i.TEXTURE_2D,Ae,0,0,q,fe,ee):t.texImage2D(i.TEXTURE_2D,Ae,de,q,fe,ee);F.generateMipmaps=!1}else if(Z){if(Ie){let Ae=qe(H);t.texStorage2D(i.TEXTURE_2D,Ce,de,Ae.width,Ae.height)}be&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,q,fe,H)}else t.texImage2D(i.TEXTURE_2D,0,de,q,fe,H);m(F)&&h(U),X.__version=B.version,F.onUpdate&&F.onUpdate(F)}V.__version=F.version}function G(V,F,C){if(F.image.length!==6)return;let U=te(V,F),D=F.source;t.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+C);let B=n.get(D);if(D.version!==B.__version||U===!0){t.activeTexture(i.TEXTURE0+C);let X=ht.getPrimaries(ht.workingColorSpace),Y=F.colorSpace===Ri?null:ht.getPrimaries(F.colorSpace),J=F.colorSpace===Ri||X===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,F.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,F.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,F.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,J);let N=F.isCompressedTexture||F.image[0].isCompressedTexture,H=F.image[0]&&F.image[0].isDataTexture,q=[];for(let Te=0;Te<6;Te++)!N&&!H?q[Te]=y(F.image[Te],!0,r.maxCubemapSize):q[Te]=H?F.image[Te].image:F.image[Te],q[Te]=Ge(F,q[Te]);let fe=q[0],de=s.convert(F.format,F.colorSpace),ee=s.convert(F.type),_e=w(F.internalFormat,de,ee,F.colorSpace),Z=F.isVideoTexture!==!0,Ie=B.__version===void 0||U===!0,be=D.dataReady,Ce=v(F,fe);ie(i.TEXTURE_CUBE_MAP,F);let Ae;if(N){Z&&Ie&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,_e,fe.width,fe.height);for(let Te=0;Te<6;Te++){Ae=q[Te].mipmaps;for(let Oe=0;Oe<Ae.length;Oe++){let Ze=Ae[Oe];F.format!==Ln?de!==null?Z?be&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,0,0,Ze.width,Ze.height,de,Ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,_e,Ze.width,Ze.height,0,Ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,0,0,Ze.width,Ze.height,de,ee,Ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe,_e,Ze.width,Ze.height,0,de,ee,Ze.data)}}}else{if(Ae=F.mipmaps,Z&&Ie){Ae.length>0&&Ce++;let Te=qe(q[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ce,_e,Te.width,Te.height)}for(let Te=0;Te<6;Te++)if(H){Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,q[Te].width,q[Te].height,de,ee,q[Te].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,q[Te].width,q[Te].height,0,de,ee,q[Te].data);for(let Oe=0;Oe<Ae.length;Oe++){let gt=Ae[Oe].image[Te].image;Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,0,0,gt.width,gt.height,de,ee,gt.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,_e,gt.width,gt.height,0,de,ee,gt.data)}}else{Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,0,0,de,ee,q[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,0,_e,de,ee,q[Te]);for(let Oe=0;Oe<Ae.length;Oe++){let Ze=Ae[Oe];Z?be&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,0,0,de,ee,Ze.image[Te]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Te,Oe+1,_e,de,ee,Ze.image[Te])}}}m(F)&&h(i.TEXTURE_CUBE_MAP),B.__version=D.version,F.onUpdate&&F.onUpdate(F)}V.__version=F.version}function re(V,F,C,U,D,B){let X=s.convert(C.format,C.colorSpace),Y=s.convert(C.type),J=w(C.internalFormat,X,Y,C.colorSpace),N=n.get(F),H=n.get(C);if(H.__renderTarget=F,!N.__hasExternalTextures){let q=Math.max(1,F.width>>B),fe=Math.max(1,F.height>>B);D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?t.texImage3D(D,B,J,q,fe,F.depth,0,X,Y,null):t.texImage2D(D,B,J,q,fe,0,X,Y,null)}t.bindFramebuffer(i.FRAMEBUFFER,V),Ee(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,U,D,H.__webglTexture,0,De(F)):(D===i.TEXTURE_2D||D>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&D<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,U,D,H.__webglTexture,B),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ne(V,F,C){if(i.bindRenderbuffer(i.RENDERBUFFER,V),F.depthBuffer){let U=F.depthTexture,D=U&&U.isDepthTexture?U.type:null,B=g(F.stencilBuffer,D),X=F.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Y=De(F);Ee(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Y,B,F.width,F.height):C?i.renderbufferStorageMultisample(i.RENDERBUFFER,Y,B,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,B,F.width,F.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,X,i.RENDERBUFFER,V)}else{let U=F.textures;for(let D=0;D<U.length;D++){let B=U[D],X=s.convert(B.format,B.colorSpace),Y=s.convert(B.type),J=w(B.internalFormat,X,Y,B.colorSpace),N=De(F);C&&Ee(F)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,N,J,F.width,F.height):Ee(F)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,N,J,F.width,F.height):i.renderbufferStorage(i.RENDERBUFFER,J,F.width,F.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ue(V,F){if(F&&F.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,V),!(F.depthTexture&&F.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let U=n.get(F.depthTexture);U.__renderTarget=F,(!U.__webglTexture||F.depthTexture.image.width!==F.width||F.depthTexture.image.height!==F.height)&&(F.depthTexture.image.width=F.width,F.depthTexture.image.height=F.height,F.depthTexture.needsUpdate=!0),z(F.depthTexture,0);let D=U.__webglTexture,B=De(F);if(F.depthTexture.format===no)Ee(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,D,0);else if(F.depthTexture.format===bo)Ee(F)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0,B):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,D,0);else throw new Error("Unknown depthTexture format")}function Pe(V){let F=n.get(V),C=V.isWebGLCubeRenderTarget===!0;if(F.__boundDepthTexture!==V.depthTexture){let U=V.depthTexture;if(F.__depthDisposeCallback&&F.__depthDisposeCallback(),U){let D=()=>{delete F.__boundDepthTexture,delete F.__depthDisposeCallback,U.removeEventListener("dispose",D)};U.addEventListener("dispose",D),F.__depthDisposeCallback=D}F.__boundDepthTexture=U}if(V.depthTexture&&!F.__autoAllocateDepthBuffer){if(C)throw new Error("target.depthTexture not supported in Cube render targets");let U=V.texture.mipmaps;U&&U.length>0?ue(F.__webglFramebuffer[0],V):ue(F.__webglFramebuffer,V)}else if(C){F.__webglDepthbuffer=[];for(let U=0;U<6;U++)if(t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[U]),F.__webglDepthbuffer[U]===void 0)F.__webglDepthbuffer[U]=i.createRenderbuffer(),ne(F.__webglDepthbuffer[U],V,!1);else{let D=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=F.__webglDepthbuffer[U];i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,B)}}else{let U=V.texture.mipmaps;if(U&&U.length>0?t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,F.__webglFramebuffer),F.__webglDepthbuffer===void 0)F.__webglDepthbuffer=i.createRenderbuffer(),ne(F.__webglDepthbuffer,V,!1);else{let D=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,B=F.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,B),i.framebufferRenderbuffer(i.FRAMEBUFFER,D,i.RENDERBUFFER,B)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(V,F,C){let U=n.get(V);F!==void 0&&re(U.__webglFramebuffer,V,V.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),C!==void 0&&Pe(V)}function L(V){let F=V.texture,C=n.get(V),U=n.get(F);V.addEventListener("dispose",A);let D=V.textures,B=V.isWebGLCubeRenderTarget===!0,X=D.length>1;if(X||(U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture()),U.__version=F.version,o.memory.textures++),B){C.__webglFramebuffer=[];for(let Y=0;Y<6;Y++)if(F.mipmaps&&F.mipmaps.length>0){C.__webglFramebuffer[Y]=[];for(let J=0;J<F.mipmaps.length;J++)C.__webglFramebuffer[Y][J]=i.createFramebuffer()}else C.__webglFramebuffer[Y]=i.createFramebuffer()}else{if(F.mipmaps&&F.mipmaps.length>0){C.__webglFramebuffer=[];for(let Y=0;Y<F.mipmaps.length;Y++)C.__webglFramebuffer[Y]=i.createFramebuffer()}else C.__webglFramebuffer=i.createFramebuffer();if(X)for(let Y=0,J=D.length;Y<J;Y++){let N=n.get(D[Y]);N.__webglTexture===void 0&&(N.__webglTexture=i.createTexture(),o.memory.textures++)}if(V.samples>0&&Ee(V)===!1){C.__webglMultisampledFramebuffer=i.createFramebuffer(),C.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,C.__webglMultisampledFramebuffer);for(let Y=0;Y<D.length;Y++){let J=D[Y];C.__webglColorRenderbuffer[Y]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,C.__webglColorRenderbuffer[Y]);let N=s.convert(J.format,J.colorSpace),H=s.convert(J.type),q=w(J.internalFormat,N,H,J.colorSpace,V.isXRRenderTarget===!0),fe=De(V);i.renderbufferStorageMultisample(i.RENDERBUFFER,fe,q,V.width,V.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Y,i.RENDERBUFFER,C.__webglColorRenderbuffer[Y])}i.bindRenderbuffer(i.RENDERBUFFER,null),V.depthBuffer&&(C.__webglDepthRenderbuffer=i.createRenderbuffer(),ne(C.__webglDepthRenderbuffer,V,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(B){t.bindTexture(i.TEXTURE_CUBE_MAP,U.__webglTexture),ie(i.TEXTURE_CUBE_MAP,F);for(let Y=0;Y<6;Y++)if(F.mipmaps&&F.mipmaps.length>0)for(let J=0;J<F.mipmaps.length;J++)re(C.__webglFramebuffer[Y][J],V,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,J);else re(C.__webglFramebuffer[Y],V,F,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Y,0);m(F)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(X){for(let Y=0,J=D.length;Y<J;Y++){let N=D[Y],H=n.get(N),q=i.TEXTURE_2D;(V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(q=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(q,H.__webglTexture),ie(q,N),re(C.__webglFramebuffer,V,N,i.COLOR_ATTACHMENT0+Y,q,0),m(N)&&h(q)}t.unbindTexture()}else{let Y=i.TEXTURE_2D;if((V.isWebGL3DRenderTarget||V.isWebGLArrayRenderTarget)&&(Y=V.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Y,U.__webglTexture),ie(Y,F),F.mipmaps&&F.mipmaps.length>0)for(let J=0;J<F.mipmaps.length;J++)re(C.__webglFramebuffer[J],V,F,i.COLOR_ATTACHMENT0,Y,J);else re(C.__webglFramebuffer,V,F,i.COLOR_ATTACHMENT0,Y,0);m(F)&&h(Y),t.unbindTexture()}V.depthBuffer&&Pe(V)}function le(V){let F=V.textures;for(let C=0,U=F.length;C<U;C++){let D=F[C];if(m(D)){let B=b(V),X=n.get(D).__webglTexture;t.bindTexture(B,X),h(B),t.unbindTexture()}}}let he=[],ve=[];function ye(V){if(V.samples>0){if(Ee(V)===!1){let F=V.textures,C=V.width,U=V.height,D=i.COLOR_BUFFER_BIT,B=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,X=n.get(V),Y=F.length>1;if(Y)for(let N=0;N<F.length;N++)t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,X.__webglMultisampledFramebuffer);let J=V.texture.mipmaps;J&&J.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglFramebuffer);for(let N=0;N<F.length;N++){if(V.resolveDepthBuffer&&(V.depthBuffer&&(D|=i.DEPTH_BUFFER_BIT),V.stencilBuffer&&V.resolveStencilBuffer&&(D|=i.STENCIL_BUFFER_BIT)),Y){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,X.__webglColorRenderbuffer[N]);let H=n.get(F[N]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,H,0)}i.blitFramebuffer(0,0,C,U,0,0,C,U,D,i.NEAREST),l===!0&&(he.length=0,ve.length=0,he.push(i.COLOR_ATTACHMENT0+N),V.depthBuffer&&V.resolveDepthBuffer===!1&&(he.push(B),ve.push(B),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,ve)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,he))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Y)for(let N=0;N<F.length;N++){t.bindFramebuffer(i.FRAMEBUFFER,X.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.RENDERBUFFER,X.__webglColorRenderbuffer[N]);let H=n.get(F[N]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,X.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+N,i.TEXTURE_2D,H,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,X.__webglMultisampledFramebuffer)}else if(V.depthBuffer&&V.resolveDepthBuffer===!1&&l){let F=V.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[F])}}}function De(V){return Math.min(r.maxSamples,V.samples)}function Ee(V){let F=n.get(V);return V.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&F.__useRenderToTexture!==!1}function we(V){let F=o.render.frame;u.get(V)!==F&&(u.set(V,F),V.update())}function Ge(V,F){let C=V.colorSpace,U=V.format,D=V.type;return V.isCompressedTexture===!0||V.isVideoTexture===!0||C!==ss&&C!==Ri&&(ht.getTransfer(C)===wt?(U!==Ln||D!==Ei)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",C)),F}function qe(V){return typeof HTMLImageElement<"u"&&V instanceof HTMLImageElement?(c.width=V.naturalWidth||V.width,c.height=V.naturalHeight||V.height):typeof VideoFrame<"u"&&V instanceof VideoFrame?(c.width=V.displayWidth,c.height=V.displayHeight):(c.width=V.width,c.height=V.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=P,this.setTexture2D=z,this.setTexture2DArray=k,this.setTexture3D=Q,this.setTextureCube=j,this.rebindTextures=ge,this.setupRenderTarget=L,this.updateRenderTargetMipmap=le,this.updateMultisampleRenderTarget=ye,this.setupDepthRenderbuffer=Pe,this.setupFrameBufferTexture=re,this.useMultisampledRTT=Ee}function ty(i,e){function t(n,r=Ri){let s,o=ht.getTransfer(r);if(n===Ei)return i.UNSIGNED_BYTE;if(n===Fc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Nc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Jf)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Kf)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Yf)return i.BYTE;if(n===Zf)return i.SHORT;if(n===vo)return i.UNSIGNED_SHORT;if(n===Uc)return i.INT;if(n===qi)return i.UNSIGNED_INT;if(n===Ci)return i.FLOAT;if(n===yo)return i.HALF_FLOAT;if(n===$f)return i.ALPHA;if(n===jf)return i.RGB;if(n===Ln)return i.RGBA;if(n===no)return i.DEPTH_COMPONENT;if(n===bo)return i.DEPTH_STENCIL;if(n===Bc)return i.RED;if(n===Oc)return i.RED_INTEGER;if(n===Qf)return i.RG;if(n===zc)return i.RG_INTEGER;if(n===kc)return i.RGBA_INTEGER;if(n===za||n===ka||n===Va||n===Ga)if(o===wt)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===za)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Ga)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===za)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Va)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Ga)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Vc||n===Gc||n===Hc||n===Wc)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Vc)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Gc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Hc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Wc)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Xc||n===qc||n===Yc)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Xc||n===qc)return o===wt?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Yc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Zc||n===Jc||n===Kc||n===$c||n===jc||n===Qc||n===eu||n===tu||n===nu||n===iu||n===ru||n===su||n===ou||n===au)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===Zc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===Jc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Kc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===$c)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===jc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Qc)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===eu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===tu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===nu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===iu)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===ru)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===su)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===ou)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===au)return o===wt?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===lu||n===cu||n===uu)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===lu)return o===wt?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===cu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===uu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===fu||n===hu||n===du||n===pu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===fu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===hu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===du)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===pu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===_o?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var ny=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,iy=`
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

}`,_h=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ca(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new bt({vertexShader:ny,fragmentShader:iy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},bh=class extends fr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,p=null,d=null,x=null,y=typeof XRWebGLBinding<"u",m=new _h,h={},b=t.getContextAttributes(),w=null,g=null,v=[],_=[],A=new Fe,T=null,M=new mn;M.viewport=new St;let S=new mn;S.viewport=new St;let R=[M,S],P=new Sc,E=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(K){let G=v[K];return G===void 0&&(G=new ao,v[K]=G),G.getTargetRaySpace()},this.getControllerGrip=function(K){let G=v[K];return G===void 0&&(G=new ao,v[K]=G),G.getGripSpace()},this.getHand=function(K){let G=v[K];return G===void 0&&(G=new ao,v[K]=G),G.getHandSpace()};function z(K){let G=_.indexOf(K.inputSource);if(G===-1)return;let re=v[G];re!==void 0&&(re.update(K.inputSource,K.frame,c||o),re.dispatchEvent({type:K.type,data:K.inputSource}))}function k(){r.removeEventListener("select",z),r.removeEventListener("selectstart",z),r.removeEventListener("selectend",z),r.removeEventListener("squeeze",z),r.removeEventListener("squeezestart",z),r.removeEventListener("squeezeend",z),r.removeEventListener("end",k),r.removeEventListener("inputsourceschange",Q);for(let K=0;K<v.length;K++){let G=_[K];G!==null&&(_[K]=null,v[K].disconnect(G))}E=null,I=null,m.reset();for(let K in h)delete h[K];e.setRenderTarget(w),d=null,p=null,f=null,r=null,g=null,oe.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(K){s=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(K){a=K,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(K){c=K},this.getBaseLayer=function(){return p!==null?p:d},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(K){if(r=K,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",z),r.addEventListener("selectstart",z),r.addEventListener("selectend",z),r.addEventListener("squeeze",z),r.addEventListener("squeezestart",z),r.addEventListener("squeezeend",z),r.addEventListener("end",k),r.addEventListener("inputsourceschange",Q),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let re=null,ne=null,ue=null;b.depth&&(ue=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,re=b.stencil?bo:no,ne=b.stencil?_o:qi);let Pe={colorFormat:t.RGBA8,depthFormat:ue,scaleFactor:s};f=this.getBinding(),p=f.createProjectionLayer(Pe),r.updateRenderState({layers:[p]}),e.setPixelRatio(1),e.setSize(p.textureWidth,p.textureHeight,!1),g=new ai(p.textureWidth,p.textureHeight,{format:Ln,type:Ei,depthTexture:new os(p.textureWidth,p.textureHeight,ne,void 0,void 0,void 0,void 0,void 0,void 0,re),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}else{let re={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};d=new XRWebGLLayer(r,t,re),r.updateRenderState({baseLayer:d}),e.setPixelRatio(1),e.setSize(d.framebufferWidth,d.framebufferHeight,!1),g=new ai(d.framebufferWidth,d.framebufferHeight,{format:Ln,type:Ei,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),oe.setContext(r),oe.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return m.getDepthTexture()};function Q(K){for(let G=0;G<K.removed.length;G++){let re=K.removed[G],ne=_.indexOf(re);ne>=0&&(_[ne]=null,v[ne].disconnect(re))}for(let G=0;G<K.added.length;G++){let re=K.added[G],ne=_.indexOf(re);if(ne===-1){for(let Pe=0;Pe<v.length;Pe++)if(Pe>=_.length){_.push(re),ne=Pe;break}else if(_[Pe]===null){_[Pe]=re,ne=Pe;break}if(ne===-1)break}let ue=v[ne];ue&&ue.connect(re)}}let j=new W,xe=new W;function $(K,G,re){j.setFromMatrixPosition(G.matrixWorld),xe.setFromMatrixPosition(re.matrixWorld);let ne=j.distanceTo(xe),ue=G.projectionMatrix.elements,Pe=re.projectionMatrix.elements,ge=ue[14]/(ue[10]-1),L=ue[14]/(ue[10]+1),le=(ue[9]+1)/ue[5],he=(ue[9]-1)/ue[5],ve=(ue[8]-1)/ue[0],ye=(Pe[8]+1)/Pe[0],De=ge*ve,Ee=ge*ye,we=ne/(-ve+ye),Ge=we*-ve;if(G.matrixWorld.decompose(K.position,K.quaternion,K.scale),K.translateX(Ge),K.translateZ(we),K.matrixWorld.compose(K.position,K.quaternion,K.scale),K.matrixWorldInverse.copy(K.matrixWorld).invert(),ue[10]===-1)K.projectionMatrix.copy(G.projectionMatrix),K.projectionMatrixInverse.copy(G.projectionMatrixInverse);else{let qe=ge+we,V=L+we,F=De-Ge,C=Ee+(ne-Ge),U=le*L/V*qe,D=he*L/V*qe;K.projectionMatrix.makePerspective(F,C,U,D,qe,V),K.projectionMatrixInverse.copy(K.projectionMatrix).invert()}}function ce(K,G){G===null?K.matrixWorld.copy(K.matrix):K.matrixWorld.multiplyMatrices(G.matrixWorld,K.matrix),K.matrixWorldInverse.copy(K.matrixWorld).invert()}this.updateCamera=function(K){if(r===null)return;let G=K.near,re=K.far;m.texture!==null&&(m.depthNear>0&&(G=m.depthNear),m.depthFar>0&&(re=m.depthFar)),P.near=S.near=M.near=G,P.far=S.far=M.far=re,(E!==P.near||I!==P.far)&&(r.updateRenderState({depthNear:P.near,depthFar:P.far}),E=P.near,I=P.far),P.layers.mask=K.layers.mask|6,M.layers.mask=P.layers.mask&3,S.layers.mask=P.layers.mask&5;let ne=K.parent,ue=P.cameras;ce(P,ne);for(let Pe=0;Pe<ue.length;Pe++)ce(ue[Pe],ne);ue.length===2?$(P,M,S):P.projectionMatrix.copy(M.projectionMatrix),ie(K,P,ne)};function ie(K,G,re){re===null?K.matrix.copy(G.matrixWorld):(K.matrix.copy(re.matrixWorld),K.matrix.invert(),K.matrix.multiply(G.matrixWorld)),K.matrix.decompose(K.position,K.quaternion,K.scale),K.updateMatrixWorld(!0),K.projectionMatrix.copy(G.projectionMatrix),K.projectionMatrixInverse.copy(G.projectionMatrixInverse),K.isPerspectiveCamera&&(K.fov=Jl*2*Math.atan(1/K.projectionMatrix.elements[5]),K.zoom=1)}this.getCamera=function(){return P},this.getFoveation=function(){if(!(p===null&&d===null))return l},this.setFoveation=function(K){l=K,p!==null&&(p.fixedFoveation=K),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=K)},this.hasDepthSensing=function(){return m.texture!==null},this.getDepthSensingMesh=function(){return m.getMesh(P)},this.getCameraTexture=function(K){return h[K]};let te=null;function Se(K,G){if(u=G.getViewerPose(c||o),x=G,u!==null){let re=u.views;d!==null&&(e.setRenderTargetFramebuffer(g,d.framebuffer),e.setRenderTarget(g));let ne=!1;re.length!==P.cameras.length&&(P.cameras.length=0,ne=!0);for(let L=0;L<re.length;L++){let le=re[L],he=null;if(d!==null)he=d.getViewport(le);else{let ye=f.getViewSubImage(p,le);he=ye.viewport,L===0&&(e.setRenderTargetTextures(g,ye.colorTexture,ye.depthStencilTexture),e.setRenderTarget(g))}let ve=R[L];ve===void 0&&(ve=new mn,ve.layers.enable(L),ve.viewport=new St,R[L]=ve),ve.matrix.fromArray(le.transform.matrix),ve.matrix.decompose(ve.position,ve.quaternion,ve.scale),ve.projectionMatrix.fromArray(le.projectionMatrix),ve.projectionMatrixInverse.copy(ve.projectionMatrix).invert(),ve.viewport.set(he.x,he.y,he.width,he.height),L===0&&(P.matrix.copy(ve.matrix),P.matrix.decompose(P.position,P.quaternion,P.scale)),ne===!0&&P.cameras.push(ve)}let ue=r.enabledFeatures;if(ue&&ue.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let L=f.getDepthInformation(re[0]);L&&L.isValid&&L.texture&&m.init(L,r.renderState)}if(ue&&ue.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let L=0;L<re.length;L++){let le=re[L].camera;if(le){let he=h[le];he||(he=new Ca,h[le]=he);let ve=f.getCameraImage(le);he.sourceTexture=ve}}}}for(let re=0;re<v.length;re++){let ne=_[re],ue=v[re];ne!==null&&ue!==void 0&&ue.update(ne,G,c||o)}te&&te(K,G),G.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:G}),x=null}let oe=new p0;oe.setAnimationLoop(Se),this.setAnimationLoop=function(K){te=K},this.dispose=function(){}}},ms=new wn,ry=new lt;function sy(i,e){function t(m,h){m.matrixAutoUpdate===!0&&m.updateMatrix(),h.value.copy(m.matrix)}function n(m,h){h.color.getRGB(m.fogColor.value,ih(i)),h.isFog?(m.fogNear.value=h.near,m.fogFar.value=h.far):h.isFogExp2&&(m.fogDensity.value=h.density)}function r(m,h,b,w,g){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(m,h):h.isMeshToonMaterial?(s(m,h),f(m,h)):h.isMeshPhongMaterial?(s(m,h),u(m,h)):h.isMeshStandardMaterial?(s(m,h),p(m,h),h.isMeshPhysicalMaterial&&d(m,h,g)):h.isMeshMatcapMaterial?(s(m,h),x(m,h)):h.isMeshDepthMaterial?s(m,h):h.isMeshDistanceMaterial?(s(m,h),y(m,h)):h.isMeshNormalMaterial?s(m,h):h.isLineBasicMaterial?(o(m,h),h.isLineDashedMaterial&&a(m,h)):h.isPointsMaterial?l(m,h,b,w):h.isSpriteMaterial?c(m,h):h.isShadowMaterial?(m.color.value.copy(h.color),m.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(m,h){m.opacity.value=h.opacity,h.color&&m.diffuse.value.copy(h.color),h.emissive&&m.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.bumpMap&&(m.bumpMap.value=h.bumpMap,t(h.bumpMap,m.bumpMapTransform),m.bumpScale.value=h.bumpScale,h.side===gn&&(m.bumpScale.value*=-1)),h.normalMap&&(m.normalMap.value=h.normalMap,t(h.normalMap,m.normalMapTransform),m.normalScale.value.copy(h.normalScale),h.side===gn&&m.normalScale.value.negate()),h.displacementMap&&(m.displacementMap.value=h.displacementMap,t(h.displacementMap,m.displacementMapTransform),m.displacementScale.value=h.displacementScale,m.displacementBias.value=h.displacementBias),h.emissiveMap&&(m.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,m.emissiveMapTransform)),h.specularMap&&(m.specularMap.value=h.specularMap,t(h.specularMap,m.specularMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest);let b=e.get(h),w=b.envMap,g=b.envMapRotation;w&&(m.envMap.value=w,ms.copy(g),ms.x*=-1,ms.y*=-1,ms.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(ms.y*=-1,ms.z*=-1),m.envMapRotation.value.setFromMatrix4(ry.makeRotationFromEuler(ms)),m.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=h.reflectivity,m.ior.value=h.ior,m.refractionRatio.value=h.refractionRatio),h.lightMap&&(m.lightMap.value=h.lightMap,m.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,m.lightMapTransform)),h.aoMap&&(m.aoMap.value=h.aoMap,m.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,m.aoMapTransform))}function o(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform))}function a(m,h){m.dashSize.value=h.dashSize,m.totalSize.value=h.dashSize+h.gapSize,m.scale.value=h.scale}function l(m,h,b,w){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.size.value=h.size*b,m.scale.value=w*.5,h.map&&(m.map.value=h.map,t(h.map,m.uvTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function c(m,h){m.diffuse.value.copy(h.color),m.opacity.value=h.opacity,m.rotation.value=h.rotation,h.map&&(m.map.value=h.map,t(h.map,m.mapTransform)),h.alphaMap&&(m.alphaMap.value=h.alphaMap,t(h.alphaMap,m.alphaMapTransform)),h.alphaTest>0&&(m.alphaTest.value=h.alphaTest)}function u(m,h){m.specular.value.copy(h.specular),m.shininess.value=Math.max(h.shininess,1e-4)}function f(m,h){h.gradientMap&&(m.gradientMap.value=h.gradientMap)}function p(m,h){m.metalness.value=h.metalness,h.metalnessMap&&(m.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,m.metalnessMapTransform)),m.roughness.value=h.roughness,h.roughnessMap&&(m.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,m.roughnessMapTransform)),h.envMap&&(m.envMapIntensity.value=h.envMapIntensity)}function d(m,h,b){m.ior.value=h.ior,h.sheen>0&&(m.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),m.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(m.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,m.sheenColorMapTransform)),h.sheenRoughnessMap&&(m.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,m.sheenRoughnessMapTransform))),h.clearcoat>0&&(m.clearcoat.value=h.clearcoat,m.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(m.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,m.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(m.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===gn&&m.clearcoatNormalScale.value.negate())),h.dispersion>0&&(m.dispersion.value=h.dispersion),h.iridescence>0&&(m.iridescence.value=h.iridescence,m.iridescenceIOR.value=h.iridescenceIOR,m.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(m.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,m.iridescenceMapTransform)),h.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),h.transmission>0&&(m.transmission.value=h.transmission,m.transmissionSamplerMap.value=b.texture,m.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(m.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,m.transmissionMapTransform)),m.thickness.value=h.thickness,h.thicknessMap&&(m.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=h.attenuationDistance,m.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(m.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(m.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=h.specularIntensity,m.specularColor.value.copy(h.specularColor),h.specularColorMap&&(m.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,m.specularColorMapTransform)),h.specularIntensityMap&&(m.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,m.specularIntensityMapTransform))}function x(m,h){h.matcap&&(m.matcap.value=h.matcap)}function y(m,h){let b=e.get(h).light;m.referencePosition.value.setFromMatrixPosition(b.matrixWorld),m.nearDistance.value=b.shadow.camera.near,m.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function oy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let g=w.program;n.uniformBlockBinding(b,g)}function c(b,w){let g=r[b.id];g===void 0&&(x(b),g=u(b),r[b.id]=g,b.addEventListener("dispose",m));let v=w.program;n.updateUBOMapping(b,v);let _=e.render.frame;s[b.id]!==_&&(p(b),s[b.id]=_)}function u(b){let w=f();b.__bindingPointIndex=w;let g=i.createBuffer(),v=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,g),g}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function p(b){let w=r[b.id],g=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=g.length;_<A;_++){let T=Array.isArray(g[_])?g[_]:[g[_]];for(let M=0,S=T.length;M<S;M++){let R=T[M];if(d(R,_,M,v)===!0){let P=R.__offset,E=Array.isArray(R.value)?R.value:[R.value],I=0;for(let z=0;z<E.length;z++){let k=E[z],Q=y(k);typeof k=="number"||typeof k=="boolean"?(R.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,P+I,R.__data)):k.isMatrix3?(R.__data[0]=k.elements[0],R.__data[1]=k.elements[1],R.__data[2]=k.elements[2],R.__data[3]=0,R.__data[4]=k.elements[3],R.__data[5]=k.elements[4],R.__data[6]=k.elements[5],R.__data[7]=0,R.__data[8]=k.elements[6],R.__data[9]=k.elements[7],R.__data[10]=k.elements[8],R.__data[11]=0):(k.toArray(R.__data,I),I+=Q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,P,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(b,w,g,v){let _=b.value,A=w+"_"+g;if(v[A]===void 0)return typeof _=="number"||typeof _=="boolean"?v[A]=_:v[A]=_.clone(),!0;{let T=v[A];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return v[A]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function x(b){let w=b.uniforms,g=0,v=16;for(let A=0,T=w.length;A<T;A++){let M=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,R=M.length;S<R;S++){let P=M[S],E=Array.isArray(P.value)?P.value:[P.value];for(let I=0,z=E.length;I<z;I++){let k=E[I],Q=y(k),j=g%v,xe=j%Q.boundary,$=j+xe;g+=xe,$!==0&&v-$<Q.storage&&(g+=v-$),P.__data=new Float32Array(Q.storage/Float32Array.BYTES_PER_ELEMENT),P.__offset=g,g+=Q.storage}}}let _=g%v;return _>0&&(g+=v-_),b.__size=g,b.__cache={},this}function y(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function m(b){let w=b.target;w.removeEventListener("dispose",m);let g=o.indexOf(w.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var Wa=class{constructor(e={}){let{canvas:t=zp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:p=!1}=e;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=o;let x=new Uint32Array(4),y=new Int32Array(4),m=null,h=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=pr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,v=!1;this._outputColorSpace=yt;let _=0,A=0,T=null,M=-1,S=null,R=new St,P=new St,E=null,I=new Ve(0),z=0,k=t.width,Q=t.height,j=1,xe=null,$=null,ce=new St(0,0,k,Q),ie=new St(0,0,k,Q),te=!1,Se=new fo,oe=!1,K=!1,G=new lt,re=new W,ne=new St,ue={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Pe=!1;function ge(){return T===null?j:1}let L=n;function le(O,se){return t.getContext(O,se)}try{let O={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",be,!1),t.addEventListener("webglcontextrestored",Ce,!1),t.addEventListener("webglcontextcreationerror",Ae,!1),L===null){let se="webgl2";if(L=le(se,O),L===null)throw le(se)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(O){throw console.error("THREE.WebGLRenderer: "+O.message),O}let he,ve,ye,De,Ee,we,Ge,qe,V,F,C,U,D,B,X,Y,J,N,H,q,fe,de,ee,_e;function Z(){he=new w2(L),he.init(),de=new ty(L,he),ve=new x2(L,he,e,de),ye=new Qv(L,he),ve.reversedDepthBuffer&&p&&ye.buffers.depth.setReversed(!0),De=new E2(L),Ee=new kv,we=new ey(L,he,ye,Ee,ve,de,De),Ge=new y2(g),qe=new S2(g),V=new Lm(L),ee=new m2(L,V),F=new T2(L,V,De,ee),C=new R2(L,F,V,De),H=new C2(L,ve,we),Y=new v2(Ee),U=new zv(g,Ge,qe,he,ve,ee,Y),D=new sy(g,Ee),B=new Gv,X=new Zv(he),N=new p2(g,Ge,qe,ye,C,d,l),J=new $v(g,C,ve),_e=new oy(L,De,ve,ye),q=new g2(L,he,De),fe=new A2(L,he,De),De.programs=U.programs,g.capabilities=ve,g.extensions=he,g.properties=Ee,g.renderLists=B,g.shadowMap=J,g.state=ye,g.info=De}Z();let Ie=new bh(g,L);this.xr=Ie,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let O=he.get("WEBGL_lose_context");O&&O.loseContext()},this.forceContextRestore=function(){let O=he.get("WEBGL_lose_context");O&&O.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(O){O!==void 0&&(j=O,this.setSize(k,Q,!1))},this.getSize=function(O){return O.set(k,Q)},this.setSize=function(O,se,pe=!0){if(Ie.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=O,Q=se,t.width=Math.floor(O*j),t.height=Math.floor(se*j),pe===!0&&(t.style.width=O+"px",t.style.height=se+"px"),this.setViewport(0,0,O,se)},this.getDrawingBufferSize=function(O){return O.set(k*j,Q*j).floor()},this.setDrawingBufferSize=function(O,se,pe){k=O,Q=se,j=pe,t.width=Math.floor(O*pe),t.height=Math.floor(se*pe),this.setViewport(0,0,O,se)},this.getCurrentViewport=function(O){return O.copy(R)},this.getViewport=function(O){return O.copy(ce)},this.setViewport=function(O,se,pe,me){O.isVector4?ce.set(O.x,O.y,O.z,O.w):ce.set(O,se,pe,me),ye.viewport(R.copy(ce).multiplyScalar(j).round())},this.getScissor=function(O){return O.copy(ie)},this.setScissor=function(O,se,pe,me){O.isVector4?ie.set(O.x,O.y,O.z,O.w):ie.set(O,se,pe,me),ye.scissor(P.copy(ie).multiplyScalar(j).round())},this.getScissorTest=function(){return te},this.setScissorTest=function(O){ye.setScissorTest(te=O)},this.setOpaqueSort=function(O){xe=O},this.setTransparentSort=function(O){$=O},this.getClearColor=function(O){return O.copy(N.getClearColor())},this.setClearColor=function(){N.setClearColor(...arguments)},this.getClearAlpha=function(){return N.getClearAlpha()},this.setClearAlpha=function(){N.setClearAlpha(...arguments)},this.clear=function(O=!0,se=!0,pe=!0){let me=0;if(O){let ae=!1;if(T!==null){let Le=T.texture.format;ae=Le===kc||Le===zc||Le===Oc}if(ae){let Le=T.texture.type,Be=Le===Ei||Le===qi||Le===vo||Le===_o||Le===Fc||Le===Nc,ke=N.getClearColor(),ze=N.getClearAlpha(),$e=ke.r,je=ke.g,We=ke.b;Be?(x[0]=$e,x[1]=je,x[2]=We,x[3]=ze,L.clearBufferuiv(L.COLOR,0,x)):(y[0]=$e,y[1]=je,y[2]=We,y[3]=ze,L.clearBufferiv(L.COLOR,0,y))}else me|=L.COLOR_BUFFER_BIT}se&&(me|=L.DEPTH_BUFFER_BIT),pe&&(me|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(me)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",be,!1),t.removeEventListener("webglcontextrestored",Ce,!1),t.removeEventListener("webglcontextcreationerror",Ae,!1),N.dispose(),B.dispose(),X.dispose(),Ee.dispose(),Ge.dispose(),qe.dispose(),C.dispose(),ee.dispose(),_e.dispose(),U.dispose(),Ie.dispose(),Ie.removeEventListener("sessionstart",Oi),Ie.removeEventListener("sessionend",od),Zr.stop()};function be(O){O.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ce(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let O=De.autoReset,se=J.enabled,pe=J.autoUpdate,me=J.needsUpdate,ae=J.type;Z(),De.autoReset=O,J.enabled=se,J.autoUpdate=pe,J.needsUpdate=me,J.type=ae}function Ae(O){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",O.statusMessage)}function Te(O){let se=O.target;se.removeEventListener("dispose",Te),Oe(se)}function Oe(O){Ze(O),Ee.remove(O)}function Ze(O){let se=Ee.get(O).programs;se!==void 0&&(se.forEach(function(pe){U.releaseProgram(pe)}),O.isShaderMaterial&&U.releaseShaderCache(O))}this.renderBufferDirect=function(O,se,pe,me,ae,Le){se===null&&(se=ue);let Be=ae.isMesh&&ae.matrixWorld.determinant()<0,ke=C1(O,se,pe,me,ae);ye.setMaterial(me,Be);let ze=pe.index,$e=1;if(me.wireframe===!0){if(ze=F.getWireframeAttribute(pe),ze===void 0)return;$e=2}let je=pe.drawRange,We=pe.attributes.position,at=je.start*$e,At=(je.start+je.count)*$e;Le!==null&&(at=Math.max(at,Le.start*$e),At=Math.min(At,(Le.start+Le.count)*$e)),ze!==null?(at=Math.max(at,0),At=Math.min(At,ze.count)):We!=null&&(at=Math.max(at,0),At=Math.min(At,We.count));let Gt=At-at;if(Gt<0||Gt===1/0)return;ee.setup(ae,me,ke,pe,ze);let Nt,Rt=q;if(ze!==null&&(Nt=V.get(ze),Rt=fe,Rt.setIndex(Nt)),ae.isMesh)me.wireframe===!0?(ye.setLineWidth(me.wireframeLinewidth*ge()),Rt.setMode(L.LINES)):Rt.setMode(L.TRIANGLES);else if(ae.isLine){let Je=me.linewidth;Je===void 0&&(Je=1),ye.setLineWidth(Je*ge()),ae.isLineSegments?Rt.setMode(L.LINES):ae.isLineLoop?Rt.setMode(L.LINE_LOOP):Rt.setMode(L.LINE_STRIP)}else ae.isPoints?Rt.setMode(L.POINTS):ae.isSprite&&Rt.setMode(L.TRIANGLES);if(ae.isBatchedMesh)if(ae._multiDrawInstances!==null)ro("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Rt.renderMultiDrawInstances(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount,ae._multiDrawInstances);else if(he.get("WEBGL_multi_draw"))Rt.renderMultiDraw(ae._multiDrawStarts,ae._multiDrawCounts,ae._multiDrawCount);else{let Je=ae._multiDrawStarts,kt=ae._multiDrawCounts,dt=ae._multiDrawCount,Xn=ze?V.get(ze).bytesPerElement:1,Ls=Ee.get(me).currentProgram.getUniforms();for(let qn=0;qn<dt;qn++)Ls.setValue(L,"_gl_DrawID",qn),Rt.render(Je[qn]/Xn,kt[qn])}else if(ae.isInstancedMesh)Rt.renderInstances(at,Gt,ae.count);else if(pe.isInstancedBufferGeometry){let Je=pe._maxInstanceCount!==void 0?pe._maxInstanceCount:1/0,kt=Math.min(pe.instanceCount,Je);Rt.renderInstances(at,Gt,kt)}else Rt.render(at,Gt)};function gt(O,se,pe){O.transparent===!0&&O.side===pt&&O.forceSinglePass===!1?(O.side=gn,O.needsUpdate=!0,ul(O,se,pe),O.side=Ti,O.needsUpdate=!0,ul(O,se,pe),O.side=pt):ul(O,se,pe)}this.compile=function(O,se,pe=null){pe===null&&(pe=O),h=X.get(pe),h.init(se),w.push(h),pe.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(h.pushLight(ae),ae.castShadow&&h.pushShadow(ae))}),O!==pe&&O.traverseVisible(function(ae){ae.isLight&&ae.layers.test(se.layers)&&(h.pushLight(ae),ae.castShadow&&h.pushShadow(ae))}),h.setupLights();let me=new Set;return O.traverse(function(ae){if(!(ae.isMesh||ae.isPoints||ae.isLine||ae.isSprite))return;let Le=ae.material;if(Le)if(Array.isArray(Le))for(let Be=0;Be<Le.length;Be++){let ke=Le[Be];gt(ke,pe,ae),me.add(ke)}else gt(Le,pe,ae),me.add(Le)}),h=w.pop(),me},this.compileAsync=function(O,se,pe=null){let me=this.compile(O,se,pe);return new Promise(ae=>{function Le(){if(me.forEach(function(Be){Ee.get(Be).currentProgram.isReady()&&me.delete(Be)}),me.size===0){ae(O);return}setTimeout(Le,10)}he.get("KHR_parallel_shader_compile")!==null?Le():setTimeout(Le,10)})};let xt=null;function nr(O){xt&&xt(O)}function Oi(){Zr.stop()}function od(){Zr.start()}let Zr=new p0;Zr.setAnimationLoop(nr),typeof self<"u"&&Zr.setContext(self),this.setAnimationLoop=function(O){xt=O,Ie.setAnimationLoop(O),O===null?Zr.stop():Zr.start()},Ie.addEventListener("sessionstart",Oi),Ie.addEventListener("sessionend",od),this.render=function(O,se){if(se!==void 0&&se.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),se.parent===null&&se.matrixWorldAutoUpdate===!0&&se.updateMatrixWorld(),Ie.enabled===!0&&Ie.isPresenting===!0&&(Ie.cameraAutoUpdate===!0&&Ie.updateCamera(se),se=Ie.getCamera()),O.isScene===!0&&O.onBeforeRender(g,O,se,T),h=X.get(O,w.length),h.init(se),w.push(h),G.multiplyMatrices(se.projectionMatrix,se.matrixWorldInverse),Se.setFromProjectionMatrix(G,wi,se.reversedDepth),K=this.localClippingEnabled,oe=Y.init(this.clippingPlanes,K),m=B.get(O,b.length),m.init(),b.push(m),Ie.enabled===!0&&Ie.isPresenting===!0){let Le=g.xr.getDepthSensingMesh();Le!==null&&Ku(Le,se,-1/0,g.sortObjects)}Ku(O,se,0,g.sortObjects),m.finish(),g.sortObjects===!0&&m.sort(xe,$),Pe=Ie.enabled===!1||Ie.isPresenting===!1||Ie.hasDepthSensing()===!1,Pe&&N.addToRenderList(m,O),this.info.render.frame++,oe===!0&&Y.beginShadows();let pe=h.state.shadowsArray;J.render(pe,O,se),oe===!0&&Y.endShadows(),this.info.autoReset===!0&&this.info.reset();let me=m.opaque,ae=m.transmissive;if(h.setupLights(),se.isArrayCamera){let Le=se.cameras;if(ae.length>0)for(let Be=0,ke=Le.length;Be<ke;Be++){let ze=Le[Be];ld(me,ae,O,ze)}Pe&&N.render(O);for(let Be=0,ke=Le.length;Be<ke;Be++){let ze=Le[Be];ad(m,O,ze,ze.viewport)}}else ae.length>0&&ld(me,ae,O,se),Pe&&N.render(O),ad(m,O,se);T!==null&&A===0&&(we.updateMultisampleRenderTarget(T),we.updateRenderTargetMipmap(T)),O.isScene===!0&&O.onAfterRender(g,O,se),ee.resetDefaultState(),M=-1,S=null,w.pop(),w.length>0?(h=w[w.length-1],oe===!0&&Y.setGlobalState(g.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?m=b[b.length-1]:m=null};function Ku(O,se,pe,me){if(O.visible===!1)return;if(O.layers.test(se.layers)){if(O.isGroup)pe=O.renderOrder;else if(O.isLOD)O.autoUpdate===!0&&O.update(se);else if(O.isLight)h.pushLight(O),O.castShadow&&h.pushShadow(O);else if(O.isSprite){if(!O.frustumCulled||Se.intersectsSprite(O)){me&&ne.setFromMatrixPosition(O.matrixWorld).applyMatrix4(G);let Be=C.update(O),ke=O.material;ke.visible&&m.push(O,Be,ke,pe,ne.z,null)}}else if((O.isMesh||O.isLine||O.isPoints)&&(!O.frustumCulled||Se.intersectsObject(O))){let Be=C.update(O),ke=O.material;if(me&&(O.boundingSphere!==void 0?(O.boundingSphere===null&&O.computeBoundingSphere(),ne.copy(O.boundingSphere.center)):(Be.boundingSphere===null&&Be.computeBoundingSphere(),ne.copy(Be.boundingSphere.center)),ne.applyMatrix4(O.matrixWorld).applyMatrix4(G)),Array.isArray(ke)){let ze=Be.groups;for(let $e=0,je=ze.length;$e<je;$e++){let We=ze[$e],at=ke[We.materialIndex];at&&at.visible&&m.push(O,Be,at,pe,ne.z,We)}}else ke.visible&&m.push(O,Be,ke,pe,ne.z,null)}}let Le=O.children;for(let Be=0,ke=Le.length;Be<ke;Be++)Ku(Le[Be],se,pe,me)}function ad(O,se,pe,me){let ae=O.opaque,Le=O.transmissive,Be=O.transparent;h.setupLightsView(pe),oe===!0&&Y.setGlobalState(g.clippingPlanes,pe),me&&ye.viewport(R.copy(me)),ae.length>0&&cl(ae,se,pe),Le.length>0&&cl(Le,se,pe),Be.length>0&&cl(Be,se,pe),ye.buffers.depth.setTest(!0),ye.buffers.depth.setMask(!0),ye.buffers.color.setMask(!0),ye.setPolygonOffset(!1)}function ld(O,se,pe,me){if((pe.isScene===!0?pe.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[me.id]===void 0&&(h.state.transmissionRenderTarget[me.id]=new ai(1,1,{generateMipmaps:!0,type:he.has("EXT_color_buffer_half_float")||he.has("EXT_color_buffer_float")?yo:Ei,minFilter:xn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ht.workingColorSpace}));let Le=h.state.transmissionRenderTarget[me.id],Be=me.viewport||R;Le.setSize(Be.z*g.transmissionResolutionScale,Be.w*g.transmissionResolutionScale);let ke=g.getRenderTarget(),ze=g.getActiveCubeFace(),$e=g.getActiveMipmapLevel();g.setRenderTarget(Le),g.getClearColor(I),z=g.getClearAlpha(),z<1&&g.setClearColor(16777215,.5),g.clear(),Pe&&N.render(pe);let je=g.toneMapping;g.toneMapping=pr;let We=me.viewport;if(me.viewport!==void 0&&(me.viewport=void 0),h.setupLightsView(me),oe===!0&&Y.setGlobalState(g.clippingPlanes,me),cl(O,pe,me),we.updateMultisampleRenderTarget(Le),we.updateRenderTargetMipmap(Le),he.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let At=0,Gt=se.length;At<Gt;At++){let Nt=se[At],Rt=Nt.object,Je=Nt.geometry,kt=Nt.material,dt=Nt.group;if(kt.side===pt&&Rt.layers.test(me.layers)){let Xn=kt.side;kt.side=gn,kt.needsUpdate=!0,cd(Rt,pe,me,Je,kt,dt),kt.side=Xn,kt.needsUpdate=!0,at=!0}}at===!0&&(we.updateMultisampleRenderTarget(Le),we.updateRenderTargetMipmap(Le))}g.setRenderTarget(ke,ze,$e),g.setClearColor(I,z),We!==void 0&&(me.viewport=We),g.toneMapping=je}function cl(O,se,pe){let me=se.isScene===!0?se.overrideMaterial:null;for(let ae=0,Le=O.length;ae<Le;ae++){let Be=O[ae],ke=Be.object,ze=Be.geometry,$e=Be.group,je=Be.material;je.allowOverride===!0&&me!==null&&(je=me),ke.layers.test(pe.layers)&&cd(ke,se,pe,ze,je,$e)}}function cd(O,se,pe,me,ae,Le){O.onBeforeRender(g,se,pe,me,ae,Le),O.modelViewMatrix.multiplyMatrices(pe.matrixWorldInverse,O.matrixWorld),O.normalMatrix.getNormalMatrix(O.modelViewMatrix),ae.onBeforeRender(g,se,pe,me,O,Le),ae.transparent===!0&&ae.side===pt&&ae.forceSinglePass===!1?(ae.side=gn,ae.needsUpdate=!0,g.renderBufferDirect(pe,se,me,ae,O,Le),ae.side=Ti,ae.needsUpdate=!0,g.renderBufferDirect(pe,se,me,ae,O,Le),ae.side=pt):g.renderBufferDirect(pe,se,me,ae,O,Le),O.onAfterRender(g,se,pe,me,ae,Le)}function ul(O,se,pe){se.isScene!==!0&&(se=ue);let me=Ee.get(O),ae=h.state.lights,Le=h.state.shadowsArray,Be=ae.state.version,ke=U.getParameters(O,ae.state,Le,se,pe),ze=U.getProgramCacheKey(ke),$e=me.programs;me.environment=O.isMeshStandardMaterial?se.environment:null,me.fog=se.fog,me.envMap=(O.isMeshStandardMaterial?qe:Ge).get(O.envMap||me.environment),me.envMapRotation=me.environment!==null&&O.envMap===null?se.environmentRotation:O.envMapRotation,$e===void 0&&(O.addEventListener("dispose",Te),$e=new Map,me.programs=$e);let je=$e.get(ze);if(je!==void 0){if(me.currentProgram===je&&me.lightsStateVersion===Be)return fd(O,ke),je}else ke.uniforms=U.getUniforms(O),O.onBeforeCompile(ke,g),je=U.acquireProgram(ke,ze),$e.set(ze,je),me.uniforms=ke.uniforms;let We=me.uniforms;return(!O.isShaderMaterial&&!O.isRawShaderMaterial||O.clipping===!0)&&(We.clippingPlanes=Y.uniform),fd(O,ke),me.needsLights=I1(O),me.lightsStateVersion=Be,me.needsLights&&(We.ambientLightColor.value=ae.state.ambient,We.lightProbe.value=ae.state.probe,We.directionalLights.value=ae.state.directional,We.directionalLightShadows.value=ae.state.directionalShadow,We.spotLights.value=ae.state.spot,We.spotLightShadows.value=ae.state.spotShadow,We.rectAreaLights.value=ae.state.rectArea,We.ltc_1.value=ae.state.rectAreaLTC1,We.ltc_2.value=ae.state.rectAreaLTC2,We.pointLights.value=ae.state.point,We.pointLightShadows.value=ae.state.pointShadow,We.hemisphereLights.value=ae.state.hemi,We.directionalShadowMap.value=ae.state.directionalShadowMap,We.directionalShadowMatrix.value=ae.state.directionalShadowMatrix,We.spotShadowMap.value=ae.state.spotShadowMap,We.spotLightMatrix.value=ae.state.spotLightMatrix,We.spotLightMap.value=ae.state.spotLightMap,We.pointShadowMap.value=ae.state.pointShadowMap,We.pointShadowMatrix.value=ae.state.pointShadowMatrix),me.currentProgram=je,me.uniformsList=null,je}function ud(O){if(O.uniformsList===null){let se=O.currentProgram.getUniforms();O.uniformsList=wo.seqWithValue(se.seq,O.uniforms)}return O.uniformsList}function fd(O,se){let pe=Ee.get(O);pe.outputColorSpace=se.outputColorSpace,pe.batching=se.batching,pe.batchingColor=se.batchingColor,pe.instancing=se.instancing,pe.instancingColor=se.instancingColor,pe.instancingMorph=se.instancingMorph,pe.skinning=se.skinning,pe.morphTargets=se.morphTargets,pe.morphNormals=se.morphNormals,pe.morphColors=se.morphColors,pe.morphTargetsCount=se.morphTargetsCount,pe.numClippingPlanes=se.numClippingPlanes,pe.numIntersection=se.numClipIntersection,pe.vertexAlphas=se.vertexAlphas,pe.vertexTangents=se.vertexTangents,pe.toneMapping=se.toneMapping}function C1(O,se,pe,me,ae){se.isScene!==!0&&(se=ue),we.resetTextureUnits();let Le=se.fog,Be=me.isMeshStandardMaterial?se.environment:null,ke=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ss,ze=(me.isMeshStandardMaterial?qe:Ge).get(me.envMap||Be),$e=me.vertexColors===!0&&!!pe.attributes.color&&pe.attributes.color.itemSize===4,je=!!pe.attributes.tangent&&(!!me.normalMap||me.anisotropy>0),We=!!pe.morphAttributes.position,at=!!pe.morphAttributes.normal,At=!!pe.morphAttributes.color,Gt=pr;me.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Gt=g.toneMapping);let Nt=pe.morphAttributes.position||pe.morphAttributes.normal||pe.morphAttributes.color,Rt=Nt!==void 0?Nt.length:0,Je=Ee.get(me),kt=h.state.lights;if(oe===!0&&(K===!0||O!==S)){let Rn=O===S&&me.id===M;Y.setState(me,O,Rn)}let dt=!1;me.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==kt.state.version||Je.outputColorSpace!==ke||ae.isBatchedMesh&&Je.batching===!1||!ae.isBatchedMesh&&Je.batching===!0||ae.isBatchedMesh&&Je.batchingColor===!0&&ae.colorTexture===null||ae.isBatchedMesh&&Je.batchingColor===!1&&ae.colorTexture!==null||ae.isInstancedMesh&&Je.instancing===!1||!ae.isInstancedMesh&&Je.instancing===!0||ae.isSkinnedMesh&&Je.skinning===!1||!ae.isSkinnedMesh&&Je.skinning===!0||ae.isInstancedMesh&&Je.instancingColor===!0&&ae.instanceColor===null||ae.isInstancedMesh&&Je.instancingColor===!1&&ae.instanceColor!==null||ae.isInstancedMesh&&Je.instancingMorph===!0&&ae.morphTexture===null||ae.isInstancedMesh&&Je.instancingMorph===!1&&ae.morphTexture!==null||Je.envMap!==ze||me.fog===!0&&Je.fog!==Le||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==Y.numPlanes||Je.numIntersection!==Y.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==je||Je.morphTargets!==We||Je.morphNormals!==at||Je.morphColors!==At||Je.toneMapping!==Gt||Je.morphTargetsCount!==Rt)&&(dt=!0):(dt=!0,Je.__version=me.version);let Xn=Je.currentProgram;dt===!0&&(Xn=ul(me,se,ae));let Ls=!1,qn=!1,$o=!1,Vt=Xn.getUniforms(),ni=Je.uniforms;if(ye.useProgram(Xn.program)&&(Ls=!0,qn=!0,$o=!0),me.id!==M&&(M=me.id,qn=!0),Ls||S!==O){ye.buffers.depth.getReversed()&&O.reversedDepth!==!0&&(O._reversedDepth=!0,O.updateProjectionMatrix()),Vt.setValue(L,"projectionMatrix",O.projectionMatrix),Vt.setValue(L,"viewMatrix",O.matrixWorldInverse);let zn=Vt.map.cameraPosition;zn!==void 0&&zn.setValue(L,re.setFromMatrixPosition(O.matrixWorld)),ve.logarithmicDepthBuffer&&Vt.setValue(L,"logDepthBufFC",2/(Math.log(O.far+1)/Math.LN2)),(me.isMeshPhongMaterial||me.isMeshToonMaterial||me.isMeshLambertMaterial||me.isMeshBasicMaterial||me.isMeshStandardMaterial||me.isShaderMaterial)&&Vt.setValue(L,"isOrthographic",O.isOrthographicCamera===!0),S!==O&&(S=O,qn=!0,$o=!0)}if(ae.isSkinnedMesh){Vt.setOptional(L,ae,"bindMatrix"),Vt.setOptional(L,ae,"bindMatrixInverse");let Rn=ae.skeleton;Rn&&(Rn.boneTexture===null&&Rn.computeBoneTexture(),Vt.setValue(L,"boneTexture",Rn.boneTexture,we))}ae.isBatchedMesh&&(Vt.setOptional(L,ae,"batchingTexture"),Vt.setValue(L,"batchingTexture",ae._matricesTexture,we),Vt.setOptional(L,ae,"batchingIdTexture"),Vt.setValue(L,"batchingIdTexture",ae._indirectTexture,we),Vt.setOptional(L,ae,"batchingColorTexture"),ae._colorsTexture!==null&&Vt.setValue(L,"batchingColorTexture",ae._colorsTexture,we));let ii=pe.morphAttributes;if((ii.position!==void 0||ii.normal!==void 0||ii.color!==void 0)&&H.update(ae,pe,Xn),(qn||Je.receiveShadow!==ae.receiveShadow)&&(Je.receiveShadow=ae.receiveShadow,Vt.setValue(L,"receiveShadow",ae.receiveShadow)),me.isMeshGouraudMaterial&&me.envMap!==null&&(ni.envMap.value=ze,ni.flipEnvMap.value=ze.isCubeTexture&&ze.isRenderTargetTexture===!1?-1:1),me.isMeshStandardMaterial&&me.envMap===null&&se.environment!==null&&(ni.envMapIntensity.value=se.environmentIntensity),qn&&(Vt.setValue(L,"toneMappingExposure",g.toneMappingExposure),Je.needsLights&&R1(ni,$o),Le&&me.fog===!0&&D.refreshFogUniforms(ni,Le),D.refreshMaterialUniforms(ni,me,j,Q,h.state.transmissionRenderTarget[O.id]),wo.upload(L,ud(Je),ni,we)),me.isShaderMaterial&&me.uniformsNeedUpdate===!0&&(wo.upload(L,ud(Je),ni,we),me.uniformsNeedUpdate=!1),me.isSpriteMaterial&&Vt.setValue(L,"center",ae.center),Vt.setValue(L,"modelViewMatrix",ae.modelViewMatrix),Vt.setValue(L,"normalMatrix",ae.normalMatrix),Vt.setValue(L,"modelMatrix",ae.matrixWorld),me.isShaderMaterial||me.isRawShaderMaterial){let Rn=me.uniformsGroups;for(let zn=0,$u=Rn.length;zn<$u;zn++){let Jr=Rn[zn];_e.update(Jr,Xn),_e.bind(Jr,Xn)}}return Xn}function R1(O,se){O.ambientLightColor.needsUpdate=se,O.lightProbe.needsUpdate=se,O.directionalLights.needsUpdate=se,O.directionalLightShadows.needsUpdate=se,O.pointLights.needsUpdate=se,O.pointLightShadows.needsUpdate=se,O.spotLights.needsUpdate=se,O.spotLightShadows.needsUpdate=se,O.rectAreaLights.needsUpdate=se,O.hemisphereLights.needsUpdate=se}function I1(O){return O.isMeshLambertMaterial||O.isMeshToonMaterial||O.isMeshPhongMaterial||O.isMeshStandardMaterial||O.isShadowMaterial||O.isShaderMaterial&&O.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(O,se,pe){let me=Ee.get(O);me.__autoAllocateDepthBuffer=O.resolveDepthBuffer===!1,me.__autoAllocateDepthBuffer===!1&&(me.__useRenderToTexture=!1),Ee.get(O.texture).__webglTexture=se,Ee.get(O.depthTexture).__webglTexture=me.__autoAllocateDepthBuffer?void 0:pe,me.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(O,se){let pe=Ee.get(O);pe.__webglFramebuffer=se,pe.__useDefaultFramebuffer=se===void 0};let P1=L.createFramebuffer();this.setRenderTarget=function(O,se=0,pe=0){T=O,_=se,A=pe;let me=!0,ae=null,Le=!1,Be=!1;if(O){let ze=Ee.get(O);if(ze.__useDefaultFramebuffer!==void 0)ye.bindFramebuffer(L.FRAMEBUFFER,null),me=!1;else if(ze.__webglFramebuffer===void 0)we.setupRenderTarget(O);else if(ze.__hasExternalTextures)we.rebindTextures(O,Ee.get(O.texture).__webglTexture,Ee.get(O.depthTexture).__webglTexture);else if(O.depthBuffer){let We=O.depthTexture;if(ze.__boundDepthTexture!==We){if(We!==null&&Ee.has(We)&&(O.width!==We.image.width||O.height!==We.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");we.setupDepthRenderbuffer(O)}}let $e=O.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Be=!0);let je=Ee.get(O).__webglFramebuffer;O.isWebGLCubeRenderTarget?(Array.isArray(je[se])?ae=je[se][pe]:ae=je[se],Le=!0):O.samples>0&&we.useMultisampledRTT(O)===!1?ae=Ee.get(O).__webglMultisampledFramebuffer:Array.isArray(je)?ae=je[pe]:ae=je,R.copy(O.viewport),P.copy(O.scissor),E=O.scissorTest}else R.copy(ce).multiplyScalar(j).floor(),P.copy(ie).multiplyScalar(j).floor(),E=te;if(pe!==0&&(ae=P1),ye.bindFramebuffer(L.FRAMEBUFFER,ae)&&me&&ye.drawBuffers(O,ae),ye.viewport(R),ye.scissor(P),ye.setScissorTest(E),Le){let ze=Ee.get(O.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+se,ze.__webglTexture,pe)}else if(Be){let ze=se;for(let $e=0;$e<O.textures.length;$e++){let je=Ee.get(O.textures[$e]);L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0+$e,je.__webglTexture,pe,ze)}}else if(O!==null&&pe!==0){let ze=Ee.get(O.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ze.__webglTexture,pe)}M=-1},this.readRenderTargetPixels=function(O,se,pe,me,ae,Le,Be,ke=0){if(!(O&&O.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ze=Ee.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Be!==void 0&&(ze=ze[Be]),ze){ye.bindFramebuffer(L.FRAMEBUFFER,ze);try{let $e=O.textures[ke],je=$e.format,We=$e.type;if(!ve.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!ve.textureTypeReadable(We)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}se>=0&&se<=O.width-me&&pe>=0&&pe<=O.height-ae&&(O.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke),L.readPixels(se,pe,me,ae,de.convert(je),de.convert(We),Le))}finally{let $e=T!==null?Ee.get(T).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(O,se,pe,me,ae,Le,Be,ke=0){if(!(O&&O.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ze=Ee.get(O).__webglFramebuffer;if(O.isWebGLCubeRenderTarget&&Be!==void 0&&(ze=ze[Be]),ze)if(se>=0&&se<=O.width-me&&pe>=0&&pe<=O.height-ae){ye.bindFramebuffer(L.FRAMEBUFFER,ze);let $e=O.textures[ke],je=$e.format,We=$e.type;if(!ve.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!ve.textureTypeReadable(We))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.bufferData(L.PIXEL_PACK_BUFFER,Le.byteLength,L.STREAM_READ),O.textures.length>1&&L.readBuffer(L.COLOR_ATTACHMENT0+ke),L.readPixels(se,pe,me,ae,de.convert(je),de.convert(We),0);let At=T!==null?Ee.get(T).__webglFramebuffer:null;ye.bindFramebuffer(L.FRAMEBUFFER,At);let Gt=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await kp(L,Gt,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,at),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,Le),L.deleteBuffer(at),L.deleteSync(Gt),Le}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(O,se=null,pe=0){let me=Math.pow(2,-pe),ae=Math.floor(O.image.width*me),Le=Math.floor(O.image.height*me),Be=se!==null?se.x:0,ke=se!==null?se.y:0;we.setTexture2D(O,0),L.copyTexSubImage2D(L.TEXTURE_2D,pe,0,0,Be,ke,ae,Le),ye.unbindTexture()};let D1=L.createFramebuffer(),L1=L.createFramebuffer();this.copyTextureToTexture=function(O,se,pe=null,me=null,ae=0,Le=null){Le===null&&(ae!==0?(ro("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Le=ae,ae=0):Le=0);let Be,ke,ze,$e,je,We,at,At,Gt,Nt=O.isCompressedTexture?O.mipmaps[Le]:O.image;if(pe!==null)Be=pe.max.x-pe.min.x,ke=pe.max.y-pe.min.y,ze=pe.isBox3?pe.max.z-pe.min.z:1,$e=pe.min.x,je=pe.min.y,We=pe.isBox3?pe.min.z:0;else{let ii=Math.pow(2,-ae);Be=Math.floor(Nt.width*ii),ke=Math.floor(Nt.height*ii),O.isDataArrayTexture?ze=Nt.depth:O.isData3DTexture?ze=Math.floor(Nt.depth*ii):ze=1,$e=0,je=0,We=0}me!==null?(at=me.x,At=me.y,Gt=me.z):(at=0,At=0,Gt=0);let Rt=de.convert(se.format),Je=de.convert(se.type),kt;se.isData3DTexture?(we.setTexture3D(se,0),kt=L.TEXTURE_3D):se.isDataArrayTexture||se.isCompressedArrayTexture?(we.setTexture2DArray(se,0),kt=L.TEXTURE_2D_ARRAY):(we.setTexture2D(se,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,se.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,se.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,se.unpackAlignment);let dt=L.getParameter(L.UNPACK_ROW_LENGTH),Xn=L.getParameter(L.UNPACK_IMAGE_HEIGHT),Ls=L.getParameter(L.UNPACK_SKIP_PIXELS),qn=L.getParameter(L.UNPACK_SKIP_ROWS),$o=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,Nt.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Nt.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,$e),L.pixelStorei(L.UNPACK_SKIP_ROWS,je),L.pixelStorei(L.UNPACK_SKIP_IMAGES,We);let Vt=O.isDataArrayTexture||O.isData3DTexture,ni=se.isDataArrayTexture||se.isData3DTexture;if(O.isDepthTexture){let ii=Ee.get(O),Rn=Ee.get(se),zn=Ee.get(ii.__renderTarget),$u=Ee.get(Rn.__renderTarget);ye.bindFramebuffer(L.READ_FRAMEBUFFER,zn.__webglFramebuffer),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,$u.__webglFramebuffer);for(let Jr=0;Jr<ze;Jr++)Vt&&(L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(O).__webglTexture,ae,We+Jr),L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Ee.get(se).__webglTexture,Le,Gt+Jr)),L.blitFramebuffer($e,je,Be,ke,at,At,Be,ke,L.DEPTH_BUFFER_BIT,L.NEAREST);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else if(ae!==0||O.isRenderTargetTexture||Ee.has(O)){let ii=Ee.get(O),Rn=Ee.get(se);ye.bindFramebuffer(L.READ_FRAMEBUFFER,D1),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,L1);for(let zn=0;zn<ze;zn++)Vt?L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,ii.__webglTexture,ae,We+zn):L.framebufferTexture2D(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,ii.__webglTexture,ae),ni?L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,Rn.__webglTexture,Le,Gt+zn):L.framebufferTexture2D(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_2D,Rn.__webglTexture,Le),ae!==0?L.blitFramebuffer($e,je,Be,ke,at,At,Be,ke,L.COLOR_BUFFER_BIT,L.NEAREST):ni?L.copyTexSubImage3D(kt,Le,at,At,Gt+zn,$e,je,Be,ke):L.copyTexSubImage2D(kt,Le,at,At,$e,je,Be,ke);ye.bindFramebuffer(L.READ_FRAMEBUFFER,null),ye.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ni?O.isDataTexture||O.isData3DTexture?L.texSubImage3D(kt,Le,at,At,Gt,Be,ke,ze,Rt,Je,Nt.data):se.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,Le,at,At,Gt,Be,ke,ze,Rt,Nt.data):L.texSubImage3D(kt,Le,at,At,Gt,Be,ke,ze,Rt,Je,Nt):O.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,Le,at,At,Be,ke,Rt,Je,Nt.data):O.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,Le,at,At,Nt.width,Nt.height,Rt,Nt.data):L.texSubImage2D(L.TEXTURE_2D,Le,at,At,Be,ke,Rt,Je,Nt);L.pixelStorei(L.UNPACK_ROW_LENGTH,dt),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,Xn),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Ls),L.pixelStorei(L.UNPACK_SKIP_ROWS,qn),L.pixelStorei(L.UNPACK_SKIP_IMAGES,$o),Le===0&&se.generateMipmaps&&L.generateMipmap(kt),ye.unbindTexture()},this.initRenderTarget=function(O){Ee.get(O).__webglFramebuffer===void 0&&we.setupRenderTarget(O)},this.initTexture=function(O){O.isCubeTexture?we.setTextureCube(O,0):O.isData3DTexture?we.setTexture3D(O,0):O.isDataArrayTexture||O.isCompressedArrayTexture?we.setTexture2DArray(O,0):we.setTexture2D(O,0),ye.unbindTexture()},this.resetState=function(){_=0,A=0,T=null,ye.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return wi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=ht._getDrawingBufferColorSpace(e),t.unpackColorSpace=ht._getUnpackColorSpace()}};var Ao;function ay(){if(Ao)return Ao;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let p=0;p<8;p++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let d=n()*6.28,x=u+n()*8;e.moveTo(l+x*Math.cos(d),c+x*Math.sin(d)),e.lineTo(l+(x+5)*Math.cos(d),c+(x+3)*Math.sin(d)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return Ao=new un(i),Ao.wrapS=Ao.wrapT=Pn,Ao}var Sh=new WeakMap;function ly(i,e,t){if(Sh.has(i))return Sh.get(i);let n=[i],r=ay();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Sh.set(i,n),n}var Eo;function cy(i){if(Eo)return Eo.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new Qe;f.setAttribute("position",new Ye([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Eo=e.finish(new ft({vertexColors:!0,side:pt,metalness:.51,roughness:.41})),Eo.castShadow=!0,Eo.name="Torn armor",Eo.clone()}function y0(i,e,t,n,r,s){let o=[];for(let p of i.children)!p.isMesh||p.material.map||o.push({node:p,slots:ly(p.material,p.material===r,p.material===s)});let a=cy(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(d,x,y){let m=d<=26?3:d<=53?2:d<=80?1:0;if(m!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[m];a.visible=m>=2,f=m}if(a.visible){let h=.037*Math.sin(x*18)+.059*Math.min(1,y/37)*Math.sin(x*33);a.rotation.set(-.16+h,.24+h,m===3?.92+h:.26+h)}}}var Xa=new W;function fi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Xa.copy(e),Xa[n]=0,Xa.normalize();let c=.5*o/(o+a),u=1-Xa.angleTo(i)/l;return Math.sign(Xa[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Nr=class i extends an{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new W,c=new W,u=new W(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,p=this.attributes.normal.array,d=this.attributes.uv.array,x=f.length/6,y=new W,m=.5/o;for(let h=0,b=0;h<f.length;h+=3,b+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*m,c.y-=Math.sign(c.y)*m,c.z-=Math.sign(c.z)*m,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,p[h+0]=c.x,p[h+1]=c.y,p[h+2]=c.z,Math.floor(h/x)){case 0:y.set(1,0,0),d[b+0]=fi(y,c,"z","y",s,n),d[b+1]=1-fi(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),d[b+0]=1-fi(y,c,"z","y",s,n),d[b+1]=1-fi(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),d[b+0]=1-fi(y,c,"x","z",s,e),d[b+1]=fi(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),d[b+0]=1-fi(y,c,"x","z",s,e),d[b+1]=1-fi(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),d[b+0]=1-fi(y,c,"x","y",s,e),d[b+1]=1-fi(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),d[b+0]=fi(y,c,"x","y",s,e),d[b+1]=1-fi(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var vn=9015448,Un=4605511,Nn=1777704,Fn=593168,bu=14603185,_0=13997636,vs=16752147,Io=14825238,{sin:Br,cos:ys,PI:Po}=Math,b0=Po*2,uy=new _t({vertexColors:!0,toneMapped:!1}),Mu=(i,e)=>(i.castShadow=!0,i.name=e,i),Ro=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Nr(s,o,a,1,l),e,t,n,r),ot=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),wh=new Map;function Co(i,e){return wh.has(i)||wh.set(i,e()),wh.get(i).clone()}function fy(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(Nn,u,o-.141,c,.093,.242,.101),s.box(vn,u,o-.051,c,.117,.044,.129),s.bar(bu,.023,[u,o,c],[u,o+.027,c],6)}s.box(Un,a*.251,o-.024,0,.112,.055,.64),s.bar(Un,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(vn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}Ro(s,Nn,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,vn],[.19,.048,.085,Fn],[.212,.023,.118,Un]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*Br(a*Po/6),c=.181*ys(a*Po/6);s.bar(vn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(Nn,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(Un,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(Nn,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(vn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return Mu(s.finish(e),"Hood cradle")}function hy(i,e){let t=i();Ro(t,Un,0,0,.01,.34,.308,.656,.047),Ro(t,Nn,0,.013,.327,.299,.23,.074),t.box(Fn,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?Io:vn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(vn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(bu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(Fn,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(Un,0,.195,n*.046,.208,.021,.024);Ro(t,Nn,0,.226,.131,.121,.114,.192),ot(t,Fn,.047,.234,.241,0,.226),ot(t,Io,.028,.241,.244,0,.226),Ro(t,Nn,-.293,-.041,-.028,.224,.247,.445),t.box(vn,-.407,-.026,-.028,.016,.189,.329),t.box(Fn,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(vs,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*Br(Po*r);ot(t,_0,.019,.105,-.072,s,o,.019,7),ot(t,bu,.021,.103,.116,s,o,.021,7),ot(t,Io,.019,-.072,-.128,s,o,.002,7),t.box(Nn,s,o,.032,.034,.044,.029)}return t.box(Fn,.169,.012,-.135,.028,.101,.174),t.box(_0,.186,.014,-.123,.009,.029,.118),ot(t,Fn,.179,-.286,-.419),ot(t,vn,.191,-.355,-.377),ot(t,Un,.175,-.41,-.523),Mu(t.finish(e),"Heavy receiver")}function dy(i,e){let t=i();ot(t,Fn,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*Br(n*b0/6),s=.098*ys(n*b0/6);ot(t,vn,.035,-.494,-1.396,r,s,.035,10),ot(t,Nn,.039,-1.309,-1.442,r,s,.039,10),ot(t,vn,.041,-1.428,-1.453,r,s,.041,10),ot(t,Fn,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])ot(t,Nn,.164,n+.046,n-.036),ot(t,n<-1?vs:Un,.17,n+.012,n-.019),ot(t,vn,.16,n-.036,n-.044);return Mu(t.finish(e),"Rotating barrels")}function py(i,e){let t=i();ot(t,Nn,.252,.324,-.932),ot(t,Un,.26,.281,-.194),ot(t,Fn,.223,.324,.339),ot(t,vn,.189,.339,.348),ot(t,Nn,.166,.348,.355);for(let n=0;n<5;n++)t.box(Un,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*Po/4;t.box(n%2===0?7695191:Un,-Br(r)*.247,ys(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(vn,.014,[-Br(r)*.261,ys(r)*.261,s],[-Br(r)*.282,ys(r)*.282,s],6)}for(let[n,r]of[[.241,vn],[.168,vs],[-.212,Fn],[-.83,Fn],[-.866,vs],[-.934,Un]])ot(t,r,.279,n+.024,n-.024);ot(t,vn,.258,-.955,-1.006),ot(t,Fn,.224,-1.006,-1.009),ot(t,Un,.193,-1.009,-1.011),ot(t,Fn,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(Nn,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(vs,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);ot(t,vn,.027,.257,-.926,n*.208,.203,.027,8)}return Ro(t,Fn,0,.279,.024,.173,.146,.253),ot(t,Un,.058,.151,.168,0,.282),ot(t,Io,.039,.168,.171,0,.282),t.box(bu,0,.275,-.537,.057,.018,.279),Mu(t.finish(e),"Siege launcher")}function M0(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=Co("base"+s+o,()=>fy(i,e,a,o,r));c.position.z=l;let u=r?Co("launcher",()=>py(i,e)):Co("receiver",()=>hy(i,e)),f=r?Co("nose",()=>{let p=i();return ot(p,Io,.141,-1.014,-1.075,0,0,.108),ot(p,vs,.108,-1.075,-1.095,0,0,.093),ot(p,Nn,.093,-1.095,-1.172,0,0,.026),p.finish(e)}):Co("rotor",()=>dy(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var my=new W(0,0,-1);function S0(i,e,t,n){let r=Co("missile",()=>{let f=e();ot(f,Un,.136,1.09,.246),ot(f,vs,.141,.459,.366),ot(f,Io,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let m=y*Po/2;f.box(Nn,-Br(m)*.145,ys(m)*.145,.927,.037,.228,.281,0,0,m)}let p=f.finish(t),d=e();ot(d,16741152,.124,1.084,2.42,0,0,.012),ot(d,16773038,.144,1.09,1.83,0,0,.032),p.add(d.finish(uy));let x=n.clone();return x.position.z=1.26,x.scale.setScalar(2.8),p.add(x),p});r.name="Rocket flight";let s=new Qe,o=new Float32Array(114);s.setAttribute("position",new tt(o,3).setUsage(Ct));let a=new hr(s,new po({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new W,c=new W,u=new W;return{dispose(){s.dispose(),a.material.dispose()},update(f,p,d){let x=(p-f.rocketT)/.32;if(a.visible=!!f.round&&x>=0&&x<2,r.visible=a.visible&&x<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,x).applyQuaternion(d),r.quaternion.setFromUnitVectors(my,u.copy(c).normalize().applyQuaternion(d)),r.rotateZ(x*10)),a.material.opacity=.64*Math.min(1,2-x),a.material.size=1.17+x*.99;let y=Math.floor(Math.min(1,x)*38);s.setDrawRange(0,y);for(let m=0;m<y;m++){let h=x-m/38;u.copy(l).addScaledVector(c,m/38),u.x+=h*.42*Br(m*5),u.y+=h*(.43+.3*ys(m*41)),u.applyQuaternion(d).toArray(o,m*3)}s.attributes.position.needsUpdate=!0}}}var mr=W,Ii=8947068,hi=1250583,Do=3290426,Ah=13155755,qa=14062910,w0=16767614,T0=.866,Su=-.756,A0=[1.66,1.74,1.58,1.66],Th=new Map,Ya,Eh,E0,Ch,C0;function gy(i,e,t){if(!Th.has(t)){let n=i(),r=A0[t];for(let o of[-1,1]){let a=o*T0;n.box(Do,a,r-.137,Su,.224,.068,.489),n.box(Ii,a,r-.177,Su,.209,.024,.472);for(let l of[-1,1]){let c=Su+l*.16;n.bar(Do,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(hi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(Ii,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(hi,a,r-.093,c,.211,.045,.055),n.bar(Ah,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Th.set(t,s)}return Th.get(t).clone()}function xy(i,e){if(Ya)return;let t=i(),n=(f,p,d,x,y=12,m=p)=>t.bar(f,p,[0,0,d],[0,0,x],y,m);t.put(new Nr(.193,.184,.623,1,.023),Do,0,0,-.046),t.box(hi,0,.088,-.059,.118,.043,.532),t.box(Ii,0,.111,-.084,.07,.009,.452),t.box(hi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(hi,0,.011,.268,.139,.12,.045),t.box(Ii,0,.015,.292,.11,.087,.012),t.box(hi,0,.013,.301,.073,.049,.008),t.box(qa,0,.009,.306,.05,.013,.005),t.box(Ii,.1,0,-.026,.019,.104,.238),t.box(hi,.112,.003,-.029,.01,.081,.19),t.box(qa,.117,-.024,-.026,.006,.013,.139),t.box(Do,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let p=f*.051-.123;t.bar(qa,.018,[-.137,.093,p],[-.068,.093,p],6),t.box(hi,-.117,.099,p,.023,.028,.027)}for(let f of[-1,1]){for(let p of[.187,-.252])t.bar(Ah,.014,[f*.099,.025,p],[f*.108,.025,p],6);t.box(Ii,f*.098,.063,-.052,.01,.013,.52),t.box(hi,f*.084,-.064,-.099,.037,.051,.448)}n(Ii,.083,-.348,-.407),n(hi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?Ii:Do,.087,-.429-.054*f,-.46-.054*f,10);n(Ii,.087,-.866,-.93,10,.056),n(Do,.044,-.928,-1.361),n(Ah,.049,-1.021,-1.059),n(hi,.066,-1.34,-1.539),n(Ii,.07,-1.337,-1.374),n(qa,.071,-1.38,-1.397),n(Ii,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(hi,0,0,-1.418-f*.033,.137,.045,.018);Ya=t.finish(e),Ya.castShadow=!0,Ya.name="Riot pod";let r=i();r.bar(qa,.024,[0,-.059,0],[0,.051,0],8),r.bar(w0,.026,[0,-.063,0],[0,-.055,0],8),r.bar(w0,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Eh=r.finish(new ft({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let p=2.4*f,d=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[d*Math.cos(p),d*Math.sin(p),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),E0=s.finish(new _t({vertexColors:!0,transparent:!0,blending:Vn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,p]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,p);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new un(o);c.colorSpace=yt,Ch=new Aa(new uo({map:c,blending:Vn,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),C0=u.finish(new _t({vertexColors:!0,transparent:!0,blending:Vn,depthWrite:!1,toneMapped:!1,side:pt}))}function R0(i,e,t,n,r,s){xy(n,r);let o=ir(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?M0(n,r,t,s,a):null,u=a?S0(i,n,r,Ch):null,f=c?.muzzle||1.566;e.add(c?.base||gy(n,r,t));let p=(c?[1]:[-1,1]).map(I=>{let z=new It,k=c?.gun||Ya.clone(),Q=E0.clone(),j=Ch.clone();return c?z.position.set(0,c.y,c.z):z.position.set(I*T0,A0[t],Su),z.rotation.order="YXZ",k.scale.x=I,z.add(k),e.add(z),k.add(Q,j),Q.position.z=-f,j.position.z=-f-.24,Q.visible=j.visible=!1,{d:I,pivot:z,gun:k,spark:Q,glow:j,age:5,gain:1}}),d=Array.from({length:14},()=>({life:0,p:new mr,v:new mr,spin:0})),x=new cn(Eh.geometry,Eh.material,d.length);x.name="Spent brass",x.frustumCulled=!1,x.instanceMatrix.setUsage(Ct);let y=C0.clone(),m=new Tt,h=new mr(0,1,0);y.visible=x.visible=!1,i.add(x,y);let b=0,w=0,g=1,v=0,_=new Yt,A=new mr,T=new mr,M=new mr,S=new mr,R=new mr,P=new mr;function E(I,z,k){let Q=I.round||0,j=Q>b&&!I.out&&!I.reboot;if(Q<b||I.reboot||I.out){g=1;for(let $ of d)$.life=0;for(let $ of p)$.age=1}b=Q,g+=z,_.copy(i.quaternion).invert(),u&&(u.update(I,k,_),c.part.visible=!!I.ammo),j&&(g=0,a?M.set(I.ex,I.ey,-I.es):M.set(I.dx,1.91+I.dy,-I.beam).add(i.position),T.copy(M).sub(i.position).applyQuaternion(_).sub(e.position).applyQuaternion(m.quaternion.copy(e.quaternion).invert()));for(let $ of p){let{pivot:ce,gun:ie,d:te,glow:Se,spark:oe}=$;if($.age+=z,j){let G=R.copy(T).sub(ce.position),re=Math.max(3,-G.z);ce.rotation.y=Ue(-Math.atan2(G.x,re),-.2,.2),ce.rotation.x=Ue(Math.atan2(G.y,re),-.107,.158)}else if(g>.19){let G=Math.exp(-z*10);ce.rotation.y*=G,ce.rotation.x*=G}if(j&&(c||te===(Q%2?1:-1))&&($.age=0,$.gain=.73+Math.random()*.59,oe.rotation.z=Math.random()*6.28,!a)){let G=d[w++%d.length];G.life=1,G.spin=14+Math.random()*26,G.p.set(l?.192:.15*te,.023,l?-.121:-.032).applyQuaternion(ce.quaternion).add(ce.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),G.v.set(te*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),G.v.x+=I.vx,G.v.z-=I.v*Math.cos(I.yaw),G.v.y+=I.vy,S.set(0,0,-f).applyQuaternion(ce.quaternion).add(ce.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),A.copy(M).sub(S),v=A.length(),A.normalize()}l&&(c.part.rotation.z+=z*[0,23,40,57][jo(I)]*Math.exp(-$.age*3.5)),ie.position.z=(a?.16:l?.117:.081)*Math.exp(-$.age*(a?9:26));let K=Math.max(0,1-$.age*(a?8:16))*$.gain*(a?1.7:l?1.36:1);oe.visible=Se.visible=K>0,K>0&&(oe.scale.setScalar(K),Se.scale.setScalar(1.32*K))}let xe=Ue(g/.078,0,1);if(y.visible=xe<1&&v>.3,y.visible){let $=Math.min(v,.5+xe*v),ce=Math.max(0,$-Math.min(4.15,v*.32));y.position.copy(S).addScaledVector(A,($+ce)*.5).sub(i.position).applyQuaternion(_),y.scale.set(1,$-ce,1),y.quaternion.setFromUnitVectors(h,P.copy(A).applyQuaternion(_))}x.count=0;for(let $ of d)if($.life>0){let ce=j&&$===d[(w-1)%d.length]?0:z;if($.life-=ce,$.p.addScaledVector($.v,ce),$.v.multiplyScalar(Math.exp(-.44*ce)),$.v.y-=9.81*ce,$.p.y<=Re($.p.x,-$.p.z)){$.life=0;continue}m.position.copy($.p).sub(i.position).applyQuaternion(_),m.rotation.set($.life*$.spin,$.life*17,$.life*9),m.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*$.life))),m.updateMatrix(),x.setMatrixAt(x.count++,m.matrix)}x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){x.dispose(),u?.dispose()}}}var{PI:wu,sin:Za,cos:No,sqrt:P0,abs:vy,min:D0,max:Tu}=Math,Lo=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Bo(i,e){let t=0;for(;t<Lo.length-2&&Lo[t+1][0]<i;)t++;let n=Lo[t],r=Lo[t+1],s=Lo[t-1]||n,o=Lo[t+2]||r,a=r[0]-n[0],l=Tu(0,D0(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function I0(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new Qe;return o.setAttribute("position",new Ye(n,3)),o.setAttribute("uv",new Ye(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Gn(i,e,t,n=0){let r=Bo(e,2),s=Bo(e,3),o=t>0?s*(1-.112*t)*P0(Tu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Bo(e,1)-r:.746),e]}function Ja(i,e,t=0){let n=No(e*wu/2),r=Bo(i,2);return[Math.sign(e)*Bo(i,3)*(1-.112*n)*P0(Tu(0,1-n**5)),r+(Bo(i,1)-r)*n+t,i]}function jn(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function jt(i,e,t,n,r=6){let s=new Kn(n.map(o=>new W(...o)));i.put(new Lr(s,r,t,6,!1),e,0,0,0)}function gr(i,e,t,n,r,s,o,a,l=0){i.put(new $t(1,18,10).scale(s,o,a),e,t,n,r,l)}function Uo(i,e,t,n,r,s,o,a,l=0){let c=new Mt(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var fn=12630706,xr=14868958,Bn=921619,Fo=2303272,Pi=4802631,yy=[13555164,1053466,10790828,14248740,1255760],_y=[47103,16721184,16763648,16759884,16773071],by=["526","71","13","27","88"];function L0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new It,c=e(),u=e(),f=e(),p=e(),d=e(),x=e(),y=yy[i],m=_y[i],h=i===1||i===4,b=i===1||i===3?1.37:1.327,w=(S,R,P,E,I)=>S.put(I0(P,E,I),R,0,0,0);w(c,y,32,54,(S,R)=>Ja(-1.84+3.37*R,2*S-1));function g(S,R,P){w(d,1582127,R,P,S);for(let E of[I=>S(I,0),I=>S(I,1),I=>S(0,I),I=>S(1,I)]){let I=jn(12,E);jt(f,Bn,.016,I,12),jt(u,i===1?Pi:fn,.007,I.map(([z,k,Q])=>[z*1.01,k+.011,Q*1.007]),12)}}for(let S of[-1,1]){let R=S>0;g((P,E)=>{let I=2*P-1,z=2*E-1,k=R?1.164+.191*z*(1-.23*I**6)-.077*I*I:-.578+.171*z*(1-.14*I**8)+.108*I*I;return Ja(k,I*(R?.367:.418)*(1-.068*z**6),.014)},24,10)}for(let S=-16;S<=16;S++){let R=S/16;jt(f,Bn,.009,jn(4,P=>Ja(1.391-.063*R*R+.095*P,R*.37,.009)),4)}jt(u,fn,.009,jn(14,S=>Ja(-1.836+1.03*S,0,.007)),18),f.box(Bn,0,.606,-.071,1.08,.347,2.95),f.box(Fo,0,.993,.012,1.02,.477,2.87),u.box(Pi,0,.419,-.12,.91,.053,2.86),w(c,y,20,6,(S,R)=>{let P=2*S-1;return[P*(.253+.112*R),.908-.068*R+.036*(1-P*P),-1.843+.048*P*P-.026*R]}),f.box(Bn,0,.869,-1.691,.73,.154,.281),u.bar(fn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(Bn,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(xr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,y,18,5,(S,R)=>{let P=Ja(1.53,2*S-1);return[P[0],P[1]*(1-R)+R*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=h?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(by[i],0,13,972);let A=new un(v);A.colorSpace=yt,A.anisotropy=8;let T=new ft({map:A,side:pt,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(w(c,y,40,10,(I,z)=>{let k=-1.84+3.37*I,Q=D0(1,Tu(0,(vy(k)-.61)/.48)),j=Gn(S,k,-z*(1-.74*Q));return j[0]-=S*Q*z*.116,j}),f.box(Fo,S*.548,.773,-.126,.065,.504,2.456),jt(f,Fo,.022,jn(10,I=>Gn(S,-.587+1.15*I,-.97,.003)),11),jt(u,fn,.009,jn(10,I=>Gn(S,-.587+1.15*I,-.915,.003)),11),i===2||i===3||i===4)for(let I=0;I<4;I++){let z=.054*I;jt(f,Bn,.021,jn(5,k=>Gn(S,.409+z+(.338-z)*k,-.083-1.66*z,.024)),7),jt(u,Pi,.008,jn(5,k=>Gn(S,.409+z+(.338-z)*k,-.055-1.66*z,.025)),7)}g((I,z)=>{let k=.045*(2*z-1)**6,Q=-.675+.882*I+(.319*z+k)*(1-I)-k*I;return Gn(S,Q,.064+.768*z-.025*(2*I-1)**8*(2*z-1),.013)},16,9),g((I,z)=>{let k=.067*(2*z-1)**6,Q=.276+.698*I+(.048*z+k)*(1-I)-(.212*z*z+k)*I;return Gn(S,Q,.069+.734*z-.07*I*I*z,.013)},16,9);let R=(I,z,k,Q,j,xe,$)=>w(p,I,24,2,(ce,ie)=>Gn(S,z+k*ce,Q+(j-Q)*ce+xe*(ie-.5)*(.2+.8*ce),$));R(h?12501951:Bn,-.61,1.42,-.895,-.122,.29,.006),R(m,-.62,1.465,-.94,-.31,.067,.009),R(h?Pi:Fo,-.448,1.221,-.944,-.458,.086,.006);let P=new et(I0(14,7,(I,z)=>Gn(S,-.21-S*(I-.5)*.63,-.525+z*.453,.012)),T);P.receiveShadow=!0,l.add(P);for(let I of[-.66,.236])jt(f,1512730,.006,jn(9,z=>Gn(S,I,-.964*z,.012)),9);jt(u,h?Pi:fn,.009,jn(22,I=>Gn(S,-1.35+2.537*I,0,.005)),22),u.bar(xr,.018,Gn(S,.067,-.102,.034),Gn(S,.19,-.102,.04)),u.bar(fn,.014,Gn(S,-.51,.122),[.945*S,1.464,-.527]),gr(u,y,.971*S,1.48,-.527,.078,.061,.043),gr(d,7506578,.971*S,1.48,-.494,.066,.051,.012),u.bar(fn,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let I of[-1,1]){let z=(k,Q)=>{let j=(k-.5)*2.52,xe=.455+.523*Q-.083*(2*k-1)**4;return[S*xe,.665+(.646-.082*Q**4-.055*(1-Q)**4)*No(j),I*(b+.628*Za(j))]};w(c,y,26,10,z),jt(u,h?Pi:fn,.012,jn(26,k=>z(k,1)),26),w(p,Bn,21,5,(k,Q)=>{let j=z(k,Q);return j[1]-=.021,j}),jt(u,Pi,.014,jn(18,k=>z(k,.993)).map(([k,Q,j])=>[k,Q-.017,j]),18),jt(f,Bn,.023,jn(26,k=>z(k,.02)),26);for(let k of[0,1])jt(u,Pi,.014,jn(10,Q=>z(k,Q)),10);u.bar(Pi,.032,[S*.5,.785,I*b],[S*.62,I<0?1.073:1.178,I*(b+.119)])}let E=.737*S;gr(f,Bn,E,1.015,-1.718,.14,.133,.158),gr(c,y,E,1.045,-1.802,.193,.193,.193),gr(u,xr,E,1.05,-1.916,.181,.181,.094,.18),gr(d,1382174,E,1.057,-1.955,.153,.153,.071,.18),Uo(u,fn,E,1.051,-1.98,.165,.165,.013,.18),Uo(x,16775393,E,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),gr(f,Bn,E,1.017,1.722,.129,.126,.154,-.45),gr(c,y,E,1.037,1.806,.141,.182,.149,-.45),gr(f,3671045,E,1.059,1.948,.103,.166,.046,-.45),Uo(x,16717576,E,1.077,1.987,.072,.117,.012,-.45),Uo(x,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)f.bar(Bn,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),u.bar(fn,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);jt(u,fn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])jt(u,fn,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);f.box(Fo,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)u.box(fn,S*.047,.632,1.751,.012,.305,.042);let M=(S,R,P,E,I,z=24)=>S.bar(R,P,[0,.99,E],[0,.99,E+I],z);M(u,Pi,.284,1.47,.236),M(f,Bn,.257,1.694,.018),Uo(u,xr,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let R=2*wu*S/13;u.box(S%3?10392969:fn,.157*No(R),.99+.157*Za(R),1.725,.19,.018,.055,.61,0,R+.165)}M(u,8749176,.094,1.705,.077),M(f,Fo,.068,1.776,.011),M(u,xr,.041,1.78,.03,8);for(let S of[-1,1]){let R=S*.389;for(let P=0;P<4;P++){let E=wu*(P+.5)/4;u.bar(xr,.013,[S*.269*Za(E),.99+.269*No(E),1.707],[S*.269*Za(E),.99+.269*No(E),1.734],6)}for(let P=0;P<2;P++){let E=R+S*.038*P;jt(f,1315348,.013,[[E,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*P,1.511]],10)}for(let P=0;P<5;P++)u.box(9997182,.077*S,.427+P*.037,1.748,.138,.012,.088);u.box(5854548,R,.731,1.595,.226,.245,.22);for(let P=0;P<6;P++)u.box(fn,R,.624+P*.041,1.606,.262,.013,.236);f.bar(Bn,.104,[R,1.034,1.564],[R,1.211,1.564],16);for(let P=0;P<16;P++){let E=P*wu/8,I=R+.102*Za(E),z=1.564+.102*No(E);u.bar(7893092,.008,[I,1.039,z],[I,1.215,z],5)}for(let P of[1.038,1.215])u.bar(xr,.115,[R,P,1.564],[R,P+.021,1.564],18);for(let P=0;P<2;P++){let E=S*(.427-.114*P);jt(u,P?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*P,1.85],[E*.37,.645+.081*P,1.861],[R,.79,1.702],[R,.917,1.65]],22)}u.bar(7563614,.098,[R,.938,1.532],[S*.377,.937,1.877],20),Uo(u,xr,S*.377,.937,1.877,.092,.092,.012),f.bar(Bn,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),jt(u,fn,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),u.bar(fn,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),jt(u,xr,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),u.bar(Pi,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let P=0;P<3;P++)u.bar(fn,.013,[S*.44,.505+P*.11,1.681],[S*.44,.515+P*.11,1.71],6)}for(let[S,R]of[[c,i===0?s:r],[u,t],[f,n],[p,r],[d,a],[x,o]]){let P=S.finish(R);P.castShadow=S!==x&&S!==p,l.add(P)}return l}function U0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new It,u=e(),f=e(),p=e(),d=e(),x=e(),y=[12290396,3487805,15066335,12529691,15789798][i],m=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,b=9733752,w=1053207,g=461068,v=1976886,_=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:M,abs:S}=Math,R=(oe,K,G)=>oe+(K-oe)*G,P=(oe,K,G)=>oe.map((re,ne)=>R(re,K[ne],G));function E(oe,K,G,re,ne=7){for(let ue=1;ue<re.length;ue++)oe.bar(K,G,re[ue-1],re[ue],ne)}function I(oe,K,G,re=!1){let ne=G[0].length,ue=[];for(let ge=1;ge<G.length;ge++)for(let L=1;L<ne;L++){let le=ge*ne+L,he=le-ne;ue.push(he-1,le-1,le,he-1,le,he)}let Pe=new Qe;Pe.setAttribute("position",new Ye(G.flat(2),3)),Pe.setIndex(re?ue.reverse():ue),Pe.computeVertexNormals(),oe.put(Pe,K,0,0,0)}function z(oe,K,...G){let re=new Qe,ne=[];for(let ue=2;ue<G.length;ue++)ne.push(...G[0],...G[ue-1],...G[ue]);re.setAttribute("position",new Ye(ne,3)),re.computeVertexNormals(),oe.put(re,K,0,0,0)}function k(oe,K,G,re,ne=!1){let ue=G[0].map((ge,L)=>new Kn(G.map(le=>new W(...le[L])),!1,"catmullrom",.37)),Pe=Array.from({length:re+1},(ge,L)=>ue.map(le=>le.getPoint(L/re).toArray()));return I(oe,K,Pe,ne),Pe}function Q(oe,K,G,re,ne,ue=14){oe.bar(K,ne,G,re,ue)}function j(oe,K,G,re,ne,ue,Pe=8){Q(oe,K,[G,re,ne],[G,re,ne+Math.sign(ne)*.009],ue,Pe)}p.box(w,0,.696,.048,1.31,.418,3.38),p.box(2500394,0,.47,.015,1.19,.079,3.16),p.box(g,0,.975,.08,1.45,.31,1.88);let xe=oe=>1.984-.119*oe*oe,$=oe=>oe<.22?.931:oe<.43?.931-(oe-.22)*.46:.835+(oe-.43)*.24,ce=oe=>1.218+.047*Math.exp(-110*(oe-.71)**2)-.126*Math.max(0,oe-.8)*3.8,ie=e();for(let oe=-15;oe<=15;oe++){let K=oe*.059;for(let G=0;G<7;G++){let re=.825+.051*G,ne=K+.0295*(G%2);if(S(ne)>.949||re<$(S(ne))+.023||re>ce(S(ne))-.018)continue;let ue=Array.from({length:7},(Pe,ge)=>{let L=(ge+.5)*M/3,le=ne+.033*A(L);return[le,re+.032*T(L),xe(le)-.008]});E(ie,5460307,.0029,ue.slice(0,4),4)}}let te=.133;for(let oe of[-1,1]){let Pe=function(N,H,q,fe,de,ee){return k(N,H,ue.slice(q,fe+1).map(_e=>_e.slice(de,ee+1)),(fe-q)*5,oe<0)},K=(N,H,q)=>[oe*N,H,q],G=(N,H,...q)=>z(N,H,...q.map(([fe,de,ee])=>K(fe,de,ee))),re=(N,H,q,fe)=>k(N,H,q.map(de=>de.map(ee=>K(...ee))),fe,oe<0),ne=(N,H,q,...fe)=>E(N,H,q,fe.map(de=>K(...de))),ue=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([N,H,q,fe,de,ee],_e)=>{let Z=_e===0?.18:_e===14?-.06:0,Ie=K(0,H,N),be=K(q,fe,N+Z*.48),Ce=K(de,ee,N+Z),Ae=P(Ie,be,.61);Ae[1]+=.008;let Te=P(be,Ce,.43);return Te[1]+=_e>4&&_e<12?.038:.008,[Ie,Ae,be,Te,Ce]});Pe(u,y,0,4,0,2),Pe(u,y,0,4,2,4);let ge=Pe(x,v,4,7,0,4);Pe(u,y,7,10,0,2);let L=Pe(x,v,7,10,2,4);Pe(u,y,10,14,0,4),E(f,h,.011,[...ge,...L.slice(1)].map(N=>N.at(-1))),E(f,w,.018,ue[7].slice(2)),E(f,w,.025,ue.slice(7,11).map(N=>N[2])),E(f,m,.009,ue.slice(7,11).map(N=>N[2].map((H,q)=>q===1?H+.019:H)));for(let N=0;N<3;N++){let H=1.087+N*.026,q=-1.47+N*.111;ne(p,w,.014,[.111,H,q],[.288,H+.005,q])}G(x,g,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let N=0;N<8;N++){let H=.823+N*.101,q=1.506-(H-.823)*.259;ne(f,h,.014,[.126,q,H],[.343+N*.019,q-.01,H+.02])}let le=re(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);I(u,y,le.map(([N])=>{let H=N[2],q=ue.findIndex(_e=>_e[4][2]>=H),fe=q<0?ue.length-1:Math.max(1,q),de=ue[fe-1][4],ee=ue[fe][4];return[P(de,ee,(H-de[2])/(ee[2]-de[2])),N]}),oe>0);let he=le.map(N=>N[2]);E(f,m,.009,he),I(u,2499361,he.map(([N,H,q])=>[[N,H,q],[N-oe*.032,H-.028,q],[N-oe*.106,H-.036,q]]),oe<0);for(let N of[-1,1]){p.box(w,oe*.53,.748,N*_,.16,.363,.771),ne(f,h,.021,[.584,.87,N*_-.33],[.59,1.065,N*_],[.582,.87,N*_+.33]),ne(f,9010019,.021,[.597,.999,N*_],[.595,1.196,N*_]);for(let H=0;H<3;H++)ne(f,i===2?b:14127647,.013,[.527,1.036+H*.043,N*_],[.604,1.042+H*.043,N*_+.059],[.665,1.05+H*.043,N*_])}let ve=[.953,1.078,-.643],ye=[.964,1.144,.02],De=[.996,1.191,.677],Ee=[.885,.626,-.713],we=[.929,.689,.526],Ge=[.891,.572,.726],qe=[.938,1.068,.24],V=[.922,.728,-.21];G(u,y,ve,ye,qe,V,Ee),G(u,y,ye,De,qe),G(u,y,De,Ge,we),G(u,2434086,Ee,V,we,Ge),G(u,y,ve,Ee,[.698,.615,-.729],[.679,1.101,-.714]),G(u,y,De,[.664,1.157,.745],[.644,.596,.698],Ge);let F=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],C=[qe,De,we,V];for(let N=0;N<4;N++)G(u,N===3?3749945:2368553,C[N],C[(N+1)%4],F[(N+1)%4],F[N]);G(x,g,...F);for(let N=0;N<4;N++)ne(f,h,.009,[.777,.819+N*.048,.23+N*.023],[.775,.819+N*.048,.495+N*.021]);G(u,w,Ee,Ge,[.923,.45,.68],[.921,.458,-.692]),G(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ne(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,oe*.876,.494,0,.114,.091,1.346);for(let N=0;N<8;N++)f.bar(h,.014,K(.932,.498,-.611+N*.17),K(.946,.498,-.611+N*.17),6);ne(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let U=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let N=0;N<2;N++){let H=N?i+1:0;for(let q of["012345","12","01643","01623","5612","05623"][H]){let[fe,de,ee,_e]=U[q],Z=(Ie,be)=>[.941+be*.026,.833+.179*be,-.425-oe*((N-.5)*.121+(Ie-.5)*.078+.026*be)];ne(p,i===1?16770232:g,.018,Z(fe,de),Z(ee,_e))}}let D=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let N=0;N<3;N++){let H=D[N],q=D[N+1];G(u,N===0?y:2368293,H,q,[q[0],.668,q[2]+.063],[H[0],.668,H[2]+.063]),ne(f,m,.008,H,q)}let B=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];G(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ne(p,w,.024,...B);for(let N=0;N<3;N++){let H=P(B[0],B[1],N/3+.025),q=P(B[0],B[1],(N+1)/3-.006);ne(d,16774623,.013,[H[0],H[1],H[2]-.032],[q[0],q[1],q[2]-.032])}ne(d,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),G(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),G(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ne(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let N=0;N<4;N++)ne(f,h,.012,[N*.081,.553,-1.953],[N*.081,.692,-2.046]);G(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),G(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let X=[];for(let N=0;N<=24;N++){let H=N*.04,q=xe(H);X.push([K(H,ce(H),q-.021),K(H,$(H),q-.021)])}I(x,g,X,oe<0),E(f,h,.022,X.map(N=>N[1])),E(f,m,.009,X.map(N=>N[0]));let Y=Array.from({length:17},(N,H)=>K(.052*H,1.154+.003*T(H*.18),xe(.052*H)+.016));E(p,4196359,.029,Y),E(d,16718603,.014,Y.map(([N,H,q])=>[N,H,q+.022])),E(d,16738387,.005,Y.map(([N,H,q])=>[N,H,q+.033]));let J=K(.851,1.063,1.942);Q(f,w,K(.851,1.063,1.84),J,.105,28),d.put(new Mt(.073,.009,7,32),16717830,J[0],J[1],J[2]+.006),f.put(new Mt(.095,.009,7,32),h,...J),j(p,g,J[0],J[1],J[2],.063,28),G(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),G(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),G(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),Q(f,h,K(te,.805,1.813),K(te,.805,2.088),.104,28),Q(p,g,K(te,.805,2.088),K(te,.805,2.102),.091,28),f.put(new Mt(.097,.008,7,32),b,oe*te,.805,2.1),G(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ne(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),G(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let N of[.286,.476,.612]){let H=1.981-N*.081;G(u,h,[N,.682,H],[N,.417,H-.12],[N,.408,1.486],[N,.612,1.65]),ne(f,b,.011,[N,.674,H],[N,.412,H-.127])}for(let N=0;N<3;N++)j(f,w,oe*(.079+N*.207),.687,1.999-.013*N,.012);G(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),j(f,h,oe*.205,.594,1.98,.019)}let Se=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let oe of[-1,1])k(u,y,Se.map(([K,G,re,ne])=>[[0,ne,K],[oe*(re-.028),ne-.005,K],[oe*re,ne-.024,K],[oe*(re+.022),G,K]]),12,oe<0),z(x,g,[0,1.581,0],[0,1.655,0],[oe*.14,1.65,0],[oe*.17,1.629,0],[oe*.188,1.581,0]);for(let oe=-4;oe<=4;oe++)f.box(h,oe*.029,1.61,-.003,.006,.037,.018);for(let[oe,K]of[[u,i===2?s:r],[f,t],[p,o],[ie,n],[x,l],[d,a]]){let G=oe.finish(K);G.castShadow=K!==a&&oe!==ie,c.add(G)}return c}var Rh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function F0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new It,u=i===1||i===4,f=i===0,p=i===2,d=e(),x=e(),y=e(),m=e(),h=e(),b=e(),w=[5464426,1063218,16119803,13963809,14937846][i],g=[13168636,8974380,411851,15856107,35583][i],v=u?15398126:1384497,_=1250841,A=4277066,T=395531,M=12105130,S=1253930,R=Rh(i),{sin:P,cos:E,PI:I}=Math,z=(ie,te,Se)=>ie.map((oe,K)=>oe+(te[K]-oe)*Se);function k(ie,te,Se,...oe){for(let K=1;K<oe.length;K++)ie.bar(te,Se,oe[K-1],oe[K],7)}function Q(ie,te,Se,oe=!1){let K=[],G=Se[0].length;for(let ne=1;ne<Se.length;ne++)for(let ue=1;ue<G;ue++){let Pe=ne*G+ue;K.push(Pe-G-1,Pe-1,Pe,Pe-G-1,Pe,Pe-G)}let re=new Qe;re.setAttribute("position",new Ye(Se.flat(2),3)),re.setIndex(oe?K.reverse():K),re.computeVertexNormals(),ie.put(re,te,0,0,0)}function j(ie,te,Se,oe=!1,K=4){let G=Se[0].map((ue,Pe)=>new Kn(Se.map(ge=>new W(...ge[Pe])),!1,"catmullrom",.42)),re=K*(Se.length-1),ne=Array.from({length:re+1},(ue,Pe)=>G.map(ge=>ge.getPoint(Pe/re).toArray()));return Q(ie,te,ne,oe),ne}let xe=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];m.box(_,0,.762,0,1.27,.534,3.71),m.box(3093558,0,.479,0,1.2,.072,3.25),m.box(T,0,.937,.01,1.349,.344,1.676);let $=xe[0][0],ce=xe[11][0];m.box(_,0,.851,$+.123,1.507,.45,.293),m.box(_,0,.91,ce-.117,1.484,.572,.254),m.box(A,0,.582,$+.18,1.126,.088,.544,.18);for(let ie of[-1,1]){let te=(U,D,B)=>[U*ie,D,B],Se=(U,D,B,...X)=>k(U,D,B,...X.map(Y=>te(...Y))),oe=(U,D,B,X,Y,J)=>Q(U,D,[[te(...B),te(...X)],[te(...J),te(...Y)]],ie<0),K=xe.map(([U,D,B,X,Y,J],N)=>{let H=N===0?.031:N===11?-.043:0;return[te(0,D,U),te(B*.59,D*.72+X*.28+.006,U),te(B,X,U+H*.46),te(B*.43+Y*.57,X*.51+J*.49+.015,U+H*.76),te(Y,J,U+H)]}),G=(U,D,B,X,Y=0,J=4)=>j(U,D,K.slice(B,X+1).map(N=>N.slice(Y,J+1)),ie<0),re=G(d,w,0,3),ne=G(y,S,3,5),ue=G(d,u?_:w,5,8,0,2),Pe=G(y,659737,5,8,2,4),ge=G(y,S,8,10,0,2);G(d,u?_:w,8,10,2,4),G(d,w,10,11),k(m,_,.013,...K[3]),k(m,_,.016,...K[5].slice(0,3)),k(m,_,.012,...K[8].slice(0,3)),k(m,_,.012,...ge.map(U=>U[2])),k(m,_,.02,...ne.map(U=>U[2])),k(m,_,.02,...ue.map(U=>U[2])),k(m,_,.021,...Pe[Pe.length-1]),k(m,_,.016,...Pe[8]),k(m,_,.016,...Pe.map(U=>U[2])),k(m,A,.007,...re.map(U=>U[2]));let L=(U,D,B)=>Q(d,w,[U,U.map(([X,Y,J])=>[X,B,D])]);if(L(K[0],$-.013,1.016),L(K[11],ce+.012,u?1.12:1.057),u){let U=[...ne,...ue.slice(1),...ge.slice(1)].map(D=>D[2]);k(m,A,.025,...U),k(b,g,.008,...U.map(([D,B,X])=>[D+ie*.012,B+.02,X])),Se(m,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),m.box(_,ie*.933,1.517,-.482,.117,.062,.101)}else Se(m,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),d.put(new $t(1,12,7).scale(.1,.056,.057),p?_:w,ie*.905,1.349,-.19),x.box(M,ie*.91,1.35,-.143,.136,.066,.012,0,-ie*.16);let le=u?.931:.847,he=u?1.32:1.17,ye=K.map(U=>U[4]).map(([U,D,B])=>{let X=Math.abs(B)<.793?le:.635;return[[U,D,B],te(X,D-.06,B),te(X,.675,B),te(X-.054,.548,B)]});j(d,w,ye,ie<0,3);for(let U of[-1,1]){let D=[],B=[],X=[],Y=u?1.62:1.45;for(let J=0;J<=26;J++){let N=Y*(2*J/26-1),H=R*U+(.647+Math.max(0,1.327-R)*Math.max(0,U*P(N)))*P(N),q=.62+.657*E(N),fe=1.116+.046*E(N),de=.642+.179*E(N),ee=.702+(u?.706:.604)*E(N);D.push([te(de-.043,ee-.046,H),te(de+.015,ee,H),te(.946,q+.055,H),te(fe-.027,q+.007,H),te(fe,q-.024,H)]),B.push([te(fe,q-.023,H),te(fe-.007,q-.06,H),te(fe-.066,q-.065,H),te(.694,q-.088,H)]),X.push(te(fe,q-.024,H))}if(Q(d,p?U<0?w:g:u?w:2106408,D,ie<0),p&&U<0){let J=D.slice(1,12).map((N,H)=>{let q=z(N[3],N[4],.11),fe=z(N[2],N[3],.43+H*.048);return[q,fe].map(([de,ee,_e])=>[de+.005*ie,ee+.006,_e-.005])});Q(b,g,J,ie<0)}Q(d,T,B,ie<0),k(m,_,.011,...X);for(let J=3;J<25;J+=5){let[N,H,q]=X[J];x.bar(M,.009,[N-.01*ie,H,q],[N+.005*ie,H,q],6)}}let De=(U,D,B=0)=>[le+B+.025*(D-.646),D,U];oe(d,w,De(-.764,.645),De(.763,.645),De(.763,he),De(-.764,he));let Ee=(U,D,B,X,Y,J)=>{oe(b,U,De(D,B,.006),De(D+J,B,.006),De(X+J,Y,.006),De(X,Y,.006))};if(u){for(let U=0;U<3;U++){let D=-.353+.088*U;Ee(U===2?v:g,D,.686,D+.192,1.244,.057),Ee(U===0?v:g,D+.539,.774,D+.67,1.112,.054)}oe(b,g,De(-.255,.757,.009),De(.217,.907,.009),De(.245,1.007,.009),De(-.214,.866,.009)),oe(b,v,De(.218,1.013,.009),De(.742,1.187,.009),De(.742,1.234,.009),De(.216,1.068,.009)),Se(m,T,.013,De(-.524,1.304,.015),De(-.476,.671,.015),De(.614,.671,.015),De(.567,1.323,.015))}else if(p){oe(b,g,De(-.71,.658,.01),De(.72,.658,.01),De(.72,.974,.01),De(-.71,.775,.01)),Ee(g,.301,.793,.609,1.169,.149),Ee(6471423,.236,.819,.526,1.169,.022),Se(m,T,.007,De(.59,1.17,.013),De(.58,.676,.013),De(-.517,.676,.013),De(-.52,1.163,.013));for(let U=0;U<2;U++){let D=(X,Y)=>De(-.23-ie*(X+(U-.5)*.169+.024*Y),1.003+Y*.106,.018),B=(X,Y)=>[[-X,-Y*.67],[-X,Y*.67],[-X*.53,Y],[X*.53,Y],[X,Y*.67],[X,-Y*.67],[X*.53,-Y],[-X*.53,-Y],[-X,-Y*.67]].map(([J,N])=>D(J,U?.395+.606*N:N));Q(b,T,[B(.071,1),B(.04,U?.55:.734)].map(X=>X.map(Y=>te(...Y)))),U&&oe(b,T,D(.035,.171),D(.071,.171),D(.017,-1),D(-.022,-1))}m.box(T,ie*.486,1.715,.176,.044,.121,.16),oe(b,g,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),oe(b,g,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ee(g,-.394,.659,-.067,1.172,.198),Ee(v,-.172,.659,.155,1.172,.039);for(let U=0;U<4;U++)Ee(T,-.702+U*.056,.73,-.643+U*.056,1.071,.036);Se(m,T,.01,De(.616,1.2,.014),De(.615,.67,.014),De(-.504,.67,.014))}m.box(_,ie*(le+.018),he-.063,.47,.026,.034,.153),Se(m,_,.049,[le,.58,-.708],[le,.58,.707]),Se(x,M,.014,[le+.04,.574,-.695],[le+.04,.574,.695]);let we=$-.047,Ge=u?1.102:1.056,qe=u?.626:.884,V=u?.178:.135,C=(u?[[.042,Ge-.055],[.124,Ge],[.323,Ge-.013],[.388,Ge-.096],[.319,qe+.054],[.226,qe],[.078,qe+.036]]:[[.028,Ge-.023],[.088,Ge],[.281,Ge-.014],[.294,Ge-.06],[.266,qe+.016],[.106,qe],[.031,qe+.037]]).map(([U,D])=>te(U,D,we));C.push(C[0]),Q(d,T,[C,C.map(()=>te(V,(Ge+qe)/2,we-.002))]),k(p?b:x,p?g:u?A:M,u||p?.02:.011,...C);for(let U=0;U<7;U++){let D=.07+U*(u?.041:.032);Se(m,u?_:A,.007,[D,qe+.036,we-.006],[D,Ge-.025,we-.006])}if(u){Se(h,12124159,.016,[.433,1.092,we],[.78,1.122,$-.017],[.88,1.165,-1.886]),Se(h,g,.008,[.462,1.063,we],[.781,1.09,$-.017]),Se(m,_,.027,[.39,.668,we],[.725,.737,we],[.864,1.044,-1.928]);for(let U=0;U<3;U++)Se(m,A,.013,[.473,.766+U*.052,we],[.689,.824+U*.052,we])}else if(p){oe(b,T,[.313,.917,we-.012],[.715,.924,we+.006],[.796,1.084,we+.052],[.34,1.047,we-.01]),m.box(T,ie*.529,.985,we,.378,.118,.036);for(let B of[.428,.588])x.bar(A,.043,te(B,.997,we-.022),te(B,.997,we-.027),20),m.bar(S,.032,te(B,.997,we-.028),te(B,.997,we-.031),16),h.bar(16773066,.012,te(B,.997,we-.032),te(B,.997,we-.033),12);for(let B of[.354,.515])Se(h,16755466,.014,[B,1.005,we-.036],[B+.04,.956,we-.036],[B+.112,.961,we-.036],[B+.166,1.024,we-.036]);Se(h,16759066,.009,[.34,1.017,we-.036],[.569,1.027,we-.036],[.732,1.041,we-.036]);let U=[[0,we-.056,.83,.584],[.46,we-.053,.849,.584],[.74,we-.029,.884,.598],[.87,we+.008,.922,.605],[1.013,we+.061,.979,.639],[1.12,we+.134,1.015,.703]],D=U.map(([B,X,Y,J])=>[te(B,Y+.023,X+.084),te(B,Y,X),te(B,Y-.057,X-.016),te(B,Y-.079,X+.014)]);j(d,w,D,ie<0),j(d,w,U.slice(3).map(([B,X,Y,J])=>[te(B,Y-.05,X-.006),te(B,J+.041,X-.008),te(B,J,X-.025)]),ie<0),j(m,T,U.map(([B,X,Y,J])=>[te(B,J+.035,X+.074),te(B,J+.031,X-.056),te(B,J,X-.055),te(B,J,X+.13)]),ie<0),oe(b,T,[.514,.6,we-.021],[.873,.628,we+.001],[.867,.865,we+.015],[.548,.796,we-.02]);for(let B=0;B<8;B++)m.box(_,ie*(.589+.027*B),.713,we-.022,.01,.15,.012);Se(b,g,.017,[0,1.085,$-.012],[.29,1.084,$-.012],[.714,1.102,$+.028],[.88,1.149,$+.147]);for(let B of[.278,.578])x.bar(M,.017,te(B,1.161,-1.811),te(B,1.177,-1.811),14);d.box(w,ie*.516,.701,$-.057,.058,.23,.099,0,0,ie*.126),d.box(w,ie*.851,.718,$-.057,.065,.246,.108,0,-ie*.22,-ie*.09),m.box(T,ie*.245,.712,$-.051,.489,.166,.02);for(let B=0;B<4;B++)m.box(A,ie*.249,.65+.033*B,$-.067,.391,.01,.014);Se(b,g,.024,[.713,.868,we-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{j(d,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([U,D])=>{let B=$+.317-D;return[te(U,.903,B+.031),te(U,.88,B),te(U,.853,B+.01),te(U,.848,B+.067)]}),ie<0),m.box(T,ie*.525,.985,$-.036,.395,.157,.073);for(let U of[.444,.596])m.bar(A,.067,te(U,.989,we),te(U,.989,we-.034),18),h.put(new Mt(.048,.008,5,22),16773070,ie*U,.989,we-.037),h.bar(16774374,.022,te(U,.989,we-.034),te(U,.989,we-.039),12);h.box(16756524,ie*.697,.984,we-.027,.025,.082,.014),Se(m,_,.024,[.133,.675,we],[.733,.7,we]);for(let U=0;U<3;U++)Se(m,A,.008,[.13,.75+U*.036,we],[.666,.75+U*.036,we])}if(p||Se(x,M,.023,[.498,.533,$+.386],[.599,.634,$-.044],[.764,.684,$-.038]),u){m.box(T,ie*.558,.704,2.006,.228,.109,.065);for(let U of[.684,.715])Se(x,M,.006,[.47,U,2.041],[.646,U,2.041]);h.box(11726591,ie*.558,.739,2.041,.17,.008,.007)}else if(p)for(let U of[.487,.629])m.bar(T,.069,te(U,.714,1.858),te(U,.714,2.016),24),x.bar(M,.065,te(U,.714,2.015),te(U,.714,2.035),24),m.bar(T,.052,te(U,.714,2.035),te(U,.714,2.041),24);else Se(m,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),Se(x,M,.088,[.558,.714,1.931],[.558,.714,2.035]),Se(m,T,.07,[.558,.714,2.03],[.558,.714,2.041]);m.put(new Mt(.052,.014,6,14),16007439,ie*.331,.55,1.974);for(let U of[.074,.224,.369])m.box(_,U*ie,.528,1.819,.027,.133,.342,-.15);if(u){let U=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];Se(m,_,.066,...U),Se(h,16720392,.019,...U.map(([D,B,X])=>[D,B,X+.065])),Se(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let D=0;D<5;D++)Se(m,A,.015,[.084,.792+D*.063,2.014],[.603,.815+D*.063,2.014]);Se(x,g,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),Se(m,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(p)m.box(T,ie*.566,1.081,1.93,.468,.159,.037),oe(b,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),Se(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),Se(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),Se(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),Se(d,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),Se(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),m.box(_,ie*.422,1.707,.107,.052,.112,.094);else if(m.bar(T,.121,te(.63,1.075,1.83),te(.63,1.075,1.934),24),h.put(new Mt(.088,.019,6,24),16718089,ie*.63,1.075,1.943),h.box(16760183,ie*.63,1.074,1.947,.104,.017,.013),!f){for(let D=0;D<4;D++)m.box(A,ie*.214,.809+.046*D,1.924,.419,.012,.021);Se(d,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(Se(m,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),m.box(_,ie*.913,1.554,1.881,.032,.145,.21,-.095),Se(m,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){Se(m,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),Se(m,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let D of[.189,.784])Se(m,A,.031,[.467,1.659,D],[.467,1.795,D]);for(let D of[1.79,1.931])Se(m,_,.02,[.642,D,.061],[.642,D,.944]);for(let D of[.061,.33,.65,.944])Se(m,_,.017,[.642,1.794,D],[.642,1.932,D]);m.box(6119492,.295*ie,1.977,.521,.542,.342,.664),m.box(3159597,.295*ie,2.086,.521,.558,.035,.688);for(let D of[.103,.263,.423])m.box(_,D*ie,1.972,.521,.04,.367,.682);for(let D of[.241,.74])m.box(_,.298*ie,1.974,D,.555,.37,.038);for(let D of[.324,.63])m.box(M,.581*ie,2.078,D,.017,.074,.051)}}}if(p){m.box(T,0,1.79,.108,1.198,.114,.139);for(let ie=-6;ie<=6;ie++)x.bar(M,.042,[ie*.086,1.79,.03],[ie*.086,1.79,.041],10),h.bar(14809087,.033,[ie*.086,1.79,.021],[ie*.086,1.79,.031],10);m.box(_,0,1.256,-.86,.667,.095,.611,.127),m.box(T,0,1.308,-1.168,.59,.065,.022),d.box(g,0,1.007,1.908,.683,.267,.058),m.box(T,0,.995,1.956,.598,.164,.034);for(let ie=-1;ie<=1;ie++)x.box(A,0,.995+ie*.041,1.978,.559,.009,.009)}if(u||(m.box(_,0,1.564,1.886,1.821,.045,.202,-.1),d.box(p?g:w,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let ie=l(3355444,!1,1,0);ie.rotation.y=-I/2,ie.position.set(0,1.004,2.028),c.add(ie);for(let te of[1.79,1.931])for(let Se of[.061,.944])m.bar(_,.019,[-.649,te,Se],[.649,te,Se]);m.box(_,0,1.853,.027,1.236,.098,.059);for(let te=-10;te<=10;te++)h.box(16772286,te*.054,1.858,-.004,.041,.053,.014)}for(let[ie,te]of[[m,n],[d,r],[x,t],[y,a],[h,o],[b,r]]){let Se=ie.finish(te);Se.castShadow=te!==o,Se.receiveShadow=te!==o,p&&(Se.scale.y=.927),c.add(Se)}return c}var{sin:_s,cos:Au,PI:N0,min:aS,max:Zi}=Math,Eu=W,My=new Eu(0,1,0);function Sy(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(My,n.normalize())}var B0=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function O0(i,e,t){let n=new Eu,r=new Eu,s=new Eu,o=0,a=0,l=0,c=0,u=0,f=0,p,d=0,x=0,y=0;return(m,h)=>{if(!h&&p!==void 0)return;let b=B0[m.suspension]||B0[0],w=p===void 0||m.s<p-4||m.s>p+22;w&&(o=a=l=c=u=f=y=0,d=m.v,x=m.vy);let g=Ue(h,0,.075),v=_s(m.yaw),_=Au(m.yaw),A=_s(m.pitch),T=Au(m.pitch),M=_s(m.roll),S=Au(m.roll),R=Ue((m.v-d)/Math.max(.001,g),-29,23),P=Ue((m.vy-x)/Zi(.001,g),-10,24);d=m.v,x=m.vy,p=m.s;let E=S*_-M*A*v,I=-M*A*_-S*v,z=M*T,k=-M*_-S*A*v,Q=-S*A*_+M*v,j=S*T,xe=0,$=0,ce=0;for(let ge of e){let L=ge.d*.931,le=ge.z;ge.baseX=m.x-le*T*v,ge.baseS=m.s-le*T*_;let he=ge.baseX+L*E+t*k,ve=ge.baseS+L*I+t*Q,ye=(Re(he+.22,ve)-Re(he-.22,ve))/.44,De=(Re(he,ve+.22)-Re(he,ve-.22))/.44;ge.radiusY=t/Math.sqrt(1+ye*ye+De*De),ge.baseX+=ye*ge.radiusY,ge.baseS+=De*ge.radiusY;let Ee=Re(he+ye*ge.radiusY,ve+De*ge.radiusY);ge.axisY=Zi(.55,j-ye*k-De*Q),ge.axisX=z-ye*E-De*I,ge.ground=(Ee-m.y+ge.radiusY+le*A-L*z-t*j)/ge.axisY,ge.bump=le<0?b.front:b.rear,ge.contact??={x:0,s:0,y:0,gap:0,load:0};let we=Ue(m.v/14,0,1)*(.019*_s(ve*.438+he*.63)+.012*_s(ve*.882-he*1.27)),Ge=ge.ground+we;le<0?xe+=Ge*.5:$+=Ge*.5,ce+=Ge*ge.d*.25}let ie=Ue(1-m.air*9,0,1),Se=Ue((xe-$)*.32,-.155,.155)*ie+R*.00164*ie,oe=Ue(ce*.8+m.steer*Ue(m.v*.003,0,.103),-.16,.16)*ie,K=Ue((xe+$)*.47-P*.00275,-.071,.105)*ie;!w&&m.land>y+.06&&(a-=m.land*(5.25+7*b.ride),c+=Ue(xe-$,-.3,.3)*m.land*3),y=m.land;let G=Math.max(1,Math.ceil(g*180)),re=g/G;for(let ge=0;ge<G;ge++)a+=((K-o)*b.rate-a*b.damping)*re,o+=a*re,c+=((Se-l)*205-c*(14+b.damping*.42))*re,l+=c*re,f+=((oe-u)*146-f*(10+b.damping*.39))*re,u+=f*re;let ne=-.3,ue=-.3;for(let ge of e){ge.bias=ge.d*.93*_s(u)*Au(l)-ge.z*_s(l);let L=ge.ground-ge.bias-ge.bump;ge.z<0?ne=Zi(ne,L):ue=Zi(ue,L)}let Pe=Zi(ne,ue);if(o<Pe&&(o=Math.min(.33,Pe),a<0)){let ge=Ue((ue-ne)/.14,-1,1);c+=a*ge*.56/Math.abs(e[0].z),a*=.62*Math.abs(ge)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let ge of e){let{w:L,d:le,z:he,lower:ve,upper:ye,spring:De,sleeve:Ee,blade:we}=ge,Ge=o+ge.bias,qe=Ue(ge.ground-Ge,-b.drop,ge.bump)-b.ride,V=Math.sqrt(Zi(.18,.682**2+.068**2-(qe-.068)**2)),F=le*(V-.682)*ge.axisX/ge.axisY,C=Ue(ge.ground-Ge-F,-b.drop,ge.bump);w&&(ge.stroke=C,ge.rate=0,ge.spin=0);let U=ge.stroke;for(let de=0;de<G;de++)if(ge.rate+=((-b.drop-ge.stroke)*404-ge.rate*b.shock)*re,ge.stroke+=re*ge.rate,ge.stroke<=C){ge.stroke=C,ge.rate=Ue((C-U)/Zi(.001,g),-3,0);break}let D=ge.stroke-b.ride,B=le*(.931+Math.sqrt(Zi(.18,.682**2+.068**2-(D-.068)**2))-.682),X=t+Ge+ge.stroke,Y=ge.contact;Y.x=ge.baseX+B*E+X*k,Y.s=ge.baseS+B*I+X*Q,Y.y=Re(Y.x,Y.s),Y.gap=Zi(0,m.y+B*z+X*j-he*A-ge.radiusY-Y.y);let J=(ge.stroke-U)/Zi(.001,g),N=1+ge.stroke*2.6+J*.124;Y.load=Ue(N,.03,2.15)*Ue(1-Y.gap/.018,0,1),ge.spin=(ge.spin-le*m.v*g/t)%(2*N0),L.position.set(B,X,he),L.rotation.set(ge.spin,(le<0?N0:0)+(he<0?-m.steer*.37:0),le*D*.196,"ZYX");let H=(de,ee,_e,Z,Ie,be,Ce,Ae=!1)=>{n.set(le*ee,_e,Z).applyMatrix4(i.matrix),r.set(B-le*Ie,X+be,he+Ce),Sy(de,n,r,s,Ae)};H(ve,.159,.462,he,.09,-.054,0),H(ye,.291,.646,he,.128,.083,0),we&&H(we,.555,.497,.417,.119,-.066,.048);let q=he<0?-1:1,fe=he<0?1.043:1.167;H(De,.596,fe,he+q*.136,.194,-.036,q*.114),H(Ee,.596,fe,he+q*.136,.194,-.036,q*.114,!0)}}}function Oo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Qe,c=0;for(let u=0;u<i.length;++u){let f=i[u],p=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let d in f.attributes){if(!n.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+d+'" attribute exists among all geometries, or in none of them.'),null;s[d]===void 0&&(s[d]=[]),s[d].push(f.attributes[d]),p++}if(p!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let d in f.morphAttributes){if(!r.has(d))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[d]===void 0&&(o[d]=[]),o[d].push(f.morphAttributes[d])}if(e){let d;if(t)d=f.index.count;else if(f.attributes.position!==void 0)d=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,d,u),c+=d}}if(t){let u=0,f=[];for(let p=0;p<i.length;++p){let d=i[p].index;for(let x=0;x<d.count;++x)f.push(d.getX(x)+u);u+=i[p].attributes.position.count}l.setIndex(f)}for(let u in s){let f=z0(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let p=0;p<f;++p){let d=[];for(let y=0;y<o[u].length;++y)d.push(o[u][y][p]);let x=z0(d);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function z0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let p=0,d=u.count;p<d;p++)for(let x=0;x<t;x++){let y=u.getComponent(p,x);a.setComponent(p+f,x,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var rt=2106155,Lt=1053979,Ka=10266030,Or=16774607,zr=W,$a=new ft({vertexColors:!0,roughness:.58,metalness:.13}),Cu=new _t({vertexColors:!0});function zt(){let i=[];function e(s,o,a,l,c,u=0,f=0,p=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(p),s.translate(a,l,c);let d=new Ve(o),x=new Float32Array(s.attributes.position.count*3);for(let y=0;y<x.length;y+=3)d.toArray(x,y);s.setAttribute("color",new tt(x,3)),i.push(s)}function t(s,o,a,l,c,u,f,...p){e(new an(c,u,f),s,o,a,l,...p)}function n(s,o,a,l,c=7,u=o){let f=new zr(...l).sub(new zr(...a));e(new Wi(u,o,f.length(),c),s,...a.map((p,d)=>(p+l[d])/2),new Yt().setFromUnitVectors(new zr(0,1,0),f.normalize()))}function r(s=$a){let o=new et(Oo(i),s);return o.castShadow=s===$a,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Ih=new Map,Ph=new Map,G0=["07","21","46","13","88"],Ji=new ft({vertexColors:!0,metalness:.72,roughness:.243}),H0=new ft({vertexColors:!0,side:pt,roughness:.208,metalness:.28}),Nh=new ft({vertexColors:!0,roughness:.94});var nn=2369322,He=4933961,ko=1184535,Ut=12105391,{PI:ut,sin:Ft,cos:hn}=Math,zo={value:null};function wy(i){if(zo.value&&(!i||zo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Ru(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=Vi,n.colorSpace=Ri,zo.value?.dispose(),zo.value=n}function Vo(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}Ji.onBeforeCompile=i=>Vo(i,".95");function Qa(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=zo,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===H0||i===Ji||i===$a)&&Vo(n,(i===$a?".39":i===Ji?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Bh=Qa($a,.76),W0=Qa(Ji,.58),X0=Qa(H0,.69),Ty=Qa(Ji,.93),ja=Qa(new ft({vertexColors:!0,side:pt,metalness:.83,roughness:.187}),.24),Ay=ja.onBeforeCompile;ja.onBeforeCompile=i=>{Ay(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Fh=new ft({vertexColors:!0,metalness:.21,roughness:.24});Fh.onBeforeCompile=i=>{Vo(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function bs(i,e,t){let n=e.finish(t);return n.castShadow=t!==Cu,i.add(n),n}function ct(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new Qe;r.setAttribute("position",new Ye(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Ru(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new un(n);return r.colorSpace=yt,r.anisotropy=4,r}function k0(i,e,t,n,r,s,o,a=0,l=0){let c=new et(new Ot(s,o),new ft({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Vo(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Ey(i,e){let t="#"+e.toString(16).padStart(6,"0");return Ru(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,p,d,x,y,m=y)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,p),n.lineTo(f+d,p-x),n.lineTo(f+d+m,p-x),n.lineTo(f+y,p),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(G0[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText($r[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*ut),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*ut),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,p=a()*s;n.beginPath(),n.moveTo(f,p),n.lineTo(f+a()**4*133,p-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Dh,q0=Nh.clone();q0.onBeforeCompile=i=>{Dh||(Dh=Ru(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(ut)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(ut/36)})),i.uniforms.tireArtwork={value:Dh},i.uniforms.raidWearMap=zo,i.vertexShader=`varying vec3 vTire;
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
 `)};function Cy(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(y,m)=>i.put(new Ai(m.map(([h,b])=>new Fe(b,h)),o),y,0,0,0,0,0,-ut/2),f=(y,m,h,b,w=0,g=0,v=8)=>{let _=g*hn(w),A=g*Ft(w);i.bar(y,m,[h,_,A],[b,_,A],v)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let p=e?5:t?12:8,d=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<p;y++){let m=y*ut*2/p,h=hn(m),b=Ft(m),w=(g,v,_)=>[v,g*h-_*b,g*b+_*h];for(let g=1;g<x.length;g++){let[v,_,A]=x[g-1],[T,M,S]=x[g];if(ct(i,d,w(v,_,-A),w(T,M,-S),w(T,M,S),w(v,_,A)),!!n)for(let R of[-1,1]){let P=[w(v,_,A*R),w(T,M,S*R),w(T,M-.008,(S+.006)*R),w(v,_-.008,(A+.006)*R)],E=[P[3],P[2],w(T,M-.039,S*R),w(v,_-.039,A*R)];ct(i,e?a:t?13420997:l,...R>0?P:P.reverse()),ct(i,l,...R>0?E:E.reverse())}}n&&e&&ct(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(d,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let y=e?5:6;for(let m=0;m<y;m++){let h=(m+.5)*2*ut/y;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let m=0;m<24;m++){let h=m*ut/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!e)for(let y=0;y<(n?24:12);y++){let m=y*2*ut/(n?24:12);f(l,.008,.151,.156,m,.19,6),n&&f(a,.0055,.156,.161,m,.19,6)}}function Oh(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Ih.has(o))return Ih.get(o).clone();let a=new It,l=zt(),c=zt(),u=zt(),f=r?.244:.196,p=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Ai(p.map(v=>new Fe(...v)),e?48:24),2697001,0,0,0,0,0,-ut/2);let d=(v,_,A)=>{let T=[],M=v.length;for(let E of[0,1])for(let[I,z]of v){let k=E?.87:1.04;I=_+(I-_)*k,z=A+(z-A)*k;let Q=.448-.86*Math.max(0,Math.abs(I)-.027)**2-5*Math.max(0,I-.109)**2-.041*(1-E);T.push(I,Q*hn(z/.44),Q*Ft(z/.44))}let S=new Qe,R=[];for(let E=0;E<M;E++){let I=(E+1)%M;R.push(E,I,M+I,E,M+I,M+E),E>1&&R.push(M,M+E-1,M+E)}S.setAttribute("position",new Ye(T,3)),S.setIndex(R);let P=S.toNonIndexed();return P.computeVertexNormals(),P},x=d(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=d(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),m=d([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<h;v++){let _=v*2*ut/h;for(let A of[-1,1]){let T=_+(A===1?0:ut/h),M=(S,R,P)=>{let E=new Yt().setFromEuler(new wn(P,A<0?ut:0,0));u.put(S.clone(),R,0,0,0,E)};M(x,v%4===1?5260859:4340791,T),M(y,4209462,T+.058*A),e&&!(v%2)&&M(m,3617325,T-.035*A),(e||!(v%3))&&u.box(3552047,.153*A,.362*hn(T),.362*Ft(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)Cy(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new Mt(.161,.009,6,36),1578777,.122,0,0,0,ut/2),c.put(new Mt(.183,.013,6,36),3486258,.138,0,0,0,ut/2),c.put(new Mt(.202,.006,6,44),Ut,.152,0,0,0,ut/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(ko,.094,[.096,0,0],[.125,0,0],16),c.bar(Ut,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*ut/5;if(c.box(4472376,.124,.13*hn(_),.13*Ft(_),.043,.134,.033,_),!!e){c.box(10062969,.147,.12*hn(_),.12*Ft(_),.007,.111,.009,_),c.bar(ko,.01,[.097,.121*hn(_+.29),.121*Ft(_+.29)],[.102,.121*hn(_+.29),.121*Ft(_+.29)],7);for(let A of[0,.5]){let T=_+A*ut/5;c.bar(14931911,.007,[.151,.196*hn(T),.196*Ft(T)],[.164,.196*hn(T),.196*Ft(T)],5)}}}if(c.put(new Mt(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,ut/2),e){l.put(new Mt(.26,.006,4,36),6641740,.149,0,0,0,ut/2),l.put(new Mt(.32,.005,4,36),5984840,.155,0,0,0,ut/2);for(let v=0;v<6;v++){let _=v*ut/3;c.bar(14538185,.011,[.126,.071*hn(_),.071*Ft(_)],[.151,.071*hn(_),.071*Ft(_)],6)}}}let b=bs(a,l,q0),w=u.finish(Nh),g=b.geometry;return b.geometry=Oo([g,w.geometry]),g.dispose(),w.geometry.dispose(),bs(a,c,Ji),Ih.set(o,a),a.clone()}function V0(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[x,y,m,h,b,w]of u){let g=(S,R)=>[S*r,R,x],v=l?(x-.574)/1.153:-x-.753,_=(S,R)=>g(h+(y-h)*S,b+(m-b)*S+R),A=.27+.32*v,T=.11-.083*v,M=[g(h,b),_(A-T,.023),_(A,.028),_(A+.036,.033),_(.721,.033),g(y-.044,m+.008),g(y-.016,m-.006),g(y+.002,m-.033),g(y+.006,w+.036),g(y+.003,w),g(y-.036,w-.012),g(h-.015,w-.014)];if(f){let S=[s,rt,o===2?He:16378313,s,s,s,s,nn,Lt,rt,Lt,rt];for(let R=0;R<M.length;R++){let P=(R+1)%M.length;ct(i,S[R],f[R],M[R],M[P],f[P])}e.bar(He,.011,f[9],M[9],6),e.bar(o===2?Ut:16444624,.005,f[7],M[7],5),(l||v<.87)&&e.bar(He,.007,f[4],M[4],6)}else ct(i,nn,...M);if(e.bar(Ut,.01,g(y-.006,w+.032),g(y+.012,w+.032),6),v>.16&&v<.94){let[S,R,P]=M[4];e.bar(ko,.016,[S,R-.004,P],[S,R+.003,P],9),e.bar(Ut,.009,[S,R+.002,P],[S,R+.009,P],6)}f=M}if(ct(i,s,...f),!l){ct(i,Lt,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let p=1.754;ct(i,rt,[r*.462,1.209,p],[r*.77,1.253,p],[r*.961,1.231,p],[r*.922,1.092,p],[r*.682,1.029,p],[r*.46,1.107,p]),t.box(Lt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let d=(x,y,m,h,b=.014,w=16720138)=>n.bar(w,b,[x*r,y,p+.01],[m*r,h,p+.01],7);if(d(.542,1.169,.898,1.202,.019),d(.898,1.202,.881,1.129,.018),a)d(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)d(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,p+.03,.028,.009,.006,0,0,r*.096);d(.929,1.203,.912,1.149,.009,16747560),e.bar(He,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(He,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function Y0(i){if(Ph.has(i))return Ph.get(i).clone();let e=new It,t=zt(),n=zt(),r=zt(),s=zt(),o=i===2?15857147:$r[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,p=a?.774:.752,d=Ey(i,o);t.box(Lt,0,.56,-.127,1.13,.25,2.64),t.box(He,0,.424,-.12,.94,.04,2.74),t.box(nn,0,.823,.14,1.39,.446,1.53),t.box(rt,0,.965,-.713,1.32,.22,.39),t.box(ko,0,.837,.985,.891,.498,.83),t.bar(He,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(He,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(He,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(He,0,.579,1.447,.53,.367,.43),t.box(ko,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let v=g*p,_=g*c;V0(r,n,t,s,g,o,i,a,!1),i!==2&&V0(r,n,t,s,g,o,i,a,!0),ct(r,9998985,[0,.391,-1.327],[g*.46,.409,-1.344],[g*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Ut,.014,[g*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let I=g*(.056+.112*E);n.bar(He,.014,[I,.597,-1.85],[I,.59,-1.871],6),n.bar(Ka,.01,[I,.59,-1.87],[I,.582,-1.879],6),t.bar(Lt,.02,[I,.568,-1.785],[I,.506,-1.642],7)}for(let E=0;E<7;E++)n.box(7829881,g*(.021+E*.045),.798,-1.794,.008,.226,.008);ct(r,He,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),ct(r,nn,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),ct(r,8682608,[0,.478,1.811],[g*.243,.497,1.81],[g*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let I=g*(.047+E*.081);n.bar(Lt,.024,[I,.541,1.811],[I,.548,1.832],8),n.bar(14538690,.012,[I,.541,1.832],[I,.545,1.838],6)}n.bar(He,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar(He,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),t.box(ko,g*.217,.601,1.85,.089,.097,.072),n.bar(Ut,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),t.put(new Mt(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let E=0;E<3;E++)t.box(Lt,.111*g,.677+.021*E,1.809,.195,.012,.023);n.bar(He,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let E of[-.737,.737])n.bar(He,.031,[.802*g,.503,E],[.613*g,.527,E*1.103],8);t.bar(rt,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(rt,.035,[v,1.09,-.957],[_,l,u]),t.bar(rt,.033,[_,l,u],[_,l,f]),t.bar(rt,.035,[_,l,f],[v,.78,.76]),t.bar(rt,.032,[_,l,f],[v*.84,1.11,1.415]),t.bar(rt,.026,[_,l,f],[-_,1.017,.582]),t.bar(rt,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(rt,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),ct(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),ct(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),ct(r,rt,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),ct(r,nn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),k0(e,d,v+g*.004,.876,-.029,1.129,.469,g*ut/2);for(let E=0;E<4;E++)n.bar(Ka,.012,[v,.623,E*.335-.58],[v+g*.018,.623,E*.335-.58],6);let A=(E,I)=>{let z=c+(p-c)*I,k=u+(f-u)*E;return[z*g,l-.006-(l-1.071-E*.123)*I,k+(E*.732+(1-E)*-.915-k)*I]};for(let E=1;E<8;E++)t.bar(2500136,.01,A(E/8,0),A(E/8,1),5);for(let E=1;E<5;E++)t.bar(2434087,.011,A(0,E/5),A(1,E/5),5);t.bar(rt,.025,[v,1.204,.713],[v*.896,l-.018,f]),t.bar(rt,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(rt,.023,[v*.862,.869,1.152],[v,1.193,.591]),ct(r,nn,[v,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let E=0;E<4;E++)n.bar(He,.015,[g*(.776+E*.006),.919+E*.065,.638],[g*(.812+E*.021),.983+E*.065,.841],5);let T=a?.882:1.002;ct(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[0,T,-1.79]),ct(r,o,[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[.594*g,T+.055,-1.709],[.595*g,1.17,-.911]),ct(r,rt,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,T+.033,-1.71],[0,T+.022,-1.8]),ct(r,rt,[v*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[v*.91,T-.121,-1.741]),t.bar(rt,.023,[0,1.103,-.909],[v,1.132,-.9]),ct(r,nn,[v*.845,1.152,-.898],[g,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),ct(r,nn,[v*.92,T+.036,-1.72],[g*.36,T,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]);let M=(E,I)=>[E*g,T+I,-1.855+.095*E];ct(r,Lt,M(.368,-.046),M(.81,.069),M(.761,-.038),M(.484,-.154)),n.bar(He,.015,M(.368,-.046),M(.81,.069),7),t.box(Lt,.591*g,T-.043,-1.729,.39,.124,.113,0,.109*g,.27*g),n.bar(He,.018,[.396*g,T-.139,-1.825],[.793*g,T-.037,-1.786],9);for(let E=0;E<3;E++){let I=.555+E*.084;t.bar(6314326,.03,[g*I,T-.073+E*.022,-1.764],[g*I,T-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[g*I,T-.072+E*.022,-1.803+.009*E],[g*I,T-.072+E*.022,-1.812+.009*E],9)}let S=Math.atan((1.113-T)/.896),R=(E,I,z)=>[g*E,1.112-(1.113-T)*I+z,-.896-.894*I];t.bar(He,.014,R(.572,.03,.042),R(.591,.936,.037),7);for(let E of[.13,.802])n.bar(Ut,.028,R(.498,E,.027),R(.498,E,.037),12),t.bar(Lt,.017,R(.498,E,.036),R(.498,E,.042),10);t.box(rt,...R(.372,.456,.025),.184,.029,.319,-S);for(let E=0;E<5;E++)n.box(He,...R(.372,.323+.066*E,.048),.16,.012,.041,-S-.358);if(s.bar(Or,.011,M(.41,-.05),M(.758,.04),7),s.bar(Or,.009,M(.759,.04),M(.724,-.027),7),s.bar(Or,.009,M(.424,-.056),M(.489,-.124),7),ct(r,rt,R(.537,.1,.057),R(.554,.83,.055),R(.272,.96,.045)),ct(r,Or,R(.497,.742,.057),R(.527,.794,.058),R(.281,.96,.047)),t.bar(He,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?Or:He,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?Or:He,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Mt(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let E=0;E<5;E++){let I=.425+.077*E;n.bar(He,.014,[g*I,T-.186+.027*E,-1.846],[g*(I+.05),T+.012+.026*E,-1.838],5)}i===3&&(ct(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,T+.049,-1.71],[g*.033,T+.034,-1.791]),n.bar(Ut,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(Lt,.021,[0,1.148,-.913],[p*g,1.148,-.913]),n.bar(He,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),t.bar(Lt,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),t.bar(rt,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(Lt,v*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(Ka,v*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),t.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),t.box(rt,.365*g,1.131,.047,.42,.423,.311),t.put(new $t(.166,16,12),g>0?He:nn,.345*g,1.407,.031),t.put(new $t(.168,16,3,0,ut*2,.89,.184),o,.345*g,1.407,.031),n.put(new $t(.169,16,3,0,ut*2,1.87,.087),Ut,.345*g,1.407,.031),t.box(nn,.345*g,1.329,-.088,.179,.067,.114,.14),n.put(new $t(.17,16,5,-.16,ut+.32,1.12,.67),2699835,.345*g,1.407,.031,0,ut,0);for(let E of[-1,1])t.bar(E===1?o:nn,.048,[g*.347+E*.16,1.274,.017],[g*.347+E*.137,1.141,-.382]);let P=new Kn([new zr(g*.321,.773,1.633),new zr(g*.539,.811,1.691),new zr(g*.62,1.16,1.412),new zr(g*.568,1.321,1.104)]);t.put(new Lr(P,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let I=P.getPoint(E*.27+.24),z=P.getTangent(E*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,I.clone().sub(z).toArray(),I.clone().add(z).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let E of[-.64,.59]){n.box(He,v+g*.008,.813,E,.032,.171,.073);for(let I of[.762,.867])n.bar(Ut,.011,[v,I,E],[v+.029*g,I,E],6)}n.bar(9276035,.061,[v,1.121,.568],[v+.016*g,1.121,.568],14),t.bar(1645596,.043,[v+.016*g,1.121,.568],[v+.022*g,1.121,.568],12),n.box(8750212,v+.026*g,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let I=E*.052;n.bar(E%2?11707281:7362629,.083,[g*(.336+I*.1),.87+I*.155,1.445+I],[g*(.338+I*.1),.873+I*.155,1.464+I],12)}for(let E=0;E<4;E++){let I=E*ut/2+.785;n.bar(15720647,.007,[g*.375+.078*hn(I),.931+.077*Ft(I),1.856],[g*.377+.078*hn(I),.934+.077*Ft(I),1.883],5)}n.bar(He,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(Ut,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let E of[-1,1]){let I=E*(a?1.37:1.327),z=I+E*.136,k=E<0?1.043:1.167;t.bar(rt,.053,[g*.424,.666,I],[g*.538,k,z],8),n.bar(He,.036,[g*.53,k,z],[g*.675,k,z],9),n.bar(Ut,.022,[g*.676,k,z],[g*.703,k,z],6);for(let Q of[-1,1])n.bar(He,.041,[g*.177,.462,I+.173*Q],[g*.378,.685,I+.174*Q],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let E of[.965,1.35])t.box(rt,.558*g,E,1.114,.122,.04,.13);t.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),t.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),t.bar(rt,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar(He,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(Ka,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new Mt(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),t.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let x=zt();ct(x,7574687,[-p,1.135,-.928],[p,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let y=x.finish(new ft({vertexColors:!0,side:pt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=g=>{Vo(g,"3.8"),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(Lt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Mt(.156,.017,7,24),He,-.356,1.184,-.39,-.395),t.bar(He,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(nn,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])t.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),t.box(o,g*.259,.668,-1.877,.103,.037,.062),t.box(rt,g*.259,.661,-1.902,.047,.022,.031);t.box(Lt,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box(He,0,.695+.052*g,-1.795,.671,.016,.022);t.bar(rt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(rt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(rt,.035,[-c,l,u],[c,l,u]),t.bar(rt,.032,[-c,l,f],[c,l,f]),t.bar(rt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(rt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new Mt(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*ut/4;t.box(He,g*.245+.105*hn(_),1.365+.105*Ft(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}t.box(nn,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box(He,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)t.box(Lt,0,1.36+.051*g,.784+.005*g,.956,.018,.014);t.box(rt,0,l-.115,.701,1.285,.102,.061);for(let g of[-1,1])t.bar(rt,.026,[c*g,l,f],[.593*g,l-.106,.701]),n.bar(He,.016,[c*g,l,f],[.591*g,l-.233,.692]);t.box(nn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let g=-8;g<=8;g++)n.box(He,.065*g,l-.043,.715,.049,.014,.026);if(i===2&&t.box(rt,0,l-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,l-.11,.737,.214,.065,.021),s.box(16759393,.283*g,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,l-.121,.752,.042,.017,.009)}let m=Oh(o),h=a?.521:.239,b=a?1.51:1.659;m.rotation.set(h,0,ut/2),m.position.set(0,1.363,b),e.add(m);for(let g of[-1,1]){let v=i===0?14907172:i===2?15247927:o,_=(M,S,R)=>[M*g,1.363+S*hn(h)-R*Ft(h),b+S*Ft(h)+R*hn(h)],A=[g*.188,1.197,b-.464];for(let M of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*g,.956,1.806]]){let[S,R,P]=A,[E,I,z]=M;n.box(v,S,(R+I)*.5,(P+z)*.5,.053,.012,Math.hypot(I-R,z-P)+.005,Math.atan2(R-I,z-P)),t.box(2631204,S+g*.013,(R+I)*.5,(P+z)*.5,.006,.014,Math.hypot(I-R,z-P)+.005,Math.atan2(R-I,z-P)),A=M}let T=_(.183,.183,.221);n.box(He,...T,.077,.028,.097,h);for(let M of[.179,.255])n.box(Ut,..._(.183,.208,M),.087,.015,.019,h);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,h),n.bar(He,.026,[.277*g,1.151,b-.217],[.277*g,1.171,b+.221],8),n.bar(He,.022,[.277*g,1.171,b+.221],[g*.144,.942,1.791],8)}let w=Ru(512,214,(g,v,_)=>{g.fillStyle="#191c1c",g.fillRect(0,0,v,_),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+G0[i],v/2,178,459);let A=g.createLinearGradient(0,37,0,_);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),g.fillStyle=A,g.fillRect(0,0,v,_),g.fillStyle="#dfab6c80";let T=191;for(let M=0;M<1985;M++)T=T*16807%2147483647,g.fillRect(T%v,_-(T%186)**2/187,1+M%4,2);for(let M of[17,v-17])for(let S of[17,_-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(M,S,8,0,2*ut),g.fill()});t.box(rt,0,.853,1.787,.495,.223,.085),k0(e,w,0,.857,1.834,.472,.197),t.box(Lt,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let g of[-1,1]){let v=[g*(c+.016),l+.049,u-.074],_=[g*(c+.016),l+.049,f+.074],A=[g*(c+.045),l+.011,u-.068],T=[g*(c+.045),l+.011,f+.068];ct(r,o,v,_,T,A),n.bar(He,.01,A,T,7);for(let M=0;M<4;M++){let S=u+M*(f-u)/3;n.bar(Ut,.01,[g*(c-.014),l+.049,S],[g*(c-.014),l+.055,S],6)}}for(let g of[-1,1])t.box(nn,g*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,g*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),ct(r,rt,[g*.41,l+.053,.453],[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[g*.385,l+.054,-.341]),ct(r,He,[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(Lt,g*.49,l-.141,.71,.262,.153,.044);t.box(Lt,0,l+.064,.161,.58,.083,.744),t.box(Lt,0,l+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box(He,0,l+.061+g*.023,.598,.506,.011,.023,.412);t.box(rt,0,l+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar(He,.043,[g*.122,l+.124,.038],[g*.122,l+.124,-.637],10);for(let v of[-.573,-.479,-.39])n.bar(Ut,.048,[g*.122,l+.124,v],[g*.122,l+.124,v+.031],8);t.bar(Lt,.033,[g*.122,l+.124,-.635],[g*.122,l+.124,-.641],8)}t.box(Lt,0,l-.042,u-.114,1.083,.123,.127),n.bar(He,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let g=0;g<6;g++){let v=(g-2.5)*.176;n.box(He,v,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,v,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:Or,v+_*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(Lt,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let A=(_-1.5)*.268;t.bar(Lt,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(Or,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let g=zt(),v=15199730;for(let _ of[-1,1]){ct(g,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),ct(g,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),ct(g,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),ct(g,Ut,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Lt,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,_*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-_*.103)}for(let A of[1.078,1.337,1.587])n.bar(He,.012,[_*.937,1.196,A],[_*.991,1.196,A],6);g.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),g.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),g.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),g.bar(v,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),g.bar(v,.034,[_*.692,l+.024,u],[_*.66,l+.036,f+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])g.bar(v,.021,[_*.809,.561,A*.698],[_*.798,1.071,A*.718],8)}g.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(v,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),g.box(v,0,l+.018,.649,1.379,.061,.161),bs(e,g,ja)}if(i===4){for(let g of[-1,1])n.bar(He,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar(He,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),t.box(nn,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);t.box(nn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return bs(e,t,Bh),bs(e,n,W0),bs(e,r,i===2?ja:X0),bs(e,s,Cu),Ph.set(i,e),e.clone()}var Lh=new Map;function Ry(i,e){let t=i+(e?16777216:0);if(Lh.has(t))return Lh.get(t);let n=zt(),r=zt(),s=zt(),o=zt(),a=zt(),l=[],c=e?144:72,u=9;for(let x=0;x<=c;x++){let y=x/c,m=y+.036*Ft(y*ut)-.012*Ft(2*ut*y),h=y*u*2*ut;l.push(new zr(.069*hn(h),.117+.737*m,.069*Ft(h)))}let f=new Ve(i).multiplyScalar(1.47);n.put(new Lr(new Kn(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Ut,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let p=(x,y,m,h)=>a.bar(h,m,[.12,x,0],[.12,x+y,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),p(.038,.293,.038,f),p(.072,.036,.041,nn),p(.131,.124,.0395,15984335),p(.173,.019,.041,Ut),p(.292,.034,.042,nn),p(.331,.014,.031,Ut),p(.345,.021,.015,i),a.bar(Ut,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Ut,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(f,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Ut,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(He,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Ut,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Ut,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(He,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(f,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(He,.064,[-.056,x,0],[.056,x,0],8);let d=[r.finish(Ji),s.finish(Ji),n.finish(Fh),a.finish(Fh),o.finish(W0)];for(let x of d)x.castShadow=!0;return Lh.set(t,d),d}function Iy(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Wi(.282,.282,2.52,16).rotateX(ut/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new tt(f,1)),u}),o=Oo(s);for(let c of s)c.dispose();let a=new bt({transparent:!0,side:Ti,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new et(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Py(){let e=new Float32Array(57),t=new Float32Array(19),n=new Qe;n.setAttribute("position",new tt(e,3).setUsage(Ct)),n.setAttribute("phase",new tt(t,1).setUsage(Ct));let r=new bt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new hr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Ue((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let p=t[f]=(o*1.12+f/19)%1,d=.39+Ft(12.39*f)*(.021+p*.35);e[f*3]=d+Ft(o*3)*p*.25,e[f*3+1]=1.08+p*(1.67+.48*Ft(f*35.81)),e[f*3+2]=1.85+p*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var zh=new ft({vertexColors:!0,metalness:.4,roughness:.136,side:pt});zh.onBeforeCompile=i=>Vo(i,".65");var Dy=[Y0,L0,U0,F0],Uh=new Map;function Ly(i,e){if(!i)return Y0(e);let t=i*5+e;if(!Uh.has(t)){let n=Dy[i](e,{kit:zt,metal:Ji,paint:Bh,lacquer:X0,nickel:ja,rubber:Nh,bulb:Cu,glass:zh,tire:Oh});Uh.set(t,n)}return Uh.get(t).clone()}function Z0(i,e=!1,t=null,n=0,r=!1){let s=Us.includes(t)?t:Us[fl[n][i]];wy(e);let o=new It,a=Ly(n,i),l=[],c=[],u=.448,f=i===2?15857147:$r[i].color,p=n===3?Rh(i):i===1||i===3?1.37:1.327;o.add(a);let d=y0(a,n,i,zt,zh,Cu);for(let M of[-1,1]){for(let I of[-p,p]){let z=Oh(f,e,n,i),k=Ry(s,e),[Q,j,xe,$,ce]=k.slice(0,I<0?4:5).map(ie=>ie.clone());$.scale.x=M,z.position.set(M*.93,u,I),z.rotation.y=M<0?ut:0,z.name=(I<0?"front":"rear")+(M<0?"-left":"-right"),xe.name=z.name+"-spring",l.push({w:z,d:M,z:I,lower:Q,upper:j,spring:xe,sleeve:$,blade:ce}),o.add(z,Q,j,xe,$),ce&&o.add(ce)}let S=zt();S.box(6579558,0,0,0,.082,.137,1.199),S.box(11247245,.046*M,-.066,0,.048,.033,1.187);for(let I of[-1,1])for(let z of[.16,.35,.547])S.bar(Ut,.012,[.053*M,.048,I*z],[.071*M,.048,I*z],6);for(let I=-1;I<=1;I++)S.box(He,.035*M,0,I*.508,.054,.139,.086);S.box(n?s:f,.051*M,0,0,.027,.037,.85);let R=S.finish(Ty),P=zt();R.castShadow=!0;for(let I of[-1,1])P.bar(Ka,.027,[0,0,.38*I],[M,0,.38*I]);let E=P.finish(Ji);R.position.set(M*.791,.633,0),E.position.set(M*.544,.635,0),E.scale.x=.25,c.push({head:R,shaft:E,d:M}),a.add(R,E)}let x=r?{update(){},dispose(){}}:R0(o,a,n,zt,Bh,i),y=Iy(e,n);n===3&&i===2&&(y.position.y=.714*(.927-1)),a.add(y),y.visible=!1;let m=Py();o.add(m.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,b=zt();for(let M of[-1,1])b.bar(16777215,.014,[M*.719,.629,1.59],[M*.719,1.202,1.55]),b.bar(16777215,.018,[M*.738,1.245,.709],[M*.671,h-.038,.605]),b.box(16777215,.859*M,.62,0,.011,.025,1.002);b.box(16777215,0,h-.028,.728,1.305,.033,.016);let w=b.finish(new _t({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Vn}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let g=O0(a,l,u),v=0,_=!1,A=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:M,shaft:S}of c)M.geometry.dispose(),S.geometry.dispose();x.dispose();for(let M of[y,m.points,w])M.geometry.dispose(),M.material.dispose();o.clear()},update(M,S,R){o.position.set(M.x,M.y,-M.s),o.rotation.set(M.pitch,-M.yaw,M.roll,"YXZ"),v+=S,M.shield>1&&!M.out&&(_=!0),(!M.shield||M.out)&&(_=!1),M.ram>T+.01&&(A=M.fury?.72:1.8),T=M.ram,w.visible=!!(_||M.fury||M.hit>.28)&&!M.out,w.visible&&(w.material.color.setHex(M.hit>.28?16751927:M.fury&&(!_||Ft(v*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*Ft(v*9.5)),d(M.hp,v,M.v),m.update(M,S),g(M,S);for(let{head:P,shaft:E,d:I}of c){let z=M.dir===I&&M.ram>A-.46?2.6*Ft((A-M.ram)*6.82):0;P.position.x=I*(.791+z),E.scale.x=.251+z}if(y.visible=!!M.boost&&!M.out,y.visible){let P=y.material.uniforms;P.time.value=v,P.thrust.value=.86+.26*Ue(M.v/78,0,1)+(M.nitro>0?.12:0)}x.update(M,S,R)}}}var{sin:kr,cos:Ms,PI:kh,max:TS,min:Uy}=Math,Iu=2*kh;function Fy(i){let e=zt(),t=2499110,n=16747275,r=9865850;e.put(new $t(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new Mt(.198,.023,6,16),n,0,a*.155,0,kh/2);for(let l=0;l<10;l++){let c=l*Iu/10;e.box(l%2?n:13127692,.235*kr(c),.069*a,.235*Ms(c),.126,.113,.039,0,c,0)}}e.put(new Mt(.248,.012,6,16),16771968,0,0,0,kh/2);let s=new ft({vertexColors:!0,roughness:.36,metalness:.32}),o=new cn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Ct),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function Ny(i){let e=new ui().copy(new Ot(2,2)),t=2600,n=p=>{let d=new ln(new Float32Array(t*4),4);return d.setUsage(Ct),e.setAttribute(p,d),d},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new bt({transparent:!0,depthWrite:!1,side:pt,vertexShader:`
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
   }`}),l=new et(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(p,d,x,y,m,h,b,w,g){c>=t||w<.01||(r.setXYZW(c,p,d,x,b),s.setXYZW(c,y,m,h,w),o.setXYZW(c++,g.r,g.g,g.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let p of[r,s,o])p.clearUpdateRanges(),p.addUpdateRange(0,c*4),p.needsUpdate=!0;c=0}return{segment:u,flush:f}}function J0(i){let e=Fy(i),t=new Tt,{segment:n,flush:r}=Ny(i),s=new Ve(16738568),o=new Ve(16760103),a=new Ve(8659455),l=new Ve(11953663);function c(x,y){let m=x.tx-x.ox,h=x.ty-x.oy,b=x.ts-x.os,w=x.ox+y*m,g=x.oy+y*h+20*y*(1-y),v=-x.os-y*b;t.position.set(w,g,v),t.rotation.set(13*y,7*y+x.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=w,A=g,T=v;for(let S=1;S<=15;S++){let R=y-S*.009;if(R<0)break;let P=x.ox+R*m,E=x.oy+R*h+20*R*(1-R),I=-x.os-R*b;if(n(_,A,T,P,E,I,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let z=R*54+x.i;n(P,E,I,P+kr(z)*.2,E+.22*Ms(z),I+.27,.048,1-S/16,o)}_=P,A=E,T=I}let M=1.24+2*(1-y);for(let S=0;S<=36;S++){let R=Iu*(S/36+y*.19),P=x.tx+M*kr(R),E=-x.ts+M*Ms(R),I=Re(P,-E)+.13;S%9>0&&n(_,A,T,P,I,E,.12,.66+.24*kr(y*35),s),_=P,A=I,T=E}}function u(x,y){let m=25*(1-(1-y)**2),h=1-y*y,b,w,g;for(let v=0;v<=88;v++){let _=Iu*v/88,A=x.ox+m*kr(_),T=-x.os+m*Ms(_),M=Re(A,-T)+.43+.21*Ms(23*_+y*39)+.12*kr(33*_-y*27);v&&(n(b,w,g,A,M,T,.44,h,a),n(b,w+.18,g,A,M+.18,T,1.79,h*.21,l)),b=A,w=M,g=T}}function f(x,y,m){let h=Math.floor(y*21)+x.i*107;for(let b=0;b<3;b++){let w,g,v;for(let _=0;_<=10;_++){let A=h*19+_*9+b*8,T=1.37+.21*Ms(A*5.54),M=_/10*2.74+b*Iu/3+h,S=x.x+kr(M)*T,R=-x.s+Ms(M)*T*1.46,P=x.y+1.27+.69*kr(A*4.31);_&&n(w,g,v,S,P,R,.116,m,b===2?l:a),w=S,g=P,v=R}}}function p(){e.visible=!1,e.count=0,r()}function d(x,y,m){e.count=0;for(let h of x.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,x.t,Uy(1,h.jam*4)),!h.used)continue;let b=x.t-h.useT;b>=0&&b<.8&&(h.used===1&&e.count<10&&c(h,Ue(b/.8,0,1)),h.used===2&&b<.6&&u(h,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return p(),{update:d,reset:p}}var{sin:el,cos:Vh,max:K0,min:By,exp:Oy}=Math;function zy(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+K0(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*el(c),.55*Vh(c)-.36+l,a+(o===12?el(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*el(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new Qe;return r.setAttribute("position",new Ye(e,3)),r.setAttribute("color",new Ye(t,3)),r.computeVertexNormals(),r}function $0(i){let e=new ft({vertexColors:!0,side:pt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((p,d)=>{let x=new cn(zy(d),e,p*6);x.instanceMatrix.setUsage(Ct),x.frustumCulled=!1,x.visible=!1,x.castShadow=d<2,i.add(x);let y=Array.from({length:x.count},()=>({life:0,axis:new W,quat:new Yt,color:new Ve}));return{mesh:x,pool:y,count:p,kind:d}}),n=new Yt,r=new W(0,1,0),s=new W,o=new W,a=new Tt,l=0;function c(){l=0;for(let{mesh:p,pool:d}of t){p.visible=!1,p.count=0;for(let x of d)x.life=0}}function u(p,d,x,y,m,h,b){let w=b|0,g=0,v=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,A=v()*6.28;for(let{kind:T,count:M,pool:S}of t)for(let R=0;R<M;R++){let P=S[_*M+R],E=T<2,I=A+g++*2.4+v()*.35,z=(E?7+4*v():6+17*v())*m;P.x=p+Vh(I)*.82*m,P.z=x+el(I)*.82*m,P.y=d+v()*.57,P.dx=z*Vh(I),P.dz=z*el(I)-y*(E?.58:.2+.57*v()),P.dy=(E?7.5+v()*5:1.6+v()*17)*m,P.span=m*(T===0?1:T===1?.79+.38*v():T===2?.24+.28*v():.072+.17*v()),P.drag=E?.49:.87+v()*.68,P.spin=E?6+v()*6:10+24*v(),P.quat.setFromAxisAngle(r,I),P.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),P.age=0,P.life=(E?5:3)+v()*1.2,P.rest=!1,P.color.setHex(T===0?6511958:g%3===0?h:[3552313,6445651,10065554,2498332][R%4])}}function f(p){for(let{kind:d,mesh:x,pool:y}of t){let m=0;for(let h of y){if(!h.life||(h.age+=p)>=h.life)continue;if(!h.rest&&p>0){let w=Oy(-h.drag*p),g=(1-w)/h.drag;h.x+=h.dx*g,h.z+=h.dz*g,h.y+=h.dy*g-4.905*p*p,h.dx*=w,h.dz*=w,h.dy=h.dy*w-9.81*p,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*p));let v=Re(h.x,-h.z);if(h.y<v+.61*h.span){s.set(Re(h.x-.5,-h.z)-Re(h.x+.5,-h.z),1,Re(h.x,-h.z+.5)-Re(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let _=s.dot(o),A=d===1?.205:d===0?.049:.069,T=v+h.span*(A+.38*Math.sqrt(K0(0,1-_*_)));if(h.y<=T){h.y=T;let M=h.dx*s.x+h.dy*s.y+h.dz*s.z;M<0&&(h.dx=(h.dx-1.39*M*s.x)*.56,h.dz=(h.dz-1.39*M*s.z)*.56,h.dy=(h.dy-1.39*M*s.y)*.65,h.spin*=-.52,M>-1.55&&(_<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=v+h.span*A,h.rest=!0))}}}let b=h.span*By(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(b),a.quaternion.copy(h.quat),a.updateMatrix(),x.setMatrixAt(m,a.matrix),x.setColorAt(m++,h.color)}x.count=m,x.visible=m>0,m&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:vr,cos:yr,exp:Gh,min:Vr,max:tl,PI:Hh}=Math;function ky(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,p=u|0,d=f|0,x=(p+1)%o,y=(d+1)%o;u-=p,f-=d,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*d+p]+u*l[o*d+x])+f*((1-u)*l[o*y+p]+u*l[o*y+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=Vr(255,e[o]*255),t[4*o+1]=Vr(255,tl(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=Vr(255,tl(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=Vr(255,tl(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new Dn(t,512,512);return s.wrapS=s.wrapT=Pn,s.generateMipmaps=!0,s.magFilter=Wt,s.minFilter=xn,s.needsUpdate=!0,s}function Vy(i){let t=new ui().copy(new Ot(2,2)),n=new ln(new Float32Array(640*4),4).setUsage(Ct),r=new ln(new Float32Array(640*4),4).setUsage(Ct);t.setAttribute("place",n),t.setAttribute("state",r);let s=new bt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new et(t,s),position:n,data:r,capacity:640}}function Gy(){let e=new ui().copy(new Ot(1,1)),t=new ln(new Float32Array(1500*4),4).setUsage(Ct),n=new ln(new Float32Array(1500*4),4).setUsage(Ct);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new bt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Vn,vertexShader:`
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
   }`});return{mesh:new et(e,s),capacity:1500,start:t,velocity:n,clock:r}}function j0(i){let e=ky(),t=Vy(e),n=Gy(),r=t.mesh,s=n.mesh,o=$0(i),a=new cn(new Ot(1,1).rotateX(-Hh/2),new bt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let M of l)M.frustumCulled=!1,i.add(M);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=M=>Array.from({length:M},()=>({life:0})),u=c(t.capacity),f=c(16),p=[],d=new Ve,x=new lt,y=0,m=0,h=0,b=0,w=0,g=!1,v=0;function _(){o.reset(),y=m=h=b=w=v=0,g=!1;for(let M of[u,f])for(let S of M)S.life=0;for(let M of l)M.visible=!1}_();function A(M,S,R,P=0,E="wreck",I=1,z=6645609){let k=-R,Q=E==="wreck",j=Q||E==="drum",xe=E==="sand",$=E==="crash",ce=Q?1:j?.66:$?.51:.21,ie=I*93211+M*91+R*357|0,te=()=>((ie=Math.imul(ie,1664525)+1013904223|0)>>>0)/4294967296,Se=Vr(72,tl(0,P));function oe(K,G,re,ne,ue,Pe,ge,L,le,he=0,ve=0){let ye=u[le===4?480+w++%160:m++%480];ye.x=K,ye.y=G,ye.z=re,ye.dx=ne,ye.dy=ue,ye.dz=Pe,ye.r=ge,ye.life=L,ye.jet=ve,ye.heat=le,ye.t=y+he,ye.seed=te()}if(E==="smoke"){for(let K=0;K<16;K++){let G=K*2.4,re=K<5?.32:1.53,ne=K<8?0:(K-7)*.155;oe(M+yr(G)*re,S+te()*1.52,k+vr(G)*re,yr(G)*5.3,.26+te()*.44,vr(G)*4,2.25+te()*.83,4-ne,4,ne)}return}if(j){let K=Re(M,R),G=f[b++%f.length];G.x=M,G.y=K+.047,G.z=k,G.t=y,G.life=10,G.size=ce*13,G.dx=Re(M+.5,R)-Re(M-.5,R),G.dz=Re(M,R-.5)-Re(M,R+.5),o.burst(M,S,k,Se,ce,z,I);for(let re=0;re<17;re++){let ne=re*2*Hh/17,ue=ce*(18+te()*13);oe(M,K+.3,k,yr(ne)*ue,te()*1.69,vr(ne)*ue,1.62+te()*1.59,1.24+te()*.74,-1)}for(let re=0;re<19;re++){let ne=re*2.4,ue=re>6,Pe=ce*(ue?.68:.28),ge=2.2+te()*5,L=(ue?6:2)+te()*4;oe(M+yr(ne)*Pe,S+te()*.37,k+vr(ne)*Pe,yr(ne)*L*ce,ge,vr(ne)*L*ce-Se*.26,ce*(1.83+1.36*te()),3.2+te()*1.84,(ue?.99:1.51)+te()*.54-.084*ge,te()*.131)}for(let re=0;re<(Q?9:5);re++){let ne=re*2.4,ue=ce*(13+te()*16),Pe=7+te()*15;for(let ge=0;ge<9;ge++){let L=.5+ge*.069,le=ue*L;oe(M,S,k,yr(ne)*le,Pe*L,vr(ne)*le-Se*.32,ce*(1.12-.085*ge+te()*.19),.81+te()*.96,.18+te()*.63,.018+te()*.016,1)}}for(let re=0;re<13;re++){let ne=re*2.4;oe(M+yr(ne)*ce,K+.27,k+vr(ne)*ce,yr(ne)*3,1.97+te()*2,vr(ne)*3-1,ce*(.87+.77*te()),2.2,.88+.49*te(),.125*re)}oe(M,S,k,0,1,-Se*.28,8.9*ce,.36,3)}else{for(let K=0;K<($?4:2);K++)oe(M,S,k,(te()-.5)*6,1+te()*2,(te()-.5)*6-Se*.28,ce*(1.9+te()),.38+te()*.34,xe?-.1:$?.43:.19);xe||oe(M,S,k,0,0,-Se*.54,$?1.6:.77,.104,3)}for(let K=0;K<(j?176:$?40:xe?0:10);K++){let G=te()*2*Hh,re=(j?9:3)+te()*(j?29:13),ne=h++%n.capacity;n.start.setXYZW(ne,M,S,k,y);let ue=j&&K%4===0;n.velocity.setXYZW(ne,yr(G)*re*(ue?.31:1),(te()-.13)*(ue?10:j?24:10),(vr(G)*re-Se*.44)*(ue?.31:1),ue?1.5+te()*1.4:(j?.37:.14)+te()*(j?.93:.27)),g=!0,v=tl(v,y+(j?2.91:.42))}}function T(M,S){y+=M,n.clock.value=y;let R=S.position;p.length=0;for(let E of u){let I=y-E.t;if(!E.life||I<0||I>=E.life)continue;let z=(1-Gh(-3.6*I))*.278;E.px=E.x+E.dx*z+I*I*(E.heat===4?.047:.42),E.pz=E.z+E.dz*z,E.py=E.y+E.dy*(E.heat<0||E.jet?z:I*.71+.29*z),E.jet&&(E.py+=.51*I-.24*I*I),E.distance=(R.x-E.px)**2+(R.y-E.py)**2+(R.z-E.pz)**2,p.push(E)}p.sort((E,I)=>I.distance-E.distance);let P=0;for(let E of p){let I=y-E.t,z=I/E.life,k=E.heat===3,Q=E.r*(k?.82+z:.21+.66*(1-Gh(-12*I))+.54*z),j=k?(1-z)**2:E.heat===4?.86*(1-z**6):.96*(1-z*z)*(E.heat<0?.79:1),xe=E.heat>=3||E.heat<0?E.heat:E.heat*(1-Vr(1,I*(E.jet?1.71:.827)))**1.15;t.position.setXYZW(P,E.px,E.py,E.pz,Q),t.data.setXYZW(P++,xe,I,E.seed,j)}r.geometry.instanceCount=P,r.visible=P>0,P&&(t.position.needsUpdate=t.data.needsUpdate=!0),g&&(s.geometry.instanceCount=Vr(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,g=!1),s.visible=y<v,P=0,o.update(M);for(let E of f){let I=y-E.t;if(!E.life||I>=E.life)continue;let z=E.size;x.set(z,0,0,E.x,z*E.dx,1,z*E.dz,E.y,0,0,z,E.z,0,0,0,1),a.setMatrixAt(P,x),a.setColorAt(P++,d.setRGB(Gh(-I*3.4),Vr(1,E.life-I),0))}a.count=P,a.visible=P>0,P&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:A,update:T}}var An=W,il=1/120,Go=2567477,di=1053206,Ho=1841945,Pu=12039341,Ss=5264481,Ki=16737552,Wh=16772038,Hy=332580,t1=[];function Yh(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new Ve(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new tt(a,3)),t1.push(s)}function Jt(i,e,t,n,r,s,o){Yh(new $t(1,12,8).scale(r,s,o),i,e,t,n)}function $i(i,e,t,n,r,s,o,a=0){Yh(new an(r,s,o).rotateZ(a),i,e,t,n)}function rn(i,e,t,n,r,s=1,o=1){Yh(new Wi(t,n,r,12).scale(s,1,o),i,0,e,0)}function Wo(){return Oo(t1.splice(0))}function Wy(){rn(Go,.05,.221,.162,.48,1,.755),Jt(Go,0,.211,0,.223,.139,.158),Jt(di,0,-.185,0,.192,.146,.139),rn(Ho,-.11,.187,.194,.088,1,.78),rn(Ss,.276,.186,.219,.083,1,.75),rn(di,.343,.116,.154,.105,1,.94),$i(Ho,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)$i(Ss,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])Jt(Ki,.202*o,.256,.006,.114,.101,.127),Jt(di,.208*o,.231,.012,.114,.085,.128),$i(Ki,o*.105,.1,-.147,.056,.41,.031,-o*.257),$i(Ki,o*.102,.117,.151,.053,.396,.036,-o*.275),$i(Pu,o*.106,.067,-.17,.072,.055,.014),$i(Pu,o*.145,.26,.168,.044,.038,.011),$i(di,o*.169,-.131,0,.065,.12,.158);$i(Pu,0,-.107,-.145,.083,.075,.025);let i=Wo();Jt(Wh,0,.005,0,.156,.173,.17),Jt(di,0,-.112,0,.131,.056,.148),Jt(Ki,0,-.081,-.046,.156,.07,.167),Jt(Hy,0,.012,-.066,.164,.088,.147),Jt(4093333,0,.048,-.109,.138,.018,.101),Jt(di,0,.064,-.056,.171,.028,.163),$i(di,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])Jt(di,o*.151,.008,-.035,.025,.044,.041),Jt(Pu,o*.164,.008,-.035,.018,.025,.023),Jt(Ki,o*.069,.011,.071,.043,.16,.094);let e=Wo();rn(Go,0,.093,.074,.304),rn(Ki,.082,.099,.096,.095),rn(Wh,.02,.089,.087,.021),Jt(Ho,0,-.15,0,.087,.086,.085);let t=Wo();rn(Go,0,.081,.058,.294),rn(Ss,.038,.086,.076,.149),rn(Ki,-.063,.076,.073,.038),rn(di,-.105,.069,.071,.05),Jt(di,0,-.196,0,.071,.096,.067),Jt(Ki,0,-.178,.036,.063,.066,.036),Jt(di,0,-.197,-.053,.05,.049,.039);let n=Wo();rn(Go,0,.119,.092,.43,1,1.055),rn(Ss,.038,.12,.109,.143),rn(Ki,-.063,.108,.105,.031),Jt(Ho,0,-.206,0,.1,.108,.106),Jt(Ss,0,-.203,-.067,.096,.107,.065);let r=Wo();rn(Go,0,.093,.065,.42),rn(Ho,-.061,.096,.071,.302),rn(Wh,.081,.101,.099,.029),rn(Ki,.042,.099,.098,.035);for(let o of[-.02,-.092])rn(Ss,o,.092,.088,.023);Jt(Ho,0,-.215,-.053,.087,.082,.155),$i(di,0,-.265,-.053,.157,.046,.284),Jt(Ss,0,-.211,-.152,.082,.054,.069);let s=Wo();return[i,e,t,n,r,s,t,n,r,s]}var br=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],n1=[];function Qn(i,e,t,n=t){n1.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)Qn(i,e,new An(...br[i]).distanceTo(new An(...br[e])));for(let i=0;i<2;i++){Qn(i,4,.312,.325),Qn(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new An(s,o,a).setLength(l).add(new An(...br[r]));Qn(r,br.length,l),br.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),Qn(i,t+1,.235,.586),Qn(i+2,t+3,.33,.849),Qn(1-i,t,.398,.751),Qn(i,t+2,.537,.918),Qn(3-i,t+2,.36,.687),Qn(4,t+1,.219,2),Qn(4,t,.218,2)}Qn(7,11,.211,1.19);Qn(8,12,.196,1.91);var Xy=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Du=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],yn=new An,Xo=new An,qo=new An;function qy(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];yn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(yn),r.y-=18.8*il*il}for(let n=0;n<6;n++){for(let[r,s,o,a]of n1){let l=e[r],c=e[s],u=yn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Ue(u,o,a)/u-1)/(Du[r]+Du[s]);l.addScaledVector(yn,f*Du[r]),c.addScaledVector(yn,-f*Du[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Re(o,a),c=l+Xy[r]-s.y;if(c<=0)continue;qo.set(l-Re(o+.08,a),.08,l-Re(o,a-.08)).normalize(),yn.subVectors(s,t[r]);let u=Math.min(0,yn.dot(qo));s.addScaledVector(qo,Math.min(c,.24)*qo.y),yn.addScaledVector(qo,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(yn).addScaledVector(qo,u*.24)}}}var nl=new An,_r=new An,Lu=new An,Xh=new An,qh=new An,Q0=new lt;function e1(i){let{p:e,group:t}=i,n=t.children;Xh.lerpVectors(e[0],e[1],.5),qh.lerpVectors(e[2],e[3],.5),nl.subVectors(e[1],e[0]).normalize(),_r.subVectors(Xh,qh).normalize(),Lu.crossVectors(nl,_r).normalize(),nl.crossVectors(_r,Lu).normalize(),n[0].position.lerpVectors(Xh,qh,.542),n[0].quaternion.setFromRotationMatrix(Q0.makeBasis(nl,_r,Lu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){_r.subVectors(e[o],e[a]).normalize(),Xo.crossVectors(_r,Lu),Xo.lengthSq()<.01&&Xo.crossVectors(_r,nl),Xo.normalize(),yn.crossVectors(Xo,_r),n[s].quaternion.setFromRotationMatrix(Q0.makeBasis(Xo,_r,yn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function i1(i){let e,t=[];function n(){e??=Wy();let a=new It;a.name="Rally driver";let l=new ft({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new et(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:br.map(()=>new An),old:br.map(()=>new An)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,p,d){let x=t.find(b=>!b.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((b,w)=>b.age>w.age?b:w)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(d??16777215).lerp(new Ve(16777215),.81);let y=p&1?1:-1,m=new An((p&4?-1:1)*(5.8+p%11*.127),y*2.9,-y*4.71),h=new An(y*9.4+Ue(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<br.length;b++){let w=x.p[b].fromArray(br[b]);yn.crossVectors(m,w).add(h),(b===6||b===10)&&(yn.y+=3,yn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(yn.y-=1.33,yn.z+=b===8?-2:2),w.x+=a+y*.426,w.y+=l+1.65,w.z-=c,x.old[b].copy(w).addScaledVector(yn,-il)}e1(x)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Ue((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=il;)qy(l),l.acc-=il;e1(l)}}}return{launch:s,update:o,reset:r}}function r1(i){let e=j0(i),t=i1(i),n=J0(i),r=new cs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Yt,u=new W;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function p(h,b,w,g,v){let _=v/(1+.05*g);_>r.intensity&&(r.position.set(h,b,-w),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+g*.06))}function d(h,b,w,g){for(s=h,r.intensity*=Math.exp(-g*6),l*=Math.exp(-g*6.5);a<h.spent.length;a++){let v=_n[h.spent[a]],_=Math.hypot(v.x-b.x,v.s-b.s);if(_>112)continue;let A=Re(v.x,v.s)+.74;e.burst(v.x,A,v.s,0,"drum",v.id+207,14498067),p(v.x,A+1.1,v.s,_,224)}for(let v of h.list){let _=o[v.i]??={round:0,wreck:0,hit:0},A=w[v.i],T=Math.hypot(v.x-b.x,v.s-b.s),M=xd[h.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-b.x,v.ts-b.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),p(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-b.x,v.ts-b.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let S=Math.hypot(v.ex-b.x,v.es-b.s);S<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),p(v.ex,v.ey+1.4,v.es,S,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&T<110&&h.t-v.fogT<4&&e.burst(v.fx,Re(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&T<100&&ir(v.model)==="rocket")p(v.rx,v.ry,v.rs,T,39);else if(_.round<v.round&&T<100){let S=v.target>=0?h.list[v.target]:null;if(S){let R=S.x+Math.sin(v.round*14)*.56,P=S.s-1.82;e.burst(R,S.y+1.07+.23*Math.sin(v.round*2),P,S.v,"hit",v.round,M)}else if(v.target===-1){let R=v.x+v.dx,P=v.s+v.beam,E=Re(R,P);v.y+1.91+v.dy<E+.25&&e.burst(R,E+.08,P,0,"sand",v.round,M)}T<18&&p(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,T,7)}if(_.wreck<v.wreck&&T<160&&(v.reboot||v.out)){let S=113*v.i+244*v.wreck+Math.round(v.s*3);A.update(v,0,h.t);let R=S&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:R,base:A.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",S,M),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,S,M),p(v.x,v.y+1.85,v.s,T,462)}else v.hit>_.hit+.22&&T<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(h.t*16),M);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function x(h,b,w){let g=o[h.i].toss;if(!g||g.age>=3.5)return!1;let v=g.age=Math.min(3.5,g.age+w),_=(1-Math.exp(-v*1.78))*.39,A=g.x+_*(g.vx-9*g.sign),T=g.s+_*g.v,M=Re(A,T),S=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,R=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),P=M+Math.max(0,g.y-M)*(1-Ue(v*2,0,1))+S+.92+.27*Math.abs(Math.sin(R));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-g.sign*_*2,g.sign*R,"YXZ")),b.group.quaternion.copy(g.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(A,P,-T).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(A,M+.06,-T),b.shade.material.opacity=.63/(1+S),v>=1.16&&!g.contact&&(g.contact=!0,e.burst(A,M+.42,T,0,"crash",h.i,7957847)),g.cx=A,g.cy=P,g.cs=T,!0}function y(h,b,w){let g=o[h.i]?.toss;if(!g)return!1;let v=g.age,_=Ue(v*1.6,0,1),A=g.cx+g.sign*(6.5+_*8.5),T=g.cs-12.8+_*17+Math.min(v,1.9)*2.6;return b.position.set(A,Math.max(Re(A,T)+1.4,g.cy+3.4),-T),w.set(g.cx+g.sign*Math.min(v*5,3.5),g.cy+.94,-g.cs-1.4),!0}function m(h,b){n.update(s,h,b),e.update(h,b),t.update(h)}return{reset:f,step:d,tumble:x,follow:y,update:m,get shake(){return l}}}function Yy(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Ai(e.map(s=>new Fe(...s)),32),n=new bt({uniforms:i,vertexShader:`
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
   }`}),r=new cn(t,n,48);return r.castShadow=!0,r}function Zy(i){let e=new ui().copy(new Ot(1,1)),t=1392;e.setAttribute("source",new ln(new Float32Array(t*4),4)),e.setAttribute("kind",new ln(new Float32Array(t),1));let n=new bt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new et(e,n);return r.renderOrder=3,r}function Jy(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,p=u+1&c-1,d=f+1&c-1,x=a-u,y=l-f;return x*=x*(3-2*x),y*=y*(3-2*y),(n[f*t+u]*(1-x)+n[f*t+p]*x)*(1-y)+(n[d*t+u]*(1-x)+n[d*t+p]*x)*y}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new Dn(r,t,t);return o.wrapS=o.wrapT=Pn,o.generateMipmaps=!0,o.magFilter=Wt,o.minFilter=xn,o.needsUpdate=!0,o}function Ky(i){let e=new bt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new cn(new Ot(4,4).rotateX(-Math.PI/2),e,48)}function s1(i){let e={clock:{value:0},noiseMap:{value:Jy()}},t=Yy(e),n=Zy(e),r=Ky(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let f=0;f<u;f++){let p=l+(f===2?-.82:f===1?.91:0),d=vt(p)+c*(Ht(p)+.5+(f===1?.37:f===2?.72:0)),x=Re(d,p),y=3.85*Math.sin(d*17.3+p*.8),m=new lt().makeRotationY(y).setPosition(d,x,-p),h=Re(d+.5,p)-Re(d-.5,p),b=Re(d,p-.5)-Re(d,p+.5),w=new lt().set(1,0,0,d,h,1,b,x+.055,0,0,1,-p,0,0,0,1);s.push({x:d,y:x,s:p,seed:y,drum:m,spill:w})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<pn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=pn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let f=0,p=0,{source:d,kind:x}=n.geometry.attributes;for(let y of s){let{x:m,y:h,s:b,seed:w,drum:g,spill:v}=y;if(!(b<c.s-46)){if(b>c.s+168)break;t.setMatrixAt(f,g),r.setMatrixAt(f,v),f++;for(let _=-12;_<=16;_++)d.setXYZW(p,m,h+.99,-b,w),x.setX(p++,_)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=p,d.needsUpdate=x.needsUpdate=!0}}var{sin:Sr,cos:Gr,PI:mi,abs:$y,max:XS,min:o1}=Math,pi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},jy={4:pi.nitro,5:pi.repair,6:pi.shield,7:pi.fury,11:pi.bomb,12:pi.emp,13:pi.smoke},En=1712163,Qy=2301983,e_=3222569,Mr=9407875,ws=4999235,rl=8799273,Uu=16759316;function Fu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new un(n);return r.colorSpace=yt,r.anisotropy=4,r}function t_(){let i=Fu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,mi*2),e.fill())}});return i.wrapS=i.wrapT=Pn,new ft({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function n_(i,e){let t=zt(),{box:n,bar:r,put:s}=t;function o(f,p,d,x){n(En,f,p,d,x,.22,.046);for(let y=0;y<5;y++)n(Uu,f+x*(y-2)*.188,p,d+.027,x*.091,.236,.013,0,0,-.48)}function a(f,p,d,x,y,m,h=0,b=0){s(new Mt(x,y,6,24),m,f,p,d,h,b)}if(i==="tires"){for(let f=0;f<3;f++){let p=f===2?.07:f===0?-.52:.53,d=f===2?.83:.23,x=f===2?.04:-.11,y=f===2?.57:mi*.5;a(p,d,x,.374,.156,Qy,y);for(let m=0;m<20;m++){let h=2*mi*m/20,b=Gr(h)*.52,w=Sr(h)*.52,g=new Yt().setFromEuler(new wn(y,0,h));s(new an(.057,.111,.225),e_,p+b,d+w*Gr(y),x+w*Sr(y),g)}a(p,d-.102*Sr(y),x+.102*Gr(y),.295,.019,ws,y)}o(0,.29,.473,1.86);for(let f of[-1,1])n(rl,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let p=f===0?-.48:.46,d=f===0?-.17:.09,x=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[p,0,d],[p,x,d],24);for(let y of[.04,x*.31,x*.68,x-.02])a(p,y,d,.42,.023,ws,mi*.5);r(16768925,.422,[p,x*.38,d],[p,x*.61,d],24),r(En,.083,[p+.21,x,d],[p+.21,x+.036,d],10),n(En,p,.49*x,d+.428,.212,.212,.02,0,0,mi*.25),n(Uu,p,.49*x,d+.442,.162,.162,.015,0,0,mi*.25),n(En,p,.51*x,d+.455,.042,.11,.012),n(En,p,.423*x,d+.455,.04,.034,.012);for(let y=0;y<12;y++)n(y%2?rl:ws,p+.36*Sr(y*.21),x*.21+.024*y,d+.415*Gr(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(rl,0,.46,0,1.48,.71,1.02,.04,0,.03),n(En,0,.19,.04,1.78,.23,1.13),n(ws,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(En,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let p=0;p<4;p++){let d=p*.25-.39;r(Mr,.074,[.57*f,1.03,d],[.96*f,.69,d],8),r(ws,.077,[.96*f,.69,d],[.92*f,.41,d],8),r(En,.053,[.34*f,.78,d],[.34*f,1.18,d],8),r(rl,.109,[.34*f,1.18,d],[.34*f,1.21,d],8)}for(let p=0;p<6;p++)n(p%2?Mr:En,.52*f,.75+p*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,p,d]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,d,[f,p,.51],[f,p,.646],16),a(f,p,.655,d-.021,.018,Mr),r(Mr,d*.32,[f,p,.66],[f,p,.705],8);r(rl,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(ws,0,2,0,.08,4.28,.083),n(En,0,.27,0,.18,.61,.18),n(Uu,0,.55,0,.19,.102,.19),n(Mr,0,4.17,0,1.23,.045,.075);else{let f=pi[i],p=i==="smoke"||i==="emp"||i==="bomb";if(n(En,0,.54,0,1.48,.94,1.11),p){n(3490643,0,.574,0,1.46,.612,1.192);for(let d of[-1,1]){r(Mr,.027,[.352*d,1.09,0],[.352*d,1.24,0]);for(let x=0;x<3;x++)n(f,.66*d,.429+x*.093,.627,.134,.05,.025,0,0,d*.25);for(let x of[.253,.848])n(f,0,x,.614*d,1.068,.039,.026)}r(En,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(ws,0,1.06,0,1.55,.124,1.14);for(let d of[-1,1]){n(En,0,.55,.586*d,.94,.538,.042),n(En,.767*d,.548,0,.09,.56,.68);for(let x of[-1,1])n(En,.65*d,.556,.5*x,.242,1.11,.24),n(Mr,.65*d,.873,.607*x,.146,.21,.054),r(Mr,.039,[d*.637,.238,.6*x],[d*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(Mr,.627*d,1.15,x*.17,.165,.068,.112);n(En,0,.545+.484*d,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new tt(u,2)),l}function i_(i){let e="#"+(pi[i]??Uu).toString(16).padStart(6,"0");return Fu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*mi),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*mi),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?mi:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*mi),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function r_(i,e,t,n=!1){let r=new cn(e,t,64);return r.instanceMatrix.setUsage(Ct),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function s_(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new Qe;o.setAttribute("position",new tt(t,3)),o.setAttribute("color",new tt(n,3));let a=new Ea(o,new ho({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Vn}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let d of c.list){let x=s.get(d.i)||[0,0],y=d.flash||0,m=d.hit||0;if(!c.test&&$y(d.s-u.s)<70&&(y>x[0]+.15||m>x[1]+.08)){let h=y>x[0]&&jy[d.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let w=b%2?1:-1,g=Math.random;r.push({x:d.x+w*.92,y:d.y+.47+g()*.8,z:-d.s-.53,dx:w*(1+g()*10)+d.vx,dy:1+g()*9,dz:-d.v*(.32+g()*.81)+g()*6,life:.2+g()*.4,c:new Ve(b%4?h:16776416)})}}s.set(d.i,[y,m])}let p=0;for(let d=0;d<r.length;d++){let x=r[d];if(x.life-=f,x.dy-=f*20,x.life<=0)continue;r[p]=x;let y=.006+.009*o1(1,x.life*5);x.x+=x.dx*f,x.y+=x.dy*f,x.z+=x.dz*f;let m=o1(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*y,x.y-x.dy*y,x.z-x.dz*y],p*6),n.set([x.c.r*m*3,x.c.g*m*3,x.c.b*m*3,x.c.r*m*.1,x.c.g*m*.1,x.c.b*m*.1],p*6),p++}r.length=p,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function a1(i){let e={},t={},n=[],r=t_(),s=new Ot(1,1),o=(h,b,w=!1)=>{let g=r_(i,h,b,w);return n.push(g),g};for(let h of["tires","barrel","wreck","jump",...Object.keys(pi)])e[h]=o(n_(h,r),r,!0);for(let h of["jump","danger",...Object.keys(pi)])t[h]=o(s,new _t({map:i_(h),alphaTest:.37,side:pt}));let a=Fu((h,b)=>{let w=h.createLinearGradient(0,0,b,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(v,"rgba(255,255,255,"+_+")");h.fillStyle=w,h.fillRect(0,0,b,b),h.globalCompositeOperation="destination-in";let g=h.createLinearGradient(0,0,0,b);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),h.fillStyle=g,h.fillRect(0,0,b,b)}),l=Fu((h,b)=>{let w=h.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),h.fillStyle=w,h.fillRect(0,0,b,b)});function c(h,b){return o(s,new _t({map:h,transparent:!0,opacity:b,blending:Vn,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),p=o(s,new _t({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),d=new Tt,x=new Ve,y=s_(i);function m(h,b,w,g,v,_=1,A=1,T=0,M=0,S){d.position.set(b,w,g),d.rotation.set(T,v,M,"YXZ"),d.scale.set(_,A,1),d.updateMatrix(),S!==void 0&&h.setColorAt(h.count,x.setHex(S)),h.setMatrixAt(h.count++,d.matrix)}return(h,b,w)=>{for(let g of n)g.count=0;if(y(h,b,w),!h.test){for(let g=b.cursor||0;g<_n.length;g++){let{x:v,s:_,kind:A}=_n[g],T=_-b.s;if(T>196)break;if(T<0||A==="barrel"&&h.spent.includes(g))continue;let M=Re(v,_),S=-Math.atan(_i(_)),R=pi[A],P=-_,E=Gr(S),I=Sr(S),z=Math.atan(Re(v-I*.5,_+E*.5)-Re(v+I*.5,_-E*.5)),k=Math.atan(Re(v+E*.5,_+I*.5)-Re(v-E*.5,_-I*.5));m(e[A],v,M,P,S,1,1,z,k),m(p,v,M+.048,P,S,3.65,2.72,-mi*.5+z,k);let Q=Math.atan2(b.x-v,T+9),j=Ue((T-30)/95,0,1),xe=Ue(T/9,.035,1);if(R){let $=1+.09*Sr(h.t*6.3+g),ce=2.61+j*1.16,ie=(1.44+j*1.5)*xe;m(f,v,M+1.05+3.6*xe,P,Q,1.62*$*xe,7.2*xe,0,0,R),m(u,v,M+ce,P,Q,ie*2.9*$,ie*2.9*$,0,0,R),m(t[A],v+.15*Sr(Q),M+ce,P+.15*Gr(Q),Q,ie,ie),m(u,v,M+.075,P,S,4.5,4,-mi*.5+z,k,R),m(t[A],v+.654*Sr(S),M+.547,P+.654*Gr(S),S,.522,.522)}else{let $=(.92+1.32*j)*xe;m(t.danger,v,M+1.98+j*.78,P,Q,$,$)}}for(let[g,,v]of si){let _=g-v*.57;if(!(_<b.s-12||_>b.s+212))for(let A of[-1,1]){let T=vt(_)+A*(Ht(_)+.38),M=Re(T,_),S=-Math.atan(_i(_-27))-.18*A;m(e.jump,T,M,-_,S),m(t.jump,T+.068*Sr(S),M+2.82,-_+.068*Gr(S),S,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}var{min:o_,max:Jo,abs:ei,sin:Xt,cos:Li,PI:Bu}=Math,gi=i=>(i=Ue(i,0,1),i*i*(3-2*i)),Yo=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function a_(){let e=Yo(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=gi(o-c),p=gi(a-u),d=l-1,x=c&d,y=c+1&d,m=(u&d)*32,h=(u+1&d)*32;return(n[m+x]*(1-f)+n[m+y]*f)*(1-p)+(n[h+x]*(1-f)+n[h+y]*f)*p}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),p=(o*22+a*4)*Bu*2/512+c*14+u*1.3+f*.62,d=(o*19+a*7)*Bu*2/512+c*11+u*2.2,x=p+.31*Li(p)+.33*Xt(d-p);t[l]=e()*255,t[l+1]=Ue(125+Xt(x)*83+Li(2*x+.7)*25+Xt(d)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new Dn(t,512,512,Ln);return s.wrapT=s.wrapS=Pn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Wt,s.minFilter=xn,s.needsUpdate=!0,s}var l_=[.963,.963,1.036,.906,.897];function c_(i){let e=1.42*Xt(.039*i)+.47*Xt(.102*i);return[-2.65+e+.84*Xt(.061*i),2.65+e-.76*Xt(.084*i),-6.02+1.82*Xt(.026*i+.9)+.63*Xt(.124*i+.21),6.13+1.78*Xt(.043*i+2.45)+.74*Li(.112*i),3.6*Xt(.031*i+.17)+.56*Li(.106*i)]}function u_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Ue(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),p=4*((a-1&r)*e+l),d=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(d,p,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(d,p,3,.72)}let o=new Dn(n,e,e,Ln);return o.wrapS=o.wrapT=Pn,o.anisotropy=4,o.minFilter=xn,o.magFilter=Wt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function f_(i){let e=new ft({roughness:.97,vertexColors:!0}),t={value:0},n=u_(i),r=new ls().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=Vi,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function l1(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,p,d=1){let x=i.length/3,y=n.get(p);return y||(y=new Ve(p),n.set(p,y)),i.push(c,u,f),e.push(y.r*d,y.g*d,y.b*d),x}function s(c,u,f,p){t.push(c,u,f,c,f,p)}function o(c,u,f,p,d,x=1,y=1){s(r(...c,d,x),r(...u,d,x),r(...f,d,y),r(...p,d,y))}function a(c,u,f,p,d,x,y){let m=c-p/2,h=c+p/2,b=f-x/2,w=f+x/2,g=u+d;o([m,u,w],[h,u,w],[h,g,w],[m,g,w],y,.77),o([h,u,w],[h,u,b],[h,g,b],[h,g,w],y,.77),o([h,u,b],[m,u,b],[m,g,b],[h,g,b],y,.77),o([m,u,b],[m,u,w],[m,g,w],[m,g,b],y,.77),o([m,g,w],[h,g,w],[h,g,b],[m,g,b],y)}function l(c){let u=new Qe;u.setAttribute("position",new Ye(i,3)),u.setAttribute("color",new Ye(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new et(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var Qi=[0];for(let i=1;i<=40;i++)Qi.push(i*.3);for(let i=1;i<=7;i++)Qi.push(12+i*6/7);for(let i=1;i<=72;i++)Qi.push(18+i*1.75);for(let i=1;i<=31;i++)Qi.push(144+i*2.4);for(let i=1;i<=6;i++)Qi.push(218.4+i*3.6);for(let i=1;i<=12;i++)Qi.push(240+8*2**i);Qi.unshift(...Qi.slice(1).reverse().map(i=>-i));function*h_(i,e,t){let n=Qi.length,r=e/2,s=new Qe,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),p=new Uint16Array(r*(n-1)*6),d=0;for(let m=0;m<=r;m++){m%10===0&&(yield);let h=i+m*2,b=vt(h),w=Ht(h),g=yi(h),v=c_(h),_=h<500?46:1e3*Math.round(h/1e3),A=ei(h-_)<2.5&&_<=pn;for(let T=0;T<n;T++){let M=Qi[T],S=ei(M),R=b+M,P=Re(R,h);if(S<w){let z=0;for(let k=0;k<5;k++){let Q=ei(ei(M-v[k])-l_[k]);z=Jo(z,gi(1-Q/.48)*(k<2?1:.66))}P-=.019*z*gi(w-S)}let E=m*n+T;for(let z=0;z<4;z++)c[E*4+z]=v[z];u[E]=v[4],a[3*E]=R,a[3*E+1]=P,a[3*E+2]=-h,l[2*E]=M,l[2*E+1]=w;let I=.962+(1-gi((S-156)/84))*(.052*Li(R*.19+h*.1)+.079*Xt(P*.32+R*.04));if(S>16&&S<178&&g<.95){let z=0;for(let k of[7,17,29]){let Q=R+k*.786,j=h+k*.618,xe=Re(Q,j)-P;z=Jo(z,gi((xe/k-.411)/.215))}I*=1-.44*z*gi((S-16)/12)*gi((178-S)/60)}if(A){let z=ei(R-vt(_))-Ht(_)-1.38;I*=1-.64*gi(1-Math.hypot(z*.57,(h-_)*.48))}if(f[3*E]=(.887-.076*g)*I,f[3*E+1]=(.484+.226*g)*I,f[3*E+2]=(.219+.328*g)*I,m&&T){let z=E-n-1,k=E-n,Q=E-1,j=!1;if(S>13&&S<240){let xe=a[z*3+1]+P,$=a[k*3+1]+a[Q*3+1];if(ei(xe-$)>.01){let ce=2*Re((R+a[z*3])*.5,h-1);j=ei(xe-ce)>ei($-ce)}}j?(p[d++]=z,p[d++]=k,p[d++]=Q,p[d++]=k,p[d++]=E,p[d++]=Q):(p[d++]=z,p[d++]=k,p[d++]=E,p[d++]=z,p[d++]=E,p[d++]=Q)}}}yield,s.setAttribute("position",new tt(a,3)),s.setAttribute("uv",new tt(l,2)),s.setAttribute("color",new tt(f,3)),s.setAttribute("grooves",new tt(c,4)),s.setAttribute("skid",new tt(u,1)),s.setIndex(new tt(p,1)),s.computeVertexNormals();for(let m of[0,r]){let h=i+m*2;for(let b=0;b<n;b++){let w=m*n+b,g=a[w*3],v=Re(g-.65,h)-Re(g+.65,h),_=Re(g,h+.65)-Re(g,h-.65),A=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(w,A*v,A*1.3,A*_)}}let x=s.attributes.normal.array;for(let m=0;m<x.length;m+=3){let h=.69*x[m]+.48*x[m+1]-.54*x[m+2],b=gi((.43-h)/.48);f[m]*=1-.42*b,f[m+1]*=1-.43*b,f[m+2]*=1-.21*b}let y=new et(s,t);return y.receiveShadow=!0,y}function d_(i){let e=new Da({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function p_(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let b=a+2*Bu*(h+.34*e())/34,w=e()**4,g=.93+.078*Xt(5*b)+.058*Li(7*b)+e()*.1-.17*w,v=.012*Xt(b*3)+.03*e()-.08*w-f*gi((.46+Xt(b))*.9);l.push([Li(b)*g,Xt(b)*g*u,v,.91+.15*e()-.51*w])}let p=.43+.19*e(),d=Yo(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[p-.11,.9,10703669],[p-.05,.8,8404528],[p,.81,11757121],[p+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let h=0;h<x.length;h++){let[b,w,g]=x[h],v=[],_=h>=2&&h<=6?d:e;for(let A=0;A<34;A++){let[T,M,S,R]=l[A],P=w*(1+Jo(0,b)*(c-.66))*(.96+.08*_())*s,E=r*(b+Jo(0,b)**2*S)+.34*(d()-.5);v.push(i.pt(t+T*P,E,n+M*P,g,R*(.84+d()*.32)))}if(h)for(let A=0;A<34;A++){let T=(A+1)%34;i.quad(y[T],y[A],v[A],v[T])}y=v}let m=i.pt(t,r*(.998-f*.2),n,13074515);for(let h=0;h<34;h++)i.tri(y[h],m,y[(h+1)%34])}function c1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let p=0;p<5;p++){let d=l+p*2*Bu/5,x=s*(.69+e()*.52),y=Li(d)*x,m=Xt(d)*x,h=i.pt(t+y,n-.31*s,r+m,o,.39);p||(f=h),i.pt(t+.61*y,n+c*(.56+.43*e()),r+.61*m,o,.97+e()*.23)}for(let p=0;p<5;p++){let d=f+p*2,x=f+(p+1)%5*2;i.quad(x,d,d+1,x+1),i.tri(x+1,d+1,u)}}function m_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=Li(a)*c,p=Xt(a)*c,d=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+p*.16,d,.3),i.pt(t+f*.16+u,n-.09,r+p*.16+u,d,.42),i.pt(t+f+.18*l,n+l,r+p,d,1.55))}}var Di=1384744,Zo=16774104,ji=16733964,Nu=6709849;function g_(i,e,t){let n=vt(e)+t*(Ht(e)+.3),r=Re(n,e),s=-e,o=(_i(e+16)-_i(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,Zo),i.post(n,r+.79,s,.118,.31,.103,ji),i.post(n,r+.68,s,.111,.11,.105,Di),ei(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,Nu);let a=Math.atan(_i(e-16))+.22*t,l=(c,u,f=0)=>[n+c*Li(a)-f*Xt(a),r+u,s+c*Xt(a)+f*Li(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),Zo),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),Di);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,Di);let a=(u,f)=>{let p=Ue((u-3.52)*1.42,0,1),d=Ue((u-1.21)/3,0,1);return[n+t*(f?.85-p*p*.8:.018),r+u,s+.11*Xt(4*d+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[Di,Zo,Di,ji,Zo,ji,ji,ji,ji,ji];for(let u=1;u<l.length;u++){let f=l[u-1],p=l[u];i.panel(a(f,0),a(f,1),a(p,1),a(p,0),c[u-1])}}}function x_(i,e,t){let n=vt(e),r=Re(n,e),s=Ht(e)+1.38,o=Jo(r,Re(n-s,e),Re(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Re(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,Di),i.post(u,f-.94,a,1.39,1.19,1.19,Di),i.post(u,f-.94,a,1.13,1.38,.86,Nu),i.post(u,f+.44,a,1.11,.84,.85,ji);for(let p=0;p<3;p++){let d=f+1.54+p*.66;i.panel([u-.51,d,a+.41],[u+.51,d+.41,a+.41],[u+.51,d+.72,a+.41],[u-.51,d+.31,a+.41],Zo)}for(let p of[-1,1])i.post(u+p*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let p of[-1,1]){let d=u+c*p*1.39;i.post(d,Re(d,e)-.7,a,.056,o-Re(d,e)+3.4,.056,Nu),i.post(d,Re(d,e)-.7,a,.161,.884,.161,Di),i.panel([d,o+1.41,a],[d+c*1.53,o+1.16,a-.43],[d+c*1.53,o+2.11,a-.43],[d,o+2.7,a],p>0?ji:Di)}}i.post(n,o,a,2*s+1.05,1.91,1.04,Di),i.post(n,o-.11,a,2*s+1.05,.12,1.04,ji),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Nu),i.post(n,o-.17,a,2*s+.25,.07,.77,Di);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,Zo);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===pn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new un(c);f.colorSpace=yt,f.anisotropy=4,t.set(e,new _t({map:f}))}let l=new et(new Ot(o_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function Zh(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],p;for(let d=0;d<=o;d++){let x=e+d*s,y=Ht(x)+r+.48*Xt(d*.87),m=vt(x)+t*y,h=-x,b=Re(m,x),w=d===u||d===o,g=.92-.36*n()-(w?.83:0),v=t*(.21*n()+(w?.57:0)),_=f.map(([A,T])=>[m+v*T-t*(A+.08),b+g+T,h+.18*T]);if(w||(i.post(m,b-.81,h,.143,g+1.23,.171,a),i.post(m,b+g+.306,h,.167,.095,.197,c),i.post(m-t*.134,b+g-.034,h,.142,.068,.072,2696997)),d&&d!==u+1){let A=n()>.5;for(let T=1;T<_.length;T++){let M=T===9||T===4?a:A&&T>5?c:l;i.panel(p[T-1],_[T-1],_[T],p[T],M,.64+.31*n(),.75+.33*n())}}p=_}}function v_(i){let e=new ft({vertexColors:!0,roughness:.92,side:pt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*y_(i,e,t,n,r){let s=l1(),o=Yo(38708+i),a=!1,l=l1(),c=Yo(i+9476),u=Yo(8517+i),f=[],p=yi(i),d=i<2e3||i>5900&&i<8100,x=Yo(11689+i*23);i>=0&&i<pn&&p<.65&&(i===0?(Zh(l,19,1,x),Zh(l,74,-1,x)):x()<(d?.67:.32)&&Zh(l,i+7+x()*67,x()>.5?1:-1,x));for(let y of[-1,1]){for(let m=0;m<e;m+=12){let h=i+m;h>=0&&h<=pn&&ei(h-46)>4&&ei(h-1e3*Math.round(h/1e3))>3&&g_(l,h,y)}if(yield,p<.5&&o()<(d?.81:.24)){let m=i+o()*e,h=vt(m)+y*(d?164+o()*51:184+o()*65),b=d?41+o()*44:22+o()*26,w=d?2+Math.floor(o()*3):2;for(let g=0;g<w;g++){let v=h+y*o()*25,_=-m+o()*90-45,A=g===0?34+o()*19:14+o()*19;p_(s,o,v,_,b*(1-g*.17)+o()*3,A),a=!0}}for(let m=0;m<48;m++){m%16===0&&(yield);let h=i+c()*e,b=Ht(h)+.78+c()**2*19,w=vt(h)+b*y,g=.11+c()**2*(b<Ht(h)+4?.29:.76);if(m%3===0&&p<.8){let v=2+c()*3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;m_(l,c,A,Re(A,T)-.045,-T,.15+c()*.77)}}else if(p<.5||c()>.57){let v=1+c()*2.3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;c1(l,c,A,Re(A,T)-g*.21,-T,g,c()>.42?10049332:12748883),g*=.47}}}}if(p<.7)for(let y=0;y<28;y++){y===14&&(yield);let m=i+u()*e,h=(u()>.5?-1:1)*(Ht(m)-1.73+u()*5.26),b=.047+u()**2*.102,w=5+u()*12;for(let g=0;g<w;g++){let v=m+(u()-.5)*4.3,_=vt(v)+h+u()+u()-1,A=b*(.21+.81*u()**2);c1(l,u,_,Re(_,v)-A*.34,-v,A,u()>.41?9133888:11501914)}}for(let y=Math.ceil(i/1e3)*1e3;y<i+e;y+=1e3)y>=0&&y<=pn&&f.push(x_(l,y===0?46:y,n));if(yield,a){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,f.push(y),yield}return f.push(l.finish(t)),f}function u1(i){let e=a_(),t=f_(e),n=d_(e),r=v_(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let f=u*s,p=yield*h_(f,s,t),d=yield*y_(f,s,r,a,n);return[p,...d]}return(u,f=vt(u))=>{let p=Math.floor(u/s);for(let[y,m]of o)if(y<p-1||y>p+5){for(let h of m)i.remove(h),h.geometry.dispose();o.delete(y)}for(let y of l.keys())(y<p-1||y>p+5)&&l.delete(y);for(let y=p-1;y<=p+5;y++)if(!o.has(y)){l.has(y)||l.set(y,c(y));let m=l.get(y),h=m.next();if(y<=p+2)for(;!h.done;)h=m.next();if(h.done&&(o.set(y,h.value),i.add(...h.value),l.delete(y)),y>p+2)break}let d=f-vt(u),x=Math.sign(d)*Jo(0,ei(d)-20)*gi((ei(d)-20)/20);for(let y of o.values())for(let m of y)m.material===n&&(m.position.x=x)}}var{min:sl,max:__,abs:Jh,sin:Ou,cos:b_,hypot:M_,random:Hn}=Math;function S_(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),p=l-u,d=c-f;p=p*p*(3-2*p),d=d*d*(3-2*d);let x=u&255,y=u+1&255,m=(f&255)*256,h=(f+1&255)*256;return(s[m+x]*(1-p)+s[m+y]*p)*(1-d)+(s[h+x]*(1-p)+s[h+y]*p)*d}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,p=0,d=.77,x=2*u+o(u*3,f*3)*.62,y=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){p+=d*(o(x+23,y+16)-.5),d*=.57;let w=x;x=x*1.61-y*1.23,y=w*1.23+y*1.61}let m=u*u+f*f,h=__(0,1-m);t[l*256+c]=Ue((h+p*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Ue(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Ue(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new Dn(e,256,256);return a.magFilter=Wt,a.minFilter=xn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function f1(i,e,t){let n=t?9e3:1900,r=t?new Qe:new ui,s=t?tt:ln,o=new s(new Float32Array(n*4),4).setUsage(Ct),a=new s(new Float32Array(n*4),4).setUsage(Ct),l=new s(new Float32Array(n*4),4).setUsage(Ct);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new tt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new Ye([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new bt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new hr(r,c):new et(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,p=0;return{add(d,x,y,m,h,b,w,g,v,_,A){let T=f++%n;o.setXYZW(T,d,x,-y,e.clock.value-A),a.setXYZW(T,m,h,b,w),l.setXYZW(T,t?Hn()**.68:Hn(),g,v,_),p++},update(){if(!p)return;let d=sl(n,f);t?r.setDrawRange(0,d):r.instanceCount=d;for(let x of[o,a,l])x.needsUpdate=!0;p=0},clear(){f=p=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function w_(i,e){let n=new Qe,r=new Uint16Array(2200*6),s=new tt(new Float32Array(2200*12),3).setUsage(Ct),o=new tt(new Float32Array(2200*16),4).setUsage(Ct);for(let p=0;p<2200;p++){let d=p*4;r.set([d,d+1,d+2,d+2,d+1,d+3],p*6)}n.setIndex(new tt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new bt({transparent:!0,uniforms:e,depthWrite:!1,side:pt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new et(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(p,d,x,y){let m=d.x+x*.302*d.cy,h=d.s-x*.302*d.sy;s.setXYZ(p,m,Re(m,h)+.023,-h),o.setXYZW(p,x,d.travel,e.clock.value,y)}return{add(p,d,x){let y=c++%2200*4;f(y,p,-1,x),f(y+1,p,1,x),f(y+2,d,-1,x),f(y+3,d,1,x),u=!0},update(){u&&(n.setDrawRange(0,sl(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function h1(i){let e={cloud:{value:S_()},clock:{value:0},px:{value:720},pace:{value:new W},sun:{value:new W(42,29,-33).normalize()}},t=f1(i,e,!1),n=f1(i,e,!0),r=w_(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,p,d,x,y=f.i===0){if(p<=0)return;let m=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=Ou(f.yaw),b=b_(f.yaw),w=f.model===1||f.model===3?1.37:1.327;y&&e.pace.value.set(f.vx,f.vy,-f.v*b);let g=Ue((Jh(f.x-vt(f.s))-Ht(f.s)+2)/4,0,1),v=Ue((f.vx-f.v*h)/6,-1,1),_=Ue(Jh(v)+Jh(f.steer)*.42,0,1.35),T=Ue(f.v/46,0,1.19)*(.86+g*.64+f.boost*.33+_*.44)*(1-yi(f.s)*.66);for(let M=0;M<4;M++){let S=x?.[M],R=f.i*4+M,P=S?.d??(M<2?-1:1),E=S?.z??(M%2?w:-w),I=E>0,z=S?.contact,k=z?.x??f.x+P*.93*b-E*h,Q=z?.s??f.s-E*b-P*.93*h,j=z?.y??Re(k,Q),xe=z?.load??1;if((z?z.gap>.052||xe<=0:f.y-E*Ou(f.pitch)+P*.93*Ou(f.roll)-j>.237)||f.v<1.6&&!m){s[R]=null;continue}let ce=s[R],ie=ce?M_(Q-ce.s,k-ce.x):0;(ie>9||ce&&Q<ce.s)&&(ce=null);let te=ce?ce.travel+ie:0,Se=(m||!ce&&(f.land>.135||xe>1.48))&&e.clock.value-(a[R]??-1)>.16;Se&&(a[R]=e.clock.value);let oe=s[R]={x:k,s:Q,sy:h,cy:b,travel:te,y:j},K=Ue(.42+.58*xe+.21*P*v,.33,1.38);ce&&ie>.002&&r.add(ce,oe,(I?.84:.34)*(.78+g*.29+_*.21)*K);let G=(ce?ie:sl(f.v*p,.6))*K,re=sl(1.65,(I?1:.56)*T*K),ne=Math.floor(Hn()+G*(y?7.6:d?2.9:1.17)*(I?1:.42)+(Se?y?18:d?9:4:0)),ue=d?Math.floor(Hn()+G*(y?68:7)*(I?1:.24)*(1+_*.33)+(Se?y?138:39:0)):0;for(let Pe=0;Pe<ne+ue;Pe++){let ge=Pe>=ne,L=ge||Hn()<(y?.71:I?.52:.37),le=ce&&!Se?Hn():0,he=(Hn()-.5)*.36,ve=k+(ce?(ce.x-k)*le:0)+he*b,ye=Q+(ce?(ce.s-Q)*le:0)-he*h,De=j+(ce?(ce.y-j)*le:0),Ee=Hn(),we=(Se?1.85:.5+re)*(.32+.68*Ee),Ge=L?(.17+.38*Ee)*f.v:0,qe=(P*(I?3.2:3.85)+(Hn()-.5)*4.2+v*2.9)*we,V=(I?Hn()*6:Hn()*4-6)*we-Ge,F=qe*b-V*h,C=qe*h+V*b,U=(ge?5.14:L?4.2:3.25)*we+Ge*Ou(f.pitch),D=ge?.23+.39*Ee:L?.29+.31*Ee:1.28+Hn()*.84,B=ge?.007+.025*Hn()**3:(L?.62:1.27)*(.64+Hn()*.66)*(Se?1.38:1),X=ge?.91:(L?.81:y?.263:.323)*sl(1.2,re+.14)*(d?1:1.18);(ge?n:t).add(ve,De+.095,ye,F,U,C,D,B,X,+L,(Se?0:le-1)*p)}}}return{emit:u,clear:c,update(f,p){l||(l=i.children.find(d=>d.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=p,t.update(),n.update(),r.update()}}}var{PI:Kh,sin:Hr,cos:ol,abs:Ko,random:T_,max:er,min:Ts}=Math,d1=W;function A_(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new un(t);return n.colorSpace=yt,n}function E_(i){let e=new ls().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new un(s);c.mapping=xo,c.colorSpace=yt,i.environmentIntensity=.24,i.environment=c});e.colorSpace=yt,e.wrapS=Vi;let t=new bt({side:gn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new et(new $t(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function C_(i){let e=new os(1,1,qi),t=new ai(1,1,{depthTexture:e,samples:0,colorSpace:yt}),n=new lo,r=new us(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Fe},focal:{value:0},motion:{value:0},seed:{value:0}},o=new bt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new et(new Ot(2,2),o)),(a,l,c,u)=>{let{width:f,height:p}=i.domElement,d=f*p>36e5?0:Ts(2,i.capabilities?.maxSamples||0);t.samples!==d&&(t.dispose(),t.samples=d),t.setSize(f,p),s.px.value.set(1/f,1/p),s.focal.value=.5*p*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function p1(i,e,t=null){let n=new lo,r=new mn(63,1,.14,1500),s=E_(n),o=u1(n),a=a1(n),l=h1(n),c=s1(n);n.fog=new wa(16766629,.00345);let u=new Fa(16771271,3.2);n.add(u,u.target,new Ua(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Na,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let f=A_(64,P=>{let E=P.createRadialGradient(32,32,1,32,32,32);E.addColorStop(0,"#fff"),E.addColorStop(.55,"#ffffffb0"),E.addColorStop(1,"#ffffff00"),P.fillStyle=E,P.fillRect(0,0,64,64)}),p=new cn(new Ot(1,1).rotateX(-Kh/2),new _t({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),d=new Tt;p.frustumCulled=!1,p.instanceMatrix.setUsage(Ct),p.renderOrder=-1,n.add(p);let x=C_(e),y=r1(n),m=[],h=0,b=0,w=0,g=0,v=1,_=!1,A=0;function T(P,E=0,I=!1){v=1,g=0,A=0,I!==_&&(_=I,u.shadow.mapSize.setScalar(Ts(e.capabilities.maxTextureSize,I?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null);for(let z of m)n.remove(z.group,z.shade),z.shade.geometry.dispose(),z.shade.material.dispose(),z.dispose?.();y.reset(),l.clear(),w=b=h=0,m=P.list.map(z=>{let k=Z0(z.model,z.i===E,z.i===E?z.shockColor:null,P.series||0,!!t&&z.i===E);return k.shade=new et(new Ot(3.8,5.85,5,8).rotateX(-Kh/2),new _t({color:4661526,map:f,depthWrite:!1,transparent:!0})),n.add(k.group,k.shade),k})}let M=new d1,S=new d1;function R(P,E,I,z,k=null){let Q=innerWidth,j=innerHeight,xe=Ts(3840/Q,2160/j,(e.capabilities.maxTextureSize||4096)/er(Q,j)),$=_||k?.capture?xe:Ts(er(1,devicePixelRatio),xe)*v;(e.domElement.width!==Math.floor(Q*$)||e.domElement.height!==Math.floor(j*$))&&e.setDrawingBufferSize(Q,j,$),o(E.s,E.x),t||a(P,E,I),c(P,E,I);let ce=E.y,ie=E.s,te=E.x;u.position.set(te+42,ce+29,-ie-33),u.target.position.set(te,ce,-ie),y.step(P,E,m,I),p.count=0;for(let ne of P.list){let ue=m[ne.i];if(ue.group.visible=ue.shade.visible=!ne.out&&Ko(ne.s-ie)<290&&Ko(ne.x-te)<290&&(!ne.done||ne===E),ne.reboot||ne.out){ue.group.visible=ue.shade.visible=!1,y.tumble(ne,ue,I);continue}if(!ue.group.visible)continue;ue.update(ne,I,P.t);let Pe=Re(ne.x,ne.s),ge=ue.shade.geometry.attributes.position,L=Hr(ne.yaw),le=ol(ne.yaw);for(let he=0;he<ge.count;he++){let ve=ge.getX(he),ye=ge.getZ(he);ge.setY(he,Re(ne.x+ve*le-ye*L,ne.s-ve*L-ye*le)-Pe)}if(ge.needsUpdate=!0,ue.shade.position.set(ne.x,Pe+.048,-ne.s),ue.shade.rotation.y=-ne.yaw,ue.shade.material.opacity=.73/(1+er(0,ne.y-Pe)*2.5),Ko(ne.s-ie)<50)for(let he of ue.tires){let ve=he.contact;if(!ve||ve.gap>.22)continue;let ye=Math.sqrt(1-ve.gap/.22)*(.86+.14*Ts(ve.load,1.6));d.position.set(ve.x,ve.y+.035,-ve.s);let De=Math.atan2(Re(ve.x,ve.s+.38)-Re(ve.x,ve.s-.38),.76),Ee=Math.atan2(Re(ve.x+.27,ve.s)-Re(ve.x-.27,ve.s),.54);d.rotation.set(De,-ne.yaw-(he.z<0?ne.steer*.37:0),Ee,"XZY"),d.scale.set(.69*ye,1,.91*ye),d.updateMatrix(),p.setMatrixAt(p.count++,d.matrix)}Ko(ne.s-ie)<130&&Ko(ne.x-te)<130&&l.emit(ne,I,Ko(ne.s-ie)<24,ue.tires,ne===E)}p.instanceMatrix.needsUpdate=!0,l.update(I,j*$*.89);let Se=1-Math.exp(-I*7);w+=(E.yaw*.78+Math.atan2(E.vx,Math.max(E.v,4))*.13-w)*Se;let oe=Ue((E.v-10)/55,0,1);h+=(E.boost-h)*Se;let K=z===1?13.1:z===4?7.35+.49*oe+.4*h:10.36+.48*oe+.29*h,G=z===1?6.07:z===4?2.83+.25*oe:3.98+.32*oe,re=.091*y.shake+.049*E.hit+.034*E.land;if(k){let ne=k.angle-E.yaw,ue=k.dist*Math.cos(k.elev),Pe=te+ue*Hr(ne),ge=ie-ue*ol(ne);r.position.set(Pe,er(ce+1.05+k.dist*Hr(k.elev),Re(Pe,ge)+.22),-ge),M.set(te,ce+1.03,-ie)}else if(z===2)r.position.set(te+8.93,ce+1.33,-ie+3.2+2.8*Hr(P.t*1.12)),r.position.y=er(r.position.y,Re(r.position.x,-r.position.z)+.32),M.set(te,ce+1.03,-ie+.55);else if(z===3){let ne=Ue(P.t/5.8,0,1),ue=12+Hr(Kh*ne)*4;r.position.set(te-ue,er(Re(te-ue,ie+18-35*ne)+1.5,ce+1.45),-ie-18+35*ne),M.set(te,ce+1.02,-ie-.47)}else{let ne=te-K*Hr(w),ue=ie-K*ol(w),Pe=er(ce+G+.16*h,Re(ne,ue)+1.34);for(let L=2;L<6;L++){let le=L/6,he=Re(te+le*(ne-te),ie+le*(ue-ie));Pe=er(Pe,ce+1+(he+.48-ce-1)/le)}r.position.set(ne,Pe,-ue);let ge=Re(te+Hr(w)*14,ie+14*ol(w))-Re(te,ie);b+=(Ue(ge*.52,-1.12,1.07)-b)*Se,M.set(te+Hr(w)*11,ce+1.28+b-er(0,Pe-ce-G-.16*h)*11/K,-ie-11*ol(w))}k||y.follow(E,r,M),k||(r.position.y+=re*(T_()-.5)*4),r.fov=k?34:z===3?23:z===2?40:(z===1?64:z===4?54:58)+oe*8.5+h*5.5,t&&(r.aspect=Q/j,t.view(r,M,m[0].group,I)),r.aspect=Q/j,r.updateProjectionMatrix(),r.lookAt(M),!k&&!t&&r.rotateZ(-E.steer*.022),s.position.copy(r.position),y.update(I,r),k||v>.72?x(n,r,k||z===2||z===3?0:oe*oe*.009+h*.024,P.t):e.render(n,r),!_&&!k&&I>.001&&(g=g*.95+Ts(.08,I)*.05,A++,A>42&&g>.031&&v>.53&&(v=er(.53,v*.84),A=0,g=.019),A>220&&g<.018&&v<1&&(v=Ts(1,v/.84),A=0,g=.021))}return{quality:!0,reset:T,replay(){w=b=h=0,y.reset(),l.clear()},draw:R,project(P){return S.set(P.x,P.y+3,-P.s).project(r),S.z<1&&S.z>0?[(S.x+1)*innerWidth/2,(1-S.y)*innerHeight/2]:null}}}function m1(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=Yn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),p=Math.sin(e.pitch);function d(b,w){b-=e.x,w-=e.z;let g=u*b+c*w,v=c*b-u*w+.065,_=.51+e.bob,A=v*f+_*p;return[o*.5*A+l*g,a*.5*A+l*(_*f-v*p),0,A]}let x=d(-1.215,-2.16),y=(b,w)=>d(b-1.215,w-2.16).map((g,v)=>g-x[v]),m=[...y(.0025,0),...y(0,.0025),0,0,1,0,...x];t.style.transform="matrix3d("+m.join(",")+")",e.marks=Yn.map(([b,w],g)=>{r[g].className=e.fix[g]===3?"fixed":g===e.target?"hot":"";let[v,_,,A]=d(b,w);return[100*v/A/o,100*_/A/a,A<.01?2:.5]});let h=Math.round(e.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{abs:As,cos:g1,sin:Cn,min:Ui,max:Wn,PI:Es,random:xi,floor:On}=Math,Xe="#10171d",sn="#37404a",Pt="#a6b0ac",vi="#fff4d4",Wr="#ff4917",x1=$r.map(i=>"#"+i.color.toString(16).padStart(6,"0")),tr=i=>{let e=Cn(i*834.127)*6173.54;return e-On(e)},v1=["07","21","46","13","88"];function y1(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=C=>"#"+(C.shockColor??Us[fl[n][C.model]]).toString(16).padStart(6,"0");function o(C,U){let D=U?1.06:1.23;l.drawImage(t,480*(n-1),280*(C.model+(U?5:0)),480,280,-2.4*D,-2.65*D,4.8*D,2.8*D)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let c,u,f,p,d,x,y,m=0,h=!1,b,w,g,v=(C,U,D,B,X)=>{l.fillStyle=C,l.fillRect(U,D,B,X)};function _(C,...U){l.beginPath(),l.moveTo(U[0],U[1]);for(let D=2;D<U.length;D+=2)l.lineTo(U[D],U[D+1]);l.closePath(),l.fillStyle=C,l.fill()}function A(C,U,...D){l.beginPath(),l.moveTo(D[0],D[1]);for(let B=2;B<D.length;B+=2)l.lineTo(D[B],D[B+1]);l.lineWidth=U,l.strokeStyle=C,l.stroke()}function T(C,U,D,B,X=B){l.fillStyle=C,l.beginPath(),l.ellipse(U,D,B,X,0,0,2*Es),l.fill()}function M(C,U,D,B,X){l.save(),l.translate(U,D),l.scale(B/64,B/64),l.fillStyle=X,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(C,0,0),l.restore()}function S(C,U,...D){let B=l.createLinearGradient(0,C,0,U);return D.forEach((X,Y)=>B.addColorStop(Y/(D.length-1),X)),B}function R(){let C=document.createElement("canvas");C.width=C.height=96;let U=C.getContext("2d");for(let D=0;D<44;D++){let B=27+xi()*42,X=27+xi()*42,Y=6+xi()*21,J=U.createRadialGradient(B,X,0,B,X,Y);J.addColorStop(0,"#ffedc048"),J.addColorStop(.6,"#ffcf8a20"),J.addColorStop(1,"#ee994400"),U.fillStyle=J,U.fillRect(B-Y,X-Y,Y*2,Y*2)}return C}let P=R(),E=new Image;E.src="sky.webp";let I=new Image,z;I.onload=()=>{let C=document.createElement("canvas");C.width=C.height=512;let U=C.getContext("2d");U.drawImage(I,0,0,512,512);let D=U.getImageData(0,0,512,512);for(let B=0;B<D.data.length;B+=4){let X=127+(D.data[B+1]-174)*2;D.data[B]=D.data[B+1]=D.data[B+2]=X}U.putImageData(D,0,0),z=l.createPattern(C,"repeat")},I.src="sand.webp";function k(){if(v(S(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,u),E.naturalWidth){let C=Wn(c*1.62,u*2.9),U=C*E.naturalHeight/E.naturalWidth,D=h?.1+.04*Cn(b.s*.007):Ue(.08+m*.32,-.46,.46);l.drawImage(E,(c-C)*(.5+D),y-.844*U,C,U)}for(let C=0;C<3;C++){l.beginPath(),l.moveTo(0,u);for(let U=0;U<c+32;U+=32){let D=U/u+m*.83+(h?b.s*.007:b.x*.003);l.lineTo(U,y+u*(.024*C+.023+.023*Cn(D*6+C*5)+.013*Cn(D*17+1.3*C)))}l.lineTo(c,u),l.fillStyle=["#da985e","#c18149","#e6a35c"][C],l.fill()}v(S(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,c,.23*u)}function Q(C,U,D){if(h)return[c*.51+(D-b.s)*w,g+(b.y-U)*w,w];let B=D-d;if(B<=.28)return null;let X=f/B;return[c*.5+(C-p)*X-f*m,y+(x-U)*X,X]}function j(C){return!b||C.s<b.s-2||C.s>b.s+240?null:Q(C.x,C.y+2.91,C.s)?.slice(0,2)||null}function xe(C){let U=vt(C),D=Ht(C);for(let B of[-1,1]){let X=U+B*D,[Y,J,N]=Q(X,Re(X,C),C);Y<-N||Y>c+N||(v(Xe,Y-.072*N,J-1.8*N,.144*N,1.8*N),v(vi,Y-.085*N,J-1.56*N,.17*N,.38*N),v(Wr,Y-.085*N,J-1.84*N,.17*N,.31*N),C%48===0&&(v(Xe,Y-.04*N,J-4.9*N,.08*N,3.46*N),_(Wr,Y,J-4.9*N,Y+B*N,J-4.75*N,Y+B*N,J-2.5*N,Y,J-2.72*N),_(vi,Y,J-4.26*N,Y+B*N,J-4.11*N,Y+B*N,J-3.46*N,Y,J-3.61*N)))}}function $(C){let U=vt(C),D=Ht(C)+1,[B,X,Y]=Q(U,Re(U,C),C);l.save(),l.translate(B,X),l.scale(Y,Y),v(Xe,-D-.48,-9.8,D*2+.96,2.19),v(Wr,-D-.48,-7.76,D*2+.96,.18);for(let J of[-1,1]){v(Xe,J*D-.48,-9.8,.96,11);for(let N=0;N<5;N++)v(Wr,J*D-.48,-7+N*1.54,.96,.66);for(let N=0;N<7;N++)for(let H=0;H<4;H++)(N+H)%2&&v(vi,J*(D-.5*N)-.25,-9.8+H*.51,.51,.51)}M(C===46?"DUST  RIOT":C===pn?"FINISH":C/1e3+" KM",0,-8.12,1.71,vi),l.restore()}let ce=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],ie=!1;function te(C){let U=vt(C),D=Ht(C),B=[],X=As(b.x-U);for(let Y of ce){let J=As(Y)<=16?Y*D/16:Y+Math.sign(Y)*(D-16),N=U+(As(Y)===450?Math.sign(Y)*Wn(450,X+460):J);B.push(Q(N,Re(N,C),C))}if(ie){let Y=B[22],J=B[0],N=[];for(let H of[-1,1]){let q=[B[11+H*5]];for(let fe=14;fe<=246;fe+=8){let de=U+H*fe;q.push(Q(de,Re(de,C),C))}q.push(H<0?J:Y),N.push(q)}B.bands=N}return B}function Se(C,U,D,B,X,Y){let[J,N,H]=C[D],[q,fe,de]=U[D];_(Y,J+H*B,N,J+H*(B+X),N,q+de*(B+X),fe+.65,q+de*B,fe+.65)}function oe(C,U,D){let B=yi(C),X=vt(C),Y=Re(X,C+1)-Re(X,C),J=Ue((C-b.s)/270,0,.79);for(let N of U.bands?[-1,0,1]:[-1]){let H=N<0?U:U.bands[N],q=N<0?D:D.bands[N];for(let fe=N<0&&U.bands?6:0;fe<(N<0&&U.bands?16:H.length-1);fe++){let[de,ee]=H[fe],[_e,Z]=H[fe+1],[Ie,be]=q[fe],[Ce,Ae]=q[fe+1];if(Wn(de,_e,Ie,Ce)<0||Ui(de,_e,Ie,Ce)>c||Ui(ee,Z,be,Ae)>u)continue;let Te=N<0&&fe>=6&&fe<16,Oe=_e===de?0:(Z-ee)/(_e-de),Ze=Ue(Y*-.54+Oe*.31+(Te?-.135:.003)+.032*Cn(fe*.83+C*.034)+.03*tr(C),-.3,.17),gt="rgb("+On(236+Ze*121+B*3)+","+On(166+Ze*144+B*51+J*24)+","+On(93+Ze*106+B*84+J*40)+")";_(gt,de-.75,ee-.35,_e+.75,Z-.35,Ce+.75,Ae+1,Ie-.75,be+1)}}if(z&&C-b.s<28&&U[11][1]<u&&D[11][1]>0){let N=(U[11][2]+D[11][2])*.5,H=Wn(.2,D[11][1]-U[11][1]);l.save(),l.beginPath();for(let[_e,Z]of U)l.lineTo(_e,Z);for(let _e=D.length-1;_e>=0;_e--)l.lineTo(D[_e][0],D[_e][1]);l.clip(),l.globalCompositeOperation="overlay",l.globalAlpha=.52*(1-Ue((C-b.s)/28,0,1));let q=c*.5-f*m-p%7*N,fe=D[11][1]+C%7*H,de=N*7/512,ee=H*7/512;l.translate(q,fe),l.scale(de,ee),v(z,-q/de,-fe/ee,c/de,u/ee),l.restore()}if(C-b.s<95){for(let N of[8,11,14])for(let H of[-1,1]){let q=1.02*H+Cn(C*.023+N*.61)*.54;Se(U,D,N,q,.42,"#64371f37"),Se(U,D,N,q+.42,.081,"#ffe4a33f")}for(let N=0;N<(C-b.s<25?18:2);N++){let H=7+On(tr(C*3+N)*9),[q,fe,de]=U[H],ee=tr(C+11*N)*3-.6;v(N%2?"#793c2833":"#ffe1a659",q+ee*de,fe,.11*de+.1,.022*de+.35)}}if(C%5===0){let N=tr(C+3)>.5?1:-1,H=X+N*(Ht(C)+1+tr(C+2)*18),[q,fe,de]=Q(H,Re(H,C),C),ee=de*(.22+tr(C)*1.25);q>-ee&&q<c+ee&&(T("#9f542a8c",q-ee*.5,fe,ee*1.29,ee*.18),_("#794736",q-ee,fe,q-.5*ee,fe-ee*.71,q+ee*.4,fe-ee*.82,q+ee,fe-.11*ee,q+.47*ee,fe+ee*.09),_("#c77d4f",q-.5*ee,fe-ee*.71,q+.41*ee,fe-ee*.83,q+ee,fe-.1*ee,q-.03*ee,fe-.29*ee))}C%16===0&&xe(C),(C===46||C>0&&C<=pn&&C%1e3===0)&&$(C)}let K=[],G=[],re=0;function ne(C){for(let U of C.list){let D=K[U.i]??={};U.round>0&&D.round!==U.round&&(D.fired=C.t),D.round=U.round,D.age=U.round&&!U.reboot&&!U.out?Wn(0,C.t-D.fired):1/0}}function ue(C,U,D,B){if(!e||U<8)return;let X=ir(C.model),Y=X==="rocket",J=X==="twin",N=K[C.i].age,H=jo(C),q=C.ammo?H===3?"#ffe955":H===2?"#ff9222":"#a2edff":Wr,fe=!Y&&N<.068?Q(C.x+C.dx,C.y+1.91+C.dy,C.s+C.beam):null;for(let de of J&&!h?[-1,1]:[0]){let ee=!de||de===(C.round%2?1:-1),_e=ee?Wn(0,1-N/.103):0,Z=h?1.04:D*.76+de*.99,Ie=h?[-1.68,-1.56,-1.47,-1.48][n]:B+(J?.1:0);if(l.save(),l.translate(Z,Ie),h){if(A(Xe,.09,-.19,.32,.03,-.06,.49,.22),A(Pt,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-_e*.12,0),Y){v(Xe,-.21,-.227,1.4,.455),v(S(-.21,.2,Pt,sn,Xe),-.18,-.21,1.42,.42);for(let be of[-.19,.16,.83,1.16])v(Xe,be,-.25,.11,.5);for(let be=0;be<3;be++)A("#ff9c22",.05,.39+be*.14,.081,.5+be*.14,-.081);v(Pt,1.2,-.24,.09,.48)}else{let be=J?.12:.19;v(Xe,-.22,-be,.71,be*2),v(Pt,-.19,-be,.67,.036),v(Xe,.46,-be*.42,.94,be*.84),v(Pt,.59,-be*.36,.8,.025);for(let Ce=0;Ce<5;Ce++)v(sn,.52+.086*Ce,-be*.65,.05,be*1.3);v(sn,1.29,-be*.6,.19,be*1.2);for(let Ce=0;Ce<4;Ce++)v("#c7934e",-.15+Ce*.069,-be*.6,.042,be)}v(q,.19,-.054,.057,.07),l.translate(Y?1.31:1.49,0)}else{let be=J?-.57*de:0;for(let Ce of[-1,1])A(Xe,.074,Ce*.063,0,be+Ce*.086,.68),A(Pt,.021,Ce*.063,0,be+Ce*.086,.68);if(l.translate(0,_e*.082),Y){v(Xe,-.32,-.28,.64,.42),T(Xe,0,-.31,.24,.2),T(Pt,0,-.31,.203,.17),T(Xe,0,-.31,.165,.136),T(sn,0,-.11,.35,.31),T(Pt,0,-.11,.29,.265),T(Xe,0,-.11,.26,.233),T("#452621",0,-.11,.21,.179);for(let Ce=0;Ce<8;Ce++)T("#f6bd60",g1(Ce*Es/4)*.309,-.11+Cn(Ce*Es/4)*.273,.02);v(q,-.1,.071,.2,.039)}else{let Ce=J?.124:.22;if(v(Xe,-.084,-.38,.168,.39),v(sn,-.11,-.43,.22,.118),v(Pt,-.108,-.43,.216,.025),v(Xe,-Ce,-.24,2*Ce,.41),v(sn,-Ce+.02,-.215,2*Ce-.04,.33),v(Pt,-Ce+.03,-.195,2*Ce-.06,.03),v(q,-Ce*.54,-.098,Ce*1.08,.046),!J)for(let Ae=0;Ae<4;Ae++)v("#ddb45d",Ce+.01,-.15+Ae*.065,.101,.046)}l.translate(0,Y?-.51:-.435)}if(ee&&N<.068){if(fe){let Ce=l.getTransform(),Ae=a.width/c;l.save(),l.setTransform(Ae,0,0,Ae,0,0),A("#ff7829c2",J?3:5,Ce.e/Ae,Ce.f/Ae,fe[0],fe[1]),A("#fff9be",J?1:2,Ce.e/Ae,Ce.f/Ae,fe[0],fe[1]),l.restore()}let be=(Y?.44:J?.19:.28)*(.66+_e*.42);T("#ff862886",0,0,be*1.32),T("#ffe05a",0,0,be*.75),T(vi,0,0,be*.46)}if(!Y&&ee&&N<.28){let be=N,Ce=de||1;l.translate(Ce*(.22+3*be)*(h?-1:1),.4-3*be+9*be*be),l.rotate(be*29),v("#f1b954",-.069,-.027,.138,.054),v(vi,-.06,-.021,.1,.012)}l.restore()}}function Pe(C,U){let D=q=>Q(C.rx+(C.ex-C.rx)*q,C.ry+(C.ey-C.ry)*q,C.rs+(C.es-C.rs)*q),B=D(U),X=D(Wn(0,U-.07));if(!B||!X)return;let[Y,J,N]=B;if(Y<-3*N||Y>c+3*N||J<-3*N||J>u+3*N)return;l.save();for(let q=10;q>0;q--){if(U<q*.025)continue;let fe=D(U-q*.025);if(!fe||fe[2]>u*.32)continue;let de=fe[2]*(.21+q*.065);l.globalAlpha=(11-q)*.066,l.drawImage(P,fe[0]-de,fe[1]-de,2*de,2*de)}l.globalAlpha=1,A("#ff622baf",Wn(2,N*.18),X[0],X[1],Y,J),A("#fff496",Wn(1,N*.077),X[0],X[1],Y,J),l.translate(Y,J),l.rotate(Math.atan2(J-X[1],Y-X[0]));let H=Wn(N,10);l.scale(H,H),_(Xe,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(Pt,-.21,-.08,.33,.057),T("#ff782195",-.2,0,.25),T(vi,-.2,0,.105),l.restore()}function ge(C,U){for(;re<C.spent.length;){let D=_n[C.spent[re++]];G.push({x:D.x,s:D.s,y:Re(D.x,D.s),t:0})}for(let D of C.list){let B=K[D.i]??={};if(D.round&&D.rocketT>=0&&D.exploded!==D.round){let X=(C.t-D.rocketT)/.32;X>=0&&X<=1&&Pe(D,X)}if(D.exploded&&D.exploded!==B.exploded&&G.push({x:D.ex,y:D.ey,s:D.es,t:0}),B.exploded=D.exploded,D.wreck&&B.wreck!==D.wreck&&G.push({x:D.x,s:D.s,y:D.y,t:0,driver:!0}),D.det&&B.det!==D.det&&G.push({x:D.tx,s:D.ts,y:D.ty,t:0}),D.use&&B.use!==D.use&&D.used!==1&&G.push({x:D.ox,s:D.os,y:D.oy,t:0,kind:D.used}),D.used===1&&C.t-D.useT<.8){let X=Ue((C.t-D.useT)/.8,0,1),Y=Q(D.ox+X*(D.tx-D.ox),D.oy+X*(D.ty-D.oy)+20*X*(1-X),D.os+X*(D.ts-D.os));Y&&(T(Xe,Y[0],Y[1],Y[2]*.24),T("#ff7821",Y[0],Y[1],Y[2]*.17))}B.wreck=D.wreck,B.det=D.det,B.use=D.use}for(let D=G.length-1;D>=0;D--){let B=G[D],X=B.t+=U,Y=B.kind===3?4:B.kind===2?.65:2.2;if(X>Y){G.splice(D,1);continue}let J=Q(B.x,B.y,B.s);if(!J)continue;let[N,H,q]=J;if(!(N<-6*q||N>c+6*q||q>u*.5)){if(l.save(),l.translate(N,H),l.scale(q,q),l.globalAlpha=Ue((Y-X)*1.7,0,1),B.kind===2)l.beginPath(),l.ellipse(0,0,22*X,4*X,0,0,Es*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let fe=0;fe<16;fe++){let de=(1+tr(23*fe))*Ui(1,.2+4*X),ee=g1(fe*2.4)*de*1.2,_e=-de*(1+.6*Cn(fe))-X*2,Z=l.createRadialGradient(ee,_e,0,ee,_e,de*1.8);!B.kind&&X<.5+.18*tr(fe)?(Z.addColorStop(0,"#fffadc"),Z.addColorStop(.38,"#ffb911"),Z.addColorStop(.72,"#fc4300bd")):(Z.addColorStop(0,"#26242bd9"),Z.addColorStop(.51,"#504b49b3")),Z.addColorStop(1,"#52453700"),T(Z,ee,_e,de*1.8)}if(B.driver){l.translate(6*X,-1.3-Wn(0,X*(10-6*X))),l.rotate(X*6),A(Xe,.36,0,-.3,0,.37),T(Pt,0,-.57,.22);for(let fe of[-1,1])A(Xe,.145,0,-.21,fe*.52,-.36,fe*.73,.06),A(sn,.18,0,.27,fe*.32,.61,fe*.46,1.02)}}l.restore()}}}function L(C){let[U,D,B]=Q(C.x,C.y,C.s),X=x1[C.model],Y=Re(C.x,C.s),J=Q(C.x,Y,C.s);if(U<-4*B||U>c+4*B||D<0||D>u+4*B)return;l.save(),l.translate(...J.slice(0,2)),l.scale(B,B),l.globalAlpha=Ue(.71-(C.y-Y)*.11,.1,.7),T("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(U,D),l.scale(B,B);let N=Ue(C.roll,-.28,.28),H=C.model===2?.21:C.model===1||C.model===3?-.12:0,q=Ue((C.vx/Wn(8,C.v)-m)*.58,-.33,.33),fe=.27*C.land*Cn(C.land*14)+.025*Cn(C.s*1.9)-Ui(.13,C.air*.7);for(let ee of[-1,1]){l.save(),l.translate(ee*1.24,-.53-N*ee),l.rotate(-N*.55),v(Xe,-.34,-.45,.68,.96),v(sn,-.24,-.47,.49,.95);for(let _e=0;_e<10;_e++){let Z=-.46+(C.s*.78+_e*.1)%.98;_("#1a1a1e",-.35,Z,0,Z+.06,.35,Z,.35,Z+.064,0,Z+.117,-.35,Z+.064),A("#5f554a",.012,-.3,Z,0,Z+.06,.3,Z)}v("#c8995d6b",.26,-.41,.035,.82),l.restore(),A(Xe,.083,ee*.35,-.45,ee*1.29,-.51-N*ee,ee*.67,-1.05),A(Pt,.033,ee*.35,-.47,ee*1.29,-.53-N*ee),A(Xe,.118,ee*1.2,-.58-N*ee,ee*.76,-1.25+fe);for(let _e=0;_e<7;_e++){let Z=_e/7;A(_e%3?s(C):Pt,.044,ee*(1.14-.44*Z),-.58-N*ee*(1-Z)-Z*(.65-fe),ee*(1.25-.44*Z),-.65-N*ee*(1-Z)-Z*(.65-fe))}}if(l.translate(0,fe),l.rotate(-N),n&&r){ue(C,B,q,n===1?-2.49:n===2?-2.02:C.model===0?-2.67:-2.31),o(C,!1);for(let ee of[-1,1]){let _e=ee*(n===1?.46:n===2?.164:.68);if(C.boost&&(_("#51e9ff",_e-.09,-.81,_e,.04+Cn(C.s)*.08,_e+.09,-.81),_(vi,_e-.05,-.81,_e,-.32,_e+.05,-.81)),C.ram>1.34&&C.dir===ee){let Z=ee*(1+2.6*Cn((1.8-C.ram)*6.82));v(sn,0,-.89,Z,.16),v(X,Z-.19,-1.1,.38,.62)}}l.restore();return}let de=-1.88-H;ue(C,B,q,de-.07),v(Xe,-.88,-1.17,1.76,.74),_(X,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,q-.69,de,q+.69,de,.83,-1.27),_("#275063",q-.67,de,q+.4,de,-.78,-1.28);for(let ee of[-1,1])if(A(Xe,.1,.86*ee,-1.13,q+ee*.68,de),A(Xe,.065,-.66*ee,-1.25,q+ee*.62,de),A(Pt,.019,.89*ee,-1.21,q+.71*ee,de),v(Xe,ee*.83-.2,-1.15,.4,.22),v("#ff2312",ee*.83-.16,-1.11,.32,.105),v("#ffc477",ee*.83-.14,-1.1,.25,.026),T(Pt,ee*.6,-.71,.133),T(Xe,ee*.6,-.71,.097),C.boost&&(_("#51e9ff",ee*.69,-.7,ee*.6,-.12+Cn(C.s)*.08,ee*.49,-.7),_(vi,ee*.65,-.7,ee*.6,-.32,ee*.55,-.7)),C.ram>1.34&&C.dir===ee){let _e=ee*(1+2.6*Cn((1.8-C.ram)*6.82));v(sn,0,-.89,_e,.16),v(X,_e-.19,-1.1,.38,.62)}v(Xe,-.54,-1.23,1.08,.39);for(let ee=-4;ee<=4;ee++)v(Pt,ee*.107-.014,-1.17,.029,.27);if(v(sn,-.84,-.61,1.68,.102),v(Pt,-.84,-.62,1.68,.028),v(Xe,q-.82,de-.12,1.64,.17),v(X,q-.8,de-.099,1.6,.084),[1,3,4].includes(C.model)){for(let ee of[-1,1])v(ee===1?sn:Xe,ee*.72,-1.64,.084,.33);v(Xe,-1.18,-1.76,2.36,.17),v(X,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),M(v1[C.model],0,-1.33,.33,vi),A(Pt,.018,-.86,-1.37,-.22,-1.37),A("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let ee of[-1,1]){A(Xe,.032,ee*.49,-.48,ee*.79,-.78,ee*1.11,-.78),A(Pt,.025,ee*.53,-.48,ee*.83,-.78),v("#e13a09",ee*.84-.15,-1.04,.29,.032),v(sn,q+ee*.72-.06,de-.17,.12,.088);for(let _e=0;_e<4;_e++)T(Pt,ee*(.31+.08*_e),-.53,.017)}if(A(Xe,.022,.82,-1.29,.97,-2.72),_(Wr,.97,-2.72,1.51+Cn(C.s*.54)*.07,-2.49,.94,-2.38),C.model===0||C.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let ee=S(-.5,.46,"#4f4842","#18181c","#352f2b");T(ee,0,0,.49);for(let _e=0;_e<24;_e++)l.rotate(Es/12),v(_e%2?"#242429":"#393736",-.047,-.507,.093,.075);T(sn,0,0,.31),T(Xe,0,0,.253);for(let _e=0;_e<8;_e++)l.rotate(Es/4),A(Pt,.023,0,0,0,.227);T("#676157",0,0,.112),T(Xe,0,0,.059);for(let _e of[-1,1])A("#a0804e",.04,-.42,_e*.41,.42,-_e*.41);l.restore()}C.hit>.29&&(l.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),l.restore()}function le(C){let[U,D,B]=Q(C.x,C.y,C.s),X=x1[C.model];l.save(),l.translate(U,D),l.scale(B,B),l.rotate(-C.pitch);let Y=.42*C.land*Cn(C.land*14);for(let J of[-1,1]){let N=1.45*J;A(Xe,.12,N,-.58,J*.62,-1.29+Y);for(let H=0;H<7;H++)A(H%3?s(C):Pt,.06,N-J*(H*.11),-.66-H*(.1-Y/7),N-J*(H*.11+.11),-.51-H*(.1-Y/7))}l.save(),l.translate(0,Y),n&&r?o(C,!0):(_(Xe,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),A(Xe,.07,-.59,-1.96,.24,-1.34),_(X,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_(Xe,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),A(Pt,.06,-.91,-.69,.83,-.69),v(X,-.86,-2.09,1.38,.092),v(vi,1.93,-1.2,.209,.122),v(Wr,-1.91,-1.28,.14,.12),A(Xe,.026,-1.41,-1.14,-1.55,-2.93),_(Wr,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),M(v1[C.model],-.21,-.94,.41,vi)),ue(C,B,0,0),l.restore();for(let J of[-1,1]){l.save(),l.translate(J*1.45,-.56+Ui(.1,C.air)),l.rotate(C.s*1.7),T(Xe,0,0,.58),T(sn,0,0,.47),T(Xe,0,0,.41),T(X,0,0,.32),T(Xe,0,0,.27);for(let N=0;N<18;N++)l.rotate(Es/9),v("#363338",-.079,-.61,.164,.08),N%2===0&&A(Pt,.028,0,0,0,.26);T(X,0,0,.088),l.restore()}l.restore()}let he=[],ve=[];function ye(C,U){let D=C.land>.19&&C.land>(ve[C.i]||0)+.035;if(ve[C.i]=C.land,!U||C.v<2||C.air>.06)return;let B=As(C.s-b.s)<16,X=(1-yi(C.s)*.52)*(.23+C.v/43+As(C.steer)*.6),Y=D?B?95:13:On(xi()+U*(B?122:25)*X);for(let J=0;J<Y;J++){let N=xi()>.5?1:-1,H=B&&xi()<.69,q=(D?8.8:4.2*X)*xi(),fe=C.x+N*1.23,de=C.s-1.38+xi()*.39;he.push({x:fe,s:de,y:Re(fe,de)+.15,vx:C.vx*.37+N*(1+q),vy:q*(H?1:.38),vs:h?C.v*(D?.54:.34)-xi()*5:-xi()*3,t:0,r:H?.014+xi()*.045:.72+xi()*.66,grit:H})}}function De(C){let U=[];for(let D of he){if(D.t+=C,D.t>1.24||D.s<b.s-36||D.grit&&D.y<Re(D.x,D.s))continue;D.x+=D.vx*C,D.y+=D.vy*C,D.s+=D.vs*C,D.vy-=C*(D.grit?9.81:1.25);let B=Q(D.x,D.y,D.s);if(!B||D.s>b.s+164)continue;U.push(D);let[X,Y,J]=B,N=J*(D.r+(D.grit?0:D.t*2.51));Y-N>u||X+N<0||X-N>c||(D.grit?(l.globalAlpha=.8*(1-D.t/1.24),T("#8a441e",X,Y,Ui(2.2,N*.47),Ui(1.5,N*.3))):(l.globalAlpha=(1-D.t/1.24)**2*(h?.57:.42),l.drawImage(P,X-N,Y-N,2*N,2*N)))}he=U,l.globalAlpha=1}function Ee(C){let U=Wn(0,C.y-Re(C.x,C.s));w=Ui(c/10.6,u/(7.25+.8*U)),g=u*(.68-.36*Ue(U/8,0,1)),y=u*.49-U*w*.29,k();let D=c/w;for(let B=On(C.s-D);B<=C.s+D;B++){let X=Q(C.x,Re(C.x,B),B),Y=Q(C.x,Re(C.x,B+1),B+1),J=(X[1]-Y[1])/w,N=Ue(J*1.9,-.75,.75);_("rgb("+On(232+22*N)+","+On(156+38*N)+","+On(75+31*N)+")",X[0]-.6,X[1],Y[0]+.6,Y[1],Y[0]+.6,u,X[0]-.6,u),A("#ffdb8d",2,X[0],X[1],Y[0],Y[1]);for(let H=1;H<16;H++){let q=tr(B+H*2.16);v(H%2?"#893d272c":"#ffcd7888",X[0]+q*w,X[1]+(Y[1]-X[1])*q+tr(B*H*.06)*u*.44,w*.062,1.6)}}if(z){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let B=w*8/512,X=C.s%8*w;l.translate(-X,g),l.scale(B,B*.43),v(z,X/B,0,c/B,(u-g)/(B*.43)),l.restore()}T("#59311d6e",c*.51,g+U*w,w*2.4,w*.092),le(C)}function we(C){let U=Q(C.x,Re(C.x,C.s),C.s);if(!U)return;let[D,B,X]=U;if(D<-X*3||D>c+X*3||B<-X*4)return;let Y={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[C.kind],J=Ue((C.s-b.s)*.014,1,2.5);if(l.save(),l.translate(D,B),l.scale(X,X),T("#491c1088",0,.04,1.45,.22),Y){v(Y+"33",-.49,-6,.98,5),v(Xe,-.8,-1.35,1.6,1.35);for(let N of[-1,1])v(sn,N*.66-.07,-1.33,.14,1.28),v(Y,N*.49-.035,-1.27,.07,1.16);v(Y,-.81,-1.3,1.62,.14),T(Xe,0,-2.4*J,.75*J),T(Y,0,-2.4*J,.68*J),M({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[C.kind],0,-2.09*J,.87*J,Xe)}else{if(C.kind==="tires")for(let N=0;N<3;N++)v(N===1?"#38373a":Xe,-.85,-.36*(N+1),1.7,.33),T(sn,0,-.36*(N+1),.85,.079);else if(C.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),T(sn,0,-1.24,.56,.1);for(let N of[.3,.93])v(Pt,-.58,-N,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(sn,-.66,-1.22,1,.42);for(let N=-3;N<=3;N++)v(Pt,N*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*J,.73*J,-1.53*J,-.73*J,-1.53*J),M("!",0,-1.71*J,.91*J,Xe)}l.restore()}function Ge(C){for(let U of[-1,1]){let D=vt(C.s)+U*Ht(C.s),B=Q(D,Re(D,C.s),C.s);if(!B)continue;let[X,Y,J]=B;v(Xe,X-.12*J,Y-4*J,.24*J,4*J),v("#ffbb26",X-.65*J,Y-4*J,1.3*J,2.3*J);for(let N of[3.8,3])A(Xe,J*.24,X-.54*J,Y-(N-.52)*J,X,Y-N*J),A(Xe,J*.24,X,Y-N*J,X+.54*J,Y-(N-.52)*J)}}function qe(C,U,D){let B=D===3?18:D===1?13.8:D===4?7.8:10.25,X=D===3?2.68:D===1?6.18:D===4?3.13:4.15;f=D===3?Ui(c*1.66,u*2.18):Ui(c*.89,u*.93)*(1-U.v*.00155-U.boost*.041),p=U.x-B*m,d=U.s-B;let Y=Ue(U.pitch,-.25,.24)*.56;x=Wn(U.y+X-Y*B,Re(p,d)+1.6),y=u*(D===3?.75:.787)-(x-U.y)*f/B,k();let J=C.list.filter(q=>!q.out&&!q.reboot&&q.s>d+2.4&&q.s<b.s+278&&(!q.done||q===U)).sort((q,fe)=>q.s-fe.s);if(!C.test){for(let q=U.cursor;q<_n.length&&_n[q].s-U.s<210;q++)C.spent.includes(q)||J.push(_n[q]);for(let[q,,fe]of si){let de=q-fe*.57;de>U.s-5&&de<U.s+212&&J.push({kind:"jump",s:de})}J.sort((q,fe)=>q.s-fe.s)}ie=As(U.x-vt(U.s))>12;let N=On(U.s+280),H=te(N);for(let q=N-1;q>d+.29;q--){let fe=q-U.s,de=fe>130?8:fe>60?4:fe>24?2:1;if(q%de&&q!==46)continue;let ee=te(q);for(oe(q,H,ee),H=ee;J.length&&J[J.length-1].s>=q;){let _e=J.pop();_e.kind==="jump"?Ge(_e):_e.kind?we(_e):L(_e)}}}function V(C,U,D,B){n=C.series||0,c=innerWidth,u=innerHeight;let X=Ui(devicePixelRatio,1.6,2048/c);(a.width!==On(c*X)||a.height!==On(u*X))&&(a.width=On(c*X),a.height=On(u*X)),l.setTransform(X,0,0,X,0,0),b=U,h=B===2,m+=(Math.tan(U.yaw*.89)-m)*(1-Math.exp(-D*7.2)),f=u*.91,l.save(),e&&ne(C),h?Ee(U):qe(C,U,B);for(let J of C.list)!J.out&&!J.reboot&&(!h||J===U)&&As(J.s-U.s)<125&&ye(J,D);De(D),e&&ge(C,D);let Y=l.createRadialGradient(c*.5,u*.48,u*.25,c*.5,u*.48,Math.hypot(c,u)*.55);Y.addColorStop(0,"#06101d00"),Y.addColorStop(1,"#07101c55"),v(Y,0,0,c,u),l.restore()}function F(){K.length=G.length=re=0,m=0,he=[],ve=[],b=null}return{draw:V,project:j,reset:F}}var $h={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function _1(i,e){let t=y1(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let m of Object.keys($h)){let h=s[m]=new Image;h.src=m+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(m){if(!l.length)for(let P=0;P<8;P++){let E=new Image;E.src="crawl-"+P+".webp?v=17",l.push(E)}let h=r.idx,b=r.time%1.4,w=b<.14||b>.24&&b<.35,g=0;r.deployed&&(r.done&&r.cheer>.05?g=89+Math.floor(r.time*11)%7:r.done?g=95:r.moving?g=o[h]+Math.floor(r.travel*(a[h]-o[h])):g=a[h]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(g/12)]?.naturalWidth||(g=c);let v=l[Math.floor(g/12)];if(!v?.naturalWidth)return;c=g;let _=innerWidth,A=innerHeight,T=Math.min(Math.max(A,_*9/16),_*1.22),M=T*16/9,S=(_-M)*.5,R=A-T+Math.sin(m.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/_,0,0,n.canvas.height/A,0,0),n.drawImage(v,g%3*864,Math.floor(g%12/3)*486,864,486,S,R,M,T),n.restore()}let f=m1(i,r),p=e.sim.list.slice(1),d=null,x=1;function y(m,h,b){let w=r.mode==="eyes",g=r.mode==="drive";if(t.draw({...m,test:!0,list:g?m.list:p},h,b,g?0:4),f()){d=null;return}if(r.crew){r.marks=[],d=null,u(h);return}if(g){r.marks=[],d=null;return}let v=(w?"visor":"unit")+r.idx,_=s[v],A=innerWidth,T=innerHeight,M=Math.max(T,A*9/16),S=M*16/9,R=(A-S)*.5-(w?r.turn*A*.1:0),P=(T-M)*.5+Math.sin(h.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=$h[v].map(([I,z,k])=>[(R+S*I*.01)*100/A,(P+M*z*.01)*100/T,k]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!_.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let E=Math.round(r.hit*5);d!==v&&(x=0,d=v),x=Math.min(1,x+b*9),n.drawImage(_,E%2*800,Math.floor(E/2)*450,800,450,R,P+T*(1-x)*.028,S,M);for(let[I,[z,k]]of r.marks.entries())r.fix[I]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(z*A/100,k*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",z*A/100,k*T/100+6));n.restore()}return{draw:y,replay:t.reset,reset:t.reset}}function b1(){let i,e,t,n,r,s=!1,o=0,a=1;function l(m){s=!!m,e&&e.gain.setTargetAtTime(s?0:.69,i.currentTime,.012)}function c(){let m=globalThis.AudioContext||globalThis.webkitAudioContext;if(m){if(!i)try{i=new m({latencyHint:"interactive"});let h=i.createDynamicsCompressor();h.threshold.value=-13,h.knee.value=7,h.ratio.value=7,h.attack.value=.002,h.release.value=.095,e=i.createGain(),e.gain.value=0,e.connect(h).connect(i.destination);let b=(g,v)=>{let _=i.createBuffer(1,Math.round(g*i.sampleRate),i.sampleRate),A=_.getChannelData(0);for(let T=0;T<A.length;T++)A[T]=v(T/A.length);return _};r=b(2,()=>2*Math.random()-1);let w=(g,v)=>{let _=i.createBufferSource(),A=i.createBiquadFilter(),T=i.createGain();return T.gain.value=0,A.frequency.value=v,_.buffer=g,_.loop=!0,_.connect(A).connect(T).connect(e),_.start(),{gain:T.gain,rate:_.playbackRate,cut:A.frequency}};t=w(b(.32,g=>{let v=2*Math.PI*32*g+.105*Math.sin(g*16*Math.PI);return Math.tanh(Math.sin(v)+.6*Math.sin(.5*v)+.32*Math.sin(2*v)+.21*Math.sin(3.5*v))}),480),n=w(r,830),l(s)}catch{i?.close().catch(()=>{}),i=e=null;return}i.state!=="running"&&i.resume().catch(()=>{})}}function u(m,h,b,w,g,v=0,_=0){if(!i||s||i.state!=="running")return;let A=i.currentTime+_,T=m==="bandpass",M=T?i.createBufferSource():i.createOscillator(),S=T?i.createBiquadFilter():M;T&&(M.buffer=r,M.connect(S)),S.type=m,S.frequency.setValueAtTime(h,A),S.frequency.exponentialRampToValueAtTime(b,A+g);let R=i.createGain(),P=i.createStereoPanner();P.pan.value=v,R.gain.setValueAtTime(0,A),R.gain.linearRampToValueAtTime(w,A+.002),R.gain.exponentialRampToValueAtTime(1e-4,A+g),S.connect(R).connect(P).connect(e),T?M.start(A,Math.random()):M.start(A),M.stop(A+g+.005)}function f(m,h,b,w,g=0,v=0,_=.084){if(!i||s||i.state!=="running")return;let A=i.currentTime+v,T=.965+Math.random()*.07,M=i.createGain(),S=i.createStereoPanner();M.connect(S).connect(e),S.pan.value=g,M.gain.setValueAtTime(1e-4,A),M.gain.linearRampToValueAtTime(_,A+.014),M.gain.exponentialRampToValueAtTime(_*.44,A+w*.68),M.gain.exponentialRampToValueAtTime(1e-4,A+w);for(let R of[1,2.06]){let P=i.createOscillator(),E=i.createGain();E.gain.value=R===1?1:.19,P.type=R===1?"sine":"triangle";let I=P.frequency;I.setValueAtTime(m*R*T,A),I.exponentialRampToValueAtTime(h*R*T,A+.38*w),I.exponentialRampToValueAtTime(b*R*T,A+w),P.connect(E).connect(M),P.start(A),P.stop(A+w+.01)}}function p(m){m==="out"?(u("bandpass",2200,420,.45,.13),f(490,1520,1190,.19,-.14,.042),f(1270,813,1880,.24,.15,.23)):m==="home"?f(1520,760,280,.35,.2):f(570,1040,640,.12,-.22,0,.054)}function d(m=0,h=0){if(!i||i.state!=="running")return;let b=i.currentTime,w=Math.min(1,Math.abs(m)/54),g=.54+1.29*w+.014*Math.sin(21*b)+.009*Math.sin(13*b);if(t.rate.setTargetAtTime(g,b,.06),t.cut.setTargetAtTime(205+w*610,b,.08),t.gain.setTargetAtTime(.069+.066*w,b,.05),n.cut.setTargetAtTime(460+w*1250,b,.12),n.gain.setTargetAtTime(.019+.245*w,b,.1),h>.025&&b>=o){o=b+.28-.12*h,a*=-1;let v=.32*a,_=.38+.62*h;a>0&&f(620,920+Math.random()*440,490,.142,v,.014,.031*_),u("triangle",380+42*a,1130,.034*_,.175,v),u("bandpass",1220,3300,.094*_,.136,v),u("sine",413,191,.078*_,.088,v,.098),u("bandpass",3800,1840,.17*_,.074,v,.098)}}function x(){let m=.95+.1*Math.random();u("sine",157*m,47,.56,.174),u("bandpass",954,260,.48,.135),u("bandpass",2580,1080,.18,.068,.15);for(let[h,b,w,g]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])u("sine",h*m,h*m*.987,b,w,g);u("bandpass",3900,1560,.094,.079,-.22,.045),f(340,665,420,.1,.16,.073,.037)}function y(){f(890,1320,880,.112,-.17,.08),f(1080,1980,1680,.218,.15,.19)}return{start:c,update:d,hammer:x,success:y,mute:l,call:p}}var zu=W,{sin:dn,cos:Xr,PI:Cs}=Math,M1=new zu(0,1,0),Fi=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function ku(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*Fi((t-.25)/.31),r=Fi((.355-t)/.055)*Fi((e+1.2)/.062)*Fi((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*Fi((.78-t)/.24)}function S1(){let i=new It;i.name="42";function e(L,le=.55,he=.34){return new ft({color:L,metalness:le,roughness:he})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new _t({color:5303551}),f=new _t({color:16121855}),p=new _t({color:16731672}),d=new Map;function x(L,le=0,he=0,ve=0){let ye=new It;return ye.position.set(le,he,ve),L.add(ye),ye}function y(L,le,he,ve,ye,De){let Ee=new et(le,he);return Ee.position.set(ve,ye,De),L.add(Ee),Ee.castShadow=!he.isMeshBasicMaterial,Ee.receiveShadow=!0,Ee}function m(L,le){return d.has(L)||d.set(L,le()),d.get(L)}function h(L,le,he,ve,ye,De,Ee,we,Ge=0){let qe=Ge?m([De,Ee,we,Ge].join(),()=>new Nr(De,Ee,we,2,Ge)):m("cube",()=>new an),V=y(L,qe,le,he,ve,ye);return Ge||V.scale.set(De,Ee,we),V}function b(L,le,he,ve,ye,De,Ee,we="y",Ge=16){let qe=y(L,m("tube"+Ge,()=>new Wi(1,1,1,Ge)),le,he,ve,ye);return qe.scale.set(De,Ee,De),we==="x"&&(qe.rotation.z=Cs/2),we==="z"&&(qe.rotation.x=Cs/2),qe}function w(L,le,he,ve,ye,De){let Ee=y(L,m("sphere",()=>new $t(1,18,12)),le,he,ve,ye);return Ee.scale.setScalar(De),Ee}function g(L,le,he){L.position.copy(le),L.scale.y=L.position.distanceTo(he),L.quaternion.setFromUnitVectors(M1,v.subVectors(he,le).normalize())}let v=new zu;function _(L,le,he=t){let ve=x(L);return b(ve,s,0,.5,0,le*.65,1),b(ve,r,0,.42,0,le,.67),b(ve,he,0,.36,0,le*1.08,.42),b(ve,l,0,.68,0,le*1.09,.065),ve}let A=x(i),T=x(A),M=x(T,0,.148,-.028);b(T,r,0,-.101,0,.077,.081),b(T,s,0,-.114,0,.083,.015),h(T,o,0,0,0,.202,.185,.161,.042),h(T,t,0,.009,-.027,.211,.153,.148,.035),h(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let L=0;L<4;L++)h(T,L===3?n:u,-.029+.019*L,-.061,-.109,.011,.015,.003);h(T,r,0,.015,.081,.16,.14,.056,.012);for(let L=-2;L<=2;L++)h(T,s,0,.019+L*.018,.109,.113,.007,.013);for(let L of[-1,1])b(T,l,L*.076,.01,.084,.019,.143),b(T,o,L*.076,.054,.084,.022,.019),b(T,s,L*.112,.025,0,.039,.048,"x"),b(T,r,L*.14,.025,0,.035,.012,"x");b(T,r,0,.102,-.025,.058,.071),b(T,l,0,.105,-.025,.062,.016),h(M,r,0,.035,0,.291,.145,.143,.036),h(M,t,0,.059,.013,.31,.141,.142,.038),h(M,n,0,.108,-.041,.311,.026,.114,.012),h(M,r,0,.074,.083,.195,.052,.012,.005);for(let L=-3;L<=3;L++)h(M,L===-3?p:L===3?u:o,L*.023,.073,.09,.012,.026,.004);let S=[];for(let L of[-1,1]){let le=x(M,L*.073,.032,-.066);b(le,r,0,0,0,.072,.065,"z",32),b(le,s,0,0,-.028,.065,.018,"z",32),b(le,o,0,0,-.039,.059,.009,"z",32),b(le,c,0,0,-.044,.053,.009,"z",32);let he=x(le,0,0,-.049);S.push(he),b(he,u,0,0,0,.034,.006,"z",32),b(he,r,0,0,-.004,.026,.005,"z",32),b(he,c,0,0,-.007,.018,.005,"z"),w(he,f,-.011,.014,-.011,.008),w(he,f,.007,-.004,-.011,.003),h(le,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=L*.089,b(M,o,L*.155,.038,.009,.042,.025,"x"),b(M,s,L*.17,.038,.009,.028,.013,"x"),b(M,r,L*.18,.038,.009,.012,.013,"x",6)}let R=x(T,-.095,.069,.108);b(R,s,0,.034,0,.018,.042);for(let L=0;L<6;L++)b(R,r,0,.061+L*.009,0,.013,.006);b(R,s,0,.202,0,.004,.222),b(R,r,0,.313,0,.012,.031);let P=new _t({color:16729606}),E=w(R,P,0,.34,0,.019),I=w(R,new _t({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),z=["101101111001001","111001111100111"];function k(L,le,he,ve,ye){for(let De=0;De<2;De++)for(let Ee=0;Ee<15;Ee++)z[De][Ee]==="1"&&h(L,f,le-(De*4+Ee%3-3)*ye,he+(2-Math.floor(Ee/3))*ye,ve,ye*1.02,ye*1.02,.002)}h(T,n,0,.021,-.102,.113,.091,.012,.004),k(T,0,.021,-.11,.012),h(M,n,0,.114,-.1,.081,.049,.009,.004),k(M,0,.114,-.106,.008);let Q=[];for(let L of[-1,1])for(let le of[-1,1]){let he=x(A);he.name="Grip "+L+" "+le,he.rotation.y=-L*(le<0?.54:2.43),h(he,a,0,.011,0,.083,.022,.103,.008),h(he,t,0,.027,0,.08,.028,.091,.009);for(let ye of[-1,1])h(he,s,.023*ye,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(he,r,0,.049,0,.023);let ve=x(A);b(ve,o,0,0,0,.033,.054,"x"),b(ve,s,L*.028,0,0,.022,.013,"x"),b(ve,r,L*.037,0,0,.011,.006,"x",6),Q.push({s:L,front:le,foot:he,knee:ve,upper:_(A,.019,o),lower:_(A,.021)})}let j=.85;A.scale.setScalar(j);let xe=x(i),$=e(1645342,.025,.76),ce=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y(xe,new Ai(ce.map(([L,le])=>new Fe(L,le)),48),$,0,0,0);let ie=e(16777215,.02,.53),te=256,Se=512,oe=new Uint8Array(te*Se*4);for(let L=0;L<Se;L++)for(let le=0;le<te;le++){let he=le/te*Cs*2,ve=(L*te+le)*4,ye=he*17+.74*dn(L*.021+2*he)+.12*Xr(L*.013+6*he),De=9*dn(ye)+5*dn(ye*3+.38)+2*dn(ye*6)+4*Xr(he*32+L*.014)+5*Xr(he*87+L*.07);oe.set([196+De,135+De,72+De,255],ve)}ie.map=new Dn(oe,te,Se),ie.map.colorSpace=yt,ie.map.magFilter=Wt,ie.map.minFilter=qf,ie.map.generateMipmaps=!0,ie.map.needsUpdate=!0;let K=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y(xe,new Ai(K.map(([L,le])=>new Fe(L,le)),32),ie,0,0,0).rotation.x=Cs/2;let G=[];for(let L of[-1,1]){let le=x(i),he=x(i);b(he,o,0,0,0,.032,.054,"x"),b(he,l,L*.03,0,0,.024,.012,"x"),h(le,r,0,0,0,.069,.054,.061,.014);for(let ve=-1;ve<=1;ve++)h(le,s,-L*.014,.011,ve*.023,.056,.031,.019,.005),h(le,o,-L*.041,-.004,ve*.023,.018,.027,.019,.005);h(le,t,L*.029,0,0,.025,.05,.06,.009),h(le,n,0,.034,0,.069,.02,.073,.009);for(let ve=-1;ve<=1;ve++)h(le,t,-L*.024,.03,ve*.023,.033,.014,.019,.004),b(le,r,L*.031,.016,.021*ve,.006,.016,"x",8);h(le,u,L*.018,.045,0,.006,.003,.05),b(he,n,L*.025,0,0,.034,.013,"x"),b(he,s,L*.036,0,0,.017,.008,"x",8),G.push({hand:le,elbow:he,s:L,upper:_(i,.022,o),fore:_(i,.024)})}let re=[];for(let L=0;L<18;L++){let le=h(i,L%3?n:f,0,0,0,.003,.025,.003);le.material=L%3?p:f,le.castShadow=!1,re.push(le)}let ne=new cs(16752949,0,.73,2);ne.position.set(.037,.075,-.36),i.add(ne);let ue=new zu,Pe=new zu;function ge(L,le,he,ve,ye=0,De){let{progress:Ee=1,dx:we=0,dz:Ge=0}=De||{},qe=Math.hypot(we,Ge),V=Math.max(2,Math.round(qe/.176)),F=Ee*V,C=ve*Fi(Ee*8)*Fi((1-Ee)*8),U=he?dn(L*15)*ve:dn(F*2*Cs)*C,D=qe?C*we/qe:0;A.visible=!he,he?(T.position.set(.014*U,.342-.044*le+.012*ve*Xr(L*30)+.003*dn(L*4),-.05*le),T.rotation.set(-.13*le-.08*ve,.12*U,.058*U)):(T.position.set(.019*U+.022*D,.215-.034*le-.018*C+.006*C*Xr(F*4*Cs)+.003*dn(L*4),-.035*le-.015*C),T.rotation.set(-.36-.1*le-.1*C,.09*U-.24*D,.078*U-.055*D),M.position.set(0,.123,-.067),M.rotation.set(.25-.14*le+.038*dn(L*5),.12*dn(L*3.4)-.26*D,-.06*U+.04*dn(L*3)));let B=L%1.4,X=B<.14||B>.24&&B<.35||ye>0;P.color.setHex(X?16736272:7673607),I.visible=X,E.scale.setScalar(X?.021:.017),ye&&(T.position.y+=.016*ye,T.rotation.z+=.115*dn(L*13)*ye,M.rotation.y+=.27*Xr(L*13)*ye),R.rotation.set(.86+.31*C+.12*dn(L*17),0,.15*dn(L*12));for(let J of S)J.position.x=.009*dn(L*3.4),J.position.y=-.005-.006*le,J.scale.y=1-.92*Math.pow(Math.max(0,Xr(L*2.6)),170);for(let{s:J,front:N,foot:H,knee:q,upper:fe,lower:de}of Q){let ee=(J*N>0?.5:0)+(N>0?.055:0),_e=Math.floor(F-ee),Z=(F-ee-_e)/.415,Ie=_e<=0?0:_e>=V?1:Fi((_e+ee-.29)/V),be=_e<0?0:_e>=V-1?1:Fi((_e+ee+.71)/V),Ce=(Ie+(be-Ie)*Fi(Z)-Fi(Ee))*i.scale.x,Ae=_e>=0&&_e<V&&Z<1?.081*dn(Cs*Z)**2:0,Te=.264*J+Ce*we,Oe=.169*N+Ce*Ge,Ze=i.position,gt=ku(Ze.x+Te,Ze.z+Oe)-Ze.y;H.position.set(Te/j,gt/j+Ae,Oe/j),H.rotation.x=N*(.052+Ae*3),ue.set(.072*J,-.076,.05*N).applyQuaternion(T.quaternion).add(T.position),q.position.lerpVectors(ue,H.position,.53),q.position.x+=.132*J,q.position.z+=.085*N,q.position.y+=.175+.42*Ae-.022*le-.014*C,g(fe,ue,q.position),Pe.copy(H.position),Pe.y+=.049,g(de,q.position,Pe)}if(he)xe.position.set(.038+.087*(1-le),.109+.286*(1-le)+.008*U+.17*ye,-.364+.089*(1-le)),xe.rotation.set(.96-1.04*le+.59*ye,.41,0,"YXZ");else{let J=1-le;xe.position.set(.038+.135*J,.109+(.201-.073*C)*J+.008*U+.117*ye,-.364+.048*J),xe.rotation.set((.77-.28*C)*J-.08+.54*ye,.41,0,"YXZ")}for(let{s:J,elbow:N,hand:H,upper:q,fore:fe}of G){if(ue.set(J*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),he||ue.multiplyScalar(j),J===1)H.position.set(.013,0,.215).applyQuaternion(xe.quaternion).add(xe.position),H.quaternion.copy(xe.quaternion),he?N.position.set(.231,.239-.091*le,-.039+.024*U):N.position.set(.215,.18-.039*le-.045*C,-.051+.02*U);else if(he)H.position.set(-.148,.058+.054*(1-le)+.023*U,-.241+.048*U),H.rotation.set(-.24+.09*U,.4,.76),N.position.set(-.235,.216-.057*le,-.071+.025*U);else{let ee=-.226+.076*C,_e=i.position;H.position.set(-.12,.036+ku(_e.x+-.12,_e.z+ee)-_e.y+.072*C,ee),H.rotation.set(-.08,.28,.15+.27*C),N.position.set(-.192,.149-.044*le,-.067+.018*U)}g(q,ue,N.position),g(fe,N.position,H.position)}let Y=Math.max(0,le*10-9);ne.intensity=.19*Y;for(let J=0;J<re.length;J++){let N=re[J],H=(L*7+.378*J)%1,q=J*2.4;N.visible=Y>.005,N.visible&&(v.set(Xr(q),.5+dn(J*21)*.4,dn(q)),N.position.copy(v).multiplyScalar(H*.19).add(ue.set(.038,.018-.049*H*H,-.365)),N.quaternion.setFromUnitVectors(M1,v.normalize()),N.scale.set(.003,.028,.003).multiplyScalar(Y*(1-H)))}}return ge(0,0,!1,0),{group:i,update:ge}}var{sin:Ni,cos:nd,atan:jh,hypot:I_,exp:Vu,max:Qh,min:ed}=Math,ti=i=>i<=0?0:i>=1?1:i*i*(3-2*i),td=W;function P_(i){let e=new It,[t,n]=Yn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,p,d,x,y,m){let h=new et(new an(f,p,d),new ft({color:u,metalness:.62,roughness:.38}));return h.position.set(x,y,m),h.castShadow=h.receiveShadow=!0,e.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new _t({color:16740373,transparent:!0,depthWrite:!1}),l=new et(new Pa(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,p){l.visible=p&&f<3,l.scale.setScalar(1+.056*Ni(u*7)),a.color.setHex(f===3?5701083:p?16757270:16726018),a.opacity=p?.88+.12*nd(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((d,x)=>{d.rotation.y=Ni(x*4)*(3-f)*.067,d.position.y=.047+.007*(3-f)})}}}function w1(i){let e=vd([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=S1(),r=Yn.map(($,ce)=>P_(ce)),s=new It;s.add(n.group,...r.map($=>$.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,p=0,d=0,x=0,y=-1,m=0,h=0,b=0,w=!1,g=-1,v=0,_=0,A=0,T=0,M=0,S=_d(o,t,i),R=[0,2,1];function P($=!0){_=0,a=e.t=0,l=c=-10,y=-1,u=f=h=m=M=b=0,w=!1,S.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:$,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,E(0)}function E($){$<0||$>2||(_=0,y=-1,o.idx=$,d=A,x=T,p=a,f=.32+I_(Yn[$][0]-.11-A,Yn[$][1]+.36-T)*.71,m=a+f,o.turn=o.look=0)}function I($){if($==="demo"){P(!0);return}if($==="restart"){P(!1);return}if($==="standby"){P(!1),o.crew=!0,o.loop=1,u=0;return}if($==="deploy"){if((o.demo||o.done)&&I("standby"),o.crew&&o.deployed){o.deployed=!1,_=0,y=-1,u=0,i.call?.("home");return}o.pilot&&(S.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,g=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,E(o.fix.findIndex(ie=>ie<3)),f=1.52,m=a+f,v=a,i.call?.("out");return}if(o.crew&&$!=="pilot"&&$!=="drive")return;if($==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,S.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&P(!1),o.pilot||S.init(),_=0,y=-1,u=1,S.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){$==="drive"?(S.stop(),o.mode="drive",n.group.visible=!1):$==="camera"?o.mode="eyes":$==="center"?S.center():$==="strike"&&o.mode==="eyes"&&S.strike();return}if($==="strike"||$==="repair"){if(o.demo&&o.done&&P(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let ie=o.fix.findIndex(te=>te<3);if(ie<0)return;E(ie)}_=ed(3-o.fix[o.idx],$==="repair"?3:_+1);return}if($==="drive"){o.crew&&(o.pilot=!0,S.init(),S.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,_=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let ce=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}ce&&$!=="camera"&&(o.mode="eyes"),$==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),($==="left"||$==="right")&&E((o.idx+($==="left"?2:1))%3),typeof $=="number"&&o.idx!==$&&E($)}P();function z($,ce={}){a+=$,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?P(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=ti((a-4.15)/.6)*(1-ti((a-5.25)/.6)),(M===0&&a>5.72||M===1&&a>8.64)&&(M++,E(R[M]))):b=0;let ie=o.mode==="drive",te=0;if(o.pilot)ie||(te=S.walk($,ce,a,n));else{let G=o.crew&&o.deployed;G&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(E(o.fix.findIndex(Ee=>Ee<3)),f=1.06,m=a+f,i.call?.("move")),o.look+=((o.crew?0:ce.look||b||0)-o.look)*(1-Vu(-$*9)),o.turn+=((o.crew?0:ce.turn||0)-o.turn)*(1-Vu(-$*8)),u=Ue(u+(ie?-$:$)*1.38,0,1);let re=Yn[o.idx],ne=Ue((a-p)/f,0,1),ue=ti(ne);A=d+(re[0]-.038-d)*ue,T=x+(re[1]+.36-x)*ue;let Pe=(!o.crew||G)&&!ie&&ue===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,ge=G?a>m+.24:o.demo?a>1.79&&a>m+.24:ce.hit||_>0;Pe||(y=-1),Pe&&ge&&a-l>(G?.62:.354)&&o.fix[o.idx]<3&&y<0&&(y=a),y>=0&&a-y>=.127&&(y=-1,c=l=a,i.hammer(),_=Qh(0,_-1),o.fix[o.idx]++,t.hp=ed(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0,g=a));let L=y>=0?.88*ti((a-y)/.127):1-ti((a-c)/.276);o.busy=_>0||y>=0,o.hit=L,o.done=w,o.moving=ue<1||u<1,o.label=re[2],te=o.moving?1:0;let le=ti(u),he=-.31+(T+.31)*le,ve=o.mode==="eyes"&&u>.8,ye=.102*(1-ti((Math.abs(A)-.26)/.13))*(1-ti((-he-1.03)/.22)),De=ve?1.133+.063*(he+1.5)+ye+.012*te*Ni(24*a):ku(A*le,he);n.group.position.set(A*le,De,he),o.travel=ne,o.cheer=G&&o.done?ti((a-g-.28)*3)*(1-ti((a-g-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!G&&(te=0),n.group.visible=u>.015&&(!o.crew||G),n.group.scale.setScalar(Qh(.01,le)),n.update(a,L,ve,te,o.cheer,{progress:ne,dx:re[0]-.038-d,dz:re[1]+.36-x})}r.forEach((G,re)=>G.update(a,o.fix[re],re===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,ie&&!o.demo?(h=Ue(h+(ce.steer||0)*$*7,-6.3,6.3),t.v=Ue(t.v+(ce.gas?10:ce.brake?-14:0)*$,12,39)):(h*=Vu(-$*1.5),t.v+=(25+2*Ni(a*.85)-t.v)*(1-Vu(-$*1.5))),t.s+=$*t.v,o.distance=ed(900,t.s-38);let Se=a%36,oe=[h,-4.8,4.8,-4.4],K=[0,-35+Se*6,46-Se*4,28+Se*2];for(let G of e.list){let re=G.i;G.s=t.s+K[re],re&&(G.v=t.v+[0,6,-4,2][re]),G.x=vt(G.s)+oe[re]+(re?.36*Ni(a+re):0),G.y=Re(G.x,G.s),G.yaw=jh(_i(G.s))+(re||!ie?0:(ce.steer||0)*.113),G.pitch=jh((Re(G.x,G.s+1)-Re(G.x,G.s-1))*.5),G.roll=jh((Re(G.x+.9,G.s)-Re(G.x-.9,G.s))*.556),G.vx=G.v*Ni(G.yaw),G.steer=Ue(_i(G.s+6)-_i(G.s-6),-.5,.5)}i.update(t.v,te*(ie?0:1))}let k=new td,Q=new td,j=new td;function xe($,ce,ie){let te=ie.children[0];if(s.parent!==te&&te.add(s),te.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let oe=n.group.position;if(o.pilot){let K=Ni(o.yaw),G=nd(o.yaw),re=nd(o.pitch);k.set(oe.x-.065*K,oe.y+.51,oe.z+.065*G),Q.set(k.x+K*re,k.y-Ni(o.pitch),k.z-G*re)}else k.set(oe.x,oe.y+.51+.004*Ni(a*19),oe.z+.065),Q.set(oe.x+.032+.6*o.turn,oe.y+.113+.455*o.look,oe.z-.382);$.fov=70,$.near=.026}else if(o.crew){let oe=o.deployed?ti((a-v)/1.37):0,K=n.group.position,G=Qh(0,.94-$.aspect)*1.85,re=K.x*oe,ne=-1.06+(K.z+1.1)*oe;k.set(re-1.43+.38*oe+.15*Ni(a*.71),2.39-.37*oe+G*.39,ne-3.18+1.4*oe-G),Q.set(re*.89,1.43+oe*.023,ne-.062),$.fov=35+G*7,$.near=.056}else if(o.mode==="drive")k.set(0,3.54,7.4),Q.set(0,1.16,-7.8),$.fov=57,$.near=.14;else{let oe=o.demo?1-ti((a-.22)/2.04)+ti((a-12.1)/2.6):.105,K=Ni(a*.43)*.27;k.set(-1.71-1.7*oe+K,2.03+.58*oe,-3.33-2.72*oe),Q.set(-.075,1.395-.32*oe,-1.03+.96*oe),$.fov=37,$.near=.074}$.position.copy(te.localToWorld(k)),ce.copy(te.localToWorld(Q)),$.lookAt(ce),$.updateProjectionMatrix(),$.updateMatrixWorld(),o.marks=r.map(({part:oe})=>(j.set(0,.104,0),oe.localToWorld(j).project($),[(1+j.x)*50,(1-j.y)*50,j.z]))}return{sim:e,p:t,state:o,view:xe,update:z,act:I,bot:n}}var Ke=i=>document.getElementById(i),Yu=[...document.querySelectorAll(".mark")],T1=[...document.querySelectorAll(".panelButton")],al=new Set,Rs=i=>al.has(i),Ju=b1(),Dt=w1(Ju),Me=Dt.state,Hu=["Left intake","Nose plate","Right intake"],qr=!1,rd=!1,sd=!1,Ps=!1,Yr=!1,Wu=new URLSearchParams(location.search),D_=hd(),Bi=dd(Ke,Me,ll,Wu),Ds,Xu,Zu=!1,id=0,qu=0,mt=(i,e)=>{Ke(i).textContent!==String(e)&&(Ke(i).textContent=e)};function ll(){if(!rd){rd=!0,qr=!0;try{Ju.start()}catch{qr=!1}mt("sound",qr?"Sound on":"Sound off")}}function Is(){Zu||(Zu=!0,Ds=_1(Ke("road"),Dt),Ds.reset(),Xu?.dispose(),Ke("quality").hidden=!0,mt("renderer","Lite"))}function L_(){if(new URLSearchParams(location.search).has("lite"))return Is();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return Is();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return Is();i.addEventListener("webglcontextlost",Is),Xu=new Wa({canvas:i,context:e,antialias:!1,alpha:!1}),Xu.setSize(innerWidth,innerHeight,!1),Ds=p1(Ke("road"),Xu,Dt),Ds.reset(Dt.sim)}catch{Is()}}function qt(i){ll(),Yr=!1,Me.crew&&i==="reset"?Dt.act("standby"):Me.crew&&i==="cycle"?Dt.act("drive"):Me.pilot&&i==="reset"?(Dt.act("restart"),Dt.act("pilot")):Me.pilot&&typeof i=="number"?Dt.act("strike"):i==="try"||i==="reset"?(Dt.act("restart"),Dt.act("camera"),i==="try"&&Dt.act("repair")):i==="cycle"?Dt.act(Me.mode==="drive"?"camera":"drive"):typeof i=="number"?(Me.mode==="drive"&&Dt.act("camera"),Dt.act(i),Dt.act("repair")):Dt.act(i),mt("status",i==="demo"?"Replaying demo":i==="cycle"&&Me.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+Hu[Me.idx]:"Switching view")}Ke("sound").onclick=()=>{if(!rd){ll();return}qr=!qr,Ju.mute(!qr),mt("sound",qr?"Sound on":"Sound off")};Ke("deploy").onclick=()=>qt("deploy");Ke("pilot").onclick=()=>qt("pilot");Ke("replay").onclick=()=>qt("demo");Ke("reset").onclick=()=>qt("reset");Ke("eye").onclick=()=>qt("camera");Ke("exit").onclick=()=>qt("cycle");Ke("look").onclick=()=>{if(Me.pilot)return qt("center");ll(),Yr=!Yr};var A1=-1/0;Ke("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Me.pilot||Me.mode!=="eyes"||Me.done||(i.preventDefault(),A1=performance.now(),qt("strike"))};Ke("primary").onclick=i=>{i.detail&&performance.now()-A1<650||(Me.crew?qt(Me.done?"standby":"deploy"):Me.pilot?qt(Me.mode==="drive"?"pilot":Me.done?"drive":"strike"):Me.demo||Me.mode==="drive"&&Me.done?qt("try"):Me.mode==="drive"?qt("camera"):Me.done?qt("drive"):qt("repair"))};for(let i of[Yu,T1])i.forEach((e,t)=>e.onclick=()=>qt(t));Ke("road").onclick=i=>{if(Me.pilot||Me.crew)return;if(Me.demo){qt("try");return}if(Me.mode==="drive"||Me.done)return;if(Yr){Yr=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Me.idx;for(let[s,[o,a,l]]of(Me.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?qt(r):qt("strike")};var Gu={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!Gu[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(al.add(e),ll(),Me.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&qt(t);return}if(Me.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&qt(t);return}Me.mode==="drive"&&["left","right"].includes(Gu[e])||Gu[e]&&qt(Gu[e])}});addEventListener("keyup",i=>al.delete(i.code));addEventListener("blur",()=>{al.clear(),Bi.reset()});document.addEventListener("visibilitychange",()=>{sd=document.hidden,Ju.mute(sd||!qr),al.clear(),Bi.reset(),qu=0});function U_(){let i;try{i=navigator.getGamepads?.()}catch{}let e=D_(i,Me,qt),t=Bi.axes;Ps=e.connected;let n=(l,c)=>Number(Rs(l))-Number(Rs(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:Rs("Space")||e.hit,look:Rs("KeyW")||Rs("ArrowUp")||e.up||Yr?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||Rs("ArrowUp")||e.gas,brake:s>.23||Rs("ArrowDown")||e.brake}}function F_(i){let e=Bi.enabled;mt("mode",i?"Manual drive":"Autodrive  /  "+(Ps?"Pad online":e?"Touch":"Manual bot")),mt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Me.target>=0,n=i?"You have the wheel":Me.done?"Armor restored":Me.notice>0?Me.feedback:Me.label+"  \xB7  "+(t?Me.fix[Me.idx]+"/3  \xB7  In reach":Me.pitch<=.32?"Look down":Me.range<.45?"Step closer":"Follow the orange dots");mt("status",n),mt("help",i?e?"Move stick up for gas, down to brake":Ps?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Me.done?"Take the wheel or reset to practice again":e?(Bi.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":Ps?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),mt("primary",i?"Pilot 42":Me.done?"Drive":"Hammer"),Ke("primary").disabled=!1,Ke("primary").classList.toggle("armed",t&&!Me.done&&!i),Ke("primary").classList.toggle("swing",Me.hit>.48),Ke("eye").hidden=Ke("stations").hidden=!0,Ke("look").hidden=i,Ke("exit").hidden=i||Me.done,mt("look","Center");let r=Ke("pointer").style;r.left=50+Me.x*53+"%",r.top=50+Me.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Me.yaw+"rad)",Yn.forEach(([s,o],a)=>{let l=Ke("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Me.fix[a]===3?"fixed":a===Me.target?"hot":""}),Ke("scope").hidden=i}function N_(){Ke("scope").hidden=Ke("stations").hidden=Ke("eye").hidden=Ke("look").hidden=!0,Ke("exit").hidden=Ke("reset").hidden=!1,Ke("primary").disabled=!1;for(let i of Yu)i.hidden=!0;mt("primary",Me.done?"Reset track":Me.deployed?"Recall 42":"Deploy 42"),mt("exit","Drive"),mt("view","42   /   Exterior"),mt("mode","Autodrive  /  "+(Me.deployed?Me.done?"All clear":"Repairing":"Standby")),mt("status",Me.done?"42  /  Armor restored":Me.deployed?Me.label+"  \xB7  "+(Me.moving?"Crawling":Me.fix[Me.idx]===3?"Repaired":Me.fix[Me.idx]+" / 3 hits"):"42 ready  /  "+(3-Me.fix.filter(i=>i===3).length)+" panels left"),mt("help",Me.done?"Drive or reset the repair loop":Ps?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function B_(){let i=Me.mode==="drive",e=Me.mode==="eyes",t=Me.fix.filter(r=>r===3).length;if(Bi.refresh(),document.body.classList.toggle("crew",Me.crew),Ke("deploy").hidden=Me.crew||Me.done&&Me.pilot,mt("pilot","Pilot 42"),mt("reset","Reset"),Ke("pilot").hidden=Me.pilot,Ke("layout").hidden=!(Me.pilot&&Bi.enabled),Ke("quality").href=Me.pilot?"?lite=1&pilot=1"+(Bi.enabled?"&layout="+Bi.layout:""):Me.crew?"?lite=1&crew=1":"?lite=1",mt("hp",Dt.p.hp),mt("repaired",t+" / 3 repaired"),Ke("bar").firstElementChild.style.cssText="width:"+Dt.p.hp+"%;background:"+(Me.done?"var(--mint)":"var(--orange)"),mt("mph",Math.round(Dt.p.v*2.237)),mt("lap","Loop "+String(Me.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Me.distance)+" / 900 m"),Me.crew){N_();return}if(Me.pilot){Ke("reset").hidden=!1,mt("exit","Drive");for(let r of Yu)r.hidden=!0;F_(i);return}Ke("scope").hidden=!0;let n=Me.fix[Me.idx]<3?Me.idx:Me.fix.findIndex(r=>r<3);mt("mode",Me.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),mt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),mt("status",Me.done?"Armor restored":i?"You have the wheel":Me.look>.55?"Road ahead":Me.label+"   /   "+(Me.moving?"Moving":Me.fix[Me.idx]===3?"Repaired":Me.fix[Me.idx]+" of 3 strikes")),mt("help",Me.demo?"Click Start repair to fix the first panel.":i?Ps?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Me.done?"All panels repaired. Take the wheel or reset.":Ps?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),mt("primary",Me.demo||i&&Me.done?"Start repair":i?"Pilot 42":Me.done?"Drive":Me.busy?"Repairing\u2026":"Repair "+Hu[n]),Ke("primary").disabled=!!(Me.busy&&!Me.demo&&!i&&!Me.done),Ke("eye").hidden=i||Me.demo,Ke("look").hidden=!e||Me.demo,Ke("exit").hidden=i||Me.done||Me.demo,Ke("reset").hidden=Me.demo,Ke("stations").hidden=Me.demo||i||Me.done,mt("look",Yr?"Look down":"Look up"),mt("eye",e?"Exterior":"Bot view"),mt("exit","Drive"),Ke("primary").classList.remove("armed","swing"),T1.forEach((r,s)=>{r.textContent=Hu[s]+"  "+(Me.fix[s]===3?"\u2713":Me.fix[s]+"/3"),r.className="panelButton "+(Me.fix[s]===3?"fixed":s===Me.idx?"active":""),r.disabled=Me.fix[s]===3}),Yu.forEach((r,s)=>{let[o,a,l]=Me.marks?.[s]||[0,0,2];r.hidden=i||Me.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Me.fix[s]===3||Me.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Me.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Me.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+Hu[s]))})}function E1(i){let e=qu?(i-qu)*.001:.016;if(qu=i,!sd){Zu||(id=e>.18?id+1:0,(id>=3||e>1.5)&&Is());let t=U_(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);Dt.update(r,t),n-=r,(Me.wrapped||Me.time<.07)&&(Yr=!1,Ds.replay())}while(n>1e-5);try{Ds.draw(Dt.sim,Dt.p,Math.min(e,.064),0)}catch(r){if(Zu)throw r;Is(),Ds.draw(Dt.sim,Dt.p,.016,0)}B_(),Ke("load").hidden=!0}requestAnimationFrame(E1)}Wu.has("pilot")||Wu.has("layout")?Dt.act("pilot"):Wu.has("crew")&&Dt.act("standby");Ke("load").querySelector("a").href=Me.pilot?"?lite=1&pilot=1"+(Bi.enabled?"&layout="+Bi.layout:""):Me.crew?"?lite=1&crew=1":"?lite=1";L_();requestAnimationFrame(E1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
