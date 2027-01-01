(()=>{function gd(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=t(a?.axes[0]),d=t(a?.axes[1]),p=t(a?.axes[2]),x=t(a?.axes[3]),y=c[14]?-1:c[15]?1:f,g=c[12]?-1:c[13]?1:d;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=y<-.65,c[18]=y>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:y,dy:g,pan:p,tilt:x,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function xd(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let g of u)g();a=null}for(let[g,h,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let _=function(){v=null,c[h]=c[b]=0,m.style.transform=""},A=function(T){if(v!==T.pointerId)return;let S=w.getBoundingClientRect(),M=S.width*.36,I=T.clientX-S.left-S.width/2,D=T.clientY-S.top-S.height/2,E=M/Math.max(M,Math.hypot(I,D));c[h]=I*E/M,c[b]=D*E/M,m.style.transform="translate("+I*E+"px,"+D*E+"px)"},w=i(g),m=w.firstElementChild,v;u.push(_),w.onpointerdown=T=>{v==null&&(T.preventDefault(),t(),v=T.pointerId,w.setPointerCapture?.(v),A(T))},w.onpointermove=A,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===v&&_()}}let d=i("road");d.onpointerdown=g=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:g.pointerId,x:g.clientX,y:g.clientY},d.setPointerCapture?.(g.pointerId))},d.onpointermove=g=>{if(a?.id!==g.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(g.clientX-a.x)*h,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(g.clientY-a.y)*h)),a.x=g.clientX,a.y=g.clientY},d.onpointerup=d.onpointercancel=d.onlostpointercapture=g=>{a?.id===g.pointerId&&(a=null)};function p(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],p();try{localStorage.setItem("dust.repair.layout",o)}catch{}},p();let x="";function y(){let g=e.pilot?e.mode:"guided";x!==g&&(f(),x=g,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",g==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=g==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:y,reset:f,enabled:l,get layout(){return o}}}var B1=["twin","heavy","rocket","twin","heavy"],sr=i=>B1[i]||"twin";var vd=i=>sr(i.model)==="rocket"?1:36;function la(i){return sr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var bl=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var O1=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function yd(i){return[i,...O1.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Vs=[16735235,40959,16759809,16716581,13511935,63642];var ss=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],bd=yd(ss),vn=12e3;var{sin:rn,cos:Gs,abs:ua,atan:e3,exp:t3,max:z1,min:cf}=Math,Fe=(i,e,t)=>z1(e,cf(i,t));function Hs(i){return i=Fe(i,0,1),i*i*(3-2*i)}var Si=i=>Hs(cf((i-3920)/260,(6110-i)/260)),qt=i=>9.64+.55*rn(i/131)+.32*rn(i/64)+Si(i)*1.2-.79*Hs(cf((i-6e3)/250,(8050-i)/240)),rs=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],Sl=new Float32Array(vn+1);function _d(i){if(!i||i===rs.length-1)return 0;let[e,t]=rs[i],[n,r]=rs[i-1],[s,o]=rs[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<rs.length;i++){let[e,t]=rs[i-1],[n,r]=rs[i],s=n-e,o=_d(i-1)*s,a=_d(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;Sl[l]=t+(r-t)*Hs(c)+c*(1-c)*(o*(1-c)-a*c)}}function vt(i){if(i<=0||i>=vn)return 0;let e=Math.floor(i);return Sl[e]+(i-e)*(Sl[e+1]-Sl[e])}var wi=i=>(vt(i+2)-vt(i-2))*.25,ui=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Ml=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],An=[];function ci(i,e,t){An.push({s:i,x:vt(i)+e,kind:t})}ci(65,-2.65,"nitro");ci(65,2.65,"shield");for(let i=0;i<ui.length;i++){let[e]=ui[i],t=i%2?1:-1,n=ui[i+1]?.[0]??vn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(ci(e+25,s,Ml[i%3]),i%4===2&&ci(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);ci(o,-a,Ml[(i+1)%3]),ci(o,a,Ml[3+[2,3,1,0,1,3][i%6]])}i+1<ui.length&&r>270&&ci(n-76,-t*(i%4===1?.25:2.8),Ml[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;An.every(t=>ua(t.s-e)>14)&&ui.every(t=>ua(t[0]-e)>22)&&ci(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(An.some(r=>ua(r.s-n)<14)||ui.some(r=>n>=r[0]-13&&n<r[0]+48))){ci(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}ci(87,-1.2,"fury");ci(245,0,"fury");var ca=An.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<ca.length;i++){let e=Math.round((ca[i]+ca[i-1])/2);if(!(ca[i]-ca[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(An.some(r=>ua(r.s-n)<18)||ui.some(r=>n>=r[0]-15&&n<r[0]+70))){ci(n,0,"fury");break}}}An.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var wl=new Float32Array(vn+1);for(let[i,e,t]of ui)for(let n=-t;n<=t;n++)wl[i+n]=e*.5*(1+Gs(n*Math.PI/t));function k1(i){let e=Math.floor(i);return(i>0&&i<vn?wl[e]+(i-e)*(wl[e+1]-wl[e]):0)+(1-Si(i))*(3.5*rn(i*.011)+1.3*rn(i*.023)+.28*rn(i*.047))+.19*rn(i*.031)}function Pe(i,e){let t=i-vt(e),n=ua(t);if(n>=240)return 0;let r=1-Si(e),s=0;if(n<84){s=k1(e)+r*(t*.019*rn(e*.026)+.067*rn(e*.095+i*.22)+.028*Gs(e*.159-i*.16));let x=Hs((n-qt(e)+1.1)/51);if(x&&(s+=x*(13+8*rn(e/48+i/26)+3*rn(i/11+e/17)+6*Gs(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*rn(.024*e-.013*i)+.15*rn(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*Gs(e*.052+i*.017),l=.058*i-.019*e+.81*rn(.018*i+.027*e),c=rn(o+.24*Gs(2*o)+.065*rn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=rn(l*.73+rn(o)*1.23),d=1.1-1.09*Math.sqrt(f*f+.018),p=1.7+(.09+.91*r)*(u*(16.8+6.5*Gs(a))+5.2*rn(a*.73)+2.3*rn(.041*i+.023*e)+d*(2.3+2.8*u));return n<84?s+Hs((n-20)/64)*(p-s):p*(1-Hs((n-120)/120))}var V1=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function G1(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||V1[i],model:n,bot:!e.name,x:s,s:r,y:Pe(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:vd({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Md(i=[],e=!1){let t=e?1:Fe(i.length,2,10),n=Array.from({length:t},(r,s)=>G1(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var{sin:uf,cos:H1,hypot:ff,abs:Sd,min:fa,max:df}=Math,yn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],hf=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function W1(i,e){let t=hf.findIndex(l=>l[0]>=e),[n,r]=hf[t-1],[s,o]=hf[t],a=Fe((.39-Sd(i))*10,0,1)*Fe(fa(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*df(0,1-Sd(e-.11)*6)}function wd(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=fa(2,r+1))}function c(u,f,d,p){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Fe(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let x=uf(i.yaw),y=H1(i.yaw),g=f.dx||0,h=f.dy||0,b=.78*u/df(1,ff(g,h)),w=Fe(i.z+b*(x*g+y*h),-1.66,1.52),m=.58-.16*Fe(fa(w+.44,1.53-w)*3,0,1),v=Fe(i.x+b*(y*g-x*h),-m,m),_=fa(1,ff(v-i.x,w-i.z)/b);i.x=v,i.z=w,i.moving=_>.03,i.notice-=u;let A=v+x*.364+y*.038,T=w-y*.364+x*.038,S=1/0;for(let[M,[I,D]]of yn.entries()){let E=ff(I-A,D-T);i.fix[M]<3&&E<S&&(S=E,i.idx=M)}return i.target=S<=.198&&i.pitch>.32?i.idx:-1,i.label=yn[i.idx][2],i.range=S,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=fa(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:df(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*_*uf(24*d)+.003*uf(d*19),p.group.position.set(v,W1(v,w)+i.bob,w),p.group.rotation.y=-i.yaw,p.group.scale.setScalar(1),p.group.visible=!0,p.update(d,i.hit,!0,_),_}return{init:o,stop:a,center:s,strike:l,walk:c}}var np=0,jf=1,ip=2;var qa=1,rp=2,Zi=3,Ri=0,bn=1,gt=2,mr=0,fs=1,Pn=2,Qf=3,eh=4,sp=5,Or=100,op=101,ap=102,lp=103,cp=104,up=200,fp=201,hp=202,dp=203,tc=204,nc=205,pp=206,mp=207,gp=208,xp=209,vp=210,yp=211,_p=212,bp=213,Mp=214,Uc=0,Fc=1,Nc=2,hs=3,Bc=4,Oc=5,zc=6,kc=7,Vc=0,Sp=1,wp=2,gr=0,Tp=1,Ap=2,Ep=3,Cp=4,Rp=5,Ip=6,Pp=7;var th=300,ys=301,_s=302,wo=303,Gc=304,Ya=306,On=1e3,Nr=1001,Wi=1002,qn=1003,Dp=1004;var Za=1005;var Yt=1006,Hc=1007;var Mn=1008,nh=1008,Pi=1009,ih=1010,rh=1011,To=1012,Wc=1013,Ji=1014,Di=1015,Ao=1016,Xc=1017,qc=1018,Eo=1020,sh=35902,oh=35899,ah=1021,lh=1022,kn=1023,co=1026,Co=1027,Yc=1028,Zc=1029,ch=1030,Jc=1031;var Kc=1033,Ja=33776,Ka=33777,$a=33778,ja=33779,$c=35840,jc=35841,Qc=35842,eu=35843,tu=36196,nu=37492,iu=37496,ru=37808,su=37809,ou=37810,au=37811,lu=37812,cu=37813,uu=37814,fu=37815,hu=37816,du=37817,pu=37818,mu=37819,gu=37820,xu=37821,vu=36492,yu=36494,_u=36495,bu=36283,Mu=36284,Su=36285,wu=36286;var Ta=2300,ic=2301,Ql=2302,Wf=2400,Xf=2401,qf=2402;var Lp=3200,Up=3201;var Tu=0,Fp=1,Li="",yt="srgb",ds="srgb-linear",Aa="linear",At="srgb";var us=7680;var Yf=519,Np=512,Bp=513,Op=514,uh=515,zp=516,kp=517,Vp=518,Gp=519,rc=35044,Pt=35048;var fh="300 es",Ci=2e3,Ea=2001;var dr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},En=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var pf=Math.PI/180,sc=180/Math.PI;function Br(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(En[i&255]+En[i>>8&255]+En[i>>16&255]+En[i>>24&255]+"-"+En[e&255]+En[e>>8&255]+"-"+En[e>>16&15|64]+En[e>>24&255]+"-"+En[t&63|128]+En[t>>8&255]+"-"+En[t>>16&255]+En[t>>24&255]+En[n&255]+En[n>>8&255]+En[n>>16&255]+En[n>>24&255]).toLowerCase()}function st(i,e,t){return Math.max(e,Math.min(t,i))}function X1(i,e){return(i%e+e)%e}function mf(i,e,t){return(1-t)*i+t*e}function Hi(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function It(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Ne=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Kt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],p=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==d||c!==p||u!==x){let g=1-a,h=l*d+c*p+u*x+f*y,b=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let v=Math.sqrt(w),_=Math.atan2(v,h*b);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v}let m=a*b;if(l=l*g+d*m,c=c*g+p*m,u=u*g+x*m,f=f*g+y*m,g===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*p-c*d,e[t+1]=l*x+u*d+c*f-a*p,e[t+2]=c*x+u*p+a*d-l*f,e[t+3]=u*x-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(st(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},X=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Td.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Td.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return gf.copy(this).projectOnVector(e),this.sub(gf)}reflect(e){return this.sub(gf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(st(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},gf=new X,Td=new Kt,nt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],x=n[8],y=r[0],g=r[3],h=r[6],b=r[1],w=r[4],m=r[7],v=r[2],_=r[5],A=r[8];return s[0]=o*y+a*b+l*v,s[3]=o*g+a*w+l*_,s[6]=o*h+a*m+l*A,s[1]=c*y+u*b+f*v,s[4]=c*g+u*w+f*_,s[7]=c*h+u*m+f*A,s[2]=d*y+p*b+x*v,s[5]=d*g+p*w+x*_,s[8]=d*h+p*m+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=t*f+n*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=d*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(xf.makeScale(e,t)),this}rotate(e){return this.premultiply(xf.makeRotation(-e)),this}translate(e,t){return this.premultiply(xf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},xf=new nt;function hh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function uo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Hp(){let i=uo("canvas");return i.style.display="block",i}var Ad={};function fo(i){i in Ad||(Ad[i]=!0,console.warn(i))}function Wp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ed=new nt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Cd=new nt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function q1(){let i={enabled:!0,workingColorSpace:ds,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===At&&(r.r=hr(r.r),r.g=hr(r.g),r.b=hr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===At&&(r.r=lo(r.r),r.g=lo(r.g),r.b=lo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===Li?Aa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return fo("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return fo("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ds]:{primaries:e,whitePoint:n,transfer:Aa,toXYZ:Ed,fromXYZ:Cd,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:yt},outputColorSpaceConfig:{drawingBufferColorSpace:yt}},[yt]:{primaries:e,whitePoint:n,transfer:At,toXYZ:Ed,fromXYZ:Cd,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:yt}}}),i}var pt=q1();function hr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function lo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ws,oc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Ws===void 0&&(Ws=uo("canvas")),Ws.width=e.width,Ws.height=e.height;let r=Ws.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Ws}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=uo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=hr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(hr(t[n]/255)*255):t[n]=hr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},Y1=0,ho=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Y1++}),this.uuid=Br(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(vf(r[o].image)):s.push(vf(r[o]))}else s=vf(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function vf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?oc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Z1=0,yf=new X,Rn=class i extends dr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Nr,r=Nr,s=Yt,o=Mn,a=kn,l=Pi,c=i.DEFAULT_ANISOTROPY,u=Li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Z1++}),this.uuid=Br(),this.name="",this.source=new ho(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Ne(0,0),this.repeat=new Ne(1,1),this.center=new Ne(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new nt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(yf).x}get height(){return this.source.getSize(yf).y}get depth(){return this.source.getSize(yf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==th)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case On:e.x=e.x-Math.floor(e.x);break;case Nr:e.x=e.x<0?0:1;break;case Wi:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case On:e.y=e.y-Math.floor(e.y);break;case Nr:e.y=e.y<0?0:1;break;case Wi:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Rn.DEFAULT_IMAGE=null;Rn.DEFAULT_MAPPING=th;Rn.DEFAULT_ANISOTROPY=1;var Tt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],y=l[2],g=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,m=(p+1)/2,v=(h+1)/2,_=(u+d)/4,A=(f+y)/4,T=(x+g)/4;return w>m&&w>v?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=_/n,s=A/n):m>v?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=_/r,s=T/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=A/s,r=T/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(f-y)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=st(this.x,e.x,t.x),this.y=st(this.y,e.y,t.y),this.z=st(this.z,e.z,t.z),this.w=st(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=st(this.x,e,t),this.y=st(this.y,e,t),this.z=st(this.z,e,t),this.w=st(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(st(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},ac=class extends dr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Yt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Tt(0,0,e,t),this.scissorTest=!1,this.viewport=new Tt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Rn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:Yt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new ho(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},hi=class extends ac{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},Ca=class extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var lc=class extends Rn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=qn,this.minFilter=qn,this.wrapR=Nr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Xi=class{constructor(e=new X(1/0,1/0,1/0),t=new X(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Ti.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Ti.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Ti.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Ti):Ti.fromBufferAttribute(s,o),Ti.applyMatrix4(e.matrixWorld),this.expandByPoint(Ti);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Al.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Al.copy(n.boundingBox)),Al.applyMatrix4(e.matrixWorld),this.union(Al)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Ti),Ti.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(ha),El.subVectors(this.max,ha),Xs.subVectors(e.a,ha),qs.subVectors(e.b,ha),Ys.subVectors(e.c,ha),Ir.subVectors(qs,Xs),Pr.subVectors(Ys,qs),os.subVectors(Xs,Ys);let t=[0,-Ir.z,Ir.y,0,-Pr.z,Pr.y,0,-os.z,os.y,Ir.z,0,-Ir.x,Pr.z,0,-Pr.x,os.z,0,-os.x,-Ir.y,Ir.x,0,-Pr.y,Pr.x,0,-os.y,os.x,0];return!_f(t,Xs,qs,Ys,El)||(t=[1,0,0,0,1,0,0,0,1],!_f(t,Xs,qs,Ys,El))?!1:(Cl.crossVectors(Ir,Pr),t=[Cl.x,Cl.y,Cl.z],_f(t,Xs,qs,Ys,El))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Ti).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Ti).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(or[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),or[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),or[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),or[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),or[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),or[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),or[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),or[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(or),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},or=[new X,new X,new X,new X,new X,new X,new X,new X],Ti=new X,Al=new Xi,Xs=new X,qs=new X,Ys=new X,Ir=new X,Pr=new X,os=new X,ha=new X,El=new X,Cl=new X,as=new X;function _f(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){as.fromArray(i,s);let a=r.x*Math.abs(as.x)+r.y*Math.abs(as.y)+r.z*Math.abs(as.z),l=e.dot(as),c=t.dot(as),u=n.dot(as);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var J1=new Xi,da=new X,bf=new X,qi=class{constructor(e=new X,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):J1.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;da.subVectors(e,this.center);let t=da.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(da,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(bf.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(da.copy(e.center).add(bf)),this.expandByPoint(da.copy(e.center).sub(bf))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},ar=new X,Mf=new X,Rl=new X,Dr=new X,Sf=new X,Il=new X,wf=new X,po=class{constructor(e=new X,t=new X(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,ar)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=ar.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(ar.copy(this.origin).addScaledVector(this.direction,t),ar.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Mf.copy(e).add(t).multiplyScalar(.5),Rl.copy(t).sub(e).normalize(),Dr.copy(this.origin).sub(Mf);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Rl),a=Dr.dot(this.direction),l=-Dr.dot(Rl),c=Dr.lengthSq(),u=Math.abs(1-o*o),f,d,p,x;if(u>0)if(f=o*l-a,d=o*a-l,x=s*u,f>=0)if(d>=-x)if(d<=x){let y=1/u;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Mf).addScaledVector(Rl,d),p}intersectSphere(e,t){ar.subVectors(e.center,this.origin);let n=ar.dot(this.direction),r=ar.dot(ar)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,ar)!==null}intersectTriangle(e,t,n,r,s){Sf.subVectors(t,e),Il.subVectors(n,e),wf.crossVectors(Sf,Il);let o=this.direction.dot(wf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Dr.subVectors(this.origin,e);let l=a*this.direction.dot(Il.crossVectors(Dr,Il));if(l<0)return null;let c=a*this.direction.dot(Sf.cross(Dr));if(c<0||l+c>o)return null;let u=-a*Dr.dot(wf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},lt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,g)}set(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=x,h[11]=y,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/Zs.setFromMatrixColumn(e,0).length(),s=1/Zs.setFromMatrixColumn(e,1).length(),o=1/Zs.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,x=c*u,y=c*f;t[0]=d+y*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,x=c*u,y=c*f;t[0]=d-y*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-d*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+x,t[10]=d-y*f}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+y,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(K1,e,$1)}lookAt(e,t,n){let r=this.elements;return jn.subVectors(e,t),jn.lengthSq()===0&&(jn.z=1),jn.normalize(),Lr.crossVectors(n,jn),Lr.lengthSq()===0&&(Math.abs(n.z)===1?jn.x+=1e-4:jn.z+=1e-4,jn.normalize(),Lr.crossVectors(n,jn)),Lr.normalize(),Pl.crossVectors(jn,Lr),r[0]=Lr.x,r[4]=Pl.x,r[8]=jn.x,r[1]=Lr.y,r[5]=Pl.y,r[9]=jn.y,r[2]=Lr.z,r[6]=Pl.z,r[10]=jn.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],x=n[2],y=n[6],g=n[10],h=n[14],b=n[3],w=n[7],m=n[11],v=n[15],_=r[0],A=r[4],T=r[8],S=r[12],M=r[1],I=r[5],D=r[9],E=r[13],R=r[2],B=r[6],z=r[10],J=r[14],j=r[3],ye=r[7],$=r[11],pe=r[15];return s[0]=o*_+a*M+l*R+c*j,s[4]=o*A+a*I+l*B+c*ye,s[8]=o*T+a*D+l*z+c*$,s[12]=o*S+a*E+l*J+c*pe,s[1]=u*_+f*M+d*R+p*j,s[5]=u*A+f*I+d*B+p*ye,s[9]=u*T+f*D+d*z+p*$,s[13]=u*S+f*E+d*J+p*pe,s[2]=x*_+y*M+g*R+h*j,s[6]=x*A+y*I+g*B+h*ye,s[10]=x*T+y*D+g*z+h*$,s[14]=x*S+y*E+g*J+h*pe,s[3]=b*_+w*M+m*R+v*j,s[7]=b*A+w*I+m*B+v*ye,s[11]=b*T+w*D+m*z+v*$,s[15]=b*S+w*E+m*J+v*pe,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],x=e[3],y=e[7],g=e[11],h=e[15];return x*(+s*l*f-r*c*f-s*a*d+n*c*d+r*a*p-n*l*p)+y*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+g*(+t*c*f-t*a*p-s*o*f+n*o*p+s*a*u-n*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],x=e[12],y=e[13],g=e[14],h=e[15],b=f*g*c-y*d*c+y*l*p-a*g*p-f*l*h+a*d*h,w=x*d*c-u*g*c-x*l*p+o*g*p+u*l*h-o*d*h,m=u*y*c-x*f*c+x*a*p-o*y*p-u*a*h+o*f*h,v=x*f*l-u*y*l-x*a*d+o*y*d+u*a*g-o*f*g,_=t*b+n*w+r*m+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=b*A,e[1]=(y*d*s-f*g*s-y*r*p+n*g*p+f*r*h-n*d*h)*A,e[2]=(a*g*s-y*l*s+y*r*c-n*g*c-a*r*h+n*l*h)*A,e[3]=(f*l*s-a*d*s-f*r*c+n*d*c+a*r*p-n*l*p)*A,e[4]=w*A,e[5]=(u*g*s-x*d*s+x*r*p-t*g*p-u*r*h+t*d*h)*A,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*h-t*l*h)*A,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*A,e[8]=m*A,e[9]=(x*f*s-u*y*s-x*n*p+t*y*p+u*n*h-t*f*h)*A,e[10]=(o*y*s-x*a*s+x*n*c-t*y*c-o*n*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*p-t*a*p)*A,e[12]=v*A,e[13]=(u*y*r-x*f*r+x*n*d-t*y*d-u*n*g+t*f*g)*A,e[14]=(x*a*r-o*y*r-x*n*l+t*y*l+o*n*g-t*a*g)*A,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,x=s*f,y=o*u,g=o*f,h=a*f,b=l*c,w=l*u,m=l*f,v=n.x,_=n.y,A=n.z;return r[0]=(1-(y+h))*v,r[1]=(p+m)*v,r[2]=(x-w)*v,r[3]=0,r[4]=(p-m)*_,r[5]=(1-(d+h))*_,r[6]=(g+b)*_,r[7]=0,r[8]=(x+w)*A,r[9]=(g-b)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=Zs.set(r[0],r[1],r[2]).length(),o=Zs.set(r[4],r[5],r[6]).length(),a=Zs.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Ai.copy(this);let c=1/s,u=1/o,f=1/a;return Ai.elements[0]*=c,Ai.elements[1]*=c,Ai.elements[2]*=c,Ai.elements[4]*=u,Ai.elements[5]*=u,Ai.elements[6]*=u,Ai.elements[8]*=f,Ai.elements[9]*=f,Ai.elements[10]*=f,t.setFromRotationMatrix(Ai),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Ci,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),x,y;if(l)x=s/(o-s),y=o*s/(o-s);else if(a===Ci)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Ea)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Ci,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),x,y;if(l)x=1/(o-s),y=o/(o-s);else if(a===Ci)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===Ea)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},Zs=new X,Ai=new lt,K1=new X(0,0,0),$1=new X(1,1,1),Lr=new X,Pl=new X,jn=new X,Rd=new lt,Id=new Kt,In=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(st(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-st(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(st(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-st(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(st(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-st(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Rd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Rd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Id.setFromEuler(this),this.setFromQuaternion(Id,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};In.DEFAULT_ORDER="XYZ";var Ra=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},j1=0,Pd=new X,Js=new Kt,lr=new lt,Dl=new X,pa=new X,Q1=new X,em=new Kt,Dd=new X(1,0,0),Ld=new X(0,1,0),Ud=new X(0,0,1),Fd={type:"added"},tm={type:"removed"},Ks={type:"childadded",child:null},Tf={type:"childremoved",child:null},Et=class i extends dr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:j1++}),this.uuid=Br(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new X,t=new In,n=new Kt,r=new X(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new lt},normalMatrix:{value:new nt}}),this.matrix=new lt,this.matrixWorld=new lt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ra,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.multiply(Js),this}rotateOnWorldAxis(e,t){return Js.setFromAxisAngle(e,t),this.quaternion.premultiply(Js),this}rotateX(e){return this.rotateOnAxis(Dd,e)}rotateY(e){return this.rotateOnAxis(Ld,e)}rotateZ(e){return this.rotateOnAxis(Ud,e)}translateOnAxis(e,t){return Pd.copy(e).applyQuaternion(this.quaternion),this.position.add(Pd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Dd,e)}translateY(e){return this.translateOnAxis(Ld,e)}translateZ(e){return this.translateOnAxis(Ud,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(lr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Dl.copy(e):Dl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),pa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?lr.lookAt(pa,Dl,this.up):lr.lookAt(Dl,pa,this.up),this.quaternion.setFromRotationMatrix(lr),r&&(lr.extractRotation(r.matrixWorld),Js.setFromRotationMatrix(lr),this.quaternion.premultiply(Js.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Fd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(tm),Tf.child=e,this.dispatchEvent(Tf),Tf.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),lr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),lr.multiply(e.parent.matrixWorld)),e.applyMatrix4(lr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Fd),Ks.child=e,this.dispatchEvent(Ks),Ks.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,e,Q1),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(pa,em,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Et.DEFAULT_UP=new X(0,1,0);Et.DEFAULT_MATRIX_AUTO_UPDATE=!0;Et.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ei=new X,cr=new X,Af=new X,ur=new X,$s=new X,js=new X,Nd=new X,Ef=new X,Cf=new X,Rf=new X,If=new Tt,Pf=new Tt,Df=new Tt,fr=class i{constructor(e=new X,t=new X,n=new X){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ei.subVectors(e,t),r.cross(Ei);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ei.subVectors(r,t),cr.subVectors(n,t),Af.subVectors(e,t);let o=Ei.dot(Ei),a=Ei.dot(cr),l=Ei.dot(Af),c=cr.dot(cr),u=cr.dot(Af),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,ur)===null?!1:ur.x>=0&&ur.y>=0&&ur.x+ur.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,ur)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,ur.x),l.addScaledVector(o,ur.y),l.addScaledVector(a,ur.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return If.setScalar(0),Pf.setScalar(0),Df.setScalar(0),If.fromBufferAttribute(e,t),Pf.fromBufferAttribute(e,n),Df.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(If,s.x),o.addScaledVector(Pf,s.y),o.addScaledVector(Df,s.z),o}static isFrontFacing(e,t,n,r){return Ei.subVectors(n,t),cr.subVectors(e,t),Ei.cross(cr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ei.subVectors(this.c,this.b),cr.subVectors(this.a,this.b),Ei.cross(cr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;$s.subVectors(r,n),js.subVectors(s,n),Ef.subVectors(e,n);let l=$s.dot(Ef),c=js.dot(Ef);if(l<=0&&c<=0)return t.copy(n);Cf.subVectors(e,r);let u=$s.dot(Cf),f=js.dot(Cf);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector($s,o);Rf.subVectors(e,s);let p=$s.dot(Rf),x=js.dot(Rf);if(x>=0&&p<=x)return t.copy(s);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(js,a);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return Nd.subVectors(s,r),a=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(Nd,a);let h=1/(g+y+d);return o=y*h,a=d*h,t.copy(n).addScaledVector($s,o).addScaledVector(js,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},Xp={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Ur={h:0,s:0,l:0},Ll={h:0,s:0,l:0};function Lf(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var Ge=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=yt){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,pt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=pt.workingColorSpace){return this.r=e,this.g=t,this.b=n,pt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=pt.workingColorSpace){if(e=X1(e,1),t=st(t,0,1),n=st(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Lf(o,s,e+1/3),this.g=Lf(o,s,e),this.b=Lf(o,s,e-1/3)}return pt.colorSpaceToWorking(this,r),this}setStyle(e,t=yt){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=yt){let n=Xp[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=hr(e.r),this.g=hr(e.g),this.b=hr(e.b),this}copyLinearToSRGB(e){return this.r=lo(e.r),this.g=lo(e.g),this.b=lo(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=yt){return pt.workingToColorSpace(Cn.copy(this),e),Math.round(st(Cn.r*255,0,255))*65536+Math.round(st(Cn.g*255,0,255))*256+Math.round(st(Cn.b*255,0,255))}getHexString(e=yt){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=pt.workingColorSpace){pt.workingToColorSpace(Cn.copy(this),t);let n=Cn.r,r=Cn.g,s=Cn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=pt.workingColorSpace){return pt.workingToColorSpace(Cn.copy(this),t),e.r=Cn.r,e.g=Cn.g,e.b=Cn.b,e}getStyle(e=yt){pt.workingToColorSpace(Cn.copy(this),e);let t=Cn.r,n=Cn.g,r=Cn.b;return e!==yt?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(Ur),this.setHSL(Ur.h+e,Ur.s+t,Ur.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(Ur),e.getHSL(Ll);let n=mf(Ur.h,Ll.h,t),r=mf(Ur.s,Ll.s,t),s=mf(Ur.l,Ll.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Cn=new Ge;Ge.NAMES=Xp;var nm=0,di=class extends dr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:nm++}),this.uuid=Br(),this.name="",this.type="Material",this.blending=fs,this.side=Ri,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=tc,this.blendDst=nc,this.blendEquation=Or,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ge(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Yf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=us,this.stencilZFail=us,this.stencilZPass=us,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==fs&&(n.blending=this.blending),this.side!==Ri&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==tc&&(n.blendSrc=this.blendSrc),this.blendDst!==nc&&(n.blendDst=this.blendDst),this.blendEquation!==Or&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Yf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==us&&(n.stencilFail=this.stencilFail),this.stencilZFail!==us&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==us&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bt=class extends di{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var en=new X,Ul=new Ne,im=0,tt=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:im++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=rc,this.updateRanges=[],this.gpuType=Di,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ul.fromBufferAttribute(this,t),Ul.applyMatrix3(e),this.setXY(t,Ul.x,Ul.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix3(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyMatrix4(e),this.setXYZ(t,en.x,en.y,en.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.applyNormalMatrix(e),this.setXYZ(t,en.x,en.y,en.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)en.fromBufferAttribute(this,t),en.transformDirection(e),this.setXYZ(t,en.x,en.y,en.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Hi(t,this.array)),t}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Hi(t,this.array)),t}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Hi(t,this.array)),t}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Hi(t,this.array)),t}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==rc&&(e.usage=this.usage),e}};var Ia=class extends tt{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Pa=class extends tt{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var Ze=class extends tt{constructor(e,t,n){super(new Float32Array(e),t,n)}},rm=0,fi=new lt,Uf=new Et,Qs=new X,Qn=new Xi,ma=new Xi,cn=new X,Qe=class i extends dr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Br(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(hh(e)?Pa:Ia)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new nt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return fi.makeRotationFromQuaternion(e),this.applyMatrix4(fi),this}rotateX(e){return fi.makeRotationX(e),this.applyMatrix4(fi),this}rotateY(e){return fi.makeRotationY(e),this.applyMatrix4(fi),this}rotateZ(e){return fi.makeRotationZ(e),this.applyMatrix4(fi),this}translate(e,t,n){return fi.makeTranslation(e,t,n),this.applyMatrix4(fi),this}scale(e,t,n){return fi.makeScale(e,t,n),this.applyMatrix4(fi),this}lookAt(e){return Uf.lookAt(e),Uf.updateMatrix(),this.applyMatrix4(Uf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Qs).negate(),this.translate(Qs.x,Qs.y,Qs.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new Ze(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Xi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new X(-1/0,-1/0,-1/0),new X(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];Qn.setFromBufferAttribute(s),this.morphTargetsRelative?(cn.addVectors(this.boundingBox.min,Qn.min),this.boundingBox.expandByPoint(cn),cn.addVectors(this.boundingBox.max,Qn.max),this.boundingBox.expandByPoint(cn)):(this.boundingBox.expandByPoint(Qn.min),this.boundingBox.expandByPoint(Qn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qi);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new X,1/0);return}if(e){let n=this.boundingSphere.center;if(Qn.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];ma.setFromBufferAttribute(a),this.morphTargetsRelative?(cn.addVectors(Qn.min,ma.min),Qn.expandByPoint(cn),cn.addVectors(Qn.max,ma.max),Qn.expandByPoint(cn)):(Qn.expandByPoint(ma.min),Qn.expandByPoint(ma.max))}Qn.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)cn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(cn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)cn.fromBufferAttribute(a,c),l&&(Qs.fromBufferAttribute(e,c),cn.add(Qs)),r=Math.max(r,n.distanceToSquared(cn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new tt(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new X,l[T]=new X;let c=new X,u=new X,f=new X,d=new Ne,p=new Ne,x=new Ne,y=new X,g=new X;function h(T,S,M){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),p.sub(d),x.sub(d);let I=1/(p.x*x.y-x.x*p.y);isFinite(I)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(I),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(I),a[T].add(y),a[S].add(y),a[M].add(y),l[T].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,S=b.length;T<S;++T){let M=b[T],I=M.start,D=M.count;for(let E=I,R=I+D;E<R;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new X,m=new X,v=new X,_=new X;function A(T){v.fromBufferAttribute(r,T),_.copy(v);let S=a[T];w.copy(S),w.sub(v.multiplyScalar(v.dot(S))).normalize(),m.crossVectors(_,S);let I=m.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,I)}for(let T=0,S=b.length;T<S;++T){let M=b[T],I=M.start,D=M.count;for(let E=I,R=I+D;E<R;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new tt(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new X,s=new X,o=new X,a=new X,l=new X,c=new X,u=new X,f=new X;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)cn.fromBufferAttribute(e,t),cn.normalize(),e.setXYZ(t,cn.x,cn.y,cn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let h=0;h<u;h++)d[x++]=c[p++]}return new tt(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Bd=new lt,ls=new po,Fl=new qi,Od=new X,Nl=new X,Bl=new X,Ol=new X,Ff=new X,zl=new X,zd=new X,kl=new X,et=class extends Et{constructor(e=new Qe,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){zl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(Ff.fromBufferAttribute(f,e),o?zl.addScaledVector(Ff,u):zl.addScaledVector(Ff.sub(t),u))}t.add(zl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Fl.copy(n.boundingSphere),Fl.applyMatrix4(s),ls.copy(e.ray).recast(e.near),!(Fl.containsPoint(ls.origin)===!1&&(ls.intersectSphere(Fl,Od)===null||ls.origin.distanceToSquared(Od)>(e.far-e.near)**2))&&(Bd.copy(s).invert(),ls.copy(e.ray).applyMatrix4(Bd),!(n.boundingBox!==null&&ls.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,ls)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let g=d[x],h=o[g.materialIndex],b=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let m=b,v=w;m<v;m+=3){let _=a.getX(m),A=a.getX(m+1),T=a.getX(m+2);r=Vl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=x,h=y;g<h;g+=3){let b=a.getX(g),w=a.getX(g+1),m=a.getX(g+2);r=Vl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let g=d[x],h=o[g.materialIndex],b=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let m=b,v=w;m<v;m+=3){let _=m,A=m+1,T=m+2;r=Vl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,h=y;g<h;g+=3){let b=g,w=g+1,m=g+2;r=Vl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function sm(i,e,t,n,r,s,o,a){let l;if(e.side===bn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ri,a),l===null)return null;kl.copy(a),kl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(kl);return c<t.near||c>t.far?null:{distance:c,point:kl.clone(),object:i}}function Vl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,Nl),i.getVertexPosition(l,Bl),i.getVertexPosition(c,Ol);let u=sm(i,e,t,n,Nl,Bl,Ol,zd);if(u){let f=new X;fr.getBarycoord(zd,Nl,Bl,Ol,f),r&&(u.uv=fr.getInterpolatedAttribute(r,a,l,c,f,new Ne)),s&&(u.uv1=fr.getInterpolatedAttribute(s,a,l,c,f,new Ne)),o&&(u.normal=fr.getInterpolatedAttribute(o,a,l,c,f,new X),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new X,materialIndex:0};fr.getNormal(Nl,Bl,Ol,d.normal),u.face=d,u.barycoord=f}return u}var un=class i extends Qe{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new Ze(c,3)),this.setAttribute("normal",new Ze(u,3)),this.setAttribute("uv",new Ze(f,2));function x(y,g,h,b,w,m,v,_,A,T,S){let M=m/A,I=v/T,D=m/2,E=v/2,R=_/2,B=A+1,z=T+1,J=0,j=0,ye=new X;for(let $=0;$<z;$++){let pe=$*I-E;for(let re=0;re<B;re++){let Q=re*M-D;ye[y]=Q*b,ye[g]=pe*w,ye[h]=R,c.push(ye.x,ye.y,ye.z),ye[y]=0,ye[g]=0,ye[h]=_>0?1:-1,u.push(ye.x,ye.y,ye.z),f.push(re/A),f.push(1-$/T),J+=1}}for(let $=0;$<T;$++)for(let pe=0;pe<A;pe++){let re=d+pe+B*$,Q=d+pe+B*($+1),_e=d+(pe+1)+B*($+1),ce=d+(pe+1)+B*$;l.push(re,Q,ce),l.push(Q,_e,ce),j+=6}a.addGroup(p,j,S),p+=j,d+=J}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function bs(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function Dn(i){let e={};for(let t=0;t<i.length;t++){let n=bs(i[t]);for(let r in n)e[r]=n[r]}return e}function om(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function dh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:pt.workingColorSpace}var qp={clone:bs,merge:Dn},am=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,lm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends di{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=am,this.fragmentShader=lm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=bs(e.uniforms),this.uniformsGroups=om(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Da=class extends Et{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new lt,this.projectionMatrix=new lt,this.projectionMatrixInverse=new lt,this.coordinateSystem=Ci,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Fr=new X,kd=new Ne,Vd=new Ne,_n=class extends Da{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=sc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(pf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return sc*2*Math.atan(Math.tan(pf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Fr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z),Fr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Fr.x,Fr.y).multiplyScalar(-e/Fr.z)}getViewSize(e,t){return this.getViewBounds(e,kd,Vd),t.subVectors(Vd,kd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(pf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},eo=-90,to=1,cc=class extends Et{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new _n(eo,to,e,t);r.layers=this.layers,this.add(r);let s=new _n(eo,to,e,t);s.layers=this.layers,this.add(s);let o=new _n(eo,to,e,t);o.layers=this.layers,this.add(o);let a=new _n(eo,to,e,t);a.layers=this.layers,this.add(a);let l=new _n(eo,to,e,t);l.layers=this.layers,this.add(l);let c=new _n(eo,to,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Ci)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Ea)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},La=class extends Rn{constructor(e=[],t=ys,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},uc=class extends hi{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new La(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new un(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:bs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:bn,blending:mr});s.uniforms.tEquirect.value=t;let o=new et(r,s),a=t.minFilter;return t.minFilter===Mn&&(t.minFilter=Yt),new cc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},_t=class extends Et{constructor(){super(),this.isGroup=!0,this.type="Group"}},cm={type:"move"},mo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new X,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new X),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new X,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new X),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),h=this._getHandJoint(c,y);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(cm)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},Ua=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new Ge(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var go=class extends Et{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new In,this.environmentIntensity=1,this.environmentRotation=new In,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},Fa=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=rc,this.updateRanges=[],this.version=0,this.uuid=Br()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Br()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Br()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Bn=new X,xo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyMatrix4(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.applyNormalMatrix(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Bn.fromBufferAttribute(this,t),Bn.transformDirection(e),this.setXYZ(t,Bn.x,Bn.y,Bn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Hi(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=It(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=It(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Hi(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Hi(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Hi(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Hi(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=It(t,this.array),n=It(n,this.array),r=It(r,this.array),s=It(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new tt(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},vo=class extends di{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},no,ga=new X,io=new X,ro=new X,so=new Ne,xa=new Ne,Yp=new lt,Gl=new X,va=new X,Hl=new X,Gd=new Ne,Nf=new Ne,Hd=new Ne,Na=class extends Et{constructor(e=new vo){if(super(),this.isSprite=!0,this.type="Sprite",no===void 0){no=new Qe;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new Fa(t,5);no.setIndex([0,1,2,0,2,3]),no.setAttribute("position",new xo(n,3,0,!1)),no.setAttribute("uv",new xo(n,2,3,!1))}this.geometry=no,this.material=e,this.center=new Ne(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),io.setFromMatrixScale(this.matrixWorld),Yp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),ro.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&io.multiplyScalar(-ro.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Wl(Gl.set(-.5,-.5,0),ro,o,io,r,s),Wl(va.set(.5,-.5,0),ro,o,io,r,s),Wl(Hl.set(.5,.5,0),ro,o,io,r,s),Gd.set(0,0),Nf.set(1,0),Hd.set(1,1);let a=e.ray.intersectTriangle(Gl,va,Hl,!1,ga);if(a===null&&(Wl(va.set(-.5,.5,0),ro,o,io,r,s),Nf.set(0,1),a=e.ray.intersectTriangle(Gl,Hl,va,!1,ga),a===null))return;let l=e.ray.origin.distanceTo(ga);l<e.near||l>e.far||t.push({distance:l,point:ga.clone(),uv:fr.getInterpolation(ga,Gl,va,Hl,Gd,Nf,Hd,new Ne),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Wl(i,e,t,n,r,s){so.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(xa.x=s*so.x-r*so.y,xa.y=r*so.x+s*so.y):xa.copy(so),i.copy(e),i.x+=xa.x,i.y+=xa.y,i.applyMatrix4(Yp)}var zn=class extends Rn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=qn,u=qn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class extends tt{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},oo=new lt,Wd=new lt,Xl=[],Xd=new Xi,um=new lt,ya=new et,_a=new qi,hn=class extends et{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,um)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new Xi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),Xd.copy(e.boundingBox).applyMatrix4(oo),this.boundingBox.union(Xd)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new qi),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,oo),_a.copy(e.boundingSphere).applyMatrix4(oo),this.boundingSphere.union(_a)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(ya.geometry=this.geometry,ya.material=this.material,ya.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),_a.copy(this.boundingSphere),_a.applyMatrix4(n),e.ray.intersectsSphere(_a)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,oo),Wd.multiplyMatrices(n,oo),ya.matrixWorld=Wd,ya.raycast(e,Xl);for(let o=0,a=Xl.length;o<a;o++){let l=Xl[o];l.instanceId=s,l.object=this,t.push(l)}Xl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new zn(new Float32Array(r*this.count),r,this.count,Yc,Di));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Bf=new X,fm=new X,hm=new nt,Gi=class{constructor(e=new X(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Bf.subVectors(n,t).cross(fm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Bf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||hm.getNormalMatrix(e),r=this.coplanarPoint(Bf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},cs=new qi,dm=new Ne(.5,.5),ql=new X,yo=class{constructor(e=new Gi,t=new Gi,n=new Gi,r=new Gi,s=new Gi,o=new Gi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Ci,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],p=s[7],x=s[8],y=s[9],g=s[10],h=s[11],b=s[12],w=s[13],m=s[14],v=s[15];if(r[0].setComponents(c-o,p-u,h-x,v-b).normalize(),r[1].setComponents(c+o,p+u,h+x,v+b).normalize(),r[2].setComponents(c+a,p+f,h+y,v+w).normalize(),r[3].setComponents(c-a,p-f,h-y,v-w).normalize(),n)r[4].setComponents(l,d,g,m).normalize(),r[5].setComponents(c-l,p-d,h-g,v-m).normalize();else if(r[4].setComponents(c-l,p-d,h-g,v-m).normalize(),t===Ci)r[5].setComponents(c+l,p+d,h+g,v+m).normalize();else if(t===Ea)r[5].setComponents(l,d,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),cs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),cs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(cs)}intersectsSprite(e){cs.center.set(0,0,0);let t=dm.distanceTo(e.center);return cs.radius=.7071067811865476+t,cs.applyMatrix4(e.matrixWorld),this.intersectsSphere(cs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(ql.x=r.normal.x>0?e.max.x:e.min.x,ql.y=r.normal.y>0?e.max.y:e.min.y,ql.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(ql)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var _o=class extends di{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new Ge(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},fc=new X,hc=new X,qd=new lt,ba=new po,Yl=new qi,Of=new X,Yd=new X,dc=class extends Et{constructor(e=new Qe,t=new _o){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)fc.fromBufferAttribute(t,r-1),hc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=fc.distanceTo(hc);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Yl.copy(n.boundingSphere),Yl.applyMatrix4(r),Yl.radius+=s,e.ray.intersectsSphere(Yl)===!1)return;qd.copy(r).invert(),ba.copy(e.ray).applyMatrix4(qd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=p,g=x-1;y<g;y+=c){let h=u.getX(y),b=u.getX(y+1),w=Zl(this,e,ba,l,h,b,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(x-1),g=u.getX(p),h=Zl(this,e,ba,l,y,g,x-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let y=p,g=x-1;y<g;y+=c){let h=Zl(this,e,ba,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=Zl(this,e,ba,l,x-1,p,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(fc.fromBufferAttribute(a,r),hc.fromBufferAttribute(a,s),t.distanceSqToSegment(fc,hc,Of,Yd)>n)return;Of.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Of);if(!(c<e.near||c>e.far))return{distance:c,point:Yd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Zd=new X,Jd=new X,Ba=class extends dc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)Zd.fromBufferAttribute(t,r),Jd.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Zd.distanceTo(Jd);e.setAttribute("lineDistance",new Ze(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var bo=class extends di{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new Ge(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},Kd=new lt,Zf=new po,Jl=new qi,Kl=new X,pr=class extends Et{constructor(e=new Qe,t=new bo){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Jl.copy(n.boundingSphere),Jl.applyMatrix4(r),Jl.radius+=s,e.ray.intersectsSphere(Jl)===!1)return;Kd.copy(r).invert(),Zf.copy(e.ray).applyMatrix4(Kd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,y=p;x<y;x++){let g=c.getX(x);Kl.fromBufferAttribute(f,g),$d(Kl,g,l,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,y=p;x<y;x++)Kl.fromBufferAttribute(f,x),$d(Kl,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function $d(i,e,t,n,r,s,o){let a=Zf.distanceSqToPoint(i);if(a<t){let l=new X;Zf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var dn=class extends Rn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ps=class extends Rn{constructor(e,t,n=Ji,r,s,o,a=qn,l=qn,c,u=co,f=1){if(u!==co&&u!==Co)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new ho(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Oa=class extends Rn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Yi=class i extends Qe{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],p=[],x=0,y=[],g=n/2,h=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(p,2));function b(){let m=new X,v=new X,_=0,A=(t-e)/n;for(let T=0;T<=s;T++){let S=[],M=T/s,I=M*(t-e)+e;for(let D=0;D<=r;D++){let E=D/r,R=E*l+a,B=Math.sin(R),z=Math.cos(R);v.x=I*B,v.y=-M*n+g,v.z=I*z,f.push(v.x,v.y,v.z),m.set(B,A,z).normalize(),d.push(m.x,m.y,m.z),p.push(E,1-M),S.push(x++)}y.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let M=y[S][T],I=y[S+1][T],D=y[S+1][T+1],E=y[S][T+1];(e>0||S!==0)&&(u.push(M,I,E),_+=3),(t>0||S!==s-1)&&(u.push(I,D,E),_+=3)}c.addGroup(h,_,0),h+=_}function w(m){let v=x,_=new Ne,A=new X,T=0,S=m===!0?e:t,M=m===!0?1:-1;for(let D=1;D<=r;D++)f.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),x++;let I=x;for(let D=0;D<=r;D++){let R=D/r*l+a,B=Math.cos(R),z=Math.sin(R);A.x=S*z,A.y=g*M,A.z=S*B,f.push(A.x,A.y,A.z),d.push(0,M,0),_.x=B*.5+.5,_.y=z*.5*M+.5,p.push(_.x,_.y),x++}for(let D=0;D<r;D++){let E=v+D,R=I+D;m===!0?u.push(R,R+1,E):u.push(R+1,R,E),T+=3}c.addGroup(h,T,m===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var pi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new Ne:new X);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new X,r=[],s=[],o=[],a=new X,l=new lt;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new X)}s[0]=new X,o[0]=new X;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(st(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(st(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},za=class extends pi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new Ne){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},pc=class extends za{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function ph(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var $l=new X,zf=new ph,kf=new ph,Vf=new ph,ei=class extends pi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new X){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:($l.subVectors(r[0],r[1]).add(r[0]),c=$l);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:($l.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=$l),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),zf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,y,g),kf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,y,g),Vf.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,y,g)}else this.curveType==="catmullrom"&&(zf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),kf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),Vf.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(zf.calc(l),kf.calc(l),Vf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new X().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function jd(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function pm(i,e){let t=1-i;return t*t*e}function mm(i,e){return 2*(1-i)*i*e}function gm(i,e){return i*i*e}function Sa(i,e,t,n){return pm(i,e)+mm(i,t)+gm(i,n)}function xm(i,e){let t=1-i;return t*t*t*e}function vm(i,e){let t=1-i;return 3*t*t*i*e}function ym(i,e){return 3*(1-i)*i*i*e}function _m(i,e){return i*i*i*e}function wa(i,e,t,n,r){return xm(i,e)+vm(i,t)+ym(i,n)+_m(i,r)}var mc=class extends pi{constructor(e=new Ne,t=new Ne,n=new Ne,r=new Ne){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(wa(e,r.x,s.x,o.x,a.x),wa(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},gc=class extends pi{constructor(e=new X,t=new X,n=new X,r=new X){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(wa(e,r.x,s.x,o.x,a.x),wa(e,r.y,s.y,o.y,a.y),wa(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},xc=class extends pi{constructor(e=new Ne,t=new Ne){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new Ne){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new Ne){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},vc=class extends pi{constructor(e=new X,t=new X){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new X){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new X){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},yc=class extends pi{constructor(e=new Ne,t=new Ne,n=new Ne){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new Ne){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Sa(e,r.x,s.x,o.x),Sa(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},ka=class extends pi{constructor(e=new X,t=new X,n=new X){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new X){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Sa(e,r.x,s.x,o.x),Sa(e,r.y,s.y,o.y),Sa(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},_c=class extends pi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new Ne){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(jd(a,l.x,c.x,u.x,f.x),jd(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new Ne().fromArray(r))}return this}},bm=Object.freeze({__proto__:null,ArcCurve:pc,CatmullRomCurve3:ei,CubicBezierCurve:mc,CubicBezierCurve3:gc,EllipseCurve:za,LineCurve:xc,LineCurve3:vc,QuadraticBezierCurve:yc,QuadraticBezierCurve3:ka,SplineCurve:_c});var Ii=class i extends Qe{constructor(e=[new Ne(0,-.5),new Ne(.5,0),new Ne(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=st(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new X,d=new Ne,p=new X,x=new X,y=new X,g=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-g,p.z=h*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-g,p.z=h*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let b=0;b<=t;b++){let w=n+b*u*r,m=Math.sin(w),v=Math.cos(w);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*m,f.y=e[_].y,f.z=e[_].x*v,o.push(f.x,f.y,f.z),d.x=b/t,d.y=_/(e.length-1),a.push(d.x,d.y);let A=l[3*_+0]*m,T=l[3*_+1],S=l[3*_+0]*v;c.push(A,T,S)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let m=w+b*e.length,v=m,_=m+e.length,A=m+e.length+1,T=m+1;s.push(v,_,T),s.push(A,T,_)}this.setIndex(s),this.setAttribute("position",new Ze(o,3)),this.setAttribute("uv",new Ze(a,2)),this.setAttribute("normal",new Ze(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var kt=class i extends Qe{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,p=[],x=[],y=[],g=[];for(let h=0;h<u;h++){let b=h*d-o;for(let w=0;w<c;w++){let m=w*f-s;x.push(m,-b,0),y.push(0,0,1),g.push(w/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let w=b+c*h,m=b+c*(h+1),v=b+1+c*(h+1),_=b+1+c*h;p.push(w,m,_),p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},Va=class i extends Qe{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,d=(t-e)/r,p=new X,x=new Ne;for(let y=0;y<=r;y++){for(let g=0;g<=n;g++){let h=s+g/n*o;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=d}for(let y=0;y<r;y++){let g=y*(n+1);for(let h=0;h<n;h++){let b=h+g,w=b,m=b+n+1,v=b+n+2,_=b+1;a.push(w,m,_),a.push(m,v,_)}}this.setIndex(a),this.setAttribute("position",new Ze(l,3)),this.setAttribute("normal",new Ze(c,3)),this.setAttribute("uv",new Ze(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var tn=class i extends Qe{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new X,d=new X,p=[],x=[],y=[],g=[];for(let h=0;h<=n;h++){let b=[],w=h/n,m=0;h===0&&o===0?m=.5/t:h===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let _=v/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+_*s)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(_+m,1-w),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let w=u[h][b+1],m=u[h][b],v=u[h+1][b],_=u[h+1][b+1];(h!==0||o>0)&&p.push(w,m,_),(h!==n-1||l<Math.PI)&&p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new Ze(x,3)),this.setAttribute("normal",new Ze(y,3)),this.setAttribute("uv",new Ze(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var St=class i extends Qe{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new X,f=new X,d=new X;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){let y=x/r*s,g=p/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){let y=(r+1)*p+x-1,g=(r+1)*(p-1)+x-1,h=(r+1)*(p-1)+x,b=(r+1)*p+x;o.push(y,g,b),o.push(g,h,b)}this.setIndex(o),this.setAttribute("position",new Ze(a,3)),this.setAttribute("normal",new Ze(l,3)),this.setAttribute("uv",new Ze(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var zr=class i extends Qe{constructor(e=new ka(new X(-1,-1,0),new X(-1,1,0),new X(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new X,l=new X,c=new Ne,u=new X,f=[],d=[],p=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new Ze(f,3)),this.setAttribute("normal",new Ze(d,3)),this.setAttribute("uv",new Ze(p,2));function y(){for(let w=0;w<t;w++)g(w);g(s===!1?t:0),b(),h()}function g(w){u=e.getPointAt(w/t,u);let m=o.normals[w],v=o.binormals[w];for(let _=0;_<=r;_++){let A=_/r*Math.PI*2,T=Math.sin(A),S=-Math.cos(A);l.x=S*m.x+T*v.x,l.y=S*m.y+T*v.y,l.z=S*m.z+T*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=t;w++)for(let m=1;m<=r;m++){let v=(r+1)*(w-1)+(m-1),_=(r+1)*w+(m-1),A=(r+1)*w+m,T=(r+1)*(w-1)+m;x.push(v,_,T),x.push(_,A,T)}}function b(){for(let w=0;w<=t;w++)for(let m=0;m<=r;m++)c.x=w/t,c.y=m/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new bm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var dt=class extends di{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new Ge(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var Ga=class extends di{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new Ge(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new Ge(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Tu,this.normalScale=new Ne(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new In,this.combine=Vc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},bc=class extends di{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=Lp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Mc=class extends di{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function jl(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Mm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ms=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Sc=class extends ms{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Wf,endingEnd:Wf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Xf:s=e,a=2*t-n;break;case qf:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Xf:o=e,l=2*n-t;break;case qf:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),y=x*x,g=y*x,h=-d*g+2*d*y-d*x,b=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*x+1,w=(-1-p)*g+(1.5+p)*y+.5*x,m=p*g-p*y;for(let v=0;v!==a;++v)s[v]=h*o[u+v]+b*o[c+v]+w*o[l+v]+m*o[f+v];return s}},wc=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Tc=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ti=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=jl(t,this.TimeBufferType),this.values=jl(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:jl(e.times,Array),values:jl(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Tc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new wc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Sc(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ta:t=this.InterpolantFactoryMethodDiscrete;break;case ic:t=this.InterpolantFactoryMethodLinear;break;case Ql:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ta;case this.InterpolantFactoryMethodLinear:return ic;case this.InterpolantFactoryMethodSmooth:return Ql}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Mm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Ql,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[d+x]||y!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ti.prototype.ValueTypeName="";ti.prototype.TimeBufferType=Float32Array;ti.prototype.ValueBufferType=Float32Array;ti.prototype.DefaultInterpolation=ic;var kr=class extends ti{constructor(e,t,n){super(e,t,n)}};kr.prototype.ValueTypeName="bool";kr.prototype.ValueBufferType=Array;kr.prototype.DefaultInterpolation=Ta;kr.prototype.InterpolantFactoryMethodLinear=void 0;kr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ac=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};Ac.prototype.ValueTypeName="color";var Ec=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};Ec.prototype.ValueTypeName="number";var Cc=class extends ms{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Kt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ha=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}};Ha.prototype.ValueTypeName="quaternion";Ha.prototype.InterpolantFactoryMethodSmooth=void 0;var Vr=class extends ti{constructor(e,t,n){super(e,t,n)}};Vr.prototype.ValueTypeName="string";Vr.prototype.ValueBufferType=Array;Vr.prototype.DefaultInterpolation=Ta;Vr.prototype.InterpolantFactoryMethodLinear=void 0;Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Rc=class extends ti{constructor(e,t,n,r){super(e,t,n,r)}};Rc.prototype.ValueTypeName="vector";var ec={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Ic=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},Zp=new Ic,Mo=class{constructor(e){this.manager=e!==void 0?e:Zp,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Mo.DEFAULT_MATERIAL_NAME="__DEFAULT";var ao=new WeakMap,Pc=class extends Mo{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=ec.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=ao.get(o);f===void 0&&(f=[],ao.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=uo("img");function l(){u(),t&&t(this);let f=ao.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}ao.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),ec.remove(`image:${e}`);let d=ao.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(f)}ao.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),ec.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var gs=class extends Mo{constructor(e){super(e)}load(e,t,n,r){let s=new Rn,o=new Pc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},So=class extends Et{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new Ge(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Wa=class extends So{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.groundColor=new Ge(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Gf=new lt,Qd=new X,ep=new X,Dc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Ne(512,512),this.mapType=Pi,this.map=null,this.mapPass=null,this.matrix=new lt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new yo,this._frameExtents=new Ne(1,1),this._viewportCount=1,this._viewports=[new Tt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;Qd.setFromMatrixPosition(e.matrixWorld),t.position.copy(Qd),ep.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(ep),t.updateMatrixWorld(),Gf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Gf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Gf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var tp=new lt,Ma=new X,Hf=new X,Jf=class extends Dc{constructor(){super(new _n(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Ne(4,2),this._viewportCount=6,this._viewports=[new Tt(2,1,1,1),new Tt(0,1,1,1),new Tt(3,1,1,1),new Tt(1,1,1,1),new Tt(3,0,1,1),new Tt(1,0,1,1)],this._cubeDirections=[new X(1,0,0),new X(-1,0,0),new X(0,0,1),new X(0,0,-1),new X(0,1,0),new X(0,-1,0)],this._cubeUps=[new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,1,0),new X(0,0,1),new X(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ma.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ma),Hf.copy(n.position),Hf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Hf),n.updateMatrixWorld(),r.makeTranslation(-Ma.x,-Ma.y,-Ma.z),tp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(tp,n.coordinateSystem,n.reversedDepth)}},xs=class extends So{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Jf}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},vs=class extends Da{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},Kf=class extends Dc{constructor(){super(new vs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Xa=class extends So{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Et.DEFAULT_UP),this.updateMatrix(),this.target=new Et,this.shadow=new Kf}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var mi=class extends Qe{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Lc=class extends _n{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var mh="\\[\\]\\.:\\/",Sm=new RegExp("["+mh+"]","g"),gh="[^"+mh+"]",wm="[^"+mh.replace("\\.","")+"]",Tm=/((?:WC+[\/:])*)/.source.replace("WC",gh),Am=/(WCOD+)?/.source.replace("WCOD",wm),Em=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",gh),Cm=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",gh),Rm=new RegExp("^"+Tm+Am+Em+Cm+"$"),Im=["material","materials","bones","map"],$f=class{constructor(e,t,n){let r=n||Ot.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ot=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Sm,"")}static parseTrackName(e){let t=Rm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);Im.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ot.Composite=$f;Ot.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ot.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ot.prototype.GetterByBindingType=[Ot.prototype._getValue_direct,Ot.prototype._getValue_array,Ot.prototype._getValue_arrayElement,Ot.prototype._getValue_toArray];Ot.prototype.SetterByBindingTypeAndVersioning=[[Ot.prototype._setValue_direct,Ot.prototype._setValue_direct_setNeedsUpdate,Ot.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_array,Ot.prototype._setValue_array_setNeedsUpdate,Ot.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_arrayElement,Ot.prototype._setValue_arrayElement_setNeedsUpdate,Ot.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ot.prototype._setValue_fromArray,Ot.prototype._setValue_fromArray_setNeedsUpdate,Ot.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var s3=new Float32Array(1);function xh(i,e,t,n){let r=Pm(n);switch(t){case ah:return i*e;case Yc:return i*e/r.components*r.byteLength;case Zc:return i*e/r.components*r.byteLength;case ch:return i*e*2/r.components*r.byteLength;case Jc:return i*e*2/r.components*r.byteLength;case lh:return i*e*3/r.components*r.byteLength;case kn:return i*e*4/r.components*r.byteLength;case Kc:return i*e*4/r.components*r.byteLength;case Ja:case Ka:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case $a:case ja:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case jc:case eu:return Math.max(i,16)*Math.max(e,8)/4;case $c:case Qc:return Math.max(i,8)*Math.max(e,8)/2;case tu:case nu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case iu:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case ru:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case su:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case ou:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case au:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case lu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case cu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case fu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case hu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case pu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case gu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case xu:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case vu:case yu:case _u:return Math.ceil(i/4)*Math.ceil(e/4)*16;case bu:case Mu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Su:case wu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Pm(i){switch(i){case Pi:case ih:return{byteLength:1,components:1};case To:case rh:case Ao:return{byteLength:2,components:1};case Xc:case qc:return{byteLength:2,components:4};case Ji:case Wc:case Di:return{byteLength:4,components:1};case sh:case oh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function v0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function Nm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<f.length;p++){let x=f[d],y=f[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let y=f[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Bm=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Om=`#ifdef USE_ALPHAHASH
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
#endif`,zm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Vm=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Gm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Hm=`#ifdef USE_AOMAP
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
#endif`,Wm=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Xm=`#ifdef USE_BATCHING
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
#endif`,qm=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Ym=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Zm=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Jm=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Km=`#ifdef USE_IRIDESCENCE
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
#endif`,$m=`#ifdef USE_BUMPMAP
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
#endif`,jm=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Qm=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,eg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,tg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,ng=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,ig=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,rg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,sg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,og=`#define PI 3.141592653589793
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
} // validated`,ag=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,lg=`vec3 transformedNormal = objectNormal;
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
#endif`,cg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ug=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,fg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,hg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,dg="gl_FragColor = linearToOutputTexel( gl_FragColor );",pg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,mg=`#ifdef USE_ENVMAP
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
#endif`,gg=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,xg=`#ifdef USE_ENVMAP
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
#endif`,vg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,yg=`#ifdef USE_ENVMAP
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
#endif`,_g=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,bg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Mg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Sg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,wg=`#ifdef USE_GRADIENTMAP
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
}`,Tg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ag=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Eg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Cg=`uniform bool receiveShadow;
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
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Pg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Dg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Lg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ug=`PhysicalMaterial material;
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
#endif`,Fg=`struct PhysicalMaterial {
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
}`,Ng=`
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
#endif`,Bg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Og=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,zg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Vg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Gg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Hg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Wg=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Xg=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,qg=`#if defined( USE_POINTS_UV )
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
#endif`,Yg=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Zg=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Jg=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Kg=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,$g=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,jg=`#ifdef USE_MORPHTARGETS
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
#endif`,Qg=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,ex=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,tx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,nx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,ix=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,rx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,sx=`#ifdef USE_NORMALMAP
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
#endif`,ox=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,ax=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,lx=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,cx=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,ux=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,fx=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,hx=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,dx=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,px=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,mx=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,gx=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,xx=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,vx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,yx=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,_x=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,bx=`float getShadowMask() {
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
}`,Mx=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Sx=`#ifdef USE_SKINNING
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
#endif`,wx=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Tx=`#ifdef USE_SKINNING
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
#endif`,Ax=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Ex=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Cx=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Rx=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Ix=`#ifdef USE_TRANSMISSION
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
#endif`,Px=`#ifdef USE_TRANSMISSION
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
#endif`,Dx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Lx=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ux=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Fx=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Nx=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Bx=`uniform sampler2D t2D;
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
}`,Ox=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,zx=`#ifdef ENVMAP_TYPE_CUBE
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
}`,kx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Vx=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Gx=`#include <common>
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
}`,Hx=`#if DEPTH_PACKING == 3200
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
}`,Wx=`#define DISTANCE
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
}`,Xx=`#define DISTANCE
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
}`,qx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Yx=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Zx=`uniform float scale;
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
}`,Jx=`uniform vec3 diffuse;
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
}`,Kx=`#include <common>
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
}`,$x=`uniform vec3 diffuse;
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
}`,jx=`#define LAMBERT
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
}`,Qx=`#define LAMBERT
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
}`,e2=`#define MATCAP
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
}`,t2=`#define MATCAP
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
}`,n2=`#define NORMAL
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
}`,i2=`#define NORMAL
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
}`,r2=`#define PHONG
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
}`,s2=`#define PHONG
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
}`,o2=`#define STANDARD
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
}`,a2=`#define STANDARD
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
}`,l2=`#define TOON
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
}`,c2=`#define TOON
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
}`,u2=`uniform float size;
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
}`,f2=`uniform vec3 diffuse;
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
}`,h2=`#include <common>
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
}`,d2=`uniform vec3 color;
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
}`,p2=`uniform float rotation;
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
}`,m2=`uniform vec3 diffuse;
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
}`,it={alphahash_fragment:Bm,alphahash_pars_fragment:Om,alphamap_fragment:zm,alphamap_pars_fragment:km,alphatest_fragment:Vm,alphatest_pars_fragment:Gm,aomap_fragment:Hm,aomap_pars_fragment:Wm,batching_pars_vertex:Xm,batching_vertex:qm,begin_vertex:Ym,beginnormal_vertex:Zm,bsdfs:Jm,iridescence_fragment:Km,bumpmap_pars_fragment:$m,clipping_planes_fragment:jm,clipping_planes_pars_fragment:Qm,clipping_planes_pars_vertex:eg,clipping_planes_vertex:tg,color_fragment:ng,color_pars_fragment:ig,color_pars_vertex:rg,color_vertex:sg,common:og,cube_uv_reflection_fragment:ag,defaultnormal_vertex:lg,displacementmap_pars_vertex:cg,displacementmap_vertex:ug,emissivemap_fragment:fg,emissivemap_pars_fragment:hg,colorspace_fragment:dg,colorspace_pars_fragment:pg,envmap_fragment:mg,envmap_common_pars_fragment:gg,envmap_pars_fragment:xg,envmap_pars_vertex:vg,envmap_physical_pars_fragment:Rg,envmap_vertex:yg,fog_vertex:_g,fog_pars_vertex:bg,fog_fragment:Mg,fog_pars_fragment:Sg,gradientmap_pars_fragment:wg,lightmap_pars_fragment:Tg,lights_lambert_fragment:Ag,lights_lambert_pars_fragment:Eg,lights_pars_begin:Cg,lights_toon_fragment:Ig,lights_toon_pars_fragment:Pg,lights_phong_fragment:Dg,lights_phong_pars_fragment:Lg,lights_physical_fragment:Ug,lights_physical_pars_fragment:Fg,lights_fragment_begin:Ng,lights_fragment_maps:Bg,lights_fragment_end:Og,logdepthbuf_fragment:zg,logdepthbuf_pars_fragment:kg,logdepthbuf_pars_vertex:Vg,logdepthbuf_vertex:Gg,map_fragment:Hg,map_pars_fragment:Wg,map_particle_fragment:Xg,map_particle_pars_fragment:qg,metalnessmap_fragment:Yg,metalnessmap_pars_fragment:Zg,morphinstance_vertex:Jg,morphcolor_vertex:Kg,morphnormal_vertex:$g,morphtarget_pars_vertex:jg,morphtarget_vertex:Qg,normal_fragment_begin:ex,normal_fragment_maps:tx,normal_pars_fragment:nx,normal_pars_vertex:ix,normal_vertex:rx,normalmap_pars_fragment:sx,clearcoat_normal_fragment_begin:ox,clearcoat_normal_fragment_maps:ax,clearcoat_pars_fragment:lx,iridescence_pars_fragment:cx,opaque_fragment:ux,packing:fx,premultiplied_alpha_fragment:hx,project_vertex:dx,dithering_fragment:px,dithering_pars_fragment:mx,roughnessmap_fragment:gx,roughnessmap_pars_fragment:xx,shadowmap_pars_fragment:vx,shadowmap_pars_vertex:yx,shadowmap_vertex:_x,shadowmask_pars_fragment:bx,skinbase_vertex:Mx,skinning_pars_vertex:Sx,skinning_vertex:wx,skinnormal_vertex:Tx,specularmap_fragment:Ax,specularmap_pars_fragment:Ex,tonemapping_fragment:Cx,tonemapping_pars_fragment:Rx,transmission_fragment:Ix,transmission_pars_fragment:Px,uv_pars_fragment:Dx,uv_pars_vertex:Lx,uv_vertex:Ux,worldpos_vertex:Fx,background_vert:Nx,background_frag:Bx,backgroundCube_vert:Ox,backgroundCube_frag:zx,cube_vert:kx,cube_frag:Vx,depth_vert:Gx,depth_frag:Hx,distanceRGBA_vert:Wx,distanceRGBA_frag:Xx,equirect_vert:qx,equirect_frag:Yx,linedashed_vert:Zx,linedashed_frag:Jx,meshbasic_vert:Kx,meshbasic_frag:$x,meshlambert_vert:jx,meshlambert_frag:Qx,meshmatcap_vert:e2,meshmatcap_frag:t2,meshnormal_vert:n2,meshnormal_frag:i2,meshphong_vert:r2,meshphong_frag:s2,meshphysical_vert:o2,meshphysical_frag:a2,meshtoon_vert:l2,meshtoon_frag:c2,points_vert:u2,points_frag:f2,shadow_vert:h2,shadow_frag:d2,sprite_vert:p2,sprite_frag:m2},Be={common:{diffuse:{value:new Ge(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new nt}},envmap:{envMap:{value:null},envMapRotation:{value:new nt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new nt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new nt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new nt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new nt},normalScale:{value:new Ne(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new nt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new nt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new nt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new nt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ge(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ge(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0},uvTransform:{value:new nt}},sprite:{diffuse:{value:new Ge(16777215)},opacity:{value:1},center:{value:new Ne(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new nt},alphaMap:{value:null},alphaMapTransform:{value:new nt},alphaTest:{value:0}}},Ki={basic:{uniforms:Dn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.fog]),vertexShader:it.meshbasic_vert,fragmentShader:it.meshbasic_frag},lambert:{uniforms:Dn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:it.meshlambert_vert,fragmentShader:it.meshlambert_frag},phong:{uniforms:Dn([Be.common,Be.specularmap,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)},specular:{value:new Ge(1118481)},shininess:{value:30}}]),vertexShader:it.meshphong_vert,fragmentShader:it.meshphong_frag},standard:{uniforms:Dn([Be.common,Be.envmap,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.roughnessmap,Be.metalnessmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag},toon:{uniforms:Dn([Be.common,Be.aomap,Be.lightmap,Be.emissivemap,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.gradientmap,Be.fog,Be.lights,{emissive:{value:new Ge(0)}}]),vertexShader:it.meshtoon_vert,fragmentShader:it.meshtoon_frag},matcap:{uniforms:Dn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,Be.fog,{matcap:{value:null}}]),vertexShader:it.meshmatcap_vert,fragmentShader:it.meshmatcap_frag},points:{uniforms:Dn([Be.points,Be.fog]),vertexShader:it.points_vert,fragmentShader:it.points_frag},dashed:{uniforms:Dn([Be.common,Be.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:it.linedashed_vert,fragmentShader:it.linedashed_frag},depth:{uniforms:Dn([Be.common,Be.displacementmap]),vertexShader:it.depth_vert,fragmentShader:it.depth_frag},normal:{uniforms:Dn([Be.common,Be.bumpmap,Be.normalmap,Be.displacementmap,{opacity:{value:1}}]),vertexShader:it.meshnormal_vert,fragmentShader:it.meshnormal_frag},sprite:{uniforms:Dn([Be.sprite,Be.fog]),vertexShader:it.sprite_vert,fragmentShader:it.sprite_frag},background:{uniforms:{uvTransform:{value:new nt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:it.background_vert,fragmentShader:it.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new nt}},vertexShader:it.backgroundCube_vert,fragmentShader:it.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:it.cube_vert,fragmentShader:it.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:it.equirect_vert,fragmentShader:it.equirect_frag},distanceRGBA:{uniforms:Dn([Be.common,Be.displacementmap,{referencePosition:{value:new X},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:it.distanceRGBA_vert,fragmentShader:it.distanceRGBA_frag},shadow:{uniforms:Dn([Be.lights,Be.fog,{color:{value:new Ge(0)},opacity:{value:1}}]),vertexShader:it.shadow_vert,fragmentShader:it.shadow_frag}};Ki.physical={uniforms:Dn([Ki.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new nt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new nt},clearcoatNormalScale:{value:new Ne(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new nt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new nt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new nt},sheen:{value:0},sheenColor:{value:new Ge(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new nt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new nt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new nt},transmissionSamplerSize:{value:new Ne},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new nt},attenuationDistance:{value:0},attenuationColor:{value:new Ge(0)},specularColor:{value:new Ge(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new nt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new nt},anisotropyVector:{value:new Ne},anisotropyMap:{value:null},anisotropyMapTransform:{value:new nt}}]),vertexShader:it.meshphysical_vert,fragmentShader:it.meshphysical_frag};var Au={r:0,b:0,g:0},Ms=new In,g2=new lt;function x2(i,e,t,n,r,s,o){let a=new Ge(0),l=s===!0?0:1,c,u,f=null,d=0,p=null;function x(w){let m=w.isScene===!0?w.background:null;return m&&m.isTexture&&(m=(w.backgroundBlurriness>0?t:e).get(m)),m}function y(w){let m=!1,v=x(w);v===null?h(a,l):v&&v.isColor&&(h(v,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,m){let v=x(m);v&&(v.isCubeTexture||v.mapping===Ya)?(u===void 0&&(u=new et(new un(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:bs(Ki.backgroundCube.uniforms),vertexShader:Ki.backgroundCube.vertexShader,fragmentShader:Ki.backgroundCube.fragmentShader,side:bn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ms.copy(m.backgroundRotation),Ms.x*=-1,Ms.y*=-1,Ms.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ms.y*=-1,Ms.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(g2.makeRotationFromEuler(Ms)),u.material.toneMapped=pt.getTransfer(v.colorSpace)!==At,(f!==v||d!==v.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new et(new kt(2,2),new Mt({name:"BackgroundMaterial",uniforms:bs(Ki.background.uniforms),vertexShader:Ki.background.vertexShader,fragmentShader:Ki.background.fragmentShader,side:Ri,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=pt.getTransfer(v.colorSpace)!==At,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,m){w.getRGB(Au,dh(i)),n.buffers.color.setClear(Au.r,Au.g,Au.b,m,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,m=1){a.set(w),l=m,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:y,addToRenderList:g,dispose:b}}function v2(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(M,I,D,E,R){let B=!1,z=f(E,D,I);s!==z&&(s=z,c(s.object)),B=p(M,E,D,R),B&&x(M,E,D,R),R!==null&&e.update(R,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,m(M,I,D,E),R!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(R).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,I,D){let E=D.wireframe===!0,R=n[M.id];R===void 0&&(R={},n[M.id]=R);let B=R[I.id];B===void 0&&(B={},R[I.id]=B);let z=B[E];return z===void 0&&(z=d(l()),B[E]=z),z}function d(M){let I=[],D=[],E=[];for(let R=0;R<t;R++)I[R]=0,D[R]=0,E[R]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:I,enabledAttributes:D,attributeDivisors:E,object:M,attributes:{},index:null}}function p(M,I,D,E){let R=s.attributes,B=I.attributes,z=0,J=D.getAttributes();for(let j in J)if(J[j].location>=0){let $=R[j],pe=B[j];if(pe===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&(pe=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&(pe=M.instanceColor)),$===void 0||$.attribute!==pe||pe&&$.data!==pe.data)return!0;z++}return s.attributesNum!==z||s.index!==E}function x(M,I,D,E){let R={},B=I.attributes,z=0,J=D.getAttributes();for(let j in J)if(J[j].location>=0){let $=B[j];$===void 0&&(j==="instanceMatrix"&&M.instanceMatrix&&($=M.instanceMatrix),j==="instanceColor"&&M.instanceColor&&($=M.instanceColor));let pe={};pe.attribute=$,$&&$.data&&(pe.data=$.data),R[j]=pe,z++}s.attributes=R,s.attributesNum=z,s.index=E}function y(){let M=s.newAttributes;for(let I=0,D=M.length;I<D;I++)M[I]=0}function g(M){h(M,0)}function h(M,I){let D=s.newAttributes,E=s.enabledAttributes,R=s.attributeDivisors;D[M]=1,E[M]===0&&(i.enableVertexAttribArray(M),E[M]=1),R[M]!==I&&(i.vertexAttribDivisor(M,I),R[M]=I)}function b(){let M=s.newAttributes,I=s.enabledAttributes;for(let D=0,E=I.length;D<E;D++)I[D]!==M[D]&&(i.disableVertexAttribArray(D),I[D]=0)}function w(M,I,D,E,R,B,z){z===!0?i.vertexAttribIPointer(M,I,D,R,B):i.vertexAttribPointer(M,I,D,E,R,B)}function m(M,I,D,E){y();let R=E.attributes,B=D.getAttributes(),z=I.defaultAttributeValues;for(let J in B){let j=B[J];if(j.location>=0){let ye=R[J];if(ye===void 0&&(J==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),J==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),ye!==void 0){let $=ye.normalized,pe=ye.itemSize,re=e.get(ye);if(re===void 0)continue;let Q=re.buffer,_e=re.type,ce=re.bytesPerElement,Z=_e===i.INT||_e===i.UNSIGNED_INT||ye.gpuType===Wc;if(ye.isInterleavedBufferAttribute){let V=ye.data,se=V.stride,ge=ye.offset;if(V.isInstancedInterleavedBuffer){for(let oe=0;oe<j.locationSize;oe++)h(j.location+oe,V.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let oe=0;oe<j.locationSize;oe++)g(j.location+oe);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let oe=0;oe<j.locationSize;oe++)w(j.location+oe,pe/j.locationSize,_e,$,se*ce,(ge+pe/j.locationSize*oe)*ce,Z)}else{if(ye.isInstancedBufferAttribute){for(let V=0;V<j.locationSize;V++)h(j.location+V,ye.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let V=0;V<j.locationSize;V++)g(j.location+V);i.bindBuffer(i.ARRAY_BUFFER,Q);for(let V=0;V<j.locationSize;V++)w(j.location+V,pe/j.locationSize,_e,$,pe*ce,pe/j.locationSize*V*ce,Z)}}else if(z!==void 0){let $=z[J];if($!==void 0)switch($.length){case 2:i.vertexAttrib2fv(j.location,$);break;case 3:i.vertexAttrib3fv(j.location,$);break;case 4:i.vertexAttrib4fv(j.location,$);break;default:i.vertexAttrib1fv(j.location,$)}}}}b()}function v(){T();for(let M in n){let I=n[M];for(let D in I){let E=I[D];for(let R in E)u(E[R].object),delete E[R];delete I[D]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let I=n[M.id];for(let D in I){let E=I[D];for(let R in E)u(E[R].object),delete E[R];delete I[D]}delete n[M.id]}function A(M){for(let I in n){let D=n[I];if(D[M.id]===void 0)continue;let E=D[M.id];for(let R in E)u(E[R].object),delete E[R];delete D[M.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function y2(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,n,1)}function l(c,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*d[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function _2(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==kn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===Ao&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Pi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Di&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:m,vertexTextures:v,maxSamples:_}}function b2(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Gi,a=new nt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||r;return r=d,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,h=i.get(f);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let b=s?0:n,w=b*4,m=h.clippingState||null;l.value=m,m=u(x,d,w,p);for(let v=0;v!==w;++v)m[v]=t[v];h.clippingState=m,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let h=p+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<h)&&(g=new Float32Array(h));for(let w=0,m=p;w!==y;++w,m+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function M2(i){let e=new WeakMap;function t(o,a){return a===wo?o.mapping=ys:a===Gc&&(o.mapping=_s),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===wo||a===Gc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new uc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Io=4,Jp=[.125,.215,.35,.446,.526,.582],Ts=20,vh=new vs,Kp=new Ge,yh=null,_h=0,bh=0,Mh=!1,ws=(1+Math.sqrt(5))/2,Ro=1/ws,$p=[new X(-ws,Ro,0),new X(ws,Ro,0),new X(-Ro,0,ws),new X(Ro,0,ws),new X(0,ws,-Ro),new X(0,ws,Ro),new X(-1,1,-1),new X(1,1,-1),new X(-1,1,1),new X(1,1,1)],S2=new X,Ru=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=S2}=s;yh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=e0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Qp(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(yh,_h,bh),this._renderer.xr.enabled=Mh,e.scissorTest=!1,Eu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===ys||e.mapping===_s?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),yh=this._renderer.getRenderTarget(),_h=this._renderer.getActiveCubeFace(),bh=this._renderer.getActiveMipmapLevel(),Mh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:Yt,minFilter:Yt,generateMipmaps:!1,type:Ao,format:kn,colorSpace:ds,depthBuffer:!1},r=jp(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=jp(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=w2(s)),this._blurMaterial=T2(s,e,t)}return r}_compileMaterial(e){let t=new et(this._lodPlanes[0],e);this._renderer.compile(t,vh)}_sceneToCubeUV(e,t,n,r,s){let l=new _n(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(Kp),f.toneMapping=gr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new bt({name:"PMREM.Background",side:bn,depthWrite:!1,depthTest:!1}),g=new et(new un,y),h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(Kp),h=!0);for(let w=0;w<6;w++){let m=w%3;m===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):m===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let v=this._cubeSize;Eu(r,m*v,w>2?v:0,v,v),f.setRenderTarget(r),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===ys||e.mapping===_s;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=e0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Qp());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new et(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Eu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,vh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=$p[(r-s-1)%$p.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new et(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Ts-1),y=s/x,g=isFinite(s)?1+Math.floor(u*y):Ts;g>Ts&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Ts}`);let h=[],b=0;for(let A=0;A<Ts;++A){let T=A/y,S=Math.exp(-T*T/2);h.push(S),A===0?b+=S:A<g&&(b+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=x,d.mipInt.value=w-n;let m=this._sizeLods[r],v=3*m*(r>w-Io?r-w+Io:0),_=4*(this._cubeSize-m);Eu(t,v,_,3*m,2*m),l.setRenderTarget(t),l.render(f,vh)}};function w2(i){let e=[],t=[],n=[],r=i,s=i-Io+1+Jp.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Io?l=Jp[o-i+Io-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,g=2,h=1,b=new Float32Array(y*x*p),w=new Float32Array(g*x*p),m=new Float32Array(h*x*p);for(let _=0;_<p;_++){let A=_%3*2/3-1,T=_>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];b.set(S,y*x*_),w.set(d,g*x*_);let M=[_,_,_,_,_,_];m.set(M,h*x*_)}let v=new Qe;v.setAttribute("position",new tt(b,y)),v.setAttribute("uv",new tt(w,g)),v.setAttribute("faceIndex",new tt(m,h)),e.push(v),r>Io&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function jp(i,e,t){let n=new hi(i,e,t);return n.texture.mapping=Ya,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Eu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function T2(i,e,t){let n=new Float32Array(Ts),r=new X(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Ts,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Qp(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Dh(),fragmentShader:`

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
		`,blending:mr,depthTest:!1,depthWrite:!1})}function e0(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Dh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:mr,depthTest:!1,depthWrite:!1})}function Dh(){return`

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
	`}function A2(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===wo||l===Gc,u=l===ys||l===_s;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Ru(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Ru(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function E2(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&fo("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function C2(i,e,t,n){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let b=p.array;y=p.version;for(let w=0,m=b.length;w<m;w+=3){let v=b[w+0],_=b[w+1],A=b[w+2];d.push(v,_,_,A,A,v)}}else if(x!==void 0){let b=x.array;y=x.version;for(let w=0,m=b.length/3-1;w<m;w+=3){let v=w+0,_=w+1,A=w+2;d.push(v,_,_,A,A,v)}}else return;let g=new(hh(d)?Pa:Ia)(d,1);g.version=y;let h=s.get(f);h&&e.remove(h),s.set(f,g)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function R2(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*o),t.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,d*o,x),t.update(p,n,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let g=0;for(let h=0;h<x;h++)g+=p[h];t.update(g,n,1)}function f(d,p,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],y[h]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,y,0,x);let h=0;for(let b=0;b<x;b++)h+=p[b]*y[b];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function I2(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function P2(i,e,t){let n=new WeakMap,r=new Tt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let m=a.attributes.position.count*w,v=1;m>e.maxTextureSize&&(v=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*v*4*f),A=new Ca(_,m,v,f);A.type=Di,A.needsUpdate=!0;let T=w*4;for(let M=0;M<f;M++){let I=g[M],D=h[M],E=b[M],R=m*v*4*M;for(let B=0;B<I.count;B++){let z=B*T;p===!0&&(r.fromBufferAttribute(I,B),_[R+z+0]=r.x,_[R+z+1]=r.y,_[R+z+2]=r.z,_[R+z+3]=0),x===!0&&(r.fromBufferAttribute(D,B),_[R+z+4]=r.x,_[R+z+5]=r.y,_[R+z+6]=r.z,_[R+z+7]=0),y===!0&&(r.fromBufferAttribute(E,B),_[R+z+8]=r.x,_[R+z+9]=r.y,_[R+z+10]=r.z,_[R+z+11]=E.itemSize===4?r.w:1)}}d={count:f,texture:A,size:new Ne(m,v)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function D2(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var y0=new Rn,t0=new ps(1,1),_0=new Ca,b0=new lc,M0=new La,n0=[],i0=[],r0=new Float32Array(16),s0=new Float32Array(9),o0=new Float32Array(4);function Do(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=n0[r];if(s===void 0&&(s=new Float32Array(r),n0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function sn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function on(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Iu(i,e){let t=i0[e];t===void 0&&(t=new Int32Array(e),i0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function L2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function U2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2fv(this.addr,e),on(t,e)}}function F2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(sn(t,e))return;i.uniform3fv(this.addr,e),on(t,e)}}function N2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4fv(this.addr,e),on(t,e)}}function B2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;o0.set(n),i.uniformMatrix2fv(this.addr,!1,o0),on(t,n)}}function O2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;s0.set(n),i.uniformMatrix3fv(this.addr,!1,s0),on(t,n)}}function z2(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(sn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),on(t,e)}else{if(sn(t,n))return;r0.set(n),i.uniformMatrix4fv(this.addr,!1,r0),on(t,n)}}function k2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function V2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2iv(this.addr,e),on(t,e)}}function G2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3iv(this.addr,e),on(t,e)}}function H2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4iv(this.addr,e),on(t,e)}}function W2(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function X2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(sn(t,e))return;i.uniform2uiv(this.addr,e),on(t,e)}}function q2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(sn(t,e))return;i.uniform3uiv(this.addr,e),on(t,e)}}function Y2(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(sn(t,e))return;i.uniform4uiv(this.addr,e),on(t,e)}}function Z2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(t0.compareFunction=uh,s=t0):s=y0,t.setTexture2D(e||s,r)}function J2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||b0,r)}function K2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||M0,r)}function $2(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||_0,r)}function j2(i){switch(i){case 5126:return L2;case 35664:return U2;case 35665:return F2;case 35666:return N2;case 35674:return B2;case 35675:return O2;case 35676:return z2;case 5124:case 35670:return k2;case 35667:case 35671:return V2;case 35668:case 35672:return G2;case 35669:case 35673:return H2;case 5125:return W2;case 36294:return X2;case 36295:return q2;case 36296:return Y2;case 35678:case 36198:case 36298:case 36306:case 35682:return Z2;case 35679:case 36299:case 36307:return J2;case 35680:case 36300:case 36308:case 36293:return K2;case 36289:case 36303:case 36311:case 36292:return $2}}function Q2(i,e){i.uniform1fv(this.addr,e)}function ev(i,e){let t=Do(e,this.size,2);i.uniform2fv(this.addr,t)}function tv(i,e){let t=Do(e,this.size,3);i.uniform3fv(this.addr,t)}function nv(i,e){let t=Do(e,this.size,4);i.uniform4fv(this.addr,t)}function iv(i,e){let t=Do(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function rv(i,e){let t=Do(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function sv(i,e){let t=Do(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function ov(i,e){i.uniform1iv(this.addr,e)}function av(i,e){i.uniform2iv(this.addr,e)}function lv(i,e){i.uniform3iv(this.addr,e)}function cv(i,e){i.uniform4iv(this.addr,e)}function uv(i,e){i.uniform1uiv(this.addr,e)}function fv(i,e){i.uniform2uiv(this.addr,e)}function hv(i,e){i.uniform3uiv(this.addr,e)}function dv(i,e){i.uniform4uiv(this.addr,e)}function pv(i,e,t){let n=this.cache,r=e.length,s=Iu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||y0,s[o])}function mv(i,e,t){let n=this.cache,r=e.length,s=Iu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||b0,s[o])}function gv(i,e,t){let n=this.cache,r=e.length,s=Iu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||M0,s[o])}function xv(i,e,t){let n=this.cache,r=e.length,s=Iu(t,r);sn(n,s)||(i.uniform1iv(this.addr,s),on(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||_0,s[o])}function vv(i){switch(i){case 5126:return Q2;case 35664:return ev;case 35665:return tv;case 35666:return nv;case 35674:return iv;case 35675:return rv;case 35676:return sv;case 5124:case 35670:return ov;case 35667:case 35671:return av;case 35668:case 35672:return lv;case 35669:case 35673:return cv;case 5125:return uv;case 36294:return fv;case 36295:return hv;case 36296:return dv;case 35678:case 36198:case 36298:case 36306:case 35682:return pv;case 35679:case 36299:case 36307:return mv;case 35680:case 36300:case 36308:case 36293:return gv;case 36289:case 36303:case 36311:case 36292:return xv}}var wh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=j2(t.type)}},Th=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=vv(t.type)}},Ah=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Sh=/(\w+)(\])?(\[|\.)?/g;function a0(i,e){i.seq.push(e),i.map[e.id]=e}function yv(i,e,t){let n=i.name,r=n.length;for(Sh.lastIndex=0;;){let s=Sh.exec(n),o=Sh.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){a0(t,c===void 0?new wh(a,i,e):new Th(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ah(a),a0(t,f)),t=f}}}var Po=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);yv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function l0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var _v=37297,bv=0;function Mv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var c0=new nt;function Sv(i){pt._getMatrix(c0,pt.workingColorSpace,i);let e=`mat3( ${c0.elements.map(t=>t.toFixed(4))} )`;switch(pt.getTransfer(i)){case Aa:return[e,"LinearTransferOETF"];case At:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function u0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Mv(i.getShaderSource(e),a)}else return s}function wv(i,e){let t=Sv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Tv(i,e){let t;switch(e){case Tp:t="Linear";break;case Ap:t="Reinhard";break;case Ep:t="Cineon";break;case Cp:t="ACESFilmic";break;case Ip:t="AgX";break;case Pp:t="Neutral";break;case Rp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Cu=new X;function Av(){pt.getLuminanceCoefficients(Cu);let i=Cu.x.toFixed(4),e=Cu.y.toFixed(4),t=Cu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Ev(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Qa).join(`
`)}function Cv(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function Rv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function Qa(i){return i!==""}function f0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function h0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var Iv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eh(i){return i.replace(Iv,Dv)}var Pv=new Map;function Dv(i,e){let t=it[e];if(t===void 0){let n=Pv.get(e);if(n!==void 0)t=it[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Eh(t)}var Lv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function d0(i){return i.replace(Lv,Uv)}function Uv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function p0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Fv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===qa?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===rp?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Zi&&(e="SHADOWMAP_TYPE_VSM"),e}function Nv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ys:case _s:e="ENVMAP_TYPE_CUBE";break;case Ya:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Bv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===_s&&(e="ENVMAP_MODE_REFRACTION"),e}function Ov(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Vc:e="ENVMAP_BLENDING_MULTIPLY";break;case Sp:e="ENVMAP_BLENDING_MIX";break;case wp:e="ENVMAP_BLENDING_ADD";break}return e}function zv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function kv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Fv(t),c=Nv(t),u=Bv(t),f=Ov(t),d=zv(t),p=Ev(t),x=Cv(s),y=r.createProgram(),g,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qa).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(Qa).join(`
`),h.length>0&&(h+=`
`)):(g=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Qa).join(`
`),h=[p0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==gr?"#define TONE_MAPPING":"",t.toneMapping!==gr?it.tonemapping_pars_fragment:"",t.toneMapping!==gr?Tv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",it.colorspace_pars_fragment,wv("linearToOutputTexel",t.outputColorSpace),Av(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Qa).join(`
`)),o=Eh(o),o=f0(o,t),o=h0(o,t),a=Eh(a),a=f0(a,t),a=h0(a,t),o=d0(o),a=d0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===fh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===fh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=b+g+o,m=b+h+a,v=l0(r,r.VERTEX_SHADER,w),_=l0(r,r.FRAGMENT_SHADER,m);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(I){if(i.debug.checkShaderErrors){let D=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(v)||"",R=r.getShaderInfoLog(_)||"",B=D.trim(),z=E.trim(),J=R.trim(),j=!0,ye=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(j=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,v,_);else{let $=u0(r,v,"vertex"),pe=u0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+I.name+`
Material Type: `+I.type+`

Program Info Log: `+B+`
`+$+`
`+pe)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(z===""||J==="")&&(ye=!1);ye&&(I.diagnostics={runnable:j,programLog:B,vertexShader:{log:z,prefix:g},fragmentShader:{log:J,prefix:h}})}r.deleteShader(v),r.deleteShader(_),T=new Po(r,y),S=Rv(r,y)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,_v)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=bv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var Vv=0,Ch=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Rh(e),t.set(e,n)),n}},Rh=class{constructor(e){this.id=Vv++,this.code=e,this.usedTimes=0}};function Gv(i,e,t,n,r,s,o){let a=new Ra,l=new Ch,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,I,D,E){let R=D.fog,B=E.geometry,z=S.isMeshStandardMaterial?D.environment:null,J=(S.isMeshStandardMaterial?t:e).get(S.envMap||z),j=J&&J.mapping===Ya?J.image.height:null,ye=x[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let $=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,pe=$!==void 0?$.length:0,re=0;B.morphAttributes.position!==void 0&&(re=1),B.morphAttributes.normal!==void 0&&(re=2),B.morphAttributes.color!==void 0&&(re=3);let Q,_e,ce,Z;if(ye){let ht=Ki[ye];Q=ht.vertexShader,_e=ht.fragmentShader}else Q=S.vertexShader,_e=S.fragmentShader,l.update(S),ce=l.getVertexShaderID(S),Z=l.getFragmentShaderID(S);let V=i.getRenderTarget(),se=i.state.buffers.depth.getReversed(),ge=E.isInstancedMesh===!0,oe=E.isBatchedMesh===!0,Re=!!S.map,Me=!!S.matcap,P=!!J,ue=!!S.aoMap,xe=!!S.lightMap,Ee=!!S.bumpMap,ve=!!S.normalMap,De=!!S.displacementMap,Ie=!!S.emissiveMap,Ce=!!S.metalnessMap,We=!!S.roughnessMap,Ye=S.anisotropy>0,k=S.clearcoat>0,L=S.dispersion>0,ne=S.iridescence>0,q=S.sheen>0,te=S.transmission>0,C=Ye&&!!S.anisotropyMap,W=k&&!!S.clearcoatMap,F=k&&!!S.clearcoatNormalMap,Y=k&&!!S.clearcoatRoughnessMap,U=ne&&!!S.iridescenceMap,O=ne&&!!S.iridescenceThicknessMap,G=q&&!!S.sheenColorMap,K=q&&!!S.sheenRoughnessMap,me=!!S.specularMap,ee=!!S.specularColorMap,he=!!S.specularIntensityMap,H=te&&!!S.transmissionMap,fe=te&&!!S.thicknessMap,ie=!!S.gradientMap,Ae=!!S.alphaMap,we=S.alphaTest>0,de=!!S.alphaHash,Le=!!S.extensions,ze=gr;S.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(ze=i.toneMapping);let ft={shaderID:ye,shaderType:S.type,shaderName:S.name,vertexShader:Q,fragmentShader:_e,defines:S.defines,customVertexShaderID:ce,customFragmentShaderID:Z,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:oe,batchingColor:oe&&E._colorsTexture!==null,instancing:ge,instancingColor:ge&&E.instanceColor!==null,instancingMorph:ge&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:ds,alphaToCoverage:!!S.alphaToCoverage,map:Re,matcap:Me,envMap:P,envMapMode:P&&J.mapping,envMapCubeUVHeight:j,aoMap:ue,lightMap:xe,bumpMap:Ee,normalMap:ve,displacementMap:d&&De,emissiveMap:Ie,normalMapObjectSpace:ve&&S.normalMapType===Fp,normalMapTangentSpace:ve&&S.normalMapType===Tu,metalnessMap:Ce,roughnessMap:We,anisotropy:Ye,anisotropyMap:C,clearcoat:k,clearcoatMap:W,clearcoatNormalMap:F,clearcoatRoughnessMap:Y,dispersion:L,iridescence:ne,iridescenceMap:U,iridescenceThicknessMap:O,sheen:q,sheenColorMap:G,sheenRoughnessMap:K,specularMap:me,specularColorMap:ee,specularIntensityMap:he,transmission:te,transmissionMap:H,thicknessMap:fe,gradientMap:ie,opaque:S.transparent===!1&&S.blending===fs&&S.alphaToCoverage===!1,alphaMap:Ae,alphaTest:we,alphaHash:de,combine:S.combine,mapUv:Re&&y(S.map.channel),aoMapUv:ue&&y(S.aoMap.channel),lightMapUv:xe&&y(S.lightMap.channel),bumpMapUv:Ee&&y(S.bumpMap.channel),normalMapUv:ve&&y(S.normalMap.channel),displacementMapUv:De&&y(S.displacementMap.channel),emissiveMapUv:Ie&&y(S.emissiveMap.channel),metalnessMapUv:Ce&&y(S.metalnessMap.channel),roughnessMapUv:We&&y(S.roughnessMap.channel),anisotropyMapUv:C&&y(S.anisotropyMap.channel),clearcoatMapUv:W&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:F&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Y&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:U&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:O&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:G&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:K&&y(S.sheenRoughnessMap.channel),specularMapUv:me&&y(S.specularMap.channel),specularColorMapUv:ee&&y(S.specularColorMap.channel),specularIntensityMapUv:he&&y(S.specularIntensityMap.channel),transmissionMapUv:H&&y(S.transmissionMap.channel),thicknessMapUv:fe&&y(S.thicknessMap.channel),alphaMapUv:Ae&&y(S.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(ve||Ye),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!B.attributes.uv&&(Re||Ae),fog:!!R,useFog:S.fog===!0,fogExp2:!!R&&R.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:se,skinning:E.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:pe,morphTextureStride:re,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&I.length>0,shadowMapType:i.shadowMap.type,toneMapping:ze,decodeVideoTexture:Re&&S.map.isVideoTexture===!0&&pt.getTransfer(S.map.colorSpace)===At,decodeVideoTextureEmissive:Ie&&S.emissiveMap.isVideoTexture===!0&&pt.getTransfer(S.emissiveMap.colorSpace)===At,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===gt,flipSided:S.side===bn,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Le&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Le&&S.extensions.multiDraw===!0||oe)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return ft.vertexUv1s=c.has(1),ft.vertexUv2s=c.has(2),ft.vertexUv3s=c.has(3),c.clear(),ft}function h(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let I in S.defines)M.push(I),M.push(S.defines[I]);return S.isRawShaderMaterial===!1&&(b(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function m(S){let M=x[S.type],I;if(M){let D=Ki[M];I=qp.clone(D.uniforms)}else I=S.uniforms;return I}function v(S,M){let I;for(let D=0,E=u.length;D<E;D++){let R=u[D];if(R.cacheKey===M){I=R,++I.usedTimes;break}}return I===void 0&&(I=new kv(i,M,S,s),u.push(I)),I}function _(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:m,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:T}}function Hv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function Wv(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function m0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function g0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,p,x,y,g){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=g),e++,h}function a(f,d,p,x,y,g){let h=o(f,d,p,x,y,g);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,x,y,g){let h=o(f,d,p,x,y,g);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||Wv),n.length>1&&n.sort(d||m0),r.length>1&&r.sort(d||m0)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function Xv(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new g0,i.set(n,[o])):r>=s.length?(o=new g0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function qv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new X,color:new Ge};break;case"SpotLight":t={position:new X,direction:new X,color:new Ge,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new X,color:new Ge,distance:0,decay:0};break;case"HemisphereLight":t={direction:new X,skyColor:new Ge,groundColor:new Ge};break;case"RectAreaLight":t={color:new Ge,position:new X,halfWidth:new X,halfHeight:new X};break}return i[e.id]=t,t}}}function Yv(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Ne,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var Zv=0;function Jv(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function Kv(i){let e=new qv,t=Yv(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new X);let r=new X,s=new lt,o=new lt;function a(c){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,y=0,g=0,h=0,b=0,w=0,m=0,v=0,_=0,A=0;c.sort(Jv);for(let S=0,M=c.length;S<M;S++){let I=c[S],D=I.color,E=I.intensity,R=I.distance,B=I.shadow&&I.shadow.map?I.shadow.map.texture:null;if(I.isAmbientLight)u+=D.r*E,f+=D.g*E,d+=D.b*E;else if(I.isLightProbe){for(let z=0;z<9;z++)n.probe[z].addScaledVector(I.sh.coefficients[z],E);A++}else if(I.isDirectionalLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),I.castShadow){let J=I.shadow,j=t.get(I);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.directionalShadow[p]=j,n.directionalShadowMap[p]=B,n.directionalShadowMatrix[p]=I.shadow.matrix,b++}n.directional[p]=z,p++}else if(I.isSpotLight){let z=e.get(I);z.position.setFromMatrixPosition(I.matrixWorld),z.color.copy(D).multiplyScalar(E),z.distance=R,z.coneCos=Math.cos(I.angle),z.penumbraCos=Math.cos(I.angle*(1-I.penumbra)),z.decay=I.decay,n.spot[y]=z;let J=I.shadow;if(I.map&&(n.spotLightMap[v]=I.map,v++,J.updateMatrices(I),I.castShadow&&_++),n.spotLightMatrix[y]=J.matrix,I.castShadow){let j=t.get(I);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,n.spotShadow[y]=j,n.spotShadowMap[y]=B,m++}y++}else if(I.isRectAreaLight){let z=e.get(I);z.color.copy(D).multiplyScalar(E),z.halfWidth.set(I.width*.5,0,0),z.halfHeight.set(0,I.height*.5,0),n.rectArea[g]=z,g++}else if(I.isPointLight){let z=e.get(I);if(z.color.copy(I.color).multiplyScalar(I.intensity),z.distance=I.distance,z.decay=I.decay,I.castShadow){let J=I.shadow,j=t.get(I);j.shadowIntensity=J.intensity,j.shadowBias=J.bias,j.shadowNormalBias=J.normalBias,j.shadowRadius=J.radius,j.shadowMapSize=J.mapSize,j.shadowCameraNear=J.camera.near,j.shadowCameraFar=J.camera.far,n.pointShadow[x]=j,n.pointShadowMap[x]=B,n.pointShadowMatrix[x]=I.shadow.matrix,w++}n.point[x]=z,x++}else if(I.isHemisphereLight){let z=e.get(I);z.skyColor.copy(I.color).multiplyScalar(E),z.groundColor.copy(I.groundColor).multiplyScalar(E),n.hemi[h]=z,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Be.LTC_FLOAT_1,n.rectAreaLTC2=Be.LTC_FLOAT_2):(n.rectAreaLTC1=Be.LTC_HALF_1,n.rectAreaLTC2=Be.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==p||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==h||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==m||T.numSpotMaps!==v||T.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=m+v-_,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,T.directionalLength=p,T.pointLength=x,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=h,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=m,T.numSpotMaps=v,T.numLightProbes=A,n.version=Zv++)}function l(c,u){let f=0,d=0,p=0,x=0,y=0,g=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let w=c[h];if(w.isDirectionalLight){let m=n.directional[f];m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),f++}else if(w.isSpotLight){let m=n.spot[p];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let m=n.rectArea[x];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),m.halfWidth.set(w.width*.5,0,0),m.halfHeight.set(0,w.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let m=n.point[d];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let m=n.hemi[y];m.direction.setFromMatrixPosition(w.matrixWorld),m.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function x0(i){let e=new Kv(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function $v(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new x0(i),e.set(r,[a])):s>=o.length?(a=new x0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var jv=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Qv=`uniform sampler2D shadow_pass;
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
}`;function ey(i,e,t){let n=new yo,r=new Ne,s=new Ne,o=new Tt,a=new bc({depthPacking:Up}),l=new Mc,c={},u=t.maxTextureSize,f={[Ri]:bn,[bn]:Ri,[gt]:gt},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Ne},radius:{value:4}},vertexShader:jv,fragmentShader:Qv}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new Qe;x.setAttribute("position",new tt(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new et(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=qa;let h=this.type;this.render=function(_,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),I=i.getActiveMipmapLevel(),D=i.state;D.setBlending(mr),D.buffers.depth.getReversed()===!0?D.buffers.color.setClear(0,0,0,0):D.buffers.color.setClear(1,1,1,1),D.buffers.depth.setTest(!0),D.setScissorTest(!1);let E=h!==Zi&&this.type===Zi,R=h===Zi&&this.type!==Zi;for(let B=0,z=_.length;B<z;B++){let J=_[B],j=J.shadow;if(j===void 0){console.warn("THREE.WebGLShadowMap:",J,"has no shadow.");continue}if(j.autoUpdate===!1&&j.needsUpdate===!1)continue;r.copy(j.mapSize);let ye=j.getFrameExtents();if(r.multiply(ye),s.copy(j.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,j.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,j.mapSize.y=s.y)),j.map===null||E===!0||R===!0){let pe=this.type!==Zi?{minFilter:qn,magFilter:qn}:{};j.map!==null&&j.map.dispose(),j.map=new hi(r.x,r.y,pe),j.map.texture.name=J.name+".shadowMap",j.camera.updateProjectionMatrix()}i.setRenderTarget(j.map),i.clear();let $=j.getViewportCount();for(let pe=0;pe<$;pe++){let re=j.getViewport(pe);o.set(s.x*re.x,s.y*re.y,s.x*re.z,s.y*re.w),D.viewport(o),j.updateMatrices(J,pe),n=j.getFrustum(),m(A,T,j.camera,J,this.type)}j.isPointLightShadow!==!0&&this.type===Zi&&b(j,T),j.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,I)};function b(_,A){let T=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new hi(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,T,d,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,T,p,y,null)}function w(_,A,T,S){let M=null,I=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(I!==void 0)M=I;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let D=M.uuid,E=A.uuid,R=c[D];R===void 0&&(R={},c[D]=R);let B=R[E];B===void 0&&(B=M.clone(),R[E]=B,A.addEventListener("dispose",v)),M=B}if(M.visible=A.visible,M.wireframe=A.wireframe,S===Zi?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let D=i.properties.get(M);D.light=T}return M}function m(_,A,T,S,M){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===Zi)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let E=e.update(_),R=_.material;if(Array.isArray(R)){let B=E.groups;for(let z=0,J=B.length;z<J;z++){let j=B[z],ye=R[j.materialIndex];if(ye&&ye.visible){let $=w(_,ye,S,M);_.onBeforeShadow(i,_,A,T,E,$,j),i.renderBufferDirect(T,null,E,$,_,j),_.onAfterShadow(i,_,A,T,E,$,j)}}}else if(R.visible){let B=w(_,R,S,M);_.onBeforeShadow(i,_,A,T,E,B,null),i.renderBufferDirect(T,null,E,B,_,null),_.onAfterShadow(i,_,A,T,E,B,null)}}let D=_.children;for(let E=0,R=D.length;E<R;E++)m(D[E],A,T,S,M)}function v(_){_.target.removeEventListener("dispose",v);for(let T in c){let S=c[T],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var ty={[Uc]:Fc,[Nc]:zc,[Bc]:kc,[hs]:Oc,[Fc]:Uc,[zc]:Nc,[kc]:Bc,[Oc]:hs};function ny(i,e){function t(){let H=!1,fe=new Tt,ie=null,Ae=new Tt(0,0,0,0);return{setMask:function(we){ie!==we&&!H&&(i.colorMask(we,we,we,we),ie=we)},setLocked:function(we){H=we},setClear:function(we,de,Le,ze,ft){ft===!0&&(we*=ze,de*=ze,Le*=ze),fe.set(we,de,Le,ze),Ae.equals(fe)===!1&&(i.clearColor(we,de,Le,ze),Ae.copy(fe))},reset:function(){H=!1,ie=null,Ae.set(-1,0,0,0)}}}function n(){let H=!1,fe=!1,ie=null,Ae=null,we=null;return{setReversed:function(de){if(fe!==de){let Le=e.get("EXT_clip_control");de?Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.ZERO_TO_ONE_EXT):Le.clipControlEXT(Le.LOWER_LEFT_EXT,Le.NEGATIVE_ONE_TO_ONE_EXT),fe=de;let ze=we;we=null,this.setClear(ze)}},getReversed:function(){return fe},setTest:function(de){de?V(i.DEPTH_TEST):se(i.DEPTH_TEST)},setMask:function(de){ie!==de&&!H&&(i.depthMask(de),ie=de)},setFunc:function(de){if(fe&&(de=ty[de]),Ae!==de){switch(de){case Uc:i.depthFunc(i.NEVER);break;case Fc:i.depthFunc(i.ALWAYS);break;case Nc:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case Bc:i.depthFunc(i.EQUAL);break;case Oc:i.depthFunc(i.GEQUAL);break;case zc:i.depthFunc(i.GREATER);break;case kc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Ae=de}},setLocked:function(de){H=de},setClear:function(de){we!==de&&(fe&&(de=1-de),i.clearDepth(de),we=de)},reset:function(){H=!1,ie=null,Ae=null,we=null,fe=!1}}}function r(){let H=!1,fe=null,ie=null,Ae=null,we=null,de=null,Le=null,ze=null,ft=null;return{setTest:function(ht){H||(ht?V(i.STENCIL_TEST):se(i.STENCIL_TEST))},setMask:function(ht){fe!==ht&&!H&&(i.stencilMask(ht),fe=ht)},setFunc:function(ht,Ct,zt){(ie!==ht||Ae!==Ct||we!==zt)&&(i.stencilFunc(ht,Ct,zt),ie=ht,Ae=Ct,we=zt)},setOp:function(ht,Ct,zt){(de!==ht||Le!==Ct||ze!==zt)&&(i.stencilOp(ht,Ct,zt),de=ht,Le=Ct,ze=zt)},setLocked:function(ht){H=ht},setClear:function(ht){ft!==ht&&(i.clearStencil(ht),ft=ht)},reset:function(){H=!1,fe=null,ie=null,Ae=null,we=null,de=null,Le=null,ze=null,ft=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,p=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new Ge(0,0,0),T=0,S=!1,M=null,I=null,D=null,E=null,R=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),z=!1,J=0,j=i.getParameter(i.VERSION);j.indexOf("WebGL")!==-1?(J=parseFloat(/^WebGL (\d)/.exec(j)[1]),z=J>=1):j.indexOf("OpenGL ES")!==-1&&(J=parseFloat(/^OpenGL ES (\d)/.exec(j)[1]),z=J>=2);let ye=null,$={},pe=i.getParameter(i.SCISSOR_BOX),re=i.getParameter(i.VIEWPORT),Q=new Tt().fromArray(pe),_e=new Tt().fromArray(re);function ce(H,fe,ie,Ae){let we=new Uint8Array(4),de=i.createTexture();i.bindTexture(H,de),i.texParameteri(H,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(H,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Le=0;Le<ie;Le++)H===i.TEXTURE_3D||H===i.TEXTURE_2D_ARRAY?i.texImage3D(fe,0,i.RGBA,1,1,Ae,0,i.RGBA,i.UNSIGNED_BYTE,we):i.texImage2D(fe+Le,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,we);return de}let Z={};Z[i.TEXTURE_2D]=ce(i.TEXTURE_2D,i.TEXTURE_2D,1),Z[i.TEXTURE_CUBE_MAP]=ce(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),Z[i.TEXTURE_2D_ARRAY]=ce(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),Z[i.TEXTURE_3D]=ce(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(hs),Ee(!1),ve(jf),V(i.CULL_FACE),ue(mr);function V(H){u[H]!==!0&&(i.enable(H),u[H]=!0)}function se(H){u[H]!==!1&&(i.disable(H),u[H]=!1)}function ge(H,fe){return f[H]!==fe?(i.bindFramebuffer(H,fe),f[H]=fe,H===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=fe),H===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=fe),!0):!1}function oe(H,fe){let ie=p,Ae=!1;if(H){ie=d.get(fe),ie===void 0&&(ie=[],d.set(fe,ie));let we=H.textures;if(ie.length!==we.length||ie[0]!==i.COLOR_ATTACHMENT0){for(let de=0,Le=we.length;de<Le;de++)ie[de]=i.COLOR_ATTACHMENT0+de;ie.length=we.length,Ae=!0}}else ie[0]!==i.BACK&&(ie[0]=i.BACK,Ae=!0);Ae&&i.drawBuffers(ie)}function Re(H){return x!==H?(i.useProgram(H),x=H,!0):!1}let Me={[Or]:i.FUNC_ADD,[op]:i.FUNC_SUBTRACT,[ap]:i.FUNC_REVERSE_SUBTRACT};Me[lp]=i.MIN,Me[cp]=i.MAX;let P={[up]:i.ZERO,[fp]:i.ONE,[hp]:i.SRC_COLOR,[tc]:i.SRC_ALPHA,[vp]:i.SRC_ALPHA_SATURATE,[gp]:i.DST_COLOR,[pp]:i.DST_ALPHA,[dp]:i.ONE_MINUS_SRC_COLOR,[nc]:i.ONE_MINUS_SRC_ALPHA,[xp]:i.ONE_MINUS_DST_COLOR,[mp]:i.ONE_MINUS_DST_ALPHA,[yp]:i.CONSTANT_COLOR,[_p]:i.ONE_MINUS_CONSTANT_COLOR,[bp]:i.CONSTANT_ALPHA,[Mp]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(H,fe,ie,Ae,we,de,Le,ze,ft,ht){if(H===mr){y===!0&&(se(i.BLEND),y=!1);return}if(y===!1&&(V(i.BLEND),y=!0),H!==sp){if(H!==g||ht!==S){if((h!==Or||m!==Or)&&(i.blendEquation(i.FUNC_ADD),h=Or,m=Or),ht)switch(H){case fs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFunc(i.ONE,i.ONE);break;case Qf:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case eh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}else switch(H){case fs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Pn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Qf:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case eh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",H);break}b=null,w=null,v=null,_=null,A.set(0,0,0),T=0,g=H,S=ht}return}we=we||fe,de=de||ie,Le=Le||Ae,(fe!==h||we!==m)&&(i.blendEquationSeparate(Me[fe],Me[we]),h=fe,m=we),(ie!==b||Ae!==w||de!==v||Le!==_)&&(i.blendFuncSeparate(P[ie],P[Ae],P[de],P[Le]),b=ie,w=Ae,v=de,_=Le),(ze.equals(A)===!1||ft!==T)&&(i.blendColor(ze.r,ze.g,ze.b,ft),A.copy(ze),T=ft),g=H,S=!1}function xe(H,fe){H.side===gt?se(i.CULL_FACE):V(i.CULL_FACE);let ie=H.side===bn;fe&&(ie=!ie),Ee(ie),H.blending===fs&&H.transparent===!1?ue(mr):ue(H.blending,H.blendEquation,H.blendSrc,H.blendDst,H.blendEquationAlpha,H.blendSrcAlpha,H.blendDstAlpha,H.blendColor,H.blendAlpha,H.premultipliedAlpha),o.setFunc(H.depthFunc),o.setTest(H.depthTest),o.setMask(H.depthWrite),s.setMask(H.colorWrite);let Ae=H.stencilWrite;a.setTest(Ae),Ae&&(a.setMask(H.stencilWriteMask),a.setFunc(H.stencilFunc,H.stencilRef,H.stencilFuncMask),a.setOp(H.stencilFail,H.stencilZFail,H.stencilZPass)),Ie(H.polygonOffset,H.polygonOffsetFactor,H.polygonOffsetUnits),H.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):se(i.SAMPLE_ALPHA_TO_COVERAGE)}function Ee(H){M!==H&&(H?i.frontFace(i.CW):i.frontFace(i.CCW),M=H)}function ve(H){H!==np?(V(i.CULL_FACE),H!==I&&(H===jf?i.cullFace(i.BACK):H===ip?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):se(i.CULL_FACE),I=H}function De(H){H!==D&&(z&&i.lineWidth(H),D=H)}function Ie(H,fe,ie){H?(V(i.POLYGON_OFFSET_FILL),(E!==fe||R!==ie)&&(i.polygonOffset(fe,ie),E=fe,R=ie)):se(i.POLYGON_OFFSET_FILL)}function Ce(H){H?V(i.SCISSOR_TEST):se(i.SCISSOR_TEST)}function We(H){H===void 0&&(H=i.TEXTURE0+B-1),ye!==H&&(i.activeTexture(H),ye=H)}function Ye(H,fe,ie){ie===void 0&&(ye===null?ie=i.TEXTURE0+B-1:ie=ye);let Ae=$[ie];Ae===void 0&&(Ae={type:void 0,texture:void 0},$[ie]=Ae),(Ae.type!==H||Ae.texture!==fe)&&(ye!==ie&&(i.activeTexture(ie),ye=ie),i.bindTexture(H,fe||Z[H]),Ae.type=H,Ae.texture=fe)}function k(){let H=$[ye];H!==void 0&&H.type!==void 0&&(i.bindTexture(H.type,null),H.type=void 0,H.texture=void 0)}function L(){try{i.compressedTexImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function ne(){try{i.compressedTexImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function q(){try{i.texSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function te(){try{i.texSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function C(){try{i.compressedTexSubImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function W(){try{i.compressedTexSubImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function F(){try{i.texStorage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function Y(){try{i.texStorage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function U(){try{i.texImage2D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function O(){try{i.texImage3D(...arguments)}catch(H){console.error("THREE.WebGLState:",H)}}function G(H){Q.equals(H)===!1&&(i.scissor(H.x,H.y,H.z,H.w),Q.copy(H))}function K(H){_e.equals(H)===!1&&(i.viewport(H.x,H.y,H.z,H.w),_e.copy(H))}function me(H,fe){let ie=c.get(fe);ie===void 0&&(ie=new WeakMap,c.set(fe,ie));let Ae=ie.get(H);Ae===void 0&&(Ae=i.getUniformBlockIndex(fe,H.name),ie.set(H,Ae))}function ee(H,fe){let Ae=c.get(fe).get(H);l.get(fe)!==Ae&&(i.uniformBlockBinding(fe,Ae,H.__bindingPointIndex),l.set(fe,Ae))}function he(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ye=null,$={},f={},d=new WeakMap,p=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new Ge(0,0,0),T=0,S=!1,M=null,I=null,D=null,E=null,R=null,Q.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:V,disable:se,bindFramebuffer:ge,drawBuffers:oe,useProgram:Re,setBlending:ue,setMaterial:xe,setFlipSided:Ee,setCullFace:ve,setLineWidth:De,setPolygonOffset:Ie,setScissorTest:Ce,activeTexture:We,bindTexture:Ye,unbindTexture:k,compressedTexImage2D:L,compressedTexImage3D:ne,texImage2D:U,texImage3D:O,updateUBOMapping:me,uniformBlockBinding:ee,texStorage2D:F,texStorage3D:Y,texSubImage2D:q,texSubImage3D:te,compressedTexSubImage2D:C,compressedTexSubImage3D:W,scissor:G,viewport:K,reset:he}}function iy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Ne,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(k,L){return p?new OffscreenCanvas(k,L):uo("canvas")}function y(k,L,ne){let q=1,te=Ye(k);if((te.width>ne||te.height>ne)&&(q=ne/Math.max(te.width,te.height)),q<1)if(typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&k instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&k instanceof ImageBitmap||typeof VideoFrame<"u"&&k instanceof VideoFrame){let C=Math.floor(q*te.width),W=Math.floor(q*te.height);f===void 0&&(f=x(C,W));let F=L?x(C,W):f;return F.width=C,F.height=W,F.getContext("2d").drawImage(k,0,0,C,W),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+C+"x"+W+")."),F}else return"data"in k&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),k;return k}function g(k){return k.generateMipmaps}function h(k){i.generateMipmap(k)}function b(k){return k.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:k.isWebGL3DRenderTarget?i.TEXTURE_3D:k.isWebGLArrayRenderTarget||k.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(k,L,ne,q,te=!1){if(k!==null){if(i[k]!==void 0)return i[k];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+k+"'")}let C=L;if(L===i.RED&&(ne===i.FLOAT&&(C=i.R32F),ne===i.HALF_FLOAT&&(C=i.R16F),ne===i.UNSIGNED_BYTE&&(C=i.R8)),L===i.RED_INTEGER&&(ne===i.UNSIGNED_BYTE&&(C=i.R8UI),ne===i.UNSIGNED_SHORT&&(C=i.R16UI),ne===i.UNSIGNED_INT&&(C=i.R32UI),ne===i.BYTE&&(C=i.R8I),ne===i.SHORT&&(C=i.R16I),ne===i.INT&&(C=i.R32I)),L===i.RG&&(ne===i.FLOAT&&(C=i.RG32F),ne===i.HALF_FLOAT&&(C=i.RG16F),ne===i.UNSIGNED_BYTE&&(C=i.RG8)),L===i.RG_INTEGER&&(ne===i.UNSIGNED_BYTE&&(C=i.RG8UI),ne===i.UNSIGNED_SHORT&&(C=i.RG16UI),ne===i.UNSIGNED_INT&&(C=i.RG32UI),ne===i.BYTE&&(C=i.RG8I),ne===i.SHORT&&(C=i.RG16I),ne===i.INT&&(C=i.RG32I)),L===i.RGB_INTEGER&&(ne===i.UNSIGNED_BYTE&&(C=i.RGB8UI),ne===i.UNSIGNED_SHORT&&(C=i.RGB16UI),ne===i.UNSIGNED_INT&&(C=i.RGB32UI),ne===i.BYTE&&(C=i.RGB8I),ne===i.SHORT&&(C=i.RGB16I),ne===i.INT&&(C=i.RGB32I)),L===i.RGBA_INTEGER&&(ne===i.UNSIGNED_BYTE&&(C=i.RGBA8UI),ne===i.UNSIGNED_SHORT&&(C=i.RGBA16UI),ne===i.UNSIGNED_INT&&(C=i.RGBA32UI),ne===i.BYTE&&(C=i.RGBA8I),ne===i.SHORT&&(C=i.RGBA16I),ne===i.INT&&(C=i.RGBA32I)),L===i.RGB&&(ne===i.UNSIGNED_INT_5_9_9_9_REV&&(C=i.RGB9_E5),ne===i.UNSIGNED_INT_10F_11F_11F_REV&&(C=i.R11F_G11F_B10F)),L===i.RGBA){let W=te?Aa:pt.getTransfer(q);ne===i.FLOAT&&(C=i.RGBA32F),ne===i.HALF_FLOAT&&(C=i.RGBA16F),ne===i.UNSIGNED_BYTE&&(C=W===At?i.SRGB8_ALPHA8:i.RGBA8),ne===i.UNSIGNED_SHORT_4_4_4_4&&(C=i.RGBA4),ne===i.UNSIGNED_SHORT_5_5_5_1&&(C=i.RGB5_A1)}return(C===i.R16F||C===i.R32F||C===i.RG16F||C===i.RG32F||C===i.RGBA16F||C===i.RGBA32F)&&e.get("EXT_color_buffer_float"),C}function m(k,L){let ne;return k?L===null||L===Ji||L===Eo?ne=i.DEPTH24_STENCIL8:L===Di?ne=i.DEPTH32F_STENCIL8:L===To&&(ne=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):L===null||L===Ji||L===Eo?ne=i.DEPTH_COMPONENT24:L===Di?ne=i.DEPTH_COMPONENT32F:L===To&&(ne=i.DEPTH_COMPONENT16),ne}function v(k,L){return g(k)===!0||k.isFramebufferTexture&&k.minFilter!==qn&&k.minFilter!==Yt?Math.log2(Math.max(L.width,L.height))+1:k.mipmaps!==void 0&&k.mipmaps.length>0?k.mipmaps.length:k.isCompressedTexture&&Array.isArray(k.image)?L.mipmaps.length:1}function _(k){let L=k.target;L.removeEventListener("dispose",_),T(L),L.isVideoTexture&&u.delete(L)}function A(k){let L=k.target;L.removeEventListener("dispose",A),M(L)}function T(k){let L=n.get(k);if(L.__webglInit===void 0)return;let ne=k.source,q=d.get(ne);if(q){let te=q[L.__cacheKey];te.usedTimes--,te.usedTimes===0&&S(k),Object.keys(q).length===0&&d.delete(ne)}n.remove(k)}function S(k){let L=n.get(k);i.deleteTexture(L.__webglTexture);let ne=k.source,q=d.get(ne);delete q[L.__cacheKey],o.memory.textures--}function M(k){let L=n.get(k);if(k.depthTexture&&(k.depthTexture.dispose(),n.remove(k.depthTexture)),k.isWebGLCubeRenderTarget)for(let q=0;q<6;q++){if(Array.isArray(L.__webglFramebuffer[q]))for(let te=0;te<L.__webglFramebuffer[q].length;te++)i.deleteFramebuffer(L.__webglFramebuffer[q][te]);else i.deleteFramebuffer(L.__webglFramebuffer[q]);L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer[q])}else{if(Array.isArray(L.__webglFramebuffer))for(let q=0;q<L.__webglFramebuffer.length;q++)i.deleteFramebuffer(L.__webglFramebuffer[q]);else i.deleteFramebuffer(L.__webglFramebuffer);if(L.__webglDepthbuffer&&i.deleteRenderbuffer(L.__webglDepthbuffer),L.__webglMultisampledFramebuffer&&i.deleteFramebuffer(L.__webglMultisampledFramebuffer),L.__webglColorRenderbuffer)for(let q=0;q<L.__webglColorRenderbuffer.length;q++)L.__webglColorRenderbuffer[q]&&i.deleteRenderbuffer(L.__webglColorRenderbuffer[q]);L.__webglDepthRenderbuffer&&i.deleteRenderbuffer(L.__webglDepthRenderbuffer)}let ne=k.textures;for(let q=0,te=ne.length;q<te;q++){let C=n.get(ne[q]);C.__webglTexture&&(i.deleteTexture(C.__webglTexture),o.memory.textures--),n.remove(ne[q])}n.remove(k)}let I=0;function D(){I=0}function E(){let k=I;return k>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+k+" texture units while this GPU supports only "+r.maxTextures),I+=1,k}function R(k){let L=[];return L.push(k.wrapS),L.push(k.wrapT),L.push(k.wrapR||0),L.push(k.magFilter),L.push(k.minFilter),L.push(k.anisotropy),L.push(k.internalFormat),L.push(k.format),L.push(k.type),L.push(k.generateMipmaps),L.push(k.premultiplyAlpha),L.push(k.flipY),L.push(k.unpackAlignment),L.push(k.colorSpace),L.join()}function B(k,L){let ne=n.get(k);if(k.isVideoTexture&&Ce(k),k.isRenderTargetTexture===!1&&k.isExternalTexture!==!0&&k.version>0&&ne.__version!==k.version){let q=k.image;if(q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{Z(ne,k,L);return}}else k.isExternalTexture&&(ne.__webglTexture=k.sourceTexture?k.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ne.__webglTexture,i.TEXTURE0+L)}function z(k,L){let ne=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ne.__version!==k.version){Z(ne,k,L);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ne.__webglTexture,i.TEXTURE0+L)}function J(k,L){let ne=n.get(k);if(k.isRenderTargetTexture===!1&&k.version>0&&ne.__version!==k.version){Z(ne,k,L);return}t.bindTexture(i.TEXTURE_3D,ne.__webglTexture,i.TEXTURE0+L)}function j(k,L){let ne=n.get(k);if(k.version>0&&ne.__version!==k.version){V(ne,k,L);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ne.__webglTexture,i.TEXTURE0+L)}let ye={[On]:i.REPEAT,[Nr]:i.CLAMP_TO_EDGE,[Wi]:i.MIRRORED_REPEAT},$={[qn]:i.NEAREST,[Dp]:i.NEAREST_MIPMAP_NEAREST,[Za]:i.NEAREST_MIPMAP_LINEAR,[Yt]:i.LINEAR,[Hc]:i.LINEAR_MIPMAP_NEAREST,[Mn]:i.LINEAR_MIPMAP_LINEAR},pe={[Np]:i.NEVER,[Gp]:i.ALWAYS,[Bp]:i.LESS,[uh]:i.LEQUAL,[Op]:i.EQUAL,[Vp]:i.GEQUAL,[zp]:i.GREATER,[kp]:i.NOTEQUAL};function re(k,L){if(L.type===Di&&e.has("OES_texture_float_linear")===!1&&(L.magFilter===Yt||L.magFilter===Hc||L.magFilter===Za||L.magFilter===Mn||L.minFilter===Yt||L.minFilter===Hc||L.minFilter===Za||L.minFilter===Mn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(k,i.TEXTURE_WRAP_S,ye[L.wrapS]),i.texParameteri(k,i.TEXTURE_WRAP_T,ye[L.wrapT]),(k===i.TEXTURE_3D||k===i.TEXTURE_2D_ARRAY)&&i.texParameteri(k,i.TEXTURE_WRAP_R,ye[L.wrapR]),i.texParameteri(k,i.TEXTURE_MAG_FILTER,$[L.magFilter]),i.texParameteri(k,i.TEXTURE_MIN_FILTER,$[L.minFilter]),L.compareFunction&&(i.texParameteri(k,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(k,i.TEXTURE_COMPARE_FUNC,pe[L.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(L.magFilter===qn||L.minFilter!==Za&&L.minFilter!==Mn||L.type===Di&&e.has("OES_texture_float_linear")===!1)return;if(L.anisotropy>1||n.get(L).__currentAnisotropy){let ne=e.get("EXT_texture_filter_anisotropic");i.texParameterf(k,ne.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(L.anisotropy,r.getMaxAnisotropy())),n.get(L).__currentAnisotropy=L.anisotropy}}}function Q(k,L){let ne=!1;k.__webglInit===void 0&&(k.__webglInit=!0,L.addEventListener("dispose",_));let q=L.source,te=d.get(q);te===void 0&&(te={},d.set(q,te));let C=R(L);if(C!==k.__cacheKey){te[C]===void 0&&(te[C]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ne=!0),te[C].usedTimes++;let W=te[k.__cacheKey];W!==void 0&&(te[k.__cacheKey].usedTimes--,W.usedTimes===0&&S(L)),k.__cacheKey=C,k.__webglTexture=te[C].texture}return ne}function _e(k,L,ne){return Math.floor(Math.floor(k/ne)/L)}function ce(k,L,ne,q){let C=k.updateRanges;if(C.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,L.width,L.height,ne,q,L.data);else{C.sort((O,G)=>O.start-G.start);let W=0;for(let O=1;O<C.length;O++){let G=C[W],K=C[O],me=G.start+G.count,ee=_e(K.start,L.width,4),he=_e(G.start,L.width,4);K.start<=me+1&&ee===he&&_e(K.start+K.count-1,L.width,4)===ee?G.count=Math.max(G.count,K.start+K.count-G.start):(++W,C[W]=K)}C.length=W+1;let F=i.getParameter(i.UNPACK_ROW_LENGTH),Y=i.getParameter(i.UNPACK_SKIP_PIXELS),U=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,L.width);for(let O=0,G=C.length;O<G;O++){let K=C[O],me=Math.floor(K.start/4),ee=Math.ceil(K.count/4),he=me%L.width,H=Math.floor(me/L.width),fe=ee,ie=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,he),i.pixelStorei(i.UNPACK_SKIP_ROWS,H),t.texSubImage2D(i.TEXTURE_2D,0,he,H,fe,ie,ne,q,L.data)}k.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,F),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Y),i.pixelStorei(i.UNPACK_SKIP_ROWS,U)}}function Z(k,L,ne){let q=i.TEXTURE_2D;(L.isDataArrayTexture||L.isCompressedArrayTexture)&&(q=i.TEXTURE_2D_ARRAY),L.isData3DTexture&&(q=i.TEXTURE_3D);let te=Q(k,L),C=L.source;t.bindTexture(q,k.__webglTexture,i.TEXTURE0+ne);let W=n.get(C);if(C.version!==W.__version||te===!0){t.activeTexture(i.TEXTURE0+ne);let F=pt.getPrimaries(pt.workingColorSpace),Y=L.colorSpace===Li?null:pt.getPrimaries(L.colorSpace),U=L.colorSpace===Li||F===Y?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,U);let O=y(L.image,!1,r.maxTextureSize);O=We(L,O);let G=s.convert(L.format,L.colorSpace),K=s.convert(L.type),me=w(L.internalFormat,G,K,L.colorSpace,L.isVideoTexture);re(q,L);let ee,he=L.mipmaps,H=L.isVideoTexture!==!0,fe=W.__version===void 0||te===!0,ie=C.dataReady,Ae=v(L,O);if(L.isDepthTexture)me=m(L.format===Co,L.type),fe&&(H?t.texStorage2D(i.TEXTURE_2D,1,me,O.width,O.height):t.texImage2D(i.TEXTURE_2D,0,me,O.width,O.height,0,G,K,null));else if(L.isDataTexture)if(he.length>0){H&&fe&&t.texStorage2D(i.TEXTURE_2D,Ae,me,he[0].width,he[0].height);for(let we=0,de=he.length;we<de;we++)ee=he[we],H?ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ee.width,ee.height,G,K,ee.data):t.texImage2D(i.TEXTURE_2D,we,me,ee.width,ee.height,0,G,K,ee.data);L.generateMipmaps=!1}else H?(fe&&t.texStorage2D(i.TEXTURE_2D,Ae,me,O.width,O.height),ie&&ce(L,O,G,K)):t.texImage2D(i.TEXTURE_2D,0,me,O.width,O.height,0,G,K,O.data);else if(L.isCompressedTexture)if(L.isCompressedArrayTexture){H&&fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,me,he[0].width,he[0].height,O.depth);for(let we=0,de=he.length;we<de;we++)if(ee=he[we],L.format!==kn)if(G!==null)if(H){if(ie)if(L.layerUpdates.size>0){let Le=xh(ee.width,ee.height,L.format,L.type);for(let ze of L.layerUpdates){let ft=ee.data.subarray(ze*Le/ee.data.BYTES_PER_ELEMENT,(ze+1)*Le/ee.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,ze,ee.width,ee.height,1,G,ft)}L.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,ee.width,ee.height,O.depth,G,ee.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,we,me,ee.width,ee.height,O.depth,0,ee.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else H?ie&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,we,0,0,0,ee.width,ee.height,O.depth,G,K,ee.data):t.texImage3D(i.TEXTURE_2D_ARRAY,we,me,ee.width,ee.height,O.depth,0,G,K,ee.data)}else{H&&fe&&t.texStorage2D(i.TEXTURE_2D,Ae,me,he[0].width,he[0].height);for(let we=0,de=he.length;we<de;we++)ee=he[we],L.format!==kn?G!==null?H?ie&&t.compressedTexSubImage2D(i.TEXTURE_2D,we,0,0,ee.width,ee.height,G,ee.data):t.compressedTexImage2D(i.TEXTURE_2D,we,me,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):H?ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,ee.width,ee.height,G,K,ee.data):t.texImage2D(i.TEXTURE_2D,we,me,ee.width,ee.height,0,G,K,ee.data)}else if(L.isDataArrayTexture)if(H){if(fe&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Ae,me,O.width,O.height,O.depth),ie)if(L.layerUpdates.size>0){let we=xh(O.width,O.height,L.format,L.type);for(let de of L.layerUpdates){let Le=O.data.subarray(de*we/O.data.BYTES_PER_ELEMENT,(de+1)*we/O.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,de,O.width,O.height,1,G,K,Le)}L.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,O.width,O.height,O.depth,G,K,O.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,me,O.width,O.height,O.depth,0,G,K,O.data);else if(L.isData3DTexture)H?(fe&&t.texStorage3D(i.TEXTURE_3D,Ae,me,O.width,O.height,O.depth),ie&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,O.width,O.height,O.depth,G,K,O.data)):t.texImage3D(i.TEXTURE_3D,0,me,O.width,O.height,O.depth,0,G,K,O.data);else if(L.isFramebufferTexture){if(fe)if(H)t.texStorage2D(i.TEXTURE_2D,Ae,me,O.width,O.height);else{let we=O.width,de=O.height;for(let Le=0;Le<Ae;Le++)t.texImage2D(i.TEXTURE_2D,Le,me,we,de,0,G,K,null),we>>=1,de>>=1}}else if(he.length>0){if(H&&fe){let we=Ye(he[0]);t.texStorage2D(i.TEXTURE_2D,Ae,me,we.width,we.height)}for(let we=0,de=he.length;we<de;we++)ee=he[we],H?ie&&t.texSubImage2D(i.TEXTURE_2D,we,0,0,G,K,ee):t.texImage2D(i.TEXTURE_2D,we,me,G,K,ee);L.generateMipmaps=!1}else if(H){if(fe){let we=Ye(O);t.texStorage2D(i.TEXTURE_2D,Ae,me,we.width,we.height)}ie&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,G,K,O)}else t.texImage2D(i.TEXTURE_2D,0,me,G,K,O);g(L)&&h(q),W.__version=C.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function V(k,L,ne){if(L.image.length!==6)return;let q=Q(k,L),te=L.source;t.bindTexture(i.TEXTURE_CUBE_MAP,k.__webglTexture,i.TEXTURE0+ne);let C=n.get(te);if(te.version!==C.__version||q===!0){t.activeTexture(i.TEXTURE0+ne);let W=pt.getPrimaries(pt.workingColorSpace),F=L.colorSpace===Li?null:pt.getPrimaries(L.colorSpace),Y=L.colorSpace===Li||W===F?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,L.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,L.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,L.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Y);let U=L.isCompressedTexture||L.image[0].isCompressedTexture,O=L.image[0]&&L.image[0].isDataTexture,G=[];for(let de=0;de<6;de++)!U&&!O?G[de]=y(L.image[de],!0,r.maxCubemapSize):G[de]=O?L.image[de].image:L.image[de],G[de]=We(L,G[de]);let K=G[0],me=s.convert(L.format,L.colorSpace),ee=s.convert(L.type),he=w(L.internalFormat,me,ee,L.colorSpace),H=L.isVideoTexture!==!0,fe=C.__version===void 0||q===!0,ie=te.dataReady,Ae=v(L,K);re(i.TEXTURE_CUBE_MAP,L);let we;if(U){H&&fe&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,he,K.width,K.height);for(let de=0;de<6;de++){we=G[de].mipmaps;for(let Le=0;Le<we.length;Le++){let ze=we[Le];L.format!==kn?me!==null?H?ie&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,0,0,ze.width,ze.height,me,ze.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,he,ze.width,ze.height,0,ze.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):H?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,0,0,ze.width,ze.height,me,ee,ze.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le,he,ze.width,ze.height,0,me,ee,ze.data)}}}else{if(we=L.mipmaps,H&&fe){we.length>0&&Ae++;let de=Ye(G[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Ae,he,de.width,de.height)}for(let de=0;de<6;de++)if(O){H?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,G[de].width,G[de].height,me,ee,G[de].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,G[de].width,G[de].height,0,me,ee,G[de].data);for(let Le=0;Le<we.length;Le++){let ft=we[Le].image[de].image;H?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,0,0,ft.width,ft.height,me,ee,ft.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,he,ft.width,ft.height,0,me,ee,ft.data)}}else{H?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,0,0,me,ee,G[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,0,he,me,ee,G[de]);for(let Le=0;Le<we.length;Le++){let ze=we[Le];H?ie&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,0,0,me,ee,ze.image[de]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+de,Le+1,he,me,ee,ze.image[de])}}}g(L)&&h(i.TEXTURE_CUBE_MAP),C.__version=te.version,L.onUpdate&&L.onUpdate(L)}k.__version=L.version}function se(k,L,ne,q,te,C){let W=s.convert(ne.format,ne.colorSpace),F=s.convert(ne.type),Y=w(ne.internalFormat,W,F,ne.colorSpace),U=n.get(L),O=n.get(ne);if(O.__renderTarget=L,!U.__hasExternalTextures){let G=Math.max(1,L.width>>C),K=Math.max(1,L.height>>C);te===i.TEXTURE_3D||te===i.TEXTURE_2D_ARRAY?t.texImage3D(te,C,Y,G,K,L.depth,0,W,F,null):t.texImage2D(te,C,Y,G,K,0,W,F,null)}t.bindFramebuffer(i.FRAMEBUFFER,k),Ie(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,q,te,O.__webglTexture,0,De(L)):(te===i.TEXTURE_2D||te>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,q,te,O.__webglTexture,C),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(k,L,ne){if(i.bindRenderbuffer(i.RENDERBUFFER,k),L.depthBuffer){let q=L.depthTexture,te=q&&q.isDepthTexture?q.type:null,C=m(L.stencilBuffer,te),W=L.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,F=De(L);Ie(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,F,C,L.width,L.height):ne?i.renderbufferStorageMultisample(i.RENDERBUFFER,F,C,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,C,L.width,L.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,W,i.RENDERBUFFER,k)}else{let q=L.textures;for(let te=0;te<q.length;te++){let C=q[te],W=s.convert(C.format,C.colorSpace),F=s.convert(C.type),Y=w(C.internalFormat,W,F,C.colorSpace),U=De(L);ne&&Ie(L)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,U,Y,L.width,L.height):Ie(L)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,U,Y,L.width,L.height):i.renderbufferStorage(i.RENDERBUFFER,Y,L.width,L.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function oe(k,L){if(L&&L.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,k),!(L.depthTexture&&L.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let q=n.get(L.depthTexture);q.__renderTarget=L,(!q.__webglTexture||L.depthTexture.image.width!==L.width||L.depthTexture.image.height!==L.height)&&(L.depthTexture.image.width=L.width,L.depthTexture.image.height=L.height,L.depthTexture.needsUpdate=!0),B(L.depthTexture,0);let te=q.__webglTexture,C=De(L);if(L.depthTexture.format===co)Ie(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,te,0);else if(L.depthTexture.format===Co)Ie(L)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0,C):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Re(k){let L=n.get(k),ne=k.isWebGLCubeRenderTarget===!0;if(L.__boundDepthTexture!==k.depthTexture){let q=k.depthTexture;if(L.__depthDisposeCallback&&L.__depthDisposeCallback(),q){let te=()=>{delete L.__boundDepthTexture,delete L.__depthDisposeCallback,q.removeEventListener("dispose",te)};q.addEventListener("dispose",te),L.__depthDisposeCallback=te}L.__boundDepthTexture=q}if(k.depthTexture&&!L.__autoAllocateDepthBuffer){if(ne)throw new Error("target.depthTexture not supported in Cube render targets");let q=k.texture.mipmaps;q&&q.length>0?oe(L.__webglFramebuffer[0],k):oe(L.__webglFramebuffer,k)}else if(ne){L.__webglDepthbuffer=[];for(let q=0;q<6;q++)if(t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[q]),L.__webglDepthbuffer[q]===void 0)L.__webglDepthbuffer[q]=i.createRenderbuffer(),ge(L.__webglDepthbuffer[q],k,!1);else{let te=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=L.__webglDepthbuffer[q];i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,C)}}else{let q=k.texture.mipmaps;if(q&&q.length>0?t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,L.__webglFramebuffer),L.__webglDepthbuffer===void 0)L.__webglDepthbuffer=i.createRenderbuffer(),ge(L.__webglDepthbuffer,k,!1);else{let te=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,C=L.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,C),i.framebufferRenderbuffer(i.FRAMEBUFFER,te,i.RENDERBUFFER,C)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function Me(k,L,ne){let q=n.get(k);L!==void 0&&se(q.__webglFramebuffer,k,k.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ne!==void 0&&Re(k)}function P(k){let L=k.texture,ne=n.get(k),q=n.get(L);k.addEventListener("dispose",A);let te=k.textures,C=k.isWebGLCubeRenderTarget===!0,W=te.length>1;if(W||(q.__webglTexture===void 0&&(q.__webglTexture=i.createTexture()),q.__version=L.version,o.memory.textures++),C){ne.__webglFramebuffer=[];for(let F=0;F<6;F++)if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer[F]=[];for(let Y=0;Y<L.mipmaps.length;Y++)ne.__webglFramebuffer[F][Y]=i.createFramebuffer()}else ne.__webglFramebuffer[F]=i.createFramebuffer()}else{if(L.mipmaps&&L.mipmaps.length>0){ne.__webglFramebuffer=[];for(let F=0;F<L.mipmaps.length;F++)ne.__webglFramebuffer[F]=i.createFramebuffer()}else ne.__webglFramebuffer=i.createFramebuffer();if(W)for(let F=0,Y=te.length;F<Y;F++){let U=n.get(te[F]);U.__webglTexture===void 0&&(U.__webglTexture=i.createTexture(),o.memory.textures++)}if(k.samples>0&&Ie(k)===!1){ne.__webglMultisampledFramebuffer=i.createFramebuffer(),ne.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ne.__webglMultisampledFramebuffer);for(let F=0;F<te.length;F++){let Y=te[F];ne.__webglColorRenderbuffer[F]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ne.__webglColorRenderbuffer[F]);let U=s.convert(Y.format,Y.colorSpace),O=s.convert(Y.type),G=w(Y.internalFormat,U,O,Y.colorSpace,k.isXRRenderTarget===!0),K=De(k);i.renderbufferStorageMultisample(i.RENDERBUFFER,K,G,k.width,k.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+F,i.RENDERBUFFER,ne.__webglColorRenderbuffer[F])}i.bindRenderbuffer(i.RENDERBUFFER,null),k.depthBuffer&&(ne.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(ne.__webglDepthRenderbuffer,k,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(C){t.bindTexture(i.TEXTURE_CUBE_MAP,q.__webglTexture),re(i.TEXTURE_CUBE_MAP,L);for(let F=0;F<6;F++)if(L.mipmaps&&L.mipmaps.length>0)for(let Y=0;Y<L.mipmaps.length;Y++)se(ne.__webglFramebuffer[F][Y],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,Y);else se(ne.__webglFramebuffer[F],k,L,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+F,0);g(L)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(W){for(let F=0,Y=te.length;F<Y;F++){let U=te[F],O=n.get(U),G=i.TEXTURE_2D;(k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(G=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(G,O.__webglTexture),re(G,U),se(ne.__webglFramebuffer,k,U,i.COLOR_ATTACHMENT0+F,G,0),g(U)&&h(G)}t.unbindTexture()}else{let F=i.TEXTURE_2D;if((k.isWebGL3DRenderTarget||k.isWebGLArrayRenderTarget)&&(F=k.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(F,q.__webglTexture),re(F,L),L.mipmaps&&L.mipmaps.length>0)for(let Y=0;Y<L.mipmaps.length;Y++)se(ne.__webglFramebuffer[Y],k,L,i.COLOR_ATTACHMENT0,F,Y);else se(ne.__webglFramebuffer,k,L,i.COLOR_ATTACHMENT0,F,0);g(L)&&h(F),t.unbindTexture()}k.depthBuffer&&Re(k)}function ue(k){let L=k.textures;for(let ne=0,q=L.length;ne<q;ne++){let te=L[ne];if(g(te)){let C=b(k),W=n.get(te).__webglTexture;t.bindTexture(C,W),h(C),t.unbindTexture()}}}let xe=[],Ee=[];function ve(k){if(k.samples>0){if(Ie(k)===!1){let L=k.textures,ne=k.width,q=k.height,te=i.COLOR_BUFFER_BIT,C=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,W=n.get(k),F=L.length>1;if(F)for(let U=0;U<L.length;U++)t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,W.__webglMultisampledFramebuffer);let Y=k.texture.mipmaps;Y&&Y.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglFramebuffer);for(let U=0;U<L.length;U++){if(k.resolveDepthBuffer&&(k.depthBuffer&&(te|=i.DEPTH_BUFFER_BIT),k.stencilBuffer&&k.resolveStencilBuffer&&(te|=i.STENCIL_BUFFER_BIT)),F){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,W.__webglColorRenderbuffer[U]);let O=n.get(L[U]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,O,0)}i.blitFramebuffer(0,0,ne,q,0,0,ne,q,te,i.NEAREST),l===!0&&(xe.length=0,Ee.length=0,xe.push(i.COLOR_ATTACHMENT0+U),k.depthBuffer&&k.resolveDepthBuffer===!1&&(xe.push(C),Ee.push(C),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Ee)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),F)for(let U=0;U<L.length;U++){t.bindFramebuffer(i.FRAMEBUFFER,W.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.RENDERBUFFER,W.__webglColorRenderbuffer[U]);let O=n.get(L[U]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,W.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+U,i.TEXTURE_2D,O,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,W.__webglMultisampledFramebuffer)}else if(k.depthBuffer&&k.resolveDepthBuffer===!1&&l){let L=k.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[L])}}}function De(k){return Math.min(r.maxSamples,k.samples)}function Ie(k){let L=n.get(k);return k.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&L.__useRenderToTexture!==!1}function Ce(k){let L=o.render.frame;u.get(k)!==L&&(u.set(k,L),k.update())}function We(k,L){let ne=k.colorSpace,q=k.format,te=k.type;return k.isCompressedTexture===!0||k.isVideoTexture===!0||ne!==ds&&ne!==Li&&(pt.getTransfer(ne)===At?(q!==kn||te!==Pi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ne)),L}function Ye(k){return typeof HTMLImageElement<"u"&&k instanceof HTMLImageElement?(c.width=k.naturalWidth||k.width,c.height=k.naturalHeight||k.height):typeof VideoFrame<"u"&&k instanceof VideoFrame?(c.width=k.displayWidth,c.height=k.displayHeight):(c.width=k.width,c.height=k.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=D,this.setTexture2D=B,this.setTexture2DArray=z,this.setTexture3D=J,this.setTextureCube=j,this.rebindTextures=Me,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=ve,this.setupDepthRenderbuffer=Re,this.setupFrameBufferTexture=se,this.useMultisampledRTT=Ie}function ry(i,e){function t(n,r=Li){let s,o=pt.getTransfer(r);if(n===Pi)return i.UNSIGNED_BYTE;if(n===Xc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===qc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===sh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===oh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===ih)return i.BYTE;if(n===rh)return i.SHORT;if(n===To)return i.UNSIGNED_SHORT;if(n===Wc)return i.INT;if(n===Ji)return i.UNSIGNED_INT;if(n===Di)return i.FLOAT;if(n===Ao)return i.HALF_FLOAT;if(n===ah)return i.ALPHA;if(n===lh)return i.RGB;if(n===kn)return i.RGBA;if(n===co)return i.DEPTH_COMPONENT;if(n===Co)return i.DEPTH_STENCIL;if(n===Yc)return i.RED;if(n===Zc)return i.RED_INTEGER;if(n===ch)return i.RG;if(n===Jc)return i.RG_INTEGER;if(n===Kc)return i.RGBA_INTEGER;if(n===Ja||n===Ka||n===$a||n===ja)if(o===At)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Ja)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Ja)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ka)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===$a)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ja)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===$c||n===jc||n===Qc||n===eu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===$c)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===jc)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Qc)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===eu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===tu||n===nu||n===iu)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===tu||n===nu)return o===At?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===iu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ru||n===su||n===ou||n===au||n===lu||n===cu||n===uu||n===fu||n===hu||n===du||n===pu||n===mu||n===gu||n===xu)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===ru)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===su)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===ou)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===au)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===lu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===cu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===uu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===fu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===hu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===du)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===pu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===mu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===gu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===xu)return o===At?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===vu||n===yu||n===_u)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===vu)return o===At?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===yu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===_u)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===bu||n===Mu||n===Su||n===wu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===bu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Mu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Su)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===wu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Eo?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var sy=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,oy=`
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

}`,Ih=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Oa(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:sy,fragmentShader:oy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new et(new kt(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Ph=class extends dr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,y=typeof XRWebGLBinding<"u",g=new Ih,h={},b=t.getContextAttributes(),w=null,m=null,v=[],_=[],A=new Ne,T=null,S=new _n;S.viewport=new Tt;let M=new _n;M.viewport=new Tt;let I=[S,M],D=new Lc,E=null,R=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(Z){let V=v[Z];return V===void 0&&(V=new mo,v[Z]=V),V.getTargetRaySpace()},this.getControllerGrip=function(Z){let V=v[Z];return V===void 0&&(V=new mo,v[Z]=V),V.getGripSpace()},this.getHand=function(Z){let V=v[Z];return V===void 0&&(V=new mo,v[Z]=V),V.getHandSpace()};function B(Z){let V=_.indexOf(Z.inputSource);if(V===-1)return;let se=v[V];se!==void 0&&(se.update(Z.inputSource,Z.frame,c||o),se.dispatchEvent({type:Z.type,data:Z.inputSource}))}function z(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",z),r.removeEventListener("inputsourceschange",J);for(let Z=0;Z<v.length;Z++){let V=_[Z];V!==null&&(_[Z]=null,v[Z].disconnect(V))}E=null,R=null,g.reset();for(let Z in h)delete h[Z];e.setRenderTarget(w),p=null,d=null,f=null,r=null,m=null,ce.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(Z){s=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(Z){a=Z,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(Z){c=Z},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(Z){if(r=Z,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",z),r.addEventListener("inputsourceschange",J),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let se=null,ge=null,oe=null;b.depth&&(oe=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,se=b.stencil?Co:co,ge=b.stencil?Eo:Ji);let Re={colorFormat:t.RGBA8,depthFormat:oe,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Re),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new hi(d.textureWidth,d.textureHeight,{format:kn,type:Pi,depthTexture:new ps(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,se),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let se={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,se),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new hi(p.framebufferWidth,p.framebufferHeight,{format:kn,type:Pi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),ce.setContext(r),ce.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function J(Z){for(let V=0;V<Z.removed.length;V++){let se=Z.removed[V],ge=_.indexOf(se);ge>=0&&(_[ge]=null,v[ge].disconnect(se))}for(let V=0;V<Z.added.length;V++){let se=Z.added[V],ge=_.indexOf(se);if(ge===-1){for(let Re=0;Re<v.length;Re++)if(Re>=_.length){_.push(se),ge=Re;break}else if(_[Re]===null){_[Re]=se,ge=Re;break}if(ge===-1)break}let oe=v[ge];oe&&oe.connect(se)}}let j=new X,ye=new X;function $(Z,V,se){j.setFromMatrixPosition(V.matrixWorld),ye.setFromMatrixPosition(se.matrixWorld);let ge=j.distanceTo(ye),oe=V.projectionMatrix.elements,Re=se.projectionMatrix.elements,Me=oe[14]/(oe[10]-1),P=oe[14]/(oe[10]+1),ue=(oe[9]+1)/oe[5],xe=(oe[9]-1)/oe[5],Ee=(oe[8]-1)/oe[0],ve=(Re[8]+1)/Re[0],De=Me*Ee,Ie=Me*ve,Ce=ge/(-Ee+ve),We=Ce*-Ee;if(V.matrixWorld.decompose(Z.position,Z.quaternion,Z.scale),Z.translateX(We),Z.translateZ(Ce),Z.matrixWorld.compose(Z.position,Z.quaternion,Z.scale),Z.matrixWorldInverse.copy(Z.matrixWorld).invert(),oe[10]===-1)Z.projectionMatrix.copy(V.projectionMatrix),Z.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let Ye=Me+Ce,k=P+Ce,L=De-We,ne=Ie+(ge-We),q=ue*P/k*Ye,te=xe*P/k*Ye;Z.projectionMatrix.makePerspective(L,ne,q,te,Ye,k),Z.projectionMatrixInverse.copy(Z.projectionMatrix).invert()}}function pe(Z,V){V===null?Z.matrixWorld.copy(Z.matrix):Z.matrixWorld.multiplyMatrices(V.matrixWorld,Z.matrix),Z.matrixWorldInverse.copy(Z.matrixWorld).invert()}this.updateCamera=function(Z){if(r===null)return;let V=Z.near,se=Z.far;g.texture!==null&&(g.depthNear>0&&(V=g.depthNear),g.depthFar>0&&(se=g.depthFar)),D.near=M.near=S.near=V,D.far=M.far=S.far=se,(E!==D.near||R!==D.far)&&(r.updateRenderState({depthNear:D.near,depthFar:D.far}),E=D.near,R=D.far),D.layers.mask=Z.layers.mask|6,S.layers.mask=D.layers.mask&3,M.layers.mask=D.layers.mask&5;let ge=Z.parent,oe=D.cameras;pe(D,ge);for(let Re=0;Re<oe.length;Re++)pe(oe[Re],ge);oe.length===2?$(D,S,M):D.projectionMatrix.copy(S.projectionMatrix),re(Z,D,ge)};function re(Z,V,se){se===null?Z.matrix.copy(V.matrixWorld):(Z.matrix.copy(se.matrixWorld),Z.matrix.invert(),Z.matrix.multiply(V.matrixWorld)),Z.matrix.decompose(Z.position,Z.quaternion,Z.scale),Z.updateMatrixWorld(!0),Z.projectionMatrix.copy(V.projectionMatrix),Z.projectionMatrixInverse.copy(V.projectionMatrixInverse),Z.isPerspectiveCamera&&(Z.fov=sc*2*Math.atan(1/Z.projectionMatrix.elements[5]),Z.zoom=1)}this.getCamera=function(){return D},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(Z){l=Z,d!==null&&(d.fixedFoveation=Z),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=Z)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(D)},this.getCameraTexture=function(Z){return h[Z]};let Q=null;function _e(Z,V){if(u=V.getViewerPose(c||o),x=V,u!==null){let se=u.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let ge=!1;se.length!==D.cameras.length&&(D.cameras.length=0,ge=!0);for(let P=0;P<se.length;P++){let ue=se[P],xe=null;if(p!==null)xe=p.getViewport(ue);else{let ve=f.getViewSubImage(d,ue);xe=ve.viewport,P===0&&(e.setRenderTargetTextures(m,ve.colorTexture,ve.depthStencilTexture),e.setRenderTarget(m))}let Ee=I[P];Ee===void 0&&(Ee=new _n,Ee.layers.enable(P),Ee.viewport=new Tt,I[P]=Ee),Ee.matrix.fromArray(ue.transform.matrix),Ee.matrix.decompose(Ee.position,Ee.quaternion,Ee.scale),Ee.projectionMatrix.fromArray(ue.projectionMatrix),Ee.projectionMatrixInverse.copy(Ee.projectionMatrix).invert(),Ee.viewport.set(xe.x,xe.y,xe.width,xe.height),P===0&&(D.matrix.copy(Ee.matrix),D.matrix.decompose(D.position,D.quaternion,D.scale)),ge===!0&&D.cameras.push(Ee)}let oe=r.enabledFeatures;if(oe&&oe.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let P=f.getDepthInformation(se[0]);P&&P.isValid&&P.texture&&g.init(P,r.renderState)}if(oe&&oe.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<se.length;P++){let ue=se[P].camera;if(ue){let xe=h[ue];xe||(xe=new Oa,h[ue]=xe);let Ee=f.getCameraImage(ue);xe.sourceTexture=Ee}}}}for(let se=0;se<v.length;se++){let ge=_[se],oe=v[se];ge!==null&&oe!==void 0&&oe.update(ge,V,c||o)}Q&&Q(Z,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),x=null}let ce=new v0;ce.setAnimationLoop(_e),this.setAnimationLoop=function(Z){Q=Z},this.dispose=function(){}}},Ss=new In,ay=new lt;function ly(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,dh(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,b,w,m){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),f(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h)):h.isMeshStandardMaterial?(s(g,h),d(g,h),h.isMeshPhysicalMaterial&&p(g,h,m)):h.isMeshMatcapMaterial?(s(g,h),x(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),y(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,b,w):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===bn&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===bn&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let b=e.get(h),w=b.envMap,m=b.envMapRotation;w&&(g.envMap.value=w,Ss.copy(m),Ss.x*=-1,Ss.y*=-1,Ss.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ss.y*=-1,Ss.z*=-1),g.envMapRotation.value.setFromMatrix4(ay.makeRotationFromEuler(Ss)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,b,w){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*b,g.scale.value=w*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function d(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,b){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===bn&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function y(g,h){let b=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function cy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let m=w.program;n.uniformBlockBinding(b,m)}function c(b,w){let m=r[b.id];m===void 0&&(x(b),m=u(b),r[b.id]=m,b.addEventListener("dispose",g));let v=w.program;n.updateUBOMapping(b,v);let _=e.render.frame;s[b.id]!==_&&(d(b),s[b.id]=_)}function u(b){let w=f();b.__bindingPointIndex=w;let m=i.createBuffer(),v=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,m),m}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=r[b.id],m=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=m.length;_<A;_++){let T=Array.isArray(m[_])?m[_]:[m[_]];for(let S=0,M=T.length;S<M;S++){let I=T[S];if(p(I,_,S,v)===!0){let D=I.__offset,E=Array.isArray(I.value)?I.value:[I.value],R=0;for(let B=0;B<E.length;B++){let z=E[B],J=y(z);typeof z=="number"||typeof z=="boolean"?(I.__data[0]=z,i.bufferSubData(i.UNIFORM_BUFFER,D+R,I.__data)):z.isMatrix3?(I.__data[0]=z.elements[0],I.__data[1]=z.elements[1],I.__data[2]=z.elements[2],I.__data[3]=0,I.__data[4]=z.elements[3],I.__data[5]=z.elements[4],I.__data[6]=z.elements[5],I.__data[7]=0,I.__data[8]=z.elements[6],I.__data[9]=z.elements[7],I.__data[10]=z.elements[8],I.__data[11]=0):(z.toArray(I.__data,R),R+=J.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,D,I.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,w,m,v){let _=b.value,A=w+"_"+m;if(v[A]===void 0)return typeof _=="number"||typeof _=="boolean"?v[A]=_:v[A]=_.clone(),!0;{let T=v[A];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return v[A]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function x(b){let w=b.uniforms,m=0,v=16;for(let A=0,T=w.length;A<T;A++){let S=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,I=S.length;M<I;M++){let D=S[M],E=Array.isArray(D.value)?D.value:[D.value];for(let R=0,B=E.length;R<B;R++){let z=E[R],J=y(z),j=m%v,ye=j%J.boundary,$=j+ye;m+=ye,$!==0&&v-$<J.storage&&(m+=v-$),D.__data=new Float32Array(J.storage/Float32Array.BYTES_PER_ELEMENT),D.__offset=m,m+=J.storage}}}let _=m%v;return _>0&&(m+=v-_),b.__size=m,b.__cache={},this}function y(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function g(b){let w=b.target;w.removeEventListener("dispose",g);let m=o.indexOf(w.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var el=class{constructor(e={}){let{canvas:t=Hp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,h=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=gr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,v=!1;this._outputColorSpace=yt;let _=0,A=0,T=null,S=-1,M=null,I=new Tt,D=new Tt,E=null,R=new Ge(0),B=0,z=t.width,J=t.height,j=1,ye=null,$=null,pe=new Tt(0,0,z,J),re=new Tt(0,0,z,J),Q=!1,_e=new yo,ce=!1,Z=!1,V=new lt,se=new X,ge=new Tt,oe={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Re=!1;function Me(){return T===null?j:1}let P=n;function ue(N,ae){return t.getContext(N,ae)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",ie,!1),t.addEventListener("webglcontextrestored",Ae,!1),t.addEventListener("webglcontextcreationerror",we,!1),P===null){let ae="webgl2";if(P=ue(ae,N),P===null)throw ue(ae)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let xe,Ee,ve,De,Ie,Ce,We,Ye,k,L,ne,q,te,C,W,F,Y,U,O,G,K,me,ee,he;function H(){xe=new E2(P),xe.init(),me=new ry(P,xe),Ee=new _2(P,xe,e,me),ve=new ny(P,xe),Ee.reversedDepthBuffer&&d&&ve.buffers.depth.setReversed(!0),De=new I2(P),Ie=new Hv,Ce=new iy(P,xe,ve,Ie,Ee,me,De),We=new M2(m),Ye=new A2(m),k=new Nm(P),ee=new v2(P,k),L=new C2(P,k,De,ee),ne=new D2(P,L,k,De),O=new P2(P,Ee,Ce),F=new b2(Ie),q=new Gv(m,We,Ye,xe,Ee,ee,F),te=new ly(m,Ie),C=new Xv,W=new $v(xe),U=new x2(m,We,Ye,ve,ne,p,l),Y=new ey(m,ne,Ee),he=new cy(P,De,Ee,ve),G=new y2(P,xe,De),K=new R2(P,xe,De),De.programs=q.programs,m.capabilities=Ee,m.extensions=xe,m.properties=Ie,m.renderLists=C,m.shadowMap=Y,m.state=ve,m.info=De}H();let fe=new Ph(m,P);this.xr=fe,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let N=xe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=xe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return j},this.setPixelRatio=function(N){N!==void 0&&(j=N,this.setSize(z,J,!1))},this.getSize=function(N){return N.set(z,J)},this.setSize=function(N,ae,be=!0){if(fe.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}z=N,J=ae,t.width=Math.floor(N*j),t.height=Math.floor(ae*j),be===!0&&(t.style.width=N+"px",t.style.height=ae+"px"),this.setViewport(0,0,N,ae)},this.getDrawingBufferSize=function(N){return N.set(z*j,J*j).floor()},this.setDrawingBufferSize=function(N,ae,be){z=N,J=ae,j=be,t.width=Math.floor(N*be),t.height=Math.floor(ae*be),this.setViewport(0,0,N,ae)},this.getCurrentViewport=function(N){return N.copy(I)},this.getViewport=function(N){return N.copy(pe)},this.setViewport=function(N,ae,be,Se){N.isVector4?pe.set(N.x,N.y,N.z,N.w):pe.set(N,ae,be,Se),ve.viewport(I.copy(pe).multiplyScalar(j).round())},this.getScissor=function(N){return N.copy(re)},this.setScissor=function(N,ae,be,Se){N.isVector4?re.set(N.x,N.y,N.z,N.w):re.set(N,ae,be,Se),ve.scissor(D.copy(re).multiplyScalar(j).round())},this.getScissorTest=function(){return Q},this.setScissorTest=function(N){ve.setScissorTest(Q=N)},this.setOpaqueSort=function(N){ye=N},this.setTransparentSort=function(N){$=N},this.getClearColor=function(N){return N.copy(U.getClearColor())},this.setClearColor=function(){U.setClearColor(...arguments)},this.getClearAlpha=function(){return U.getClearAlpha()},this.setClearAlpha=function(){U.setClearAlpha(...arguments)},this.clear=function(N=!0,ae=!0,be=!0){let Se=0;if(N){let le=!1;if(T!==null){let Ue=T.texture.format;le=Ue===Kc||Ue===Jc||Ue===Zc}if(le){let Ue=T.texture.type,Oe=Ue===Pi||Ue===Ji||Ue===To||Ue===Eo||Ue===Xc||Ue===qc,Ve=U.getClearColor(),ke=U.getClearAlpha(),$e=Ve.r,je=Ve.g,qe=Ve.b;Oe?(x[0]=$e,x[1]=je,x[2]=qe,x[3]=ke,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=$e,y[1]=je,y[2]=qe,y[3]=ke,P.clearBufferiv(P.COLOR,0,y))}else Se|=P.COLOR_BUFFER_BIT}ae&&(Se|=P.DEPTH_BUFFER_BIT),be&&(Se|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(Se)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",ie,!1),t.removeEventListener("webglcontextrestored",Ae,!1),t.removeEventListener("webglcontextcreationerror",we,!1),U.dispose(),C.dispose(),W.dispose(),Ie.dispose(),We.dispose(),Ye.dispose(),ne.dispose(),ee.dispose(),he.dispose(),q.dispose(),fe.dispose(),fe.removeEventListener("sessionstart",zt),fe.removeEventListener("sessionend",Fn),xn.stop()};function ie(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Ae(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let N=De.autoReset,ae=Y.enabled,be=Y.autoUpdate,Se=Y.needsUpdate,le=Y.type;H(),De.autoReset=N,Y.enabled=ae,Y.autoUpdate=be,Y.needsUpdate=Se,Y.type=le}function we(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function de(N){let ae=N.target;ae.removeEventListener("dispose",de),Le(ae)}function Le(N){ze(N),Ie.remove(N)}function ze(N){let ae=Ie.get(N).programs;ae!==void 0&&(ae.forEach(function(be){q.releaseProgram(be)}),N.isShaderMaterial&&q.releaseShaderCache(N))}this.renderBufferDirect=function(N,ae,be,Se,le,Ue){ae===null&&(ae=oe);let Oe=le.isMesh&&le.matrixWorld.determinant()<0,Ve=ns(N,ae,be,Se,le);ve.setMaterial(Se,Oe);let ke=be.index,$e=1;if(Se.wireframe===!0){if(ke=L.getWireframeAttribute(be),ke===void 0)return;$e=2}let je=be.drawRange,qe=be.attributes.position,at=je.start*$e,Rt=(je.start+je.count)*$e;Ue!==null&&(at=Math.max(at,Ue.start*$e),Rt=Math.min(Rt,(Ue.start+Ue.count)*$e)),ke!==null?(at=Math.max(at,0),Rt=Math.min(Rt,ke.count)):qe!=null&&(at=Math.max(at,0),Rt=Math.min(Rt,qe.count));let Xt=Rt-at;if(Xt<0||Xt===1/0)return;ee.setup(le,Se,Ve,be,ke);let Bt,Dt=G;if(ke!==null&&(Bt=k.get(ke),Dt=K,Dt.setIndex(Bt)),le.isMesh)Se.wireframe===!0?(ve.setLineWidth(Se.wireframeLinewidth*Me()),Dt.setMode(P.LINES)):Dt.setMode(P.TRIANGLES);else if(le.isLine){let Je=Se.linewidth;Je===void 0&&(Je=1),ve.setLineWidth(Je*Me()),le.isLineSegments?Dt.setMode(P.LINES):le.isLineLoop?Dt.setMode(P.LINE_LOOP):Dt.setMode(P.LINE_STRIP)}else le.isPoints?Dt.setMode(P.POINTS):le.isSprite&&Dt.setMode(P.TRIANGLES);if(le.isBatchedMesh)if(le._multiDrawInstances!==null)fo("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Dt.renderMultiDrawInstances(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount,le._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Dt.renderMultiDraw(le._multiDrawStarts,le._multiDrawCounts,le._multiDrawCount);else{let Je=le._multiDrawStarts,Gt=le._multiDrawCounts,mt=le._multiDrawCount,Kn=ke?k.get(ke).bytesPerElement:1,ks=Ie.get(Se).currentProgram.getUniforms();for(let $n=0;$n<mt;$n++)ks.setValue(P,"_gl_DrawID",$n),Dt.render(Je[$n]/Kn,Gt[$n])}else if(le.isInstancedMesh)Dt.renderInstances(at,Xt,le.count);else if(be.isInstancedBufferGeometry){let Je=be._maxInstanceCount!==void 0?be._maxInstanceCount:1/0,Gt=Math.min(be.instanceCount,Je);Dt.renderInstances(at,Xt,Gt)}else Dt.render(at,Xt)};function ft(N,ae,be){N.transparent===!0&&N.side===gt&&N.forceSinglePass===!1?(N.side=bn,N.needsUpdate=!0,rr(N,ae,be),N.side=Ri,N.needsUpdate=!0,rr(N,ae,be),N.side=gt):rr(N,ae,be)}this.compile=function(N,ae,be=null){be===null&&(be=N),h=W.get(be),h.init(ae),w.push(h),be.traverseVisible(function(le){le.isLight&&le.layers.test(ae.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),N!==be&&N.traverseVisible(function(le){le.isLight&&le.layers.test(ae.layers)&&(h.pushLight(le),le.castShadow&&h.pushShadow(le))}),h.setupLights();let Se=new Set;return N.traverse(function(le){if(!(le.isMesh||le.isPoints||le.isLine||le.isSprite))return;let Ue=le.material;if(Ue)if(Array.isArray(Ue))for(let Oe=0;Oe<Ue.length;Oe++){let Ve=Ue[Oe];ft(Ve,be,le),Se.add(Ve)}else ft(Ue,be,le),Se.add(Ue)}),h=w.pop(),Se},this.compileAsync=function(N,ae,be=null){let Se=this.compile(N,ae,be);return new Promise(le=>{function Ue(){if(Se.forEach(function(Oe){Ie.get(Oe).currentProgram.isReady()&&Se.delete(Oe)}),Se.size===0){le(N);return}setTimeout(Ue,10)}xe.get("KHR_parallel_shader_compile")!==null?Ue():setTimeout(Ue,10)})};let ht=null;function Ct(N){ht&&ht(N)}function zt(){xn.stop()}function Fn(){xn.start()}let xn=new v0;xn.setAnimationLoop(Ct),typeof self<"u"&&xn.setContext(self),this.setAnimationLoop=function(N){ht=N,fe.setAnimationLoop(N),N===null?xn.stop():xn.start()},fe.addEventListener("sessionstart",zt),fe.addEventListener("sessionend",Fn),this.render=function(N,ae){if(ae!==void 0&&ae.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),ae.parent===null&&ae.matrixWorldAutoUpdate===!0&&ae.updateMatrixWorld(),fe.enabled===!0&&fe.isPresenting===!0&&(fe.cameraAutoUpdate===!0&&fe.updateCamera(ae),ae=fe.getCamera()),N.isScene===!0&&N.onBeforeRender(m,N,ae,T),h=W.get(N,w.length),h.init(ae),w.push(h),V.multiplyMatrices(ae.projectionMatrix,ae.matrixWorldInverse),_e.setFromProjectionMatrix(V,Ci,ae.reversedDepth),Z=this.localClippingEnabled,ce=F.init(this.clippingPlanes,Z),g=C.get(N,b.length),g.init(),b.push(g),fe.enabled===!0&&fe.isPresenting===!0){let Ue=m.xr.getDepthSensingMesh();Ue!==null&&es(Ue,ae,-1/0,m.sortObjects)}es(N,ae,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(ye,$),Re=fe.enabled===!1||fe.isPresenting===!1||fe.hasDepthSensing()===!1,Re&&U.addToRenderList(g,N),this.info.render.frame++,ce===!0&&F.beginShadows();let be=h.state.shadowsArray;Y.render(be,N,ae),ce===!0&&F.endShadows(),this.info.autoReset===!0&&this.info.reset();let Se=g.opaque,le=g.transmissive;if(h.setupLights(),ae.isArrayCamera){let Ue=ae.cameras;if(le.length>0)for(let Oe=0,Ve=Ue.length;Oe<Ve;Oe++){let ke=Ue[Oe];yl(Se,le,N,ke)}Re&&U.render(N);for(let Oe=0,Ve=Ue.length;Oe<Ve;Oe++){let ke=Ue[Oe];sa(g,N,ke,ke.viewport)}}else le.length>0&&yl(Se,le,N,ae),Re&&U.render(N),sa(g,N,ae);T!==null&&A===0&&(Ce.updateMultisampleRenderTarget(T),Ce.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(m,N,ae),ee.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(h=w[w.length-1],ce===!0&&F.setGlobalState(m.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function es(N,ae,be,Se){if(N.visible===!1)return;if(N.layers.test(ae.layers)){if(N.isGroup)be=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(ae);else if(N.isLight)h.pushLight(N),N.castShadow&&h.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||_e.intersectsSprite(N)){Se&&ge.setFromMatrixPosition(N.matrixWorld).applyMatrix4(V);let Oe=ne.update(N),Ve=N.material;Ve.visible&&g.push(N,Oe,Ve,be,ge.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||_e.intersectsObject(N))){let Oe=ne.update(N),Ve=N.material;if(Se&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ge.copy(N.boundingSphere.center)):(Oe.boundingSphere===null&&Oe.computeBoundingSphere(),ge.copy(Oe.boundingSphere.center)),ge.applyMatrix4(N.matrixWorld).applyMatrix4(V)),Array.isArray(Ve)){let ke=Oe.groups;for(let $e=0,je=ke.length;$e<je;$e++){let qe=ke[$e],at=Ve[qe.materialIndex];at&&at.visible&&g.push(N,Oe,at,be,ge.z,qe)}}else Ve.visible&&g.push(N,Oe,Ve,be,ge.z,null)}}let Ue=N.children;for(let Oe=0,Ve=Ue.length;Oe<Ve;Oe++)es(Ue[Oe],ae,be,Se)}function sa(N,ae,be,Se){let le=N.opaque,Ue=N.transmissive,Oe=N.transparent;h.setupLightsView(be),ce===!0&&F.setGlobalState(m.clippingPlanes,be),Se&&ve.viewport(I.copy(Se)),le.length>0&&Cr(le,ae,be),Ue.length>0&&Cr(Ue,ae,be),Oe.length>0&&Cr(Oe,ae,be),ve.buffers.depth.setTest(!0),ve.buffers.depth.setMask(!0),ve.buffers.color.setMask(!0),ve.setPolygonOffset(!1)}function yl(N,ae,be,Se){if((be.isScene===!0?be.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[Se.id]===void 0&&(h.state.transmissionRenderTarget[Se.id]=new hi(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Ao:Pi,minFilter:Mn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:pt.workingColorSpace}));let Ue=h.state.transmissionRenderTarget[Se.id],Oe=Se.viewport||I;Ue.setSize(Oe.z*m.transmissionResolutionScale,Oe.w*m.transmissionResolutionScale);let Ve=m.getRenderTarget(),ke=m.getActiveCubeFace(),$e=m.getActiveMipmapLevel();m.setRenderTarget(Ue),m.getClearColor(R),B=m.getClearAlpha(),B<1&&m.setClearColor(16777215,.5),m.clear(),Re&&U.render(be);let je=m.toneMapping;m.toneMapping=gr;let qe=Se.viewport;if(Se.viewport!==void 0&&(Se.viewport=void 0),h.setupLightsView(Se),ce===!0&&F.setGlobalState(m.clippingPlanes,Se),Cr(N,be,Se),Ce.updateMultisampleRenderTarget(Ue),Ce.updateRenderTargetMipmap(Ue),xe.has("WEBGL_multisampled_render_to_texture")===!1){let at=!1;for(let Rt=0,Xt=ae.length;Rt<Xt;Rt++){let Bt=ae[Rt],Dt=Bt.object,Je=Bt.geometry,Gt=Bt.material,mt=Bt.group;if(Gt.side===gt&&Dt.layers.test(Se.layers)){let Kn=Gt.side;Gt.side=bn,Gt.needsUpdate=!0,oa(Dt,be,Se,Je,Gt,mt),Gt.side=Kn,Gt.needsUpdate=!0,at=!0}}at===!0&&(Ce.updateMultisampleRenderTarget(Ue),Ce.updateRenderTargetMipmap(Ue))}m.setRenderTarget(Ve,ke,$e),m.setClearColor(R,B),qe!==void 0&&(Se.viewport=qe),m.toneMapping=je}function Cr(N,ae,be){let Se=ae.isScene===!0?ae.overrideMaterial:null;for(let le=0,Ue=N.length;le<Ue;le++){let Oe=N[le],Ve=Oe.object,ke=Oe.geometry,$e=Oe.group,je=Oe.material;je.allowOverride===!0&&Se!==null&&(je=Se),Ve.layers.test(be.layers)&&oa(Ve,ae,be,ke,je,$e)}}function oa(N,ae,be,Se,le,Ue){N.onBeforeRender(m,ae,be,Se,le,Ue),N.modelViewMatrix.multiplyMatrices(be.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),le.onBeforeRender(m,ae,be,Se,N,Ue),le.transparent===!0&&le.side===gt&&le.forceSinglePass===!1?(le.side=bn,le.needsUpdate=!0,m.renderBufferDirect(be,ae,Se,le,N,Ue),le.side=Ri,le.needsUpdate=!0,m.renderBufferDirect(be,ae,Se,le,N,Ue),le.side=gt):m.renderBufferDirect(be,ae,Se,le,N,Ue),N.onAfterRender(m,ae,be,Se,le,Ue)}function rr(N,ae,be){ae.isScene!==!0&&(ae=oe);let Se=Ie.get(N),le=h.state.lights,Ue=h.state.shadowsArray,Oe=le.state.version,Ve=q.getParameters(N,le.state,Ue,ae,be),ke=q.getProgramCacheKey(Ve),$e=Se.programs;Se.environment=N.isMeshStandardMaterial?ae.environment:null,Se.fog=ae.fog,Se.envMap=(N.isMeshStandardMaterial?Ye:We).get(N.envMap||Se.environment),Se.envMapRotation=Se.environment!==null&&N.envMap===null?ae.environmentRotation:N.envMapRotation,$e===void 0&&(N.addEventListener("dispose",de),$e=new Map,Se.programs=$e);let je=$e.get(ke);if(je!==void 0){if(Se.currentProgram===je&&Se.lightsStateVersion===Oe)return Rr(N,Ve),je}else Ve.uniforms=q.getUniforms(N),N.onBeforeCompile(Ve,m),je=q.acquireProgram(Ve,ke),$e.set(ke,je),Se.uniforms=Ve.uniforms;let qe=Se.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(qe.clippingPlanes=F.uniform),Rr(N,Ve),Se.needsLights=L1(N),Se.lightsStateVersion=Oe,Se.needsLights&&(qe.ambientLightColor.value=le.state.ambient,qe.lightProbe.value=le.state.probe,qe.directionalLights.value=le.state.directional,qe.directionalLightShadows.value=le.state.directionalShadow,qe.spotLights.value=le.state.spot,qe.spotLightShadows.value=le.state.spotShadow,qe.rectAreaLights.value=le.state.rectArea,qe.ltc_1.value=le.state.rectAreaLTC1,qe.ltc_2.value=le.state.rectAreaLTC2,qe.pointLights.value=le.state.point,qe.pointLightShadows.value=le.state.pointShadow,qe.hemisphereLights.value=le.state.hemi,qe.directionalShadowMap.value=le.state.directionalShadowMap,qe.directionalShadowMatrix.value=le.state.directionalShadowMatrix,qe.spotShadowMap.value=le.state.spotShadowMap,qe.spotLightMatrix.value=le.state.spotLightMatrix,qe.spotLightMap.value=le.state.spotLightMap,qe.pointShadowMap.value=le.state.pointShadowMap,qe.pointShadowMatrix.value=le.state.pointShadowMatrix),Se.currentProgram=je,Se.uniformsList=null,je}function ts(N){if(N.uniformsList===null){let ae=N.currentProgram.getUniforms();N.uniformsList=Po.seqWithValue(ae.seq,N.uniforms)}return N.uniformsList}function Rr(N,ae){let be=Ie.get(N);be.outputColorSpace=ae.outputColorSpace,be.batching=ae.batching,be.batchingColor=ae.batchingColor,be.instancing=ae.instancing,be.instancingColor=ae.instancingColor,be.instancingMorph=ae.instancingMorph,be.skinning=ae.skinning,be.morphTargets=ae.morphTargets,be.morphNormals=ae.morphNormals,be.morphColors=ae.morphColors,be.morphTargetsCount=ae.morphTargetsCount,be.numClippingPlanes=ae.numClippingPlanes,be.numIntersection=ae.numClipIntersection,be.vertexAlphas=ae.vertexAlphas,be.vertexTangents=ae.vertexTangents,be.toneMapping=ae.toneMapping}function ns(N,ae,be,Se,le){ae.isScene!==!0&&(ae=oe),Ce.resetTextureUnits();let Ue=ae.fog,Oe=Se.isMeshStandardMaterial?ae.environment:null,Ve=T===null?m.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ds,ke=(Se.isMeshStandardMaterial?Ye:We).get(Se.envMap||Oe),$e=Se.vertexColors===!0&&!!be.attributes.color&&be.attributes.color.itemSize===4,je=!!be.attributes.tangent&&(!!Se.normalMap||Se.anisotropy>0),qe=!!be.morphAttributes.position,at=!!be.morphAttributes.normal,Rt=!!be.morphAttributes.color,Xt=gr;Se.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(Xt=m.toneMapping);let Bt=be.morphAttributes.position||be.morphAttributes.normal||be.morphAttributes.color,Dt=Bt!==void 0?Bt.length:0,Je=Ie.get(Se),Gt=h.state.lights;if(ce===!0&&(Z===!0||N!==M)){let Nn=N===M&&Se.id===S;F.setState(Se,N,Nn)}let mt=!1;Se.version===Je.__version?(Je.needsLights&&Je.lightsStateVersion!==Gt.state.version||Je.outputColorSpace!==Ve||le.isBatchedMesh&&Je.batching===!1||!le.isBatchedMesh&&Je.batching===!0||le.isBatchedMesh&&Je.batchingColor===!0&&le.colorTexture===null||le.isBatchedMesh&&Je.batchingColor===!1&&le.colorTexture!==null||le.isInstancedMesh&&Je.instancing===!1||!le.isInstancedMesh&&Je.instancing===!0||le.isSkinnedMesh&&Je.skinning===!1||!le.isSkinnedMesh&&Je.skinning===!0||le.isInstancedMesh&&Je.instancingColor===!0&&le.instanceColor===null||le.isInstancedMesh&&Je.instancingColor===!1&&le.instanceColor!==null||le.isInstancedMesh&&Je.instancingMorph===!0&&le.morphTexture===null||le.isInstancedMesh&&Je.instancingMorph===!1&&le.morphTexture!==null||Je.envMap!==ke||Se.fog===!0&&Je.fog!==Ue||Je.numClippingPlanes!==void 0&&(Je.numClippingPlanes!==F.numPlanes||Je.numIntersection!==F.numIntersection)||Je.vertexAlphas!==$e||Je.vertexTangents!==je||Je.morphTargets!==qe||Je.morphNormals!==at||Je.morphColors!==Rt||Je.toneMapping!==Xt||Je.morphTargetsCount!==Dt)&&(mt=!0):(mt=!0,Je.__version=Se.version);let Kn=Je.currentProgram;mt===!0&&(Kn=rr(Se,ae,le));let ks=!1,$n=!1,aa=!1,Ht=Kn.getUniforms(),ai=Je.uniforms;if(ve.useProgram(Kn.program)&&(ks=!0,$n=!0,aa=!0),Se.id!==S&&(S=Se.id,$n=!0),ks||M!==N){ve.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Ht.setValue(P,"projectionMatrix",N.projectionMatrix),Ht.setValue(P,"viewMatrix",N.matrixWorldInverse);let Xn=Ht.map.cameraPosition;Xn!==void 0&&Xn.setValue(P,se.setFromMatrixPosition(N.matrixWorld)),Ee.logarithmicDepthBuffer&&Ht.setValue(P,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(Se.isMeshPhongMaterial||Se.isMeshToonMaterial||Se.isMeshLambertMaterial||Se.isMeshBasicMaterial||Se.isMeshStandardMaterial||Se.isShaderMaterial)&&Ht.setValue(P,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,$n=!0,aa=!0)}if(le.isSkinnedMesh){Ht.setOptional(P,le,"bindMatrix"),Ht.setOptional(P,le,"bindMatrixInverse");let Nn=le.skeleton;Nn&&(Nn.boneTexture===null&&Nn.computeBoneTexture(),Ht.setValue(P,"boneTexture",Nn.boneTexture,Ce))}le.isBatchedMesh&&(Ht.setOptional(P,le,"batchingTexture"),Ht.setValue(P,"batchingTexture",le._matricesTexture,Ce),Ht.setOptional(P,le,"batchingIdTexture"),Ht.setValue(P,"batchingIdTexture",le._indirectTexture,Ce),Ht.setOptional(P,le,"batchingColorTexture"),le._colorsTexture!==null&&Ht.setValue(P,"batchingColorTexture",le._colorsTexture,Ce));let li=be.morphAttributes;if((li.position!==void 0||li.normal!==void 0||li.color!==void 0)&&O.update(le,be,Kn),($n||Je.receiveShadow!==le.receiveShadow)&&(Je.receiveShadow=le.receiveShadow,Ht.setValue(P,"receiveShadow",le.receiveShadow)),Se.isMeshGouraudMaterial&&Se.envMap!==null&&(ai.envMap.value=ke,ai.flipEnvMap.value=ke.isCubeTexture&&ke.isRenderTargetTexture===!1?-1:1),Se.isMeshStandardMaterial&&Se.envMap===null&&ae.environment!==null&&(ai.envMapIntensity.value=ae.environmentIntensity),$n&&(Ht.setValue(P,"toneMappingExposure",m.toneMappingExposure),Je.needsLights&&_l(ai,aa),Ue&&Se.fog===!0&&te.refreshFogUniforms(ai,Ue),te.refreshMaterialUniforms(ai,Se,j,J,h.state.transmissionRenderTarget[N.id]),Po.upload(P,ts(Je),ai,Ce)),Se.isShaderMaterial&&Se.uniformsNeedUpdate===!0&&(Po.upload(P,ts(Je),ai,Ce),Se.uniformsNeedUpdate=!1),Se.isSpriteMaterial&&Ht.setValue(P,"center",le.center),Ht.setValue(P,"modelViewMatrix",le.modelViewMatrix),Ht.setValue(P,"normalMatrix",le.normalMatrix),Ht.setValue(P,"modelMatrix",le.matrixWorld),Se.isShaderMaterial||Se.isRawShaderMaterial){let Nn=Se.uniformsGroups;for(let Xn=0,lf=Nn.length;Xn<lf;Xn++){let is=Nn[Xn];he.update(is,Kn),he.bind(is,Kn)}}return Kn}function _l(N,ae){N.ambientLightColor.needsUpdate=ae,N.lightProbe.needsUpdate=ae,N.directionalLights.needsUpdate=ae,N.directionalLightShadows.needsUpdate=ae,N.pointLights.needsUpdate=ae,N.pointLightShadows.needsUpdate=ae,N.spotLights.needsUpdate=ae,N.spotLightShadows.needsUpdate=ae,N.rectAreaLights.needsUpdate=ae,N.hemisphereLights.needsUpdate=ae}function L1(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,ae,be){let Se=Ie.get(N);Se.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,Se.__autoAllocateDepthBuffer===!1&&(Se.__useRenderToTexture=!1),Ie.get(N.texture).__webglTexture=ae,Ie.get(N.depthTexture).__webglTexture=Se.__autoAllocateDepthBuffer?void 0:be,Se.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,ae){let be=Ie.get(N);be.__webglFramebuffer=ae,be.__useDefaultFramebuffer=ae===void 0};let U1=P.createFramebuffer();this.setRenderTarget=function(N,ae=0,be=0){T=N,_=ae,A=be;let Se=!0,le=null,Ue=!1,Oe=!1;if(N){let ke=Ie.get(N);if(ke.__useDefaultFramebuffer!==void 0)ve.bindFramebuffer(P.FRAMEBUFFER,null),Se=!1;else if(ke.__webglFramebuffer===void 0)Ce.setupRenderTarget(N);else if(ke.__hasExternalTextures)Ce.rebindTextures(N,Ie.get(N.texture).__webglTexture,Ie.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let qe=N.depthTexture;if(ke.__boundDepthTexture!==qe){if(qe!==null&&Ie.has(qe)&&(N.width!==qe.image.width||N.height!==qe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ce.setupDepthRenderbuffer(N)}}let $e=N.texture;($e.isData3DTexture||$e.isDataArrayTexture||$e.isCompressedArrayTexture)&&(Oe=!0);let je=Ie.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(je[ae])?le=je[ae][be]:le=je[ae],Ue=!0):N.samples>0&&Ce.useMultisampledRTT(N)===!1?le=Ie.get(N).__webglMultisampledFramebuffer:Array.isArray(je)?le=je[be]:le=je,I.copy(N.viewport),D.copy(N.scissor),E=N.scissorTest}else I.copy(pe).multiplyScalar(j).floor(),D.copy(re).multiplyScalar(j).floor(),E=Q;if(be!==0&&(le=U1),ve.bindFramebuffer(P.FRAMEBUFFER,le)&&Se&&ve.drawBuffers(N,le),ve.viewport(I),ve.scissor(D),ve.setScissorTest(E),Ue){let ke=Ie.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+ae,ke.__webglTexture,be)}else if(Oe){let ke=ae;for(let $e=0;$e<N.textures.length;$e++){let je=Ie.get(N.textures[$e]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+$e,je.__webglTexture,be,ke)}}else if(N!==null&&be!==0){let ke=Ie.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,ke.__webglTexture,be)}S=-1},this.readRenderTargetPixels=function(N,ae,be,Se,le,Ue,Oe,Ve=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let ke=Ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke){ve.bindFramebuffer(P.FRAMEBUFFER,ke);try{let $e=N.textures[Ve],je=$e.format,qe=$e.type;if(!Ee.textureFormatReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ee.textureTypeReadable(qe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}ae>=0&&ae<=N.width-Se&&be>=0&&be<=N.height-le&&(N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ve),P.readPixels(ae,be,Se,le,me.convert(je),me.convert(qe),Ue))}finally{let $e=T!==null?Ie.get(T).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,$e)}}},this.readRenderTargetPixelsAsync=async function(N,ae,be,Se,le,Ue,Oe,Ve=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let ke=Ie.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Oe!==void 0&&(ke=ke[Oe]),ke)if(ae>=0&&ae<=N.width-Se&&be>=0&&be<=N.height-le){ve.bindFramebuffer(P.FRAMEBUFFER,ke);let $e=N.textures[Ve],je=$e.format,qe=$e.type;if(!Ee.textureFormatReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ee.textureTypeReadable(qe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let at=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.bufferData(P.PIXEL_PACK_BUFFER,Ue.byteLength,P.STREAM_READ),N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Ve),P.readPixels(ae,be,Se,le,me.convert(je),me.convert(qe),0);let Rt=T!==null?Ie.get(T).__webglFramebuffer:null;ve.bindFramebuffer(P.FRAMEBUFFER,Rt);let Xt=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Wp(P,Xt,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,at),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Ue),P.deleteBuffer(at),P.deleteSync(Xt),Ue}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,ae=null,be=0){let Se=Math.pow(2,-be),le=Math.floor(N.image.width*Se),Ue=Math.floor(N.image.height*Se),Oe=ae!==null?ae.x:0,Ve=ae!==null?ae.y:0;Ce.setTexture2D(N,0),P.copyTexSubImage2D(P.TEXTURE_2D,be,0,0,Oe,Ve,le,Ue),ve.unbindTexture()};let F1=P.createFramebuffer(),N1=P.createFramebuffer();this.copyTextureToTexture=function(N,ae,be=null,Se=null,le=0,Ue=null){Ue===null&&(le!==0?(fo("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ue=le,le=0):Ue=0);let Oe,Ve,ke,$e,je,qe,at,Rt,Xt,Bt=N.isCompressedTexture?N.mipmaps[Ue]:N.image;if(be!==null)Oe=be.max.x-be.min.x,Ve=be.max.y-be.min.y,ke=be.isBox3?be.max.z-be.min.z:1,$e=be.min.x,je=be.min.y,qe=be.isBox3?be.min.z:0;else{let li=Math.pow(2,-le);Oe=Math.floor(Bt.width*li),Ve=Math.floor(Bt.height*li),N.isDataArrayTexture?ke=Bt.depth:N.isData3DTexture?ke=Math.floor(Bt.depth*li):ke=1,$e=0,je=0,qe=0}Se!==null?(at=Se.x,Rt=Se.y,Xt=Se.z):(at=0,Rt=0,Xt=0);let Dt=me.convert(ae.format),Je=me.convert(ae.type),Gt;ae.isData3DTexture?(Ce.setTexture3D(ae,0),Gt=P.TEXTURE_3D):ae.isDataArrayTexture||ae.isCompressedArrayTexture?(Ce.setTexture2DArray(ae,0),Gt=P.TEXTURE_2D_ARRAY):(Ce.setTexture2D(ae,0),Gt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,ae.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,ae.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,ae.unpackAlignment);let mt=P.getParameter(P.UNPACK_ROW_LENGTH),Kn=P.getParameter(P.UNPACK_IMAGE_HEIGHT),ks=P.getParameter(P.UNPACK_SKIP_PIXELS),$n=P.getParameter(P.UNPACK_SKIP_ROWS),aa=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Bt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Bt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,$e),P.pixelStorei(P.UNPACK_SKIP_ROWS,je),P.pixelStorei(P.UNPACK_SKIP_IMAGES,qe);let Ht=N.isDataArrayTexture||N.isData3DTexture,ai=ae.isDataArrayTexture||ae.isData3DTexture;if(N.isDepthTexture){let li=Ie.get(N),Nn=Ie.get(ae),Xn=Ie.get(li.__renderTarget),lf=Ie.get(Nn.__renderTarget);ve.bindFramebuffer(P.READ_FRAMEBUFFER,Xn.__webglFramebuffer),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,lf.__webglFramebuffer);for(let is=0;is<ke;is++)Ht&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.get(N).__webglTexture,le,qe+is),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Ie.get(ae).__webglTexture,Ue,Xt+is)),P.blitFramebuffer($e,je,Oe,Ve,at,Rt,Oe,Ve,P.DEPTH_BUFFER_BIT,P.NEAREST);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(le!==0||N.isRenderTargetTexture||Ie.has(N)){let li=Ie.get(N),Nn=Ie.get(ae);ve.bindFramebuffer(P.READ_FRAMEBUFFER,F1),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,N1);for(let Xn=0;Xn<ke;Xn++)Ht?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,li.__webglTexture,le,qe+Xn):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,li.__webglTexture,le),ai?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Nn.__webglTexture,Ue,Xt+Xn):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Nn.__webglTexture,Ue),le!==0?P.blitFramebuffer($e,je,Oe,Ve,at,Rt,Oe,Ve,P.COLOR_BUFFER_BIT,P.NEAREST):ai?P.copyTexSubImage3D(Gt,Ue,at,Rt,Xt+Xn,$e,je,Oe,Ve):P.copyTexSubImage2D(Gt,Ue,at,Rt,$e,je,Oe,Ve);ve.bindFramebuffer(P.READ_FRAMEBUFFER,null),ve.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else ai?N.isDataTexture||N.isData3DTexture?P.texSubImage3D(Gt,Ue,at,Rt,Xt,Oe,Ve,ke,Dt,Je,Bt.data):ae.isCompressedArrayTexture?P.compressedTexSubImage3D(Gt,Ue,at,Rt,Xt,Oe,Ve,ke,Dt,Bt.data):P.texSubImage3D(Gt,Ue,at,Rt,Xt,Oe,Ve,ke,Dt,Je,Bt):N.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Ue,at,Rt,Oe,Ve,Dt,Je,Bt.data):N.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Ue,at,Rt,Bt.width,Bt.height,Dt,Bt.data):P.texSubImage2D(P.TEXTURE_2D,Ue,at,Rt,Oe,Ve,Dt,Je,Bt);P.pixelStorei(P.UNPACK_ROW_LENGTH,mt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Kn),P.pixelStorei(P.UNPACK_SKIP_PIXELS,ks),P.pixelStorei(P.UNPACK_SKIP_ROWS,$n),P.pixelStorei(P.UNPACK_SKIP_IMAGES,aa),Ue===0&&ae.generateMipmaps&&P.generateMipmap(Gt),ve.unbindTexture()},this.initRenderTarget=function(N){Ie.get(N).__webglFramebuffer===void 0&&Ce.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ce.setTextureCube(N,0):N.isData3DTexture?Ce.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ce.setTexture2DArray(N,0):Ce.setTexture2D(N,0),ve.unbindTexture()},this.resetState=function(){_=0,A=0,T=null,ve.reset(),ee.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ci}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=pt._getDrawingBufferColorSpace(e),t.unpackColorSpace=pt._getUnpackColorSpace()}};var Lo;function uy(){if(Lo)return Lo;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let d=0;d<8;d++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let p=n()*6.28,x=u+n()*8;e.moveTo(l+x*Math.cos(p),c+x*Math.sin(p)),e.lineTo(l+(x+5)*Math.cos(p),c+(x+3)*Math.sin(p)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return Lo=new dn(i),Lo.wrapS=Lo.wrapT=On,Lo}var Lh=new WeakMap;function fy(i,e,t){if(Lh.has(i))return Lh.get(i);let n=[i],r=uy();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Lh.set(i,n),n}var Uo;function hy(i){if(Uo)return Uo.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new Qe;f.setAttribute("position",new Ze([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),Uo=e.finish(new dt({vertexColors:!0,side:gt,metalness:.51,roughness:.41})),Uo.castShadow=!0,Uo.name="Torn armor",Uo.clone()}function S0(i,e,t,n,r,s){let o=[];for(let d of i.children)!d.isMesh||d.material.map||o.push({node:d,slots:fy(d.material,d.material===r,d.material===s)});let a=hy(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(p,x,y){let g=p<=26?3:p<=53?2:p<=80?1:0;if(g!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[g];a.visible=g>=2,f=g}if(a.visible){let h=.037*Math.sin(x*18)+.059*Math.min(1,y/37)*Math.sin(x*33);a.rotation.set(-.16+h,.24+h,g===3?.92+h:.26+h)}}}var tl=new X;function gi(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;tl.copy(e),tl[n]=0,tl.normalize();let c=.5*o/(o+a),u=1-tl.angleTo(i)/l;return Math.sign(tl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var Gr=class i extends un{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new X,c=new X,u=new X(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=f.length/6,y=new X,g=.5/o;for(let h=0,b=0;h<f.length;h+=3,b+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,d[h+0]=c.x,d[h+1]=c.y,d[h+2]=c.z,Math.floor(h/x)){case 0:y.set(1,0,0),p[b+0]=gi(y,c,"z","y",s,n),p[b+1]=1-gi(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),p[b+0]=1-gi(y,c,"z","y",s,n),p[b+1]=1-gi(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),p[b+0]=1-gi(y,c,"x","z",s,e),p[b+1]=gi(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),p[b+0]=1-gi(y,c,"x","z",s,e),p[b+1]=1-gi(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),p[b+0]=1-gi(y,c,"x","y",s,e),p[b+1]=1-gi(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),p[b+0]=gi(y,c,"x","y",s,e),p[b+1]=1-gi(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Sn=9015448,Vn=4605511,Hn=1777704,Gn=593168,Pu=14603185,w0=13997636,As=16752147,Bo=14825238,{sin:Hr,cos:Es,PI:Oo}=Math,T0=Oo*2,dy=new bt({vertexColors:!0,toneMapped:!1}),Du=(i,e)=>(i.castShadow=!0,i.name=e,i),No=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new Gr(s,o,a,1,l),e,t,n,r),ot=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),Uh=new Map;function Fo(i,e){return Uh.has(i)||Uh.set(i,e()),Uh.get(i).clone()}function py(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(Hn,u,o-.141,c,.093,.242,.101),s.box(Sn,u,o-.051,c,.117,.044,.129),s.bar(Pu,.023,[u,o,c],[u,o+.027,c],6)}s.box(Vn,a*.251,o-.024,0,.112,.055,.64),s.bar(Vn,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Sn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}No(s,Hn,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Sn],[.19,.048,.085,Gn],[.212,.023,.118,Vn]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*Hr(a*Oo/6),c=.181*Es(a*Oo/6);s.bar(Sn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(Hn,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(Vn,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(Hn,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(Sn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return Du(s.finish(e),"Hood cradle")}function my(i,e){let t=i();No(t,Vn,0,0,.01,.34,.308,.656,.047),No(t,Hn,0,.013,.327,.299,.23,.074),t.box(Gn,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?Bo:Sn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(Sn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(Pu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(Gn,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(Vn,0,.195,n*.046,.208,.021,.024);No(t,Hn,0,.226,.131,.121,.114,.192),ot(t,Gn,.047,.234,.241,0,.226),ot(t,Bo,.028,.241,.244,0,.226),No(t,Hn,-.293,-.041,-.028,.224,.247,.445),t.box(Sn,-.407,-.026,-.028,.016,.189,.329),t.box(Gn,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(As,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*Hr(Oo*r);ot(t,w0,.019,.105,-.072,s,o,.019,7),ot(t,Pu,.021,.103,.116,s,o,.021,7),ot(t,Bo,.019,-.072,-.128,s,o,.002,7),t.box(Hn,s,o,.032,.034,.044,.029)}return t.box(Gn,.169,.012,-.135,.028,.101,.174),t.box(w0,.186,.014,-.123,.009,.029,.118),ot(t,Gn,.179,-.286,-.419),ot(t,Sn,.191,-.355,-.377),ot(t,Vn,.175,-.41,-.523),Du(t.finish(e),"Heavy receiver")}function gy(i,e){let t=i();ot(t,Gn,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*Hr(n*T0/6),s=.098*Es(n*T0/6);ot(t,Sn,.035,-.494,-1.396,r,s,.035,10),ot(t,Hn,.039,-1.309,-1.442,r,s,.039,10),ot(t,Sn,.041,-1.428,-1.453,r,s,.041,10),ot(t,Gn,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])ot(t,Hn,.164,n+.046,n-.036),ot(t,n<-1?As:Vn,.17,n+.012,n-.019),ot(t,Sn,.16,n-.036,n-.044);return Du(t.finish(e),"Rotating barrels")}function xy(i,e){let t=i();ot(t,Hn,.252,.324,-.932),ot(t,Vn,.26,.281,-.194),ot(t,Gn,.223,.324,.339),ot(t,Sn,.189,.339,.348),ot(t,Hn,.166,.348,.355);for(let n=0;n<5;n++)t.box(Vn,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*Oo/4;t.box(n%2===0?7695191:Vn,-Hr(r)*.247,Es(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Sn,.014,[-Hr(r)*.261,Es(r)*.261,s],[-Hr(r)*.282,Es(r)*.282,s],6)}for(let[n,r]of[[.241,Sn],[.168,As],[-.212,Gn],[-.83,Gn],[-.866,As],[-.934,Vn]])ot(t,r,.279,n+.024,n-.024);ot(t,Sn,.258,-.955,-1.006),ot(t,Gn,.224,-1.006,-1.009),ot(t,Vn,.193,-1.009,-1.011),ot(t,Gn,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(Hn,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(As,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);ot(t,Sn,.027,.257,-.926,n*.208,.203,.027,8)}return No(t,Gn,0,.279,.024,.173,.146,.253),ot(t,Vn,.058,.151,.168,0,.282),ot(t,Bo,.039,.168,.171,0,.282),t.box(Pu,0,.275,-.537,.057,.018,.279),Du(t.finish(e),"Siege launcher")}function A0(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=Fo("base"+s+o,()=>py(i,e,a,o,r));c.position.z=l;let u=r?Fo("launcher",()=>xy(i,e)):Fo("receiver",()=>my(i,e)),f=r?Fo("nose",()=>{let d=i();return ot(d,Bo,.141,-1.014,-1.075,0,0,.108),ot(d,As,.108,-1.075,-1.095,0,0,.093),ot(d,Hn,.093,-1.095,-1.172,0,0,.026),d.finish(e)}):Fo("rotor",()=>gy(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var vy=new X(0,0,-1);function E0(i,e,t,n){let r=Fo("missile",()=>{let f=e();ot(f,Vn,.136,1.09,.246),ot(f,As,.141,.459,.366),ot(f,Bo,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let g=y*Oo/2;f.box(Hn,-Hr(g)*.145,Es(g)*.145,.927,.037,.228,.281,0,0,g)}let d=f.finish(t),p=e();ot(p,16741152,.124,1.084,2.42,0,0,.012),ot(p,16773038,.144,1.09,1.83,0,0,.032),d.add(p.finish(dy));let x=n.clone();return x.position.z=1.26,x.scale.setScalar(2.8),d.add(x),d});r.name="Rocket flight";let s=new Qe,o=new Float32Array(114);s.setAttribute("position",new tt(o,3).setUsage(Pt));let a=new pr(s,new bo({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new X,c=new X,u=new X;return{dispose(){s.dispose(),a.material.dispose()},update(f,d,p){let x=(d-f.rocketT)/.32;if(a.visible=!!f.round&&x>=0&&x<2,r.visible=a.visible&&x<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,x).applyQuaternion(p),r.quaternion.setFromUnitVectors(vy,u.copy(c).normalize().applyQuaternion(p)),r.rotateZ(x*10)),a.material.opacity=.64*Math.min(1,2-x),a.material.size=1.17+x*.99;let y=Math.floor(Math.min(1,x)*38);s.setDrawRange(0,y);for(let g=0;g<y;g++){let h=x-g/38;u.copy(l).addScaledVector(c,g/38),u.x+=h*.42*Hr(g*5),u.y+=h*(.43+.3*Es(g*41)),u.applyQuaternion(p).toArray(o,g*3)}s.attributes.position.needsUpdate=!0}}}var xr=X,Ui=8947068,xi=1250583,zo=3290426,Nh=13155755,nl=14062910,C0=16767614,R0=.866,Lu=-.756,I0=[1.66,1.74,1.58,1.66],Fh=new Map,il,Bh,P0,Oh,D0;function yy(i,e,t){if(!Fh.has(t)){let n=i(),r=I0[t];for(let o of[-1,1]){let a=o*R0;n.box(zo,a,r-.137,Lu,.224,.068,.489),n.box(Ui,a,r-.177,Lu,.209,.024,.472);for(let l of[-1,1]){let c=Lu+l*.16;n.bar(zo,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(xi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(Ui,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(xi,a,r-.093,c,.211,.045,.055),n.bar(Nh,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,Fh.set(t,s)}return Fh.get(t).clone()}function _y(i,e){if(il)return;let t=i(),n=(f,d,p,x,y=12,g=d)=>t.bar(f,d,[0,0,p],[0,0,x],y,g);t.put(new Gr(.193,.184,.623,1,.023),zo,0,0,-.046),t.box(xi,0,.088,-.059,.118,.043,.532),t.box(Ui,0,.111,-.084,.07,.009,.452),t.box(xi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(xi,0,.011,.268,.139,.12,.045),t.box(Ui,0,.015,.292,.11,.087,.012),t.box(xi,0,.013,.301,.073,.049,.008),t.box(nl,0,.009,.306,.05,.013,.005),t.box(Ui,.1,0,-.026,.019,.104,.238),t.box(xi,.112,.003,-.029,.01,.081,.19),t.box(nl,.117,-.024,-.026,.006,.013,.139),t.box(zo,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let d=f*.051-.123;t.bar(nl,.018,[-.137,.093,d],[-.068,.093,d],6),t.box(xi,-.117,.099,d,.023,.028,.027)}for(let f of[-1,1]){for(let d of[.187,-.252])t.bar(Nh,.014,[f*.099,.025,d],[f*.108,.025,d],6);t.box(Ui,f*.098,.063,-.052,.01,.013,.52),t.box(xi,f*.084,-.064,-.099,.037,.051,.448)}n(Ui,.083,-.348,-.407),n(xi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?Ui:zo,.087,-.429-.054*f,-.46-.054*f,10);n(Ui,.087,-.866,-.93,10,.056),n(zo,.044,-.928,-1.361),n(Nh,.049,-1.021,-1.059),n(xi,.066,-1.34,-1.539),n(Ui,.07,-1.337,-1.374),n(nl,.071,-1.38,-1.397),n(Ui,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(xi,0,0,-1.418-f*.033,.137,.045,.018);il=t.finish(e),il.castShadow=!0,il.name="Riot pod";let r=i();r.bar(nl,.024,[0,-.059,0],[0,.051,0],8),r.bar(C0,.026,[0,-.063,0],[0,-.055,0],8),r.bar(C0,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Bh=r.finish(new dt({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let d=2.4*f,p=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[p*Math.cos(d),p*Math.sin(d),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),P0=s.finish(new bt({vertexColors:!0,transparent:!0,blending:Pn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,d]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,d);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new dn(o);c.colorSpace=yt,Oh=new Na(new vo({map:c,blending:Pn,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),D0=u.finish(new bt({vertexColors:!0,transparent:!0,blending:Pn,depthWrite:!1,toneMapped:!1,side:gt}))}function L0(i,e,t,n,r,s){_y(n,r);let o=sr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?A0(n,r,t,s,a):null,u=a?E0(i,n,r,Oh):null,f=c?.muzzle||1.566;e.add(c?.base||yy(n,r,t));let d=(c?[1]:[-1,1]).map(R=>{let B=new _t,z=c?.gun||il.clone(),J=P0.clone(),j=Oh.clone();return c?B.position.set(0,c.y,c.z):B.position.set(R*R0,I0[t],Lu),B.rotation.order="YXZ",z.scale.x=R,B.add(z),e.add(B),z.add(J,j),J.position.z=-f,j.position.z=-f-.24,J.visible=j.visible=!1,{d:R,pivot:B,gun:z,spark:J,glow:j,age:5,gain:1}}),p=Array.from({length:14},()=>({life:0,p:new xr,v:new xr,spin:0})),x=new hn(Bh.geometry,Bh.material,p.length);x.name="Spent brass",x.frustumCulled=!1,x.instanceMatrix.setUsage(Pt);let y=D0.clone(),g=new Et,h=new xr(0,1,0);y.visible=x.visible=!1,i.add(x,y);let b=0,w=0,m=1,v=0,_=new Kt,A=new xr,T=new xr,S=new xr,M=new xr,I=new xr,D=new xr;function E(R,B,z){let J=R.round||0,j=J>b&&!R.out&&!R.reboot;if(J<b||R.reboot||R.out){m=1;for(let $ of p)$.life=0;for(let $ of d)$.age=1}b=J,m+=B,_.copy(i.quaternion).invert(),u&&(u.update(R,z,_),c.part.visible=!!R.ammo),j&&(m=0,a?S.set(R.ex,R.ey,-R.es):S.set(R.dx,1.91+R.dy,-R.beam).add(i.position),T.copy(S).sub(i.position).applyQuaternion(_).sub(e.position).applyQuaternion(g.quaternion.copy(e.quaternion).invert()));for(let $ of d){let{pivot:pe,gun:re,d:Q,glow:_e,spark:ce}=$;if($.age+=B,j){let V=I.copy(T).sub(pe.position),se=Math.max(3,-V.z);pe.rotation.y=Fe(-Math.atan2(V.x,se),-.2,.2),pe.rotation.x=Fe(Math.atan2(V.y,se),-.107,.158)}else if(m>.19){let V=Math.exp(-B*10);pe.rotation.y*=V,pe.rotation.x*=V}if(j&&(c||Q===(J%2?1:-1))&&($.age=0,$.gain=.73+Math.random()*.59,ce.rotation.z=Math.random()*6.28,!a)){let V=p[w++%p.length];V.life=1,V.spin=14+Math.random()*26,V.p.set(l?.192:.15*Q,.023,l?-.121:-.032).applyQuaternion(pe.quaternion).add(pe.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),V.v.set(Q*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),V.v.x+=R.vx,V.v.z-=R.v*Math.cos(R.yaw),V.v.y+=R.vy,M.set(0,0,-f).applyQuaternion(pe.quaternion).add(pe.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),A.copy(S).sub(M),v=A.length(),A.normalize()}l&&(c.part.rotation.z+=B*[0,23,40,57][la(R)]*Math.exp(-$.age*3.5)),re.position.z=(a?.16:l?.117:.081)*Math.exp(-$.age*(a?9:26));let Z=Math.max(0,1-$.age*(a?8:16))*$.gain*(a?1.7:l?1.36:1);ce.visible=_e.visible=Z>0,Z>0&&(ce.scale.setScalar(Z),_e.scale.setScalar(1.32*Z))}let ye=Fe(m/.078,0,1);if(y.visible=ye<1&&v>.3,y.visible){let $=Math.min(v,.5+ye*v),pe=Math.max(0,$-Math.min(4.15,v*.32));y.position.copy(M).addScaledVector(A,($+pe)*.5).sub(i.position).applyQuaternion(_),y.scale.set(1,$-pe,1),y.quaternion.setFromUnitVectors(h,D.copy(A).applyQuaternion(_))}x.count=0;for(let $ of p)if($.life>0){let pe=j&&$===p[(w-1)%p.length]?0:B;if($.life-=pe,$.p.addScaledVector($.v,pe),$.v.multiplyScalar(Math.exp(-.44*pe)),$.v.y-=9.81*pe,$.p.y<=Pe($.p.x,-$.p.z)){$.life=0;continue}g.position.copy($.p).sub(i.position).applyQuaternion(_),g.rotation.set($.life*$.spin,$.life*17,$.life*9),g.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*$.life))),g.updateMatrix(),x.setMatrixAt(x.count++,g.matrix)}x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){x.dispose(),u?.dispose()}}}var{PI:Uu,sin:rl,cos:Ho,sqrt:F0,abs:by,min:N0,max:Fu}=Math,ko=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Wo(i,e){let t=0;for(;t<ko.length-2&&ko[t+1][0]<i;)t++;let n=ko[t],r=ko[t+1],s=ko[t-1]||n,o=ko[t+2]||r,a=r[0]-n[0],l=Fu(0,N0(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function U0(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new Qe;return o.setAttribute("position",new Ze(n,3)),o.setAttribute("uv",new Ze(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function Yn(i,e,t,n=0){let r=Wo(e,2),s=Wo(e,3),o=t>0?s*(1-.112*t)*F0(Fu(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Wo(e,1)-r:.746),e]}function sl(i,e,t=0){let n=Ho(e*Uu/2),r=Wo(i,2);return[Math.sign(e)*Wo(i,3)*(1-.112*n)*F0(Fu(0,1-n**5)),r+(Wo(i,1)-r)*n+t,i]}function ni(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function nn(i,e,t,n,r=6){let s=new ei(n.map(o=>new X(...o)));i.put(new zr(s,r,t,6,!1),e,0,0,0)}function vr(i,e,t,n,r,s,o,a,l=0){i.put(new tn(1,18,10).scale(s,o,a),e,t,n,r,l)}function Vo(i,e,t,n,r,s,o,a,l=0){let c=new St(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var pn=12630706,yr=14868958,Wn=921619,Go=2303272,Fi=4802631,My=[13555164,1053466,10790828,14248740,1255760],Sy=[47103,16721184,16763648,16759884,16773071],wy=["526","71","13","27","88"];function B0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new _t,c=e(),u=e(),f=e(),d=e(),p=e(),x=e(),y=My[i],g=Sy[i],h=i===1||i===4,b=i===1||i===3?1.37:1.327,w=(M,I,D,E,R)=>M.put(U0(D,E,R),I,0,0,0);w(c,y,32,54,(M,I)=>sl(-1.84+3.37*I,2*M-1));function m(M,I,D){w(p,1582127,I,D,M);for(let E of[R=>M(R,0),R=>M(R,1),R=>M(0,R),R=>M(1,R)]){let R=ni(12,E);nn(f,Wn,.016,R,12),nn(u,i===1?Fi:pn,.007,R.map(([B,z,J])=>[B*1.01,z+.011,J*1.007]),12)}}for(let M of[-1,1]){let I=M>0;m((D,E)=>{let R=2*D-1,B=2*E-1,z=I?1.164+.191*B*(1-.23*R**6)-.077*R*R:-.578+.171*B*(1-.14*R**8)+.108*R*R;return sl(z,R*(I?.367:.418)*(1-.068*B**6),.014)},24,10)}for(let M=-16;M<=16;M++){let I=M/16;nn(f,Wn,.009,ni(4,D=>sl(1.391-.063*I*I+.095*D,I*.37,.009)),4)}nn(u,pn,.009,ni(14,M=>sl(-1.836+1.03*M,0,.007)),18),f.box(Wn,0,.606,-.071,1.08,.347,2.95),f.box(Go,0,.993,.012,1.02,.477,2.87),u.box(Fi,0,.419,-.12,.91,.053,2.86),w(c,y,20,6,(M,I)=>{let D=2*M-1;return[D*(.253+.112*I),.908-.068*I+.036*(1-D*D),-1.843+.048*D*D-.026*I]}),f.box(Wn,0,.869,-1.691,.73,.154,.281),u.bar(pn,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(Wn,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(yr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,y,18,5,(M,I)=>{let D=sl(1.53,2*M-1);return[D[0],D[1]*(1-I)+I*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=h?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(wy[i],0,13,972);let A=new dn(v);A.colorSpace=yt,A.anisotropy=8;let T=new dt({map:A,side:gt,alphaTest:.47,roughness:.41,metalness:.31});for(let M of[-1,1]){if(w(c,y,40,10,(R,B)=>{let z=-1.84+3.37*R,J=N0(1,Fu(0,(by(z)-.61)/.48)),j=Yn(M,z,-B*(1-.74*J));return j[0]-=M*J*B*.116,j}),f.box(Go,M*.548,.773,-.126,.065,.504,2.456),nn(f,Go,.022,ni(10,R=>Yn(M,-.587+1.15*R,-.97,.003)),11),nn(u,pn,.009,ni(10,R=>Yn(M,-.587+1.15*R,-.915,.003)),11),i===2||i===3||i===4)for(let R=0;R<4;R++){let B=.054*R;nn(f,Wn,.021,ni(5,z=>Yn(M,.409+B+(.338-B)*z,-.083-1.66*B,.024)),7),nn(u,Fi,.008,ni(5,z=>Yn(M,.409+B+(.338-B)*z,-.055-1.66*B,.025)),7)}m((R,B)=>{let z=.045*(2*B-1)**6,J=-.675+.882*R+(.319*B+z)*(1-R)-z*R;return Yn(M,J,.064+.768*B-.025*(2*R-1)**8*(2*B-1),.013)},16,9),m((R,B)=>{let z=.067*(2*B-1)**6,J=.276+.698*R+(.048*B+z)*(1-R)-(.212*B*B+z)*R;return Yn(M,J,.069+.734*B-.07*R*R*B,.013)},16,9);let I=(R,B,z,J,j,ye,$)=>w(d,R,24,2,(pe,re)=>Yn(M,B+z*pe,J+(j-J)*pe+ye*(re-.5)*(.2+.8*pe),$));I(h?12501951:Wn,-.61,1.42,-.895,-.122,.29,.006),I(g,-.62,1.465,-.94,-.31,.067,.009),I(h?Fi:Go,-.448,1.221,-.944,-.458,.086,.006);let D=new et(U0(14,7,(R,B)=>Yn(M,-.21-M*(R-.5)*.63,-.525+B*.453,.012)),T);D.receiveShadow=!0,l.add(D);for(let R of[-.66,.236])nn(f,1512730,.006,ni(9,B=>Yn(M,R,-.964*B,.012)),9);nn(u,h?Fi:pn,.009,ni(22,R=>Yn(M,-1.35+2.537*R,0,.005)),22),u.bar(yr,.018,Yn(M,.067,-.102,.034),Yn(M,.19,-.102,.04)),u.bar(pn,.014,Yn(M,-.51,.122),[.945*M,1.464,-.527]),vr(u,y,.971*M,1.48,-.527,.078,.061,.043),vr(p,7506578,.971*M,1.48,-.494,.066,.051,.012),u.bar(pn,.043,[M*.73,.512,-.757],[M*.73,.512,.757],12);for(let R of[-1,1]){let B=(z,J)=>{let j=(z-.5)*2.52,ye=.455+.523*J-.083*(2*z-1)**4;return[M*ye,.665+(.646-.082*J**4-.055*(1-J)**4)*Ho(j),R*(b+.628*rl(j))]};w(c,y,26,10,B),nn(u,h?Fi:pn,.012,ni(26,z=>B(z,1)),26),w(d,Wn,21,5,(z,J)=>{let j=B(z,J);return j[1]-=.021,j}),nn(u,Fi,.014,ni(18,z=>B(z,.993)).map(([z,J,j])=>[z,J-.017,j]),18),nn(f,Wn,.023,ni(26,z=>B(z,.02)),26);for(let z of[0,1])nn(u,Fi,.014,ni(10,J=>B(z,J)),10);u.bar(Fi,.032,[M*.5,.785,R*b],[M*.62,R<0?1.073:1.178,R*(b+.119)])}let E=.737*M;vr(f,Wn,E,1.015,-1.718,.14,.133,.158),vr(c,y,E,1.045,-1.802,.193,.193,.193),vr(u,yr,E,1.05,-1.916,.181,.181,.094,.18),vr(p,1382174,E,1.057,-1.955,.153,.153,.071,.18),Vo(u,pn,E,1.051,-1.98,.165,.165,.013,.18),Vo(x,16775393,E,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),vr(f,Wn,E,1.017,1.722,.129,.126,.154,-.45),vr(c,y,E,1.037,1.806,.141,.182,.149,-.45),vr(f,3671045,E,1.059,1.948,.103,.166,.046,-.45),Vo(x,16717576,E,1.077,1.987,.072,.117,.012,-.45),Vo(x,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let M=-2;M<=2;M++)f.bar(Wn,.045,[M*.152,.727,-1.942],[M*.152,.762,-2.001],14),u.bar(pn,.012,[M*.152,.586,-1.837],[M*.152,.586,-1.886],6);nn(u,pn,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let M of[-1,1])nn(u,pn,.034,[[M*.413,.472,-1.314],[M*.448,.497,-1.759],[M*.474,.813,-2.01],[M*.46,1.005,-2.01]],13);f.box(Go,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let M=-5;M<=5;M++)u.box(pn,M*.047,.632,1.751,.012,.305,.042);let S=(M,I,D,E,R,B=24)=>M.bar(I,D,[0,.99,E],[0,.99,E+R],B);S(u,Fi,.284,1.47,.236),S(f,Wn,.257,1.694,.018),Vo(u,yr,0,.99,1.71,.27,.27,.014);for(let M=0;M<13;M++){let I=2*Uu*M/13;u.box(M%3?10392969:pn,.157*Ho(I),.99+.157*rl(I),1.725,.19,.018,.055,.61,0,I+.165)}S(u,8749176,.094,1.705,.077),S(f,Go,.068,1.776,.011),S(u,yr,.041,1.78,.03,8);for(let M of[-1,1]){let I=M*.389;for(let D=0;D<4;D++){let E=Uu*(D+.5)/4;u.bar(yr,.013,[M*.269*rl(E),.99+.269*Ho(E),1.707],[M*.269*rl(E),.99+.269*Ho(E),1.734],6)}for(let D=0;D<2;D++){let E=I+M*.038*D;nn(f,1315348,.013,[[E,.698,1.731],[M*.501,.812,1.668],[M*.509,1.036,1.535],[M*.291,1.091+.025*D,1.511]],10)}for(let D=0;D<5;D++)u.box(9997182,.077*M,.427+D*.037,1.748,.138,.012,.088);u.box(5854548,I,.731,1.595,.226,.245,.22);for(let D=0;D<6;D++)u.box(pn,I,.624+D*.041,1.606,.262,.013,.236);f.bar(Wn,.104,[I,1.034,1.564],[I,1.211,1.564],16);for(let D=0;D<16;D++){let E=D*Uu/8,R=I+.102*rl(E),B=1.564+.102*Ho(E);u.bar(7893092,.008,[R,1.039,B],[R,1.215,B],5)}for(let D of[1.038,1.215])u.bar(yr,.115,[I,D,1.564],[I,D+.021,1.564],18);for(let D=0;D<2;D++){let E=M*(.427-.114*D);nn(u,D?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*D,1.85],[E*.37,.645+.081*D,1.861],[I,.79,1.702],[I,.917,1.65]],22)}u.bar(7563614,.098,[I,.938,1.532],[M*.377,.937,1.877],20),Vo(u,yr,M*.377,.937,1.877,.092,.092,.012),f.bar(Wn,.084,[M*.377,.937,1.86],[M*.377,.937,1.881],20),nn(u,pn,.034,[[M*.565,.795,1.345],[M*.531,.684,1.7],[M*.391,.463,1.941],[M*.27,.441,1.958],[0,.441,1.954]],13),u.bar(pn,.035,[M*.48,.503,1.341],[M*.34,.442,1.944]),nn(u,yr,.028,[[M*.475,.588,1.822],[M*.362,.767,1.913],[M*.281,.79,1.925],[0,.79,1.932]],12),u.bar(Fi,.023,[M*.32,.791,1.925],[M*.359,.44,1.944]);for(let D=0;D<3;D++)u.bar(pn,.013,[M*.44,.505+D*.11,1.681],[M*.44,.515+D*.11,1.71],6)}for(let[M,I]of[[c,i===0?s:r],[u,t],[f,n],[d,r],[p,a],[x,o]]){let D=M.finish(I);D.castShadow=M!==x&&M!==d,l.add(D)}return l}function O0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new _t,u=e(),f=e(),d=e(),p=e(),x=e(),y=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,b=9733752,w=1053207,m=461068,v=1976886,_=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:S,abs:M}=Math,I=(ce,Z,V)=>ce+(Z-ce)*V,D=(ce,Z,V)=>ce.map((se,ge)=>I(se,Z[ge],V));function E(ce,Z,V,se,ge=7){for(let oe=1;oe<se.length;oe++)ce.bar(Z,V,se[oe-1],se[oe],ge)}function R(ce,Z,V,se=!1){let ge=V[0].length,oe=[];for(let Me=1;Me<V.length;Me++)for(let P=1;P<ge;P++){let ue=Me*ge+P,xe=ue-ge;oe.push(xe-1,ue-1,ue,xe-1,ue,xe)}let Re=new Qe;Re.setAttribute("position",new Ze(V.flat(2),3)),Re.setIndex(se?oe.reverse():oe),Re.computeVertexNormals(),ce.put(Re,Z,0,0,0)}function B(ce,Z,...V){let se=new Qe,ge=[];for(let oe=2;oe<V.length;oe++)ge.push(...V[0],...V[oe-1],...V[oe]);se.setAttribute("position",new Ze(ge,3)),se.computeVertexNormals(),ce.put(se,Z,0,0,0)}function z(ce,Z,V,se,ge=!1){let oe=V[0].map((Me,P)=>new ei(V.map(ue=>new X(...ue[P])),!1,"catmullrom",.37)),Re=Array.from({length:se+1},(Me,P)=>oe.map(ue=>ue.getPoint(P/se).toArray()));return R(ce,Z,Re,ge),Re}function J(ce,Z,V,se,ge,oe=14){ce.bar(Z,ge,V,se,oe)}function j(ce,Z,V,se,ge,oe,Re=8){J(ce,Z,[V,se,ge],[V,se,ge+Math.sign(ge)*.009],oe,Re)}d.box(w,0,.696,.048,1.31,.418,3.38),d.box(2500394,0,.47,.015,1.19,.079,3.16),d.box(m,0,.975,.08,1.45,.31,1.88);let ye=ce=>1.984-.119*ce*ce,$=ce=>ce<.22?.931:ce<.43?.931-(ce-.22)*.46:.835+(ce-.43)*.24,pe=ce=>1.218+.047*Math.exp(-110*(ce-.71)**2)-.126*Math.max(0,ce-.8)*3.8,re=e();for(let ce=-15;ce<=15;ce++){let Z=ce*.059;for(let V=0;V<7;V++){let se=.825+.051*V,ge=Z+.0295*(V%2);if(M(ge)>.949||se<$(M(ge))+.023||se>pe(M(ge))-.018)continue;let oe=Array.from({length:7},(Re,Me)=>{let P=(Me+.5)*S/3,ue=ge+.033*A(P);return[ue,se+.032*T(P),ye(ue)-.008]});E(re,5460307,.0029,oe.slice(0,4),4)}}let Q=.133;for(let ce of[-1,1]){let Re=function(U,O,G,K,me,ee){return z(U,O,oe.slice(G,K+1).map(he=>he.slice(me,ee+1)),(K-G)*5,ce<0)},Z=(U,O,G)=>[ce*U,O,G],V=(U,O,...G)=>B(U,O,...G.map(([K,me,ee])=>Z(K,me,ee))),se=(U,O,G,K)=>z(U,O,G.map(me=>me.map(ee=>Z(...ee))),K,ce<0),ge=(U,O,G,...K)=>E(U,O,G,K.map(me=>Z(...me))),oe=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([U,O,G,K,me,ee],he)=>{let H=he===0?.18:he===14?-.06:0,fe=Z(0,O,U),ie=Z(G,K,U+H*.48),Ae=Z(me,ee,U+H),we=D(fe,ie,.61);we[1]+=.008;let de=D(ie,Ae,.43);return de[1]+=he>4&&he<12?.038:.008,[fe,we,ie,de,Ae]});Re(u,y,0,4,0,2),Re(u,y,0,4,2,4);let Me=Re(x,v,4,7,0,4);Re(u,y,7,10,0,2);let P=Re(x,v,7,10,2,4);Re(u,y,10,14,0,4),E(f,h,.011,[...Me,...P.slice(1)].map(U=>U.at(-1))),E(f,w,.018,oe[7].slice(2)),E(f,w,.025,oe.slice(7,11).map(U=>U[2])),E(f,g,.009,oe.slice(7,11).map(U=>U[2].map((O,G)=>G===1?O+.019:O)));for(let U=0;U<3;U++){let O=1.087+U*.026,G=-1.47+U*.111;ge(d,w,.014,[.111,O,G],[.288,O+.005,G])}V(x,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let U=0;U<8;U++){let O=.823+U*.101,G=1.506-(O-.823)*.259;ge(f,h,.014,[.126,G,O],[.343+U*.019,G-.01,O+.02])}let ue=se(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);R(u,y,ue.map(([U])=>{let O=U[2],G=oe.findIndex(he=>he[4][2]>=O),K=G<0?oe.length-1:Math.max(1,G),me=oe[K-1][4],ee=oe[K][4];return[D(me,ee,(O-me[2])/(ee[2]-me[2])),U]}),ce>0);let xe=ue.map(U=>U[2]);E(f,g,.009,xe),R(u,2499361,xe.map(([U,O,G])=>[[U,O,G],[U-ce*.032,O-.028,G],[U-ce*.106,O-.036,G]]),ce<0);for(let U of[-1,1]){d.box(w,ce*.53,.748,U*_,.16,.363,.771),ge(f,h,.021,[.584,.87,U*_-.33],[.59,1.065,U*_],[.582,.87,U*_+.33]),ge(f,9010019,.021,[.597,.999,U*_],[.595,1.196,U*_]);for(let O=0;O<3;O++)ge(f,i===2?b:14127647,.013,[.527,1.036+O*.043,U*_],[.604,1.042+O*.043,U*_+.059],[.665,1.05+O*.043,U*_])}let Ee=[.953,1.078,-.643],ve=[.964,1.144,.02],De=[.996,1.191,.677],Ie=[.885,.626,-.713],Ce=[.929,.689,.526],We=[.891,.572,.726],Ye=[.938,1.068,.24],k=[.922,.728,-.21];V(u,y,Ee,ve,Ye,k,Ie),V(u,y,ve,De,Ye),V(u,y,De,We,Ce),V(u,2434086,Ie,k,Ce,We),V(u,y,Ee,Ie,[.698,.615,-.729],[.679,1.101,-.714]),V(u,y,De,[.664,1.157,.745],[.644,.596,.698],We);let L=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ne=[Ye,De,Ce,k];for(let U=0;U<4;U++)V(u,U===3?3749945:2368553,ne[U],ne[(U+1)%4],L[(U+1)%4],L[U]);V(x,m,...L);for(let U=0;U<4;U++)ge(f,h,.009,[.777,.819+U*.048,.23+U*.023],[.775,.819+U*.048,.495+U*.021]);V(u,w,Ie,We,[.923,.45,.68],[.921,.458,-.692]),V(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ge(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,ce*.876,.494,0,.114,.091,1.346);for(let U=0;U<8;U++)f.bar(h,.014,Z(.932,.498,-.611+U*.17),Z(.946,.498,-.611+U*.17),6);ge(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let q=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let U=0;U<2;U++){let O=U?i+1:0;for(let G of["012345","12","01643","01623","5612","05623"][O]){let[K,me,ee,he]=q[G],H=(fe,ie)=>[.941+ie*.026,.833+.179*ie,-.425-ce*((U-.5)*.121+(fe-.5)*.078+.026*ie)];ge(d,i===1?16770232:m,.018,H(K,me),H(ee,he))}}let te=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let U=0;U<3;U++){let O=te[U],G=te[U+1];V(u,U===0?y:2368293,O,G,[G[0],.668,G[2]+.063],[O[0],.668,O[2]+.063]),ge(f,g,.008,O,G)}let C=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];V(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ge(d,w,.024,...C);for(let U=0;U<3;U++){let O=D(C[0],C[1],U/3+.025),G=D(C[0],C[1],(U+1)/3-.006);ge(p,16774623,.013,[O[0],O[1],O[2]-.032],[G[0],G[1],G[2]-.032])}ge(p,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),V(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),V(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ge(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let U=0;U<4;U++)ge(f,h,.012,[U*.081,.553,-1.953],[U*.081,.692,-2.046]);V(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),V(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let W=[];for(let U=0;U<=24;U++){let O=U*.04,G=ye(O);W.push([Z(O,pe(O),G-.021),Z(O,$(O),G-.021)])}R(x,m,W,ce<0),E(f,h,.022,W.map(U=>U[1])),E(f,g,.009,W.map(U=>U[0]));let F=Array.from({length:17},(U,O)=>Z(.052*O,1.154+.003*T(O*.18),ye(.052*O)+.016));E(d,4196359,.029,F),E(p,16718603,.014,F.map(([U,O,G])=>[U,O,G+.022])),E(p,16738387,.005,F.map(([U,O,G])=>[U,O,G+.033]));let Y=Z(.851,1.063,1.942);J(f,w,Z(.851,1.063,1.84),Y,.105,28),p.put(new St(.073,.009,7,32),16717830,Y[0],Y[1],Y[2]+.006),f.put(new St(.095,.009,7,32),h,...Y),j(d,m,Y[0],Y[1],Y[2],.063,28),V(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),V(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),V(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),J(f,h,Z(Q,.805,1.813),Z(Q,.805,2.088),.104,28),J(d,m,Z(Q,.805,2.088),Z(Q,.805,2.102),.091,28),f.put(new St(.097,.008,7,32),b,ce*Q,.805,2.1),V(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ge(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),V(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let U of[.286,.476,.612]){let O=1.981-U*.081;V(u,h,[U,.682,O],[U,.417,O-.12],[U,.408,1.486],[U,.612,1.65]),ge(f,b,.011,[U,.674,O],[U,.412,O-.127])}for(let U=0;U<3;U++)j(f,w,ce*(.079+U*.207),.687,1.999-.013*U,.012);V(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),j(f,h,ce*.205,.594,1.98,.019)}let _e=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let ce of[-1,1])z(u,y,_e.map(([Z,V,se,ge])=>[[0,ge,Z],[ce*(se-.028),ge-.005,Z],[ce*se,ge-.024,Z],[ce*(se+.022),V,Z]]),12,ce<0),B(x,m,[0,1.581,0],[0,1.655,0],[ce*.14,1.65,0],[ce*.17,1.629,0],[ce*.188,1.581,0]);for(let ce=-4;ce<=4;ce++)f.box(h,ce*.029,1.61,-.003,.006,.037,.018);for(let[ce,Z]of[[u,i===2?s:r],[f,t],[d,o],[re,n],[x,l],[p,a]]){let V=ce.finish(Z);V.castShadow=Z!==a&&ce!==re,c.add(V)}return c}var zh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function z0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new _t,u=i===1||i===4,f=i===0,d=i===2,p=e(),x=e(),y=e(),g=e(),h=e(),b=e(),w=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],v=u?15398126:1384497,_=1250841,A=4277066,T=395531,S=12105130,M=1253930,I=zh(i),{sin:D,cos:E,PI:R}=Math,B=(re,Q,_e)=>re.map((ce,Z)=>ce+(Q[Z]-ce)*_e);function z(re,Q,_e,...ce){for(let Z=1;Z<ce.length;Z++)re.bar(Q,_e,ce[Z-1],ce[Z],7)}function J(re,Q,_e,ce=!1){let Z=[],V=_e[0].length;for(let ge=1;ge<_e.length;ge++)for(let oe=1;oe<V;oe++){let Re=ge*V+oe;Z.push(Re-V-1,Re-1,Re,Re-V-1,Re,Re-V)}let se=new Qe;se.setAttribute("position",new Ze(_e.flat(2),3)),se.setIndex(ce?Z.reverse():Z),se.computeVertexNormals(),re.put(se,Q,0,0,0)}function j(re,Q,_e,ce=!1,Z=4){let V=_e[0].map((oe,Re)=>new ei(_e.map(Me=>new X(...Me[Re])),!1,"catmullrom",.42)),se=Z*(_e.length-1),ge=Array.from({length:se+1},(oe,Re)=>V.map(Me=>Me.getPoint(Re/se).toArray()));return J(re,Q,ge,ce),ge}let ye=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(_,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(T,0,.937,.01,1.349,.344,1.676);let $=ye[0][0],pe=ye[11][0];g.box(_,0,.851,$+.123,1.507,.45,.293),g.box(_,0,.91,pe-.117,1.484,.572,.254),g.box(A,0,.582,$+.18,1.126,.088,.544,.18);for(let re of[-1,1]){let Q=(q,te,C)=>[q*re,te,C],_e=(q,te,C,...W)=>z(q,te,C,...W.map(F=>Q(...F))),ce=(q,te,C,W,F,Y)=>J(q,te,[[Q(...C),Q(...W)],[Q(...Y),Q(...F)]],re<0),Z=ye.map(([q,te,C,W,F,Y],U)=>{let O=U===0?.031:U===11?-.043:0;return[Q(0,te,q),Q(C*.59,te*.72+W*.28+.006,q),Q(C,W,q+O*.46),Q(C*.43+F*.57,W*.51+Y*.49+.015,q+O*.76),Q(F,Y,q+O)]}),V=(q,te,C,W,F=0,Y=4)=>j(q,te,Z.slice(C,W+1).map(U=>U.slice(F,Y+1)),re<0),se=V(p,w,0,3),ge=V(y,M,3,5),oe=V(p,u?_:w,5,8,0,2),Re=V(y,659737,5,8,2,4),Me=V(y,M,8,10,0,2);V(p,u?_:w,8,10,2,4),V(p,w,10,11),z(g,_,.013,...Z[3]),z(g,_,.016,...Z[5].slice(0,3)),z(g,_,.012,...Z[8].slice(0,3)),z(g,_,.012,...Me.map(q=>q[2])),z(g,_,.02,...ge.map(q=>q[2])),z(g,_,.02,...oe.map(q=>q[2])),z(g,_,.021,...Re[Re.length-1]),z(g,_,.016,...Re[8]),z(g,_,.016,...Re.map(q=>q[2])),z(g,A,.007,...se.map(q=>q[2]));let P=(q,te,C)=>J(p,w,[q,q.map(([W,F,Y])=>[W,C,te])]);if(P(Z[0],$-.013,1.016),P(Z[11],pe+.012,u?1.12:1.057),u){let q=[...ge,...oe.slice(1),...Me.slice(1)].map(te=>te[2]);z(g,A,.025,...q),z(b,m,.008,...q.map(([te,C,W])=>[te+re*.012,C+.02,W])),_e(g,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(_,re*.933,1.517,-.482,.117,.062,.101)}else _e(g,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),p.put(new tn(1,12,7).scale(.1,.056,.057),d?_:w,re*.905,1.349,-.19),x.box(S,re*.91,1.35,-.143,.136,.066,.012,0,-re*.16);let ue=u?.931:.847,xe=u?1.32:1.17,ve=Z.map(q=>q[4]).map(([q,te,C])=>{let W=Math.abs(C)<.793?ue:.635;return[[q,te,C],Q(W,te-.06,C),Q(W,.675,C),Q(W-.054,.548,C)]});j(p,w,ve,re<0,3);for(let q of[-1,1]){let te=[],C=[],W=[],F=u?1.62:1.45;for(let Y=0;Y<=26;Y++){let U=F*(2*Y/26-1),O=I*q+(.647+Math.max(0,1.327-I)*Math.max(0,q*D(U)))*D(U),G=.62+.657*E(U),K=1.116+.046*E(U),me=.642+.179*E(U),ee=.702+(u?.706:.604)*E(U);te.push([Q(me-.043,ee-.046,O),Q(me+.015,ee,O),Q(.946,G+.055,O),Q(K-.027,G+.007,O),Q(K,G-.024,O)]),C.push([Q(K,G-.023,O),Q(K-.007,G-.06,O),Q(K-.066,G-.065,O),Q(.694,G-.088,O)]),W.push(Q(K,G-.024,O))}if(J(p,d?q<0?w:m:u?w:2106408,te,re<0),d&&q<0){let Y=te.slice(1,12).map((U,O)=>{let G=B(U[3],U[4],.11),K=B(U[2],U[3],.43+O*.048);return[G,K].map(([me,ee,he])=>[me+.005*re,ee+.006,he-.005])});J(b,m,Y,re<0)}J(p,T,C,re<0),z(g,_,.011,...W);for(let Y=3;Y<25;Y+=5){let[U,O,G]=W[Y];x.bar(S,.009,[U-.01*re,O,G],[U+.005*re,O,G],6)}}let De=(q,te,C=0)=>[ue+C+.025*(te-.646),te,q];ce(p,w,De(-.764,.645),De(.763,.645),De(.763,xe),De(-.764,xe));let Ie=(q,te,C,W,F,Y)=>{ce(b,q,De(te,C,.006),De(te+Y,C,.006),De(W+Y,F,.006),De(W,F,.006))};if(u){for(let q=0;q<3;q++){let te=-.353+.088*q;Ie(q===2?v:m,te,.686,te+.192,1.244,.057),Ie(q===0?v:m,te+.539,.774,te+.67,1.112,.054)}ce(b,m,De(-.255,.757,.009),De(.217,.907,.009),De(.245,1.007,.009),De(-.214,.866,.009)),ce(b,v,De(.218,1.013,.009),De(.742,1.187,.009),De(.742,1.234,.009),De(.216,1.068,.009)),_e(g,T,.013,De(-.524,1.304,.015),De(-.476,.671,.015),De(.614,.671,.015),De(.567,1.323,.015))}else if(d){ce(b,m,De(-.71,.658,.01),De(.72,.658,.01),De(.72,.974,.01),De(-.71,.775,.01)),Ie(m,.301,.793,.609,1.169,.149),Ie(6471423,.236,.819,.526,1.169,.022),_e(g,T,.007,De(.59,1.17,.013),De(.58,.676,.013),De(-.517,.676,.013),De(-.52,1.163,.013));for(let q=0;q<2;q++){let te=(W,F)=>De(-.23-re*(W+(q-.5)*.169+.024*F),1.003+F*.106,.018),C=(W,F)=>[[-W,-F*.67],[-W,F*.67],[-W*.53,F],[W*.53,F],[W,F*.67],[W,-F*.67],[W*.53,-F],[-W*.53,-F],[-W,-F*.67]].map(([Y,U])=>te(Y,q?.395+.606*U:U));J(b,T,[C(.071,1),C(.04,q?.55:.734)].map(W=>W.map(F=>Q(...F)))),q&&ce(b,T,te(.035,.171),te(.071,.171),te(.017,-1),te(-.022,-1))}g.box(T,re*.486,1.715,.176,.044,.121,.16),ce(b,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),ce(b,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Ie(m,-.394,.659,-.067,1.172,.198),Ie(v,-.172,.659,.155,1.172,.039);for(let q=0;q<4;q++)Ie(T,-.702+q*.056,.73,-.643+q*.056,1.071,.036);_e(g,T,.01,De(.616,1.2,.014),De(.615,.67,.014),De(-.504,.67,.014))}g.box(_,re*(ue+.018),xe-.063,.47,.026,.034,.153),_e(g,_,.049,[ue,.58,-.708],[ue,.58,.707]),_e(x,S,.014,[ue+.04,.574,-.695],[ue+.04,.574,.695]);let Ce=$-.047,We=u?1.102:1.056,Ye=u?.626:.884,k=u?.178:.135,ne=(u?[[.042,We-.055],[.124,We],[.323,We-.013],[.388,We-.096],[.319,Ye+.054],[.226,Ye],[.078,Ye+.036]]:[[.028,We-.023],[.088,We],[.281,We-.014],[.294,We-.06],[.266,Ye+.016],[.106,Ye],[.031,Ye+.037]]).map(([q,te])=>Q(q,te,Ce));ne.push(ne[0]),J(p,T,[ne,ne.map(()=>Q(k,(We+Ye)/2,Ce-.002))]),z(d?b:x,d?m:u?A:S,u||d?.02:.011,...ne);for(let q=0;q<7;q++){let te=.07+q*(u?.041:.032);_e(g,u?_:A,.007,[te,Ye+.036,Ce-.006],[te,We-.025,Ce-.006])}if(u){_e(h,12124159,.016,[.433,1.092,Ce],[.78,1.122,$-.017],[.88,1.165,-1.886]),_e(h,m,.008,[.462,1.063,Ce],[.781,1.09,$-.017]),_e(g,_,.027,[.39,.668,Ce],[.725,.737,Ce],[.864,1.044,-1.928]);for(let q=0;q<3;q++)_e(g,A,.013,[.473,.766+q*.052,Ce],[.689,.824+q*.052,Ce])}else if(d){ce(b,T,[.313,.917,Ce-.012],[.715,.924,Ce+.006],[.796,1.084,Ce+.052],[.34,1.047,Ce-.01]),g.box(T,re*.529,.985,Ce,.378,.118,.036);for(let C of[.428,.588])x.bar(A,.043,Q(C,.997,Ce-.022),Q(C,.997,Ce-.027),20),g.bar(M,.032,Q(C,.997,Ce-.028),Q(C,.997,Ce-.031),16),h.bar(16773066,.012,Q(C,.997,Ce-.032),Q(C,.997,Ce-.033),12);for(let C of[.354,.515])_e(h,16755466,.014,[C,1.005,Ce-.036],[C+.04,.956,Ce-.036],[C+.112,.961,Ce-.036],[C+.166,1.024,Ce-.036]);_e(h,16759066,.009,[.34,1.017,Ce-.036],[.569,1.027,Ce-.036],[.732,1.041,Ce-.036]);let q=[[0,Ce-.056,.83,.584],[.46,Ce-.053,.849,.584],[.74,Ce-.029,.884,.598],[.87,Ce+.008,.922,.605],[1.013,Ce+.061,.979,.639],[1.12,Ce+.134,1.015,.703]],te=q.map(([C,W,F,Y])=>[Q(C,F+.023,W+.084),Q(C,F,W),Q(C,F-.057,W-.016),Q(C,F-.079,W+.014)]);j(p,w,te,re<0),j(p,w,q.slice(3).map(([C,W,F,Y])=>[Q(C,F-.05,W-.006),Q(C,Y+.041,W-.008),Q(C,Y,W-.025)]),re<0),j(g,T,q.map(([C,W,F,Y])=>[Q(C,Y+.035,W+.074),Q(C,Y+.031,W-.056),Q(C,Y,W-.055),Q(C,Y,W+.13)]),re<0),ce(b,T,[.514,.6,Ce-.021],[.873,.628,Ce+.001],[.867,.865,Ce+.015],[.548,.796,Ce-.02]);for(let C=0;C<8;C++)g.box(_,re*(.589+.027*C),.713,Ce-.022,.01,.15,.012);_e(b,m,.017,[0,1.085,$-.012],[.29,1.084,$-.012],[.714,1.102,$+.028],[.88,1.149,$+.147]);for(let C of[.278,.578])x.bar(S,.017,Q(C,1.161,-1.811),Q(C,1.177,-1.811),14);p.box(w,re*.516,.701,$-.057,.058,.23,.099,0,0,re*.126),p.box(w,re*.851,.718,$-.057,.065,.246,.108,0,-re*.22,-re*.09),g.box(T,re*.245,.712,$-.051,.489,.166,.02);for(let C=0;C<4;C++)g.box(A,re*.249,.65+.033*C,$-.067,.391,.01,.014);_e(b,m,.024,[.713,.868,Ce-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{j(p,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([q,te])=>{let C=$+.317-te;return[Q(q,.903,C+.031),Q(q,.88,C),Q(q,.853,C+.01),Q(q,.848,C+.067)]}),re<0),g.box(T,re*.525,.985,$-.036,.395,.157,.073);for(let q of[.444,.596])g.bar(A,.067,Q(q,.989,Ce),Q(q,.989,Ce-.034),18),h.put(new St(.048,.008,5,22),16773070,re*q,.989,Ce-.037),h.bar(16774374,.022,Q(q,.989,Ce-.034),Q(q,.989,Ce-.039),12);h.box(16756524,re*.697,.984,Ce-.027,.025,.082,.014),_e(g,_,.024,[.133,.675,Ce],[.733,.7,Ce]);for(let q=0;q<3;q++)_e(g,A,.008,[.13,.75+q*.036,Ce],[.666,.75+q*.036,Ce])}if(d||_e(x,S,.023,[.498,.533,$+.386],[.599,.634,$-.044],[.764,.684,$-.038]),u){g.box(T,re*.558,.704,2.006,.228,.109,.065);for(let q of[.684,.715])_e(x,S,.006,[.47,q,2.041],[.646,q,2.041]);h.box(11726591,re*.558,.739,2.041,.17,.008,.007)}else if(d)for(let q of[.487,.629])g.bar(T,.069,Q(q,.714,1.858),Q(q,.714,2.016),24),x.bar(S,.065,Q(q,.714,2.015),Q(q,.714,2.035),24),g.bar(T,.052,Q(q,.714,2.035),Q(q,.714,2.041),24);else _e(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),_e(x,S,.088,[.558,.714,1.931],[.558,.714,2.035]),_e(g,T,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new St(.052,.014,6,14),16007439,re*.331,.55,1.974);for(let q of[.074,.224,.369])g.box(_,q*re,.528,1.819,.027,.133,.342,-.15);if(u){let q=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];_e(g,_,.066,...q),_e(h,16720392,.019,...q.map(([te,C,W])=>[te,C,W+.065])),_e(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let te=0;te<5;te++)_e(g,A,.015,[.084,.792+te*.063,2.014],[.603,.815+te*.063,2.014]);_e(x,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),_e(g,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(d)g.box(T,re*.566,1.081,1.93,.468,.159,.037),ce(b,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),_e(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),_e(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),_e(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),_e(p,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),_e(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(_,re*.422,1.707,.107,.052,.112,.094);else if(g.bar(T,.121,Q(.63,1.075,1.83),Q(.63,1.075,1.934),24),h.put(new St(.088,.019,6,24),16718089,re*.63,1.075,1.943),h.box(16760183,re*.63,1.074,1.947,.104,.017,.013),!f){for(let te=0;te<4;te++)g.box(A,re*.214,.809+.046*te,1.924,.419,.012,.021);_e(p,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(_e(g,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(_,re*.913,1.554,1.881,.032,.145,.21,-.095),_e(g,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){_e(g,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),_e(g,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let te of[.189,.784])_e(g,A,.031,[.467,1.659,te],[.467,1.795,te]);for(let te of[1.79,1.931])_e(g,_,.02,[.642,te,.061],[.642,te,.944]);for(let te of[.061,.33,.65,.944])_e(g,_,.017,[.642,1.794,te],[.642,1.932,te]);g.box(6119492,.295*re,1.977,.521,.542,.342,.664),g.box(3159597,.295*re,2.086,.521,.558,.035,.688);for(let te of[.103,.263,.423])g.box(_,te*re,1.972,.521,.04,.367,.682);for(let te of[.241,.74])g.box(_,.298*re,1.974,te,.555,.37,.038);for(let te of[.324,.63])g.box(S,.581*re,2.078,te,.017,.074,.051)}}}if(d){g.box(T,0,1.79,.108,1.198,.114,.139);for(let re=-6;re<=6;re++)x.bar(S,.042,[re*.086,1.79,.03],[re*.086,1.79,.041],10),h.bar(14809087,.033,[re*.086,1.79,.021],[re*.086,1.79,.031],10);g.box(_,0,1.256,-.86,.667,.095,.611,.127),g.box(T,0,1.308,-1.168,.59,.065,.022),p.box(m,0,1.007,1.908,.683,.267,.058),g.box(T,0,.995,1.956,.598,.164,.034);for(let re=-1;re<=1;re++)x.box(A,0,.995+re*.041,1.978,.559,.009,.009)}if(u||(g.box(_,0,1.564,1.886,1.821,.045,.202,-.1),p.box(d?m:w,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let re=l(3355444,!1,1,0);re.rotation.y=-R/2,re.position.set(0,1.004,2.028),c.add(re);for(let Q of[1.79,1.931])for(let _e of[.061,.944])g.bar(_,.019,[-.649,Q,_e],[.649,Q,_e]);g.box(_,0,1.853,.027,1.236,.098,.059);for(let Q=-10;Q<=10;Q++)h.box(16772286,Q*.054,1.858,-.004,.041,.053,.014)}for(let[re,Q]of[[g,n],[p,r],[x,t],[y,a],[h,o],[b,r]]){let _e=re.finish(Q);_e.castShadow=Q!==o,_e.receiveShadow=Q!==o,d&&(_e.scale.y=.927),c.add(_e)}return c}var{sin:Cs,cos:Nu,PI:k0,min:uS,max:$i}=Math,Bu=X,Ty=new Bu(0,1,0);function Ay(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(Ty,n.normalize())}var V0=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function G0(i,e,t){let n=new Bu,r=new Bu,s=new Bu,o=0,a=0,l=0,c=0,u=0,f=0,d,p=0,x=0,y=0;return(g,h)=>{if(!h&&d!==void 0)return;let b=V0[g.suspension]||V0[0],w=d===void 0||g.s<d-4||g.s>d+22;w&&(o=a=l=c=u=f=y=0,p=g.v,x=g.vy);let m=Fe(h,0,.075),v=Cs(g.yaw),_=Nu(g.yaw),A=Cs(g.pitch),T=Nu(g.pitch),S=Cs(g.roll),M=Nu(g.roll),I=Fe((g.v-p)/Math.max(.001,m),-29,23),D=Fe((g.vy-x)/$i(.001,m),-10,24);p=g.v,x=g.vy,d=g.s;let E=M*_-S*A*v,R=-S*A*_-M*v,B=S*T,z=-S*_-M*A*v,J=-M*A*_+S*v,j=M*T,ye=0,$=0,pe=0;for(let Me of e){let P=Me.d*.931,ue=Me.z;Me.baseX=g.x-ue*T*v,Me.baseS=g.s-ue*T*_;let xe=Me.baseX+P*E+t*z,Ee=Me.baseS+P*R+t*J,ve=(Pe(xe+.22,Ee)-Pe(xe-.22,Ee))/.44,De=(Pe(xe,Ee+.22)-Pe(xe,Ee-.22))/.44;Me.radiusY=t/Math.sqrt(1+ve*ve+De*De),Me.baseX+=ve*Me.radiusY,Me.baseS+=De*Me.radiusY;let Ie=Pe(xe+ve*Me.radiusY,Ee+De*Me.radiusY);Me.axisY=$i(.55,j-ve*z-De*J),Me.axisX=B-ve*E-De*R,Me.ground=(Ie-g.y+Me.radiusY+ue*A-P*B-t*j)/Me.axisY,Me.bump=ue<0?b.front:b.rear,Me.contact??={x:0,s:0,y:0,gap:0,load:0};let Ce=Fe(g.v/14,0,1)*(.019*Cs(Ee*.438+xe*.63)+.012*Cs(Ee*.882-xe*1.27)),We=Me.ground+Ce;ue<0?ye+=We*.5:$+=We*.5,pe+=We*Me.d*.25}let re=Fe(1-g.air*9,0,1),_e=Fe((ye-$)*.32,-.155,.155)*re+I*.00164*re,ce=Fe(pe*.8+g.steer*Fe(g.v*.003,0,.103),-.16,.16)*re,Z=Fe((ye+$)*.47-D*.00275,-.071,.105)*re;!w&&g.land>y+.06&&(a-=g.land*(5.25+7*b.ride),c+=Fe(ye-$,-.3,.3)*g.land*3),y=g.land;let V=Math.max(1,Math.ceil(m*180)),se=m/V;for(let Me=0;Me<V;Me++)a+=((Z-o)*b.rate-a*b.damping)*se,o+=a*se,c+=((_e-l)*205-c*(14+b.damping*.42))*se,l+=c*se,f+=((ce-u)*146-f*(10+b.damping*.39))*se,u+=f*se;let ge=-.3,oe=-.3;for(let Me of e){Me.bias=Me.d*.93*Cs(u)*Nu(l)-Me.z*Cs(l);let P=Me.ground-Me.bias-Me.bump;Me.z<0?ge=$i(ge,P):oe=$i(oe,P)}let Re=$i(ge,oe);if(o<Re&&(o=Math.min(.33,Re),a<0)){let Me=Fe((oe-ge)/.14,-1,1);c+=a*Me*.56/Math.abs(e[0].z),a*=.62*Math.abs(Me)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let Me of e){let{w:P,d:ue,z:xe,lower:Ee,upper:ve,spring:De,sleeve:Ie,blade:Ce}=Me,We=o+Me.bias,Ye=Fe(Me.ground-We,-b.drop,Me.bump)-b.ride,k=Math.sqrt($i(.18,.682**2+.068**2-(Ye-.068)**2)),L=ue*(k-.682)*Me.axisX/Me.axisY,ne=Fe(Me.ground-We-L,-b.drop,Me.bump);w&&(Me.stroke=ne,Me.rate=0,Me.spin=0);let q=Me.stroke;for(let me=0;me<V;me++)if(Me.rate+=((-b.drop-Me.stroke)*404-Me.rate*b.shock)*se,Me.stroke+=se*Me.rate,Me.stroke<=ne){Me.stroke=ne,Me.rate=Fe((ne-q)/$i(.001,m),-3,0);break}let te=Me.stroke-b.ride,C=ue*(.931+Math.sqrt($i(.18,.682**2+.068**2-(te-.068)**2))-.682),W=t+We+Me.stroke,F=Me.contact;F.x=Me.baseX+C*E+W*z,F.s=Me.baseS+C*R+W*J,F.y=Pe(F.x,F.s),F.gap=$i(0,g.y+C*B+W*j-xe*A-Me.radiusY-F.y);let Y=(Me.stroke-q)/$i(.001,m),U=1+Me.stroke*2.6+Y*.124;F.load=Fe(U,.03,2.15)*Fe(1-F.gap/.018,0,1),Me.spin=(Me.spin-ue*g.v*m/t)%(2*k0),P.position.set(C,W,xe),P.rotation.set(Me.spin,(ue<0?k0:0)+(xe<0?-g.steer*.37:0),ue*te*.196,"ZYX");let O=(me,ee,he,H,fe,ie,Ae,we=!1)=>{n.set(ue*ee,he,H).applyMatrix4(i.matrix),r.set(C-ue*fe,W+ie,xe+Ae),Ay(me,n,r,s,we)};O(Ee,.159,.462,xe,.09,-.054,0),O(ve,.291,.646,xe,.128,.083,0),Ce&&O(Ce,.555,.497,.417,.119,-.066,.048);let G=xe<0?-1:1,K=xe<0?1.043:1.167;O(De,.596,K,xe+G*.136,.194,-.036,G*.114),O(Ie,.596,K,xe+G*.136,.194,-.036,G*.114,!0)}}}function Xo(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new Qe,c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=H0(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][d]);let x=H0(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function H0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new tt(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=u.count;d<p;d++)for(let x=0;x<t;x++){let y=u.getComponent(d,x);a.setComponent(d+f,x,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var rt=2106155,Ut=1053979,ol=10266030,Wr=16774607,Xr=X,al=new dt({vertexColors:!0,roughness:.58,metalness:.13}),Ou=new bt({vertexColors:!0});function Vt(){let i=[];function e(s,o,a,l,c,u=0,f=0,d=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(d),s.translate(a,l,c);let p=new Ge(o),x=new Float32Array(s.attributes.position.count*3);for(let y=0;y<x.length;y+=3)p.toArray(x,y);s.setAttribute("color",new tt(x,3)),i.push(s)}function t(s,o,a,l,c,u,f,...d){e(new un(c,u,f),s,o,a,l,...d)}function n(s,o,a,l,c=7,u=o){let f=new Xr(...l).sub(new Xr(...a));e(new Yi(u,o,f.length(),c),s,...a.map((d,p)=>(d+l[p])/2),new Kt().setFromUnitVectors(new Xr(0,1,0),f.normalize()))}function r(s=al){let o=new et(Xo(i),s);return o.castShadow=s===al,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var kh=new Map,Vh=new Map,q0=["07","21","46","13","88"],ji=new dt({vertexColors:!0,metalness:.72,roughness:.243}),Y0=new dt({vertexColors:!0,side:gt,roughness:.208,metalness:.28}),qh=new dt({vertexColors:!0,roughness:.94});var an=2369322,Xe=4933961,Yo=1184535,Ft=12105391,{PI:ut,sin:Nt,cos:mn}=Math,qo={value:null};function Ey(i){if(qo.value&&(!i||qo.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=zu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=Wi,n.colorSpace=Li,qo.value?.dispose(),qo.value=n}function Zo(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}ji.onBeforeCompile=i=>Zo(i,".95");function cl(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=qo,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===Y0||i===ji||i===al)&&Zo(n,(i===al?".39":i===ji?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var Yh=cl(al,.76),Z0=cl(ji,.58),J0=cl(Y0,.69),Cy=cl(ji,.93),ll=cl(new dt({vertexColors:!0,side:gt,metalness:.83,roughness:.187}),.24),Ry=ll.onBeforeCompile;ll.onBeforeCompile=i=>{Ry(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Xh=new dt({vertexColors:!0,metalness:.21,roughness:.24});Xh.onBeforeCompile=i=>{Zo(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Rs(i,e,t){let n=e.finish(t);return n.castShadow=t!==Ou,i.add(n),n}function ct(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new Qe;r.setAttribute("position",new Ze(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function zu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new dn(n);return r.colorSpace=yt,r.anisotropy=4,r}function W0(i,e,t,n,r,s,o,a=0,l=0){let c=new et(new kt(s,o),new dt({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Zo(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function Iy(i,e){let t="#"+e.toString(16).padStart(6,"0");return zu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,d,p,x,y,g=y)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,d),n.lineTo(f+p,d-x),n.lineTo(f+p+g,d-x),n.lineTo(f+y,d),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(q0[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(ss[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*ut),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*ut),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,d=a()*s;n.beginPath(),n.moveTo(f,d),n.lineTo(f+a()**4*133,d-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Gh,K0=qh.clone();K0.onBeforeCompile=i=>{Gh||(Gh=zu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(ut)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(ut/36)})),i.uniforms.tireArtwork={value:Gh},i.uniforms.raidWearMap=qo,i.vertexShader=`varying vec3 vTire;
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
 `)};function Py(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(y,g)=>i.put(new Ii(g.map(([h,b])=>new Ne(b,h)),o),y,0,0,0,0,0,-ut/2),f=(y,g,h,b,w=0,m=0,v=8)=>{let _=m*mn(w),A=m*Nt(w);i.bar(y,g,[h,_,A],[b,_,A],v)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let d=e?5:t?12:8,p=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<d;y++){let g=y*ut*2/d,h=mn(g),b=Nt(g),w=(m,v,_)=>[v,m*h-_*b,m*b+_*h];for(let m=1;m<x.length;m++){let[v,_,A]=x[m-1],[T,S,M]=x[m];if(ct(i,p,w(v,_,-A),w(T,S,-M),w(T,S,M),w(v,_,A)),!!n)for(let I of[-1,1]){let D=[w(v,_,A*I),w(T,S,M*I),w(T,S-.008,(M+.006)*I),w(v,_-.008,(A+.006)*I)],E=[D[3],D[2],w(T,S-.039,M*I),w(v,_-.039,A*I)];ct(i,e?a:t?13420997:l,...I>0?D:D.reverse()),ct(i,l,...I>0?E:E.reverse())}}n&&e&&ct(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(p,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let y=e?5:6;for(let g=0;g<y;g++){let h=(g+.5)*2*ut/y;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let g=0;g<24;g++){let h=g*ut/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!e)for(let y=0;y<(n?24:12);y++){let g=y*2*ut/(n?24:12);f(l,.008,.151,.156,g,.19,6),n&&f(a,.0055,.156,.161,g,.19,6)}}function Zh(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(kh.has(o))return kh.get(o).clone();let a=new _t,l=Vt(),c=Vt(),u=Vt(),f=r?.244:.196,d=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Ii(d.map(v=>new Ne(...v)),e?48:24),2697001,0,0,0,0,0,-ut/2);let p=(v,_,A)=>{let T=[],S=v.length;for(let E of[0,1])for(let[R,B]of v){let z=E?.87:1.04;R=_+(R-_)*z,B=A+(B-A)*z;let J=.448-.86*Math.max(0,Math.abs(R)-.027)**2-5*Math.max(0,R-.109)**2-.041*(1-E);T.push(R,J*mn(B/.44),J*Nt(B/.44))}let M=new Qe,I=[];for(let E=0;E<S;E++){let R=(E+1)%S;I.push(E,R,S+R,E,S+R,S+E),E>1&&I.push(S,S+E-1,S+E)}M.setAttribute("position",new Ze(T,3)),M.setIndex(I);let D=M.toNonIndexed();return D.computeVertexNormals(),D},x=p(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=p(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=p([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<h;v++){let _=v*2*ut/h;for(let A of[-1,1]){let T=_+(A===1?0:ut/h),S=(M,I,D)=>{let E=new Kt().setFromEuler(new In(D,A<0?ut:0,0));u.put(M.clone(),I,0,0,0,E)};S(x,v%4===1?5260859:4340791,T),S(y,4209462,T+.058*A),e&&!(v%2)&&S(g,3617325,T-.035*A),(e||!(v%3))&&u.box(3552047,.153*A,.362*mn(T),.362*Nt(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)Py(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new St(.161,.009,6,36),1578777,.122,0,0,0,ut/2),c.put(new St(.183,.013,6,36),3486258,.138,0,0,0,ut/2),c.put(new St(.202,.006,6,44),Ft,.152,0,0,0,ut/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Yo,.094,[.096,0,0],[.125,0,0],16),c.bar(Ft,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*ut/5;if(c.box(4472376,.124,.13*mn(_),.13*Nt(_),.043,.134,.033,_),!!e){c.box(10062969,.147,.12*mn(_),.12*Nt(_),.007,.111,.009,_),c.bar(Yo,.01,[.097,.121*mn(_+.29),.121*Nt(_+.29)],[.102,.121*mn(_+.29),.121*Nt(_+.29)],7);for(let A of[0,.5]){let T=_+A*ut/5;c.bar(14931911,.007,[.151,.196*mn(T),.196*Nt(T)],[.164,.196*mn(T),.196*Nt(T)],5)}}}if(c.put(new St(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,ut/2),e){l.put(new St(.26,.006,4,36),6641740,.149,0,0,0,ut/2),l.put(new St(.32,.005,4,36),5984840,.155,0,0,0,ut/2);for(let v=0;v<6;v++){let _=v*ut/3;c.bar(14538185,.011,[.126,.071*mn(_),.071*Nt(_)],[.151,.071*mn(_),.071*Nt(_)],6)}}}let b=Rs(a,l,K0),w=u.finish(qh),m=b.geometry;return b.geometry=Xo([m,w.geometry]),m.dispose(),w.geometry.dispose(),Rs(a,c,ji),kh.set(o,a),a.clone()}function X0(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[x,y,g,h,b,w]of u){let m=(M,I)=>[M*r,I,x],v=l?(x-.574)/1.153:-x-.753,_=(M,I)=>m(h+(y-h)*M,b+(g-b)*M+I),A=.27+.32*v,T=.11-.083*v,S=[m(h,b),_(A-T,.023),_(A,.028),_(A+.036,.033),_(.721,.033),m(y-.044,g+.008),m(y-.016,g-.006),m(y+.002,g-.033),m(y+.006,w+.036),m(y+.003,w),m(y-.036,w-.012),m(h-.015,w-.014)];if(f){let M=[s,rt,o===2?Xe:16378313,s,s,s,s,an,Ut,rt,Ut,rt];for(let I=0;I<S.length;I++){let D=(I+1)%S.length;ct(i,M[I],f[I],S[I],S[D],f[D])}e.bar(Xe,.011,f[9],S[9],6),e.bar(o===2?Ft:16444624,.005,f[7],S[7],5),(l||v<.87)&&e.bar(Xe,.007,f[4],S[4],6)}else ct(i,an,...S);if(e.bar(Ft,.01,m(y-.006,w+.032),m(y+.012,w+.032),6),v>.16&&v<.94){let[M,I,D]=S[4];e.bar(Yo,.016,[M,I-.004,D],[M,I+.003,D],9),e.bar(Ft,.009,[M,I+.002,D],[M,I+.009,D],6)}f=S}if(ct(i,s,...f),!l){ct(i,Ut,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let d=1.754;ct(i,rt,[r*.462,1.209,d],[r*.77,1.253,d],[r*.961,1.231,d],[r*.922,1.092,d],[r*.682,1.029,d],[r*.46,1.107,d]),t.box(Ut,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let p=(x,y,g,h,b=.014,w=16720138)=>n.bar(w,b,[x*r,y,d+.01],[g*r,h,d+.01],7);if(p(.542,1.169,.898,1.202,.019),p(.898,1.202,.881,1.129,.018),a)p(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)p(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,d+.03,.028,.009,.006,0,0,r*.096);p(.929,1.203,.912,1.149,.009,16747560),e.bar(Xe,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar(Xe,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function $0(i){if(Vh.has(i))return Vh.get(i).clone();let e=new _t,t=Vt(),n=Vt(),r=Vt(),s=Vt(),o=i===2?15857147:ss[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,d=a?.774:.752,p=Iy(i,o);t.box(Ut,0,.56,-.127,1.13,.25,2.64),t.box(Xe,0,.424,-.12,.94,.04,2.74),t.box(an,0,.823,.14,1.39,.446,1.53),t.box(rt,0,.965,-.713,1.32,.22,.39),t.box(Yo,0,.837,.985,.891,.498,.83),t.bar(Xe,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(Xe,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(Xe,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(Xe,0,.579,1.447,.53,.367,.43),t.box(Yo,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let v=m*d,_=m*c;X0(r,n,t,s,m,o,i,a,!1),i!==2&&X0(r,n,t,s,m,o,i,a,!0),ct(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(Ft,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let R=m*(.056+.112*E);n.bar(Xe,.014,[R,.597,-1.85],[R,.59,-1.871],6),n.bar(ol,.01,[R,.59,-1.87],[R,.582,-1.879],6),t.bar(Ut,.02,[R,.568,-1.785],[R,.506,-1.642],7)}for(let E=0;E<7;E++)n.box(7829881,m*(.021+E*.045),.798,-1.794,.008,.226,.008);ct(r,Xe,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),ct(r,an,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),ct(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let R=m*(.047+E*.081);n.bar(Ut,.024,[R,.541,1.811],[R,.548,1.832],8),n.bar(14538690,.012,[R,.541,1.832],[R,.545,1.838],6)}n.bar(Xe,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar(Xe,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(Yo,m*.217,.601,1.85,.089,.097,.072),n.bar(Ft,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new St(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let E=0;E<3;E++)t.box(Ut,.111*m,.677+.021*E,1.809,.195,.012,.023);n.bar(Xe,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let E of[-.737,.737])n.bar(Xe,.031,[.802*m,.503,E],[.613*m,.527,E*1.103],8);t.bar(rt,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(rt,.035,[v,1.09,-.957],[_,l,u]),t.bar(rt,.033,[_,l,u],[_,l,f]),t.bar(rt,.035,[_,l,f],[v,.78,.76]),t.bar(rt,.032,[_,l,f],[v*.84,1.11,1.415]),t.bar(rt,.026,[_,l,f],[-_,1.017,.582]),t.bar(rt,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(rt,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),ct(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),ct(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),ct(r,rt,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),ct(r,an,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),W0(e,p,v+m*.004,.876,-.029,1.129,.469,m*ut/2);for(let E=0;E<4;E++)n.bar(ol,.012,[v,.623,E*.335-.58],[v+m*.018,.623,E*.335-.58],6);let A=(E,R)=>{let B=c+(d-c)*R,z=u+(f-u)*E;return[B*m,l-.006-(l-1.071-E*.123)*R,z+(E*.732+(1-E)*-.915-z)*R]};for(let E=1;E<8;E++)t.bar(2500136,.01,A(E/8,0),A(E/8,1),5);for(let E=1;E<5;E++)t.bar(2434087,.011,A(0,E/5),A(1,E/5),5);t.bar(rt,.025,[v,1.204,.713],[v*.896,l-.018,f]),t.bar(rt,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(rt,.023,[v*.862,.869,1.152],[v,1.193,.591]),ct(r,an,[v,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let E=0;E<4;E++)n.bar(Xe,.015,[m*(.776+E*.006),.919+E*.065,.638],[m*(.812+E*.021),.983+E*.065,.841],5);let T=a?.882:1.002;ct(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[0,T,-1.79]),ct(r,o,[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[.594*m,T+.055,-1.709],[.595*m,1.17,-.911]),ct(r,rt,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,T+.033,-1.71],[0,T+.022,-1.8]),ct(r,rt,[v*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[v*.91,T-.121,-1.741]),t.bar(rt,.023,[0,1.103,-.909],[v,1.132,-.9]),ct(r,an,[v*.845,1.152,-.898],[m,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),ct(r,an,[v*.92,T+.036,-1.72],[m*.36,T,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let S=(E,R)=>[E*m,T+R,-1.855+.095*E];ct(r,Ut,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar(Xe,.015,S(.368,-.046),S(.81,.069),7),t.box(Ut,.591*m,T-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar(Xe,.018,[.396*m,T-.139,-1.825],[.793*m,T-.037,-1.786],9);for(let E=0;E<3;E++){let R=.555+E*.084;t.bar(6314326,.03,[m*R,T-.073+E*.022,-1.764],[m*R,T-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[m*R,T-.072+E*.022,-1.803+.009*E],[m*R,T-.072+E*.022,-1.812+.009*E],9)}let M=Math.atan((1.113-T)/.896),I=(E,R,B)=>[m*E,1.112-(1.113-T)*R+B,-.896-.894*R];t.bar(Xe,.014,I(.572,.03,.042),I(.591,.936,.037),7);for(let E of[.13,.802])n.bar(Ft,.028,I(.498,E,.027),I(.498,E,.037),12),t.bar(Ut,.017,I(.498,E,.036),I(.498,E,.042),10);t.box(rt,...I(.372,.456,.025),.184,.029,.319,-M);for(let E=0;E<5;E++)n.box(Xe,...I(.372,.323+.066*E,.048),.16,.012,.041,-M-.358);if(s.bar(Wr,.011,S(.41,-.05),S(.758,.04),7),s.bar(Wr,.009,S(.759,.04),S(.724,-.027),7),s.bar(Wr,.009,S(.424,-.056),S(.489,-.124),7),ct(r,rt,I(.537,.1,.057),I(.554,.83,.055),I(.272,.96,.045)),ct(r,Wr,I(.497,.742,.057),I(.527,.794,.058),I(.281,.96,.047)),t.bar(Xe,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?Wr:Xe,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?Wr:Xe,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new St(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let E=0;E<5;E++){let R=.425+.077*E;n.bar(Xe,.014,[m*R,T-.186+.027*E,-1.846],[m*(R+.05),T+.012+.026*E,-1.838],5)}i===3&&(ct(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,T+.049,-1.71],[m*.033,T+.034,-1.791]),n.bar(Ft,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(Ut,.021,[0,1.148,-.913],[d*m,1.148,-.913]),n.bar(Xe,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(Ut,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(rt,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(Ut,v*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(ol,v*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(rt,.365*m,1.131,.047,.42,.423,.311),t.put(new tn(.166,16,12),m>0?Xe:an,.345*m,1.407,.031),t.put(new tn(.168,16,3,0,ut*2,.89,.184),o,.345*m,1.407,.031),n.put(new tn(.169,16,3,0,ut*2,1.87,.087),Ft,.345*m,1.407,.031),t.box(an,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new tn(.17,16,5,-.16,ut+.32,1.12,.67),2699835,.345*m,1.407,.031,0,ut,0);for(let E of[-1,1])t.bar(E===1?o:an,.048,[m*.347+E*.16,1.274,.017],[m*.347+E*.137,1.141,-.382]);let D=new ei([new Xr(m*.321,.773,1.633),new Xr(m*.539,.811,1.691),new Xr(m*.62,1.16,1.412),new Xr(m*.568,1.321,1.104)]);t.put(new zr(D,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let R=D.getPoint(E*.27+.24),B=D.getTangent(E*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,R.clone().sub(B).toArray(),R.clone().add(B).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let E of[-.64,.59]){n.box(Xe,v+m*.008,.813,E,.032,.171,.073);for(let R of[.762,.867])n.bar(Ft,.011,[v,R,E],[v+.029*m,R,E],6)}n.bar(9276035,.061,[v,1.121,.568],[v+.016*m,1.121,.568],14),t.bar(1645596,.043,[v+.016*m,1.121,.568],[v+.022*m,1.121,.568],12),n.box(8750212,v+.026*m,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let R=E*.052;n.bar(E%2?11707281:7362629,.083,[m*(.336+R*.1),.87+R*.155,1.445+R],[m*(.338+R*.1),.873+R*.155,1.464+R],12)}for(let E=0;E<4;E++){let R=E*ut/2+.785;n.bar(15720647,.007,[m*.375+.078*mn(R),.931+.077*Nt(R),1.856],[m*.377+.078*mn(R),.934+.077*Nt(R),1.883],5)}n.bar(Xe,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(Ft,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let E of[-1,1]){let R=E*(a?1.37:1.327),B=R+E*.136,z=E<0?1.043:1.167;t.bar(rt,.053,[m*.424,.666,R],[m*.538,z,B],8),n.bar(Xe,.036,[m*.53,z,B],[m*.675,z,B],9),n.bar(Ft,.022,[m*.676,z,B],[m*.703,z,B],6);for(let J of[-1,1])n.bar(Xe,.041,[m*.177,.462,R+.173*J],[m*.378,.685,R+.174*J],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let E of[.965,1.35])t.box(rt,.558*m,E,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(rt,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar(Xe,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(ol,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new St(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let x=Vt();ct(x,7574687,[-d,1.135,-.928],[d,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let y=x.finish(new dt({vertexColors:!0,side:gt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=m=>{Zo(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(Ut,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new St(.156,.017,7,24),Xe,-.356,1.184,-.39,-.395),t.bar(Xe,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(an,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(rt,m*.259,.661,-1.902,.047,.022,.031);t.box(Ut,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box(Xe,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(rt,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(rt,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(rt,.035,[-c,l,u],[c,l,u]),t.bar(rt,.032,[-c,l,f],[c,l,f]),t.bar(rt,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(rt,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new St(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*ut/4;t.box(Xe,m*.245+.105*mn(_),1.365+.105*Nt(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(an,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box(Xe,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(Ut,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(rt,0,l-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(rt,.026,[c*m,l,f],[.593*m,l-.106,.701]),n.bar(Xe,.016,[c*m,l,f],[.591*m,l-.233,.692]);t.box(an,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let m=-8;m<=8;m++)n.box(Xe,.065*m,l-.043,.715,.049,.014,.026);if(i===2&&t.box(rt,0,l-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,l-.11,.737,.214,.065,.021),s.box(16759393,.283*m,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,l-.121,.752,.042,.017,.009)}let g=Zh(o),h=a?.521:.239,b=a?1.51:1.659;g.rotation.set(h,0,ut/2),g.position.set(0,1.363,b),e.add(g);for(let m of[-1,1]){let v=i===0?14907172:i===2?15247927:o,_=(S,M,I)=>[S*m,1.363+M*mn(h)-I*Nt(h),b+M*Nt(h)+I*mn(h)],A=[m*.188,1.197,b-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[M,I,D]=A,[E,R,B]=S;n.box(v,M,(I+R)*.5,(D+B)*.5,.053,.012,Math.hypot(R-I,B-D)+.005,Math.atan2(I-R,B-D)),t.box(2631204,M+m*.013,(I+R)*.5,(D+B)*.5,.006,.014,Math.hypot(R-I,B-D)+.005,Math.atan2(I-R,B-D)),A=S}let T=_(.183,.183,.221);n.box(Xe,...T,.077,.028,.097,h);for(let S of[.179,.255])n.box(Ft,..._(.183,.208,S),.087,.015,.019,h);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,h),n.bar(Xe,.026,[.277*m,1.151,b-.217],[.277*m,1.171,b+.221],8),n.bar(Xe,.022,[.277*m,1.171,b+.221],[m*.144,.942,1.791],8)}let w=zu(512,214,(m,v,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,v,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+q0[i],v/2,178,459);let A=m.createLinearGradient(0,37,0,_);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),m.fillStyle=A,m.fillRect(0,0,v,_),m.fillStyle="#dfab6c80";let T=191;for(let S=0;S<1985;S++)T=T*16807%2147483647,m.fillRect(T%v,_-(T%186)**2/187,1+S%4,2);for(let S of[17,v-17])for(let M of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(S,M,8,0,2*ut),m.fill()});t.box(rt,0,.853,1.787,.495,.223,.085),W0(e,w,0,.857,1.834,.472,.197),t.box(Ut,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let m of[-1,1]){let v=[m*(c+.016),l+.049,u-.074],_=[m*(c+.016),l+.049,f+.074],A=[m*(c+.045),l+.011,u-.068],T=[m*(c+.045),l+.011,f+.068];ct(r,o,v,_,T,A),n.bar(Xe,.01,A,T,7);for(let S=0;S<4;S++){let M=u+S*(f-u)/3;n.bar(Ft,.01,[m*(c-.014),l+.049,M],[m*(c-.014),l+.055,M],6)}}for(let m of[-1,1])t.box(an,m*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,m*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),ct(r,rt,[m*.41,l+.053,.453],[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[m*.385,l+.054,-.341]),ct(r,Xe,[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(Ut,m*.49,l-.141,.71,.262,.153,.044);t.box(Ut,0,l+.064,.161,.58,.083,.744),t.box(Ut,0,l+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box(Xe,0,l+.061+m*.023,.598,.506,.011,.023,.412);t.box(rt,0,l+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar(Xe,.043,[m*.122,l+.124,.038],[m*.122,l+.124,-.637],10);for(let v of[-.573,-.479,-.39])n.bar(Ft,.048,[m*.122,l+.124,v],[m*.122,l+.124,v+.031],8);t.bar(Ut,.033,[m*.122,l+.124,-.635],[m*.122,l+.124,-.641],8)}t.box(Ut,0,l-.042,u-.114,1.083,.123,.127),n.bar(Xe,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let m=0;m<6;m++){let v=(m-2.5)*.176;n.box(Xe,v,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,v,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:Wr,v+_*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(Ut,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let A=(_-1.5)*.268;t.bar(Ut,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(Wr,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let m=Vt(),v=15199730;for(let _ of[-1,1]){ct(m,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),ct(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),ct(m,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),ct(m,Ft,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(Ut,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,_*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-_*.103)}for(let A of[1.078,1.337,1.587])n.bar(Xe,.012,[_*.937,1.196,A],[_*.991,1.196,A],6);m.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(v,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),m.bar(v,.034,[_*.692,l+.024,u],[_*.66,l+.036,f+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])m.bar(v,.021,[_*.809,.561,A*.698],[_*.798,1.071,A*.718],8)}m.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(v,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),m.box(v,0,l+.018,.649,1.379,.061,.161),Rs(e,m,ll)}if(i===4){for(let m of[-1,1])n.bar(Xe,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar(Xe,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(an,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(an,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Rs(e,t,Yh),Rs(e,n,Z0),Rs(e,r,i===2?ll:J0),Rs(e,s,Ou),Vh.set(i,e),e.clone()}var Hh=new Map;function Dy(i,e){let t=i+(e?16777216:0);if(Hh.has(t))return Hh.get(t);let n=Vt(),r=Vt(),s=Vt(),o=Vt(),a=Vt(),l=[],c=e?144:72,u=9;for(let x=0;x<=c;x++){let y=x/c,g=y+.036*Nt(y*ut)-.012*Nt(2*ut*y),h=y*u*2*ut;l.push(new Xr(.069*mn(h),.117+.737*g,.069*Nt(h)))}let f=new Ge(i).multiplyScalar(1.47);n.put(new zr(new ei(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(Ft,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let d=(x,y,g,h)=>a.bar(h,g,[.12,x,0],[.12,x+y,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),d(.038,.293,.038,f),d(.072,.036,.041,an),d(.131,.124,.0395,15984335),d(.173,.019,.041,Ft),d(.292,.034,.042,an),d(.331,.014,.031,Ft),d(.345,.021,.015,i),a.bar(Ft,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(Ft,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(f,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(Ft,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(Xe,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(Ft,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(Ft,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(Xe,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(f,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar(Xe,.064,[-.056,x,0],[.056,x,0],8);let p=[r.finish(ji),s.finish(ji),n.finish(Xh),a.finish(Xh),o.finish(Z0)];for(let x of p)x.castShadow=!0;return Hh.set(t,p),p}function Ly(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Yi(.282,.282,2.52,16).rotateX(ut/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new tt(f,1)),u}),o=Xo(s);for(let c of s)c.dispose();let a=new Mt({transparent:!0,side:Ri,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new et(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Uy(){let e=new Float32Array(57),t=new Float32Array(19),n=new Qe;n.setAttribute("position",new tt(e,3).setUsage(Pt)),n.setAttribute("phase",new tt(t,1).setUsage(Pt));let r=new Mt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new pr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Fe((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let d=t[f]=(o*1.12+f/19)%1,p=.39+Nt(12.39*f)*(.021+d*.35);e[f*3]=p+Nt(o*3)*d*.25,e[f*3+1]=1.08+d*(1.67+.48*Nt(f*35.81)),e[f*3+2]=1.85+d*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var Jh=new dt({vertexColors:!0,metalness:.4,roughness:.136,side:gt});Jh.onBeforeCompile=i=>Zo(i,".65");var Fy=[$0,B0,O0,z0],Wh=new Map;function Ny(i,e){if(!i)return $0(e);let t=i*5+e;if(!Wh.has(t)){let n=Fy[i](e,{kit:Vt,metal:ji,paint:Yh,lacquer:J0,nickel:ll,rubber:qh,bulb:Ou,glass:Jh,tire:Zh});Wh.set(t,n)}return Wh.get(t).clone()}function j0(i,e=!1,t=null,n=0,r=!1){let s=Vs.includes(t)?t:Vs[bl[n][i]];Ey(e);let o=new _t,a=Ny(n,i),l=[],c=[],u=.448,f=i===2?15857147:ss[i].color,d=n===3?zh(i):i===1||i===3?1.37:1.327;o.add(a);let p=S0(a,n,i,Vt,Jh,Ou);for(let S of[-1,1]){for(let R of[-d,d]){let B=Zh(f,e,n,i),z=Dy(s,e),[J,j,ye,$,pe]=z.slice(0,R<0?4:5).map(re=>re.clone());$.scale.x=S,B.position.set(S*.93,u,R),B.rotation.y=S<0?ut:0,B.name=(R<0?"front":"rear")+(S<0?"-left":"-right"),ye.name=B.name+"-spring",l.push({w:B,d:S,z:R,lower:J,upper:j,spring:ye,sleeve:$,blade:pe}),o.add(B,J,j,ye,$),pe&&o.add(pe)}let M=Vt();M.box(6579558,0,0,0,.082,.137,1.199),M.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let R of[-1,1])for(let B of[.16,.35,.547])M.bar(Ft,.012,[.053*S,.048,R*B],[.071*S,.048,R*B],6);for(let R=-1;R<=1;R++)M.box(Xe,.035*S,0,R*.508,.054,.139,.086);M.box(n?s:f,.051*S,0,0,.027,.037,.85);let I=M.finish(Cy),D=Vt();I.castShadow=!0;for(let R of[-1,1])D.bar(ol,.027,[0,0,.38*R],[S,0,.38*R]);let E=D.finish(ji);I.position.set(S*.791,.633,0),E.position.set(S*.544,.635,0),E.scale.x=.25,c.push({head:I,shaft:E,d:S}),a.add(I,E)}let x=r?{update(){},dispose(){}}:L0(o,a,n,Vt,Yh,i),y=Ly(e,n);n===3&&i===2&&(y.position.y=.714*(.927-1)),a.add(y),y.visible=!1;let g=Uy();o.add(g.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,b=Vt();for(let S of[-1,1])b.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),b.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,h-.038,.605]),b.box(16777215,.859*S,.62,0,.011,.025,1.002);b.box(16777215,0,h-.028,.728,1.305,.033,.016);let w=b.finish(new bt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Pn}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let m=G0(a,l,u),v=0,_=!1,A=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:M}of c)S.geometry.dispose(),M.geometry.dispose();x.dispose();for(let S of[y,g.points,w])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,M,I){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),v+=M,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>T+.01&&(A=S.fury?.72:1.8),T=S.ram,w.visible=!!(_||S.fury||S.hit>.28)&&!S.out,w.visible&&(w.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||Nt(v*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*Nt(v*9.5)),p(S.hp,v,S.v),g.update(S,M),m(S,M);for(let{head:D,shaft:E,d:R}of c){let B=S.dir===R&&S.ram>A-.46?2.6*Nt((A-S.ram)*6.82):0;D.position.x=R*(.791+B),E.scale.x=.251+B}if(y.visible=!!S.boost&&!S.out,y.visible){let D=y.material.uniforms;D.time.value=v,D.thrust.value=.86+.26*Fe(S.v/78,0,1)+(S.nitro>0?.12:0)}x.update(S,M,I)}}}var{sin:qr,cos:Is,PI:Kh,max:CS,min:By}=Math,ku=2*Kh;function Oy(i){let e=Vt(),t=2499110,n=16747275,r=9865850;e.put(new tn(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new St(.198,.023,6,16),n,0,a*.155,0,Kh/2);for(let l=0;l<10;l++){let c=l*ku/10;e.box(l%2?n:13127692,.235*qr(c),.069*a,.235*Is(c),.126,.113,.039,0,c,0)}}e.put(new St(.248,.012,6,16),16771968,0,0,0,Kh/2);let s=new dt({vertexColors:!0,roughness:.36,metalness:.32}),o=new hn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Pt),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function zy(i){let e=new mi().copy(new kt(2,2)),t=2600,n=d=>{let p=new fn(new Float32Array(t*4),4);return p.setUsage(Pt),e.setAttribute(d,p),p},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new Mt({transparent:!0,depthWrite:!1,side:gt,vertexShader:`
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
   }`}),l=new et(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(d,p,x,y,g,h,b,w,m){c>=t||w<.01||(r.setXYZW(c,d,p,x,b),s.setXYZW(c,y,g,h,w),o.setXYZW(c++,m.r,m.g,m.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let d of[r,s,o])d.clearUpdateRanges(),d.addUpdateRange(0,c*4),d.needsUpdate=!0;c=0}return{segment:u,flush:f}}function Q0(i){let e=Oy(i),t=new Et,{segment:n,flush:r}=zy(i),s=new Ge(16738568),o=new Ge(16760103),a=new Ge(8659455),l=new Ge(11953663);function c(x,y){let g=x.tx-x.ox,h=x.ty-x.oy,b=x.ts-x.os,w=x.ox+y*g,m=x.oy+y*h+20*y*(1-y),v=-x.os-y*b;t.position.set(w,m,v),t.rotation.set(13*y,7*y+x.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=w,A=m,T=v;for(let M=1;M<=15;M++){let I=y-M*.009;if(I<0)break;let D=x.ox+I*g,E=x.oy+I*h+20*I*(1-I),R=-x.os-I*b;if(n(_,A,T,D,E,R,.25-.009*M,1-M/16,M<5?o:s),M%2===0){let B=I*54+x.i;n(D,E,R,D+qr(B)*.2,E+.22*Is(B),R+.27,.048,1-M/16,o)}_=D,A=E,T=R}let S=1.24+2*(1-y);for(let M=0;M<=36;M++){let I=ku*(M/36+y*.19),D=x.tx+S*qr(I),E=-x.ts+S*Is(I),R=Pe(D,-E)+.13;M%9>0&&n(_,A,T,D,R,E,.12,.66+.24*qr(y*35),s),_=D,A=R,T=E}}function u(x,y){let g=25*(1-(1-y)**2),h=1-y*y,b,w,m;for(let v=0;v<=88;v++){let _=ku*v/88,A=x.ox+g*qr(_),T=-x.os+g*Is(_),S=Pe(A,-T)+.43+.21*Is(23*_+y*39)+.12*qr(33*_-y*27);v&&(n(b,w,m,A,S,T,.44,h,a),n(b,w+.18,m,A,S+.18,T,1.79,h*.21,l)),b=A,w=S,m=T}}function f(x,y,g){let h=Math.floor(y*21)+x.i*107;for(let b=0;b<3;b++){let w,m,v;for(let _=0;_<=10;_++){let A=h*19+_*9+b*8,T=1.37+.21*Is(A*5.54),S=_/10*2.74+b*ku/3+h,M=x.x+qr(S)*T,I=-x.s+Is(S)*T*1.46,D=x.y+1.27+.69*qr(A*4.31);_&&n(w,m,v,M,D,I,.116,g,b===2?l:a),w=M,m=D,v=I}}}function d(){e.visible=!1,e.count=0,r()}function p(x,y,g){e.count=0;for(let h of x.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,x.t,By(1,h.jam*4)),!h.used)continue;let b=x.t-h.useT;b>=0&&b<.8&&(h.used===1&&e.count<10&&c(h,Fe(b/.8,0,1)),h.used===2&&b<.6&&u(h,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return d(),{update:p,reset:d}}var{sin:ul,cos:$h,max:e1,min:ky,exp:Vy}=Math;function Gy(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+e1(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*ul(c),.55*$h(c)-.36+l,a+(o===12?ul(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*ul(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new Qe;return r.setAttribute("position",new Ze(e,3)),r.setAttribute("color",new Ze(t,3)),r.computeVertexNormals(),r}function t1(i){let e=new dt({vertexColors:!0,side:gt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((d,p)=>{let x=new hn(Gy(p),e,d*6);x.instanceMatrix.setUsage(Pt),x.frustumCulled=!1,x.visible=!1,x.castShadow=p<2,i.add(x);let y=Array.from({length:x.count},()=>({life:0,axis:new X,quat:new Kt,color:new Ge}));return{mesh:x,pool:y,count:d,kind:p}}),n=new Kt,r=new X(0,1,0),s=new X,o=new X,a=new Et,l=0;function c(){l=0;for(let{mesh:d,pool:p}of t){d.visible=!1,d.count=0;for(let x of p)x.life=0}}function u(d,p,x,y,g,h,b){let w=b|0,m=0,v=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,A=v()*6.28;for(let{kind:T,count:S,pool:M}of t)for(let I=0;I<S;I++){let D=M[_*S+I],E=T<2,R=A+m++*2.4+v()*.35,B=(E?7+4*v():6+17*v())*g;D.x=d+$h(R)*.82*g,D.z=x+ul(R)*.82*g,D.y=p+v()*.57,D.dx=B*$h(R),D.dz=B*ul(R)-y*(E?.58:.2+.57*v()),D.dy=(E?7.5+v()*5:1.6+v()*17)*g,D.span=g*(T===0?1:T===1?.79+.38*v():T===2?.24+.28*v():.072+.17*v()),D.drag=E?.49:.87+v()*.68,D.spin=E?6+v()*6:10+24*v(),D.quat.setFromAxisAngle(r,R),D.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),D.age=0,D.life=(E?5:3)+v()*1.2,D.rest=!1,D.color.setHex(T===0?6511958:m%3===0?h:[3552313,6445651,10065554,2498332][I%4])}}function f(d){for(let{kind:p,mesh:x,pool:y}of t){let g=0;for(let h of y){if(!h.life||(h.age+=d)>=h.life)continue;if(!h.rest&&d>0){let w=Vy(-h.drag*d),m=(1-w)/h.drag;h.x+=h.dx*m,h.z+=h.dz*m,h.y+=h.dy*m-4.905*d*d,h.dx*=w,h.dz*=w,h.dy=h.dy*w-9.81*d,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*d));let v=Pe(h.x,-h.z);if(h.y<v+.61*h.span){s.set(Pe(h.x-.5,-h.z)-Pe(h.x+.5,-h.z),1,Pe(h.x,-h.z+.5)-Pe(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let _=s.dot(o),A=p===1?.205:p===0?.049:.069,T=v+h.span*(A+.38*Math.sqrt(e1(0,1-_*_)));if(h.y<=T){h.y=T;let S=h.dx*s.x+h.dy*s.y+h.dz*s.z;S<0&&(h.dx=(h.dx-1.39*S*s.x)*.56,h.dz=(h.dz-1.39*S*s.z)*.56,h.dy=(h.dy-1.39*S*s.y)*.65,h.spin*=-.52,S>-1.55&&(_<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=v+h.span*A,h.rest=!0))}}}let b=h.span*ky(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(b),a.quaternion.copy(h.quat),a.updateMatrix(),x.setMatrixAt(g,a.matrix),x.setColorAt(g++,h.color)}x.count=g,x.visible=g>0,g&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:_r,cos:br,exp:jh,min:Yr,max:fl,PI:Qh}=Math;function Hy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,d=u|0,p=f|0,x=(d+1)%o,y=(p+1)%o;u-=d,f-=p,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*p+d]+u*l[o*p+x])+f*((1-u)*l[o*y+d]+u*l[o*y+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=Yr(255,e[o]*255),t[4*o+1]=Yr(255,fl(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=Yr(255,fl(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=Yr(255,fl(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new zn(t,512,512);return s.wrapS=s.wrapT=On,s.generateMipmaps=!0,s.magFilter=Yt,s.minFilter=Mn,s.needsUpdate=!0,s}function Wy(i){let t=new mi().copy(new kt(2,2)),n=new fn(new Float32Array(640*4),4).setUsage(Pt),r=new fn(new Float32Array(640*4),4).setUsage(Pt);t.setAttribute("place",n),t.setAttribute("state",r);let s=new Mt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new et(t,s),position:n,data:r,capacity:640}}function Xy(){let e=new mi().copy(new kt(1,1)),t=new fn(new Float32Array(1500*4),4).setUsage(Pt),n=new fn(new Float32Array(1500*4),4).setUsage(Pt);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new Mt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Pn,vertexShader:`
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
   }`});return{mesh:new et(e,s),capacity:1500,start:t,velocity:n,clock:r}}function n1(i){let e=Hy(),t=Wy(e),n=Xy(),r=t.mesh,s=n.mesh,o=t1(i),a=new hn(new kt(1,1).rotateX(-Qh/2),new Mt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(t.capacity),f=c(16),d=[],p=new Ge,x=new lt,y=0,g=0,h=0,b=0,w=0,m=!1,v=0;function _(){o.reset(),y=g=h=b=w=v=0,m=!1;for(let S of[u,f])for(let M of S)M.life=0;for(let S of l)S.visible=!1}_();function A(S,M,I,D=0,E="wreck",R=1,B=6645609){let z=-I,J=E==="wreck",j=J||E==="drum",ye=E==="sand",$=E==="crash",pe=J?1:j?.66:$?.51:.21,re=R*93211+S*91+I*357|0,Q=()=>((re=Math.imul(re,1664525)+1013904223|0)>>>0)/4294967296,_e=Yr(72,fl(0,D));function ce(Z,V,se,ge,oe,Re,Me,P,ue,xe=0,Ee=0){let ve=u[ue===4?480+w++%160:g++%480];ve.x=Z,ve.y=V,ve.z=se,ve.dx=ge,ve.dy=oe,ve.dz=Re,ve.r=Me,ve.life=P,ve.jet=Ee,ve.heat=ue,ve.t=y+xe,ve.seed=Q()}if(E==="smoke"){for(let Z=0;Z<16;Z++){let V=Z*2.4,se=Z<5?.32:1.53,ge=Z<8?0:(Z-7)*.155;ce(S+br(V)*se,M+Q()*1.52,z+_r(V)*se,br(V)*5.3,.26+Q()*.44,_r(V)*4,2.25+Q()*.83,4-ge,4,ge)}return}if(j){let Z=Pe(S,I),V=f[b++%f.length];V.x=S,V.y=Z+.047,V.z=z,V.t=y,V.life=10,V.size=pe*13,V.dx=Pe(S+.5,I)-Pe(S-.5,I),V.dz=Pe(S,I-.5)-Pe(S,I+.5),o.burst(S,M,z,_e,pe,B,R);for(let se=0;se<17;se++){let ge=se*2*Qh/17,oe=pe*(18+Q()*13);ce(S,Z+.3,z,br(ge)*oe,Q()*1.69,_r(ge)*oe,1.62+Q()*1.59,1.24+Q()*.74,-1)}for(let se=0;se<19;se++){let ge=se*2.4,oe=se>6,Re=pe*(oe?.68:.28),Me=2.2+Q()*5,P=(oe?6:2)+Q()*4;ce(S+br(ge)*Re,M+Q()*.37,z+_r(ge)*Re,br(ge)*P*pe,Me,_r(ge)*P*pe-_e*.26,pe*(1.83+1.36*Q()),3.2+Q()*1.84,(oe?.99:1.51)+Q()*.54-.084*Me,Q()*.131)}for(let se=0;se<(J?9:5);se++){let ge=se*2.4,oe=pe*(13+Q()*16),Re=7+Q()*15;for(let Me=0;Me<9;Me++){let P=.5+Me*.069,ue=oe*P;ce(S,M,z,br(ge)*ue,Re*P,_r(ge)*ue-_e*.32,pe*(1.12-.085*Me+Q()*.19),.81+Q()*.96,.18+Q()*.63,.018+Q()*.016,1)}}for(let se=0;se<13;se++){let ge=se*2.4;ce(S+br(ge)*pe,Z+.27,z+_r(ge)*pe,br(ge)*3,1.97+Q()*2,_r(ge)*3-1,pe*(.87+.77*Q()),2.2,.88+.49*Q(),.125*se)}ce(S,M,z,0,1,-_e*.28,8.9*pe,.36,3)}else{for(let Z=0;Z<($?4:2);Z++)ce(S,M,z,(Q()-.5)*6,1+Q()*2,(Q()-.5)*6-_e*.28,pe*(1.9+Q()),.38+Q()*.34,ye?-.1:$?.43:.19);ye||ce(S,M,z,0,0,-_e*.54,$?1.6:.77,.104,3)}for(let Z=0;Z<(j?176:$?40:ye?0:10);Z++){let V=Q()*2*Qh,se=(j?9:3)+Q()*(j?29:13),ge=h++%n.capacity;n.start.setXYZW(ge,S,M,z,y);let oe=j&&Z%4===0;n.velocity.setXYZW(ge,br(V)*se*(oe?.31:1),(Q()-.13)*(oe?10:j?24:10),(_r(V)*se-_e*.44)*(oe?.31:1),oe?1.5+Q()*1.4:(j?.37:.14)+Q()*(j?.93:.27)),m=!0,v=fl(v,y+(j?2.91:.42))}}function T(S,M){y+=S,n.clock.value=y;let I=M.position;d.length=0;for(let E of u){let R=y-E.t;if(!E.life||R<0||R>=E.life)continue;let B=(1-jh(-3.6*R))*.278;E.px=E.x+E.dx*B+R*R*(E.heat===4?.047:.42),E.pz=E.z+E.dz*B,E.py=E.y+E.dy*(E.heat<0||E.jet?B:R*.71+.29*B),E.jet&&(E.py+=.51*R-.24*R*R),E.distance=(I.x-E.px)**2+(I.y-E.py)**2+(I.z-E.pz)**2,d.push(E)}d.sort((E,R)=>R.distance-E.distance);let D=0;for(let E of d){let R=y-E.t,B=R/E.life,z=E.heat===3,J=E.r*(z?.82+B:.21+.66*(1-jh(-12*R))+.54*B),j=z?(1-B)**2:E.heat===4?.86*(1-B**6):.96*(1-B*B)*(E.heat<0?.79:1),ye=E.heat>=3||E.heat<0?E.heat:E.heat*(1-Yr(1,R*(E.jet?1.71:.827)))**1.15;t.position.setXYZW(D,E.px,E.py,E.pz,J),t.data.setXYZW(D++,ye,R,E.seed,j)}r.geometry.instanceCount=D,r.visible=D>0,D&&(t.position.needsUpdate=t.data.needsUpdate=!0),m&&(s.geometry.instanceCount=Yr(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,m=!1),s.visible=y<v,D=0,o.update(S);for(let E of f){let R=y-E.t;if(!E.life||R>=E.life)continue;let B=E.size;x.set(B,0,0,E.x,B*E.dx,1,B*E.dz,E.y,0,0,B,E.z,0,0,0,1),a.setMatrixAt(D,x),a.setColorAt(D++,p.setRGB(jh(-R*3.4),Yr(1,E.life-R),0))}a.count=D,a.visible=D>0,D&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:A,update:T}}var Ln=X,dl=1/120,Jo=2567477,vi=1053206,Ko=1841945,Vu=12039341,Ps=5264481,Qi=16737552,ed=16772038,qy=332580,s1=[];function id(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new Ge(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new tt(a,3)),s1.push(s)}function $t(i,e,t,n,r,s,o){id(new tn(1,12,8).scale(r,s,o),i,e,t,n)}function er(i,e,t,n,r,s,o,a=0){id(new un(r,s,o).rotateZ(a),i,e,t,n)}function ln(i,e,t,n,r,s=1,o=1){id(new Yi(t,n,r,12).scale(s,1,o),i,0,e,0)}function $o(){return Xo(s1.splice(0))}function Yy(){ln(Jo,.05,.221,.162,.48,1,.755),$t(Jo,0,.211,0,.223,.139,.158),$t(vi,0,-.185,0,.192,.146,.139),ln(Ko,-.11,.187,.194,.088,1,.78),ln(Ps,.276,.186,.219,.083,1,.75),ln(vi,.343,.116,.154,.105,1,.94),er(Ko,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)er(Ps,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])$t(Qi,.202*o,.256,.006,.114,.101,.127),$t(vi,.208*o,.231,.012,.114,.085,.128),er(Qi,o*.105,.1,-.147,.056,.41,.031,-o*.257),er(Qi,o*.102,.117,.151,.053,.396,.036,-o*.275),er(Vu,o*.106,.067,-.17,.072,.055,.014),er(Vu,o*.145,.26,.168,.044,.038,.011),er(vi,o*.169,-.131,0,.065,.12,.158);er(Vu,0,-.107,-.145,.083,.075,.025);let i=$o();$t(ed,0,.005,0,.156,.173,.17),$t(vi,0,-.112,0,.131,.056,.148),$t(Qi,0,-.081,-.046,.156,.07,.167),$t(qy,0,.012,-.066,.164,.088,.147),$t(4093333,0,.048,-.109,.138,.018,.101),$t(vi,0,.064,-.056,.171,.028,.163),er(vi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])$t(vi,o*.151,.008,-.035,.025,.044,.041),$t(Vu,o*.164,.008,-.035,.018,.025,.023),$t(Qi,o*.069,.011,.071,.043,.16,.094);let e=$o();ln(Jo,0,.093,.074,.304),ln(Qi,.082,.099,.096,.095),ln(ed,.02,.089,.087,.021),$t(Ko,0,-.15,0,.087,.086,.085);let t=$o();ln(Jo,0,.081,.058,.294),ln(Ps,.038,.086,.076,.149),ln(Qi,-.063,.076,.073,.038),ln(vi,-.105,.069,.071,.05),$t(vi,0,-.196,0,.071,.096,.067),$t(Qi,0,-.178,.036,.063,.066,.036),$t(vi,0,-.197,-.053,.05,.049,.039);let n=$o();ln(Jo,0,.119,.092,.43,1,1.055),ln(Ps,.038,.12,.109,.143),ln(Qi,-.063,.108,.105,.031),$t(Ko,0,-.206,0,.1,.108,.106),$t(Ps,0,-.203,-.067,.096,.107,.065);let r=$o();ln(Jo,0,.093,.065,.42),ln(Ko,-.061,.096,.071,.302),ln(ed,.081,.101,.099,.029),ln(Qi,.042,.099,.098,.035);for(let o of[-.02,-.092])ln(Ps,o,.092,.088,.023);$t(Ko,0,-.215,-.053,.087,.082,.155),er(vi,0,-.265,-.053,.157,.046,.284),$t(Ps,0,-.211,-.152,.082,.054,.069);let s=$o();return[i,e,t,n,r,s,t,n,r,s]}var Sr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],o1=[];function ii(i,e,t,n=t){o1.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)ii(i,e,new Ln(...Sr[i]).distanceTo(new Ln(...Sr[e])));for(let i=0;i<2;i++){ii(i,4,.312,.325),ii(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new Ln(s,o,a).setLength(l).add(new Ln(...Sr[r]));ii(r,Sr.length,l),Sr.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),ii(i,t+1,.235,.586),ii(i+2,t+3,.33,.849),ii(1-i,t,.398,.751),ii(i,t+2,.537,.918),ii(3-i,t+2,.36,.687),ii(4,t+1,.219,2),ii(4,t,.218,2)}ii(7,11,.211,1.19);ii(8,12,.196,1.91);var Zy=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Gu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],wn=new Ln,jo=new Ln,Qo=new Ln;function Jy(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];wn.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(wn),r.y-=18.8*dl*dl}for(let n=0;n<6;n++){for(let[r,s,o,a]of o1){let l=e[r],c=e[s],u=wn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Fe(u,o,a)/u-1)/(Gu[r]+Gu[s]);l.addScaledVector(wn,f*Gu[r]),c.addScaledVector(wn,-f*Gu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Pe(o,a),c=l+Zy[r]-s.y;if(c<=0)continue;Qo.set(l-Pe(o+.08,a),.08,l-Pe(o,a-.08)).normalize(),wn.subVectors(s,t[r]);let u=Math.min(0,wn.dot(Qo));s.addScaledVector(Qo,Math.min(c,.24)*Qo.y),wn.addScaledVector(Qo,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(wn).addScaledVector(Qo,u*.24)}}}var hl=new Ln,Mr=new Ln,Hu=new Ln,td=new Ln,nd=new Ln,i1=new lt;function r1(i){let{p:e,group:t}=i,n=t.children;td.lerpVectors(e[0],e[1],.5),nd.lerpVectors(e[2],e[3],.5),hl.subVectors(e[1],e[0]).normalize(),Mr.subVectors(td,nd).normalize(),Hu.crossVectors(hl,Mr).normalize(),hl.crossVectors(Mr,Hu).normalize(),n[0].position.lerpVectors(td,nd,.542),n[0].quaternion.setFromRotationMatrix(i1.makeBasis(hl,Mr,Hu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Mr.subVectors(e[o],e[a]).normalize(),jo.crossVectors(Mr,Hu),jo.lengthSq()<.01&&jo.crossVectors(Mr,hl),jo.normalize(),wn.crossVectors(jo,Mr),n[s].quaternion.setFromRotationMatrix(i1.makeBasis(jo,Mr,wn)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function a1(i){let e,t=[];function n(){e??=Yy();let a=new _t;a.name="Rally driver";let l=new dt({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new et(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:Sr.map(()=>new Ln),old:Sr.map(()=>new Ln)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,d,p){let x=t.find(b=>!b.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((b,w)=>b.age>w.age?b:w)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(p??16777215).lerp(new Ge(16777215),.81);let y=d&1?1:-1,g=new Ln((d&4?-1:1)*(5.8+d%11*.127),y*2.9,-y*4.71),h=new Ln(y*9.4+Fe(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<Sr.length;b++){let w=x.p[b].fromArray(Sr[b]);wn.crossVectors(g,w).add(h),(b===6||b===10)&&(wn.y+=3,wn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(wn.y-=1.33,wn.z+=b===8?-2:2),w.x+=a+y*.426,w.y+=l+1.65,w.z-=c,x.old[b].copy(w).addScaledVector(wn,-dl)}r1(x)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Fe((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=dl;)Jy(l),l.acc-=dl;r1(l)}}}return{launch:s,update:o,reset:r}}function l1(i){let e=n1(i),t=a1(i),n=Q0(i),r=new xs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Kt,u=new X;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function d(h,b,w,m,v){let _=v/(1+.05*m);_>r.intensity&&(r.position.set(h,b,-w),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+m*.06))}function p(h,b,w,m){for(s=h,r.intensity*=Math.exp(-m*6),l*=Math.exp(-m*6.5);a<h.spent.length;a++){let v=An[h.spent[a]],_=Math.hypot(v.x-b.x,v.s-b.s);if(_>112)continue;let A=Pe(v.x,v.s)+.74;e.burst(v.x,A,v.s,0,"drum",v.id+207,14498067),d(v.x,A+1.1,v.s,_,224)}for(let v of h.list){let _=o[v.i]??={round:0,wreck:0,hit:0},A=w[v.i],T=Math.hypot(v.x-b.x,v.s-b.s),S=bd[h.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-b.x,v.ts-b.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),d(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-b.x,v.ts-b.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let M=Math.hypot(v.ex-b.x,v.es-b.s);M<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),d(v.ex,v.ey+1.4,v.es,M,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&T<110&&h.t-v.fogT<4&&e.burst(v.fx,Pe(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&T<100&&sr(v.model)==="rocket")d(v.rx,v.ry,v.rs,T,39);else if(_.round<v.round&&T<100){let M=v.target>=0?h.list[v.target]:null;if(M){let I=M.x+Math.sin(v.round*14)*.56,D=M.s-1.82;e.burst(I,M.y+1.07+.23*Math.sin(v.round*2),D,M.v,"hit",v.round,S)}else if(v.target===-1){let I=v.x+v.dx,D=v.s+v.beam,E=Pe(I,D);v.y+1.91+v.dy<E+.25&&e.burst(I,E+.08,D,0,"sand",v.round,S)}T<18&&d(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,T,7)}if(_.wreck<v.wreck&&T<160&&(v.reboot||v.out)){let M=113*v.i+244*v.wreck+Math.round(v.s*3);A.update(v,0,h.t);let I=M&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:I,base:A.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",M,S),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,M,S),d(v.x,v.y+1.85,v.s,T,462)}else v.hit>_.hit+.22&&T<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(h.t*16),S);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function x(h,b,w){let m=o[h.i].toss;if(!m||m.age>=3.5)return!1;let v=m.age=Math.min(3.5,m.age+w),_=(1-Math.exp(-v*1.78))*.39,A=m.x+_*(m.vx-9*m.sign),T=m.s+_*m.v,S=Pe(A,T),M=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,I=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),D=S+Math.max(0,m.y-S)*(1-Fe(v*2,0,1))+M+.92+.27*Math.abs(Math.sin(I));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-m.sign*_*2,m.sign*I,"YXZ")),b.group.quaternion.copy(m.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(A,D,-T).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(A,S+.06,-T),b.shade.material.opacity=.63/(1+M),v>=1.16&&!m.contact&&(m.contact=!0,e.burst(A,S+.42,T,0,"crash",h.i,7957847)),m.cx=A,m.cy=D,m.cs=T,!0}function y(h,b,w){let m=o[h.i]?.toss;if(!m)return!1;let v=m.age,_=Fe(v*1.6,0,1),A=m.cx+m.sign*(6.5+_*8.5),T=m.cs-12.8+_*17+Math.min(v,1.9)*2.6;return b.position.set(A,Math.max(Pe(A,T)+1.4,m.cy+3.4),-T),w.set(m.cx+m.sign*Math.min(v*5,3.5),m.cy+.94,-m.cs-1.4),!0}function g(h,b){n.update(s,h,b),e.update(h,b),t.update(h)}return{reset:f,step:p,tumble:x,follow:y,update:g,get shake(){return l}}}function Ky(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Ii(e.map(s=>new Ne(...s)),32),n=new Mt({uniforms:i,vertexShader:`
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
   }`}),r=new hn(t,n,48);return r.castShadow=!0,r}function $y(i){let e=new mi().copy(new kt(1,1)),t=1392;e.setAttribute("source",new fn(new Float32Array(t*4),4)),e.setAttribute("kind",new fn(new Float32Array(t),1));let n=new Mt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new et(e,n);return r.renderOrder=3,r}function jy(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,d=u+1&c-1,p=f+1&c-1,x=a-u,y=l-f;return x*=x*(3-2*x),y*=y*(3-2*y),(n[f*t+u]*(1-x)+n[f*t+d]*x)*(1-y)+(n[p*t+u]*(1-x)+n[p*t+d]*x)*y}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new zn(r,t,t);return o.wrapS=o.wrapT=On,o.generateMipmaps=!0,o.magFilter=Yt,o.minFilter=Mn,o.needsUpdate=!0,o}function Qy(i){let e=new Mt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new hn(new kt(4,4).rotateX(-Math.PI/2),e,48)}function c1(i){let e={clock:{value:0},noiseMap:{value:jy()}},t=Ky(e),n=$y(e),r=Qy(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let f=0;f<u;f++){let d=l+(f===2?-.82:f===1?.91:0),p=vt(d)+c*(qt(d)+.5+(f===1?.37:f===2?.72:0)),x=Pe(p,d),y=3.85*Math.sin(p*17.3+d*.8),g=new lt().makeRotationY(y).setPosition(p,x,-d),h=Pe(p+.5,d)-Pe(p-.5,d),b=Pe(p,d-.5)-Pe(p,d+.5),w=new lt().set(1,0,0,p,h,1,b,x+.055,0,0,1,-d,0,0,0,1);s.push({x:p,y:x,s:d,seed:y,drum:g,spill:w})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<vn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=vn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let f=0,d=0,{source:p,kind:x}=n.geometry.attributes;for(let y of s){let{x:g,y:h,s:b,seed:w,drum:m,spill:v}=y;if(!(b<c.s-46)){if(b>c.s+168)break;t.setMatrixAt(f,m),r.setMatrixAt(f,v),f++;for(let _=-12;_<=16;_++)p.setXYZW(d,g,h+.99,-b,w),x.setX(d++,_)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=d,p.needsUpdate=x.needsUpdate=!0}}var{sin:Tr,cos:Zr,PI:_i,abs:e_,max:ZS,min:u1}=Math,yi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},t_={4:yi.nitro,5:yi.repair,6:yi.shield,7:yi.fury,11:yi.bomb,12:yi.emp,13:yi.smoke},Un=1712163,n_=2301983,i_=3222569,wr=9407875,Ds=4999235,pl=8799273,Wu=16759316;function Xu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new dn(n);return r.colorSpace=yt,r.anisotropy=4,r}function r_(){let i=Xu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,_i*2),e.fill())}});return i.wrapS=i.wrapT=On,new dt({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function s_(i,e){let t=Vt(),{box:n,bar:r,put:s}=t;function o(f,d,p,x){n(Un,f,d,p,x,.22,.046);for(let y=0;y<5;y++)n(Wu,f+x*(y-2)*.188,d,p+.027,x*.091,.236,.013,0,0,-.48)}function a(f,d,p,x,y,g,h=0,b=0){s(new St(x,y,6,24),g,f,d,p,h,b)}if(i==="tires"){for(let f=0;f<3;f++){let d=f===2?.07:f===0?-.52:.53,p=f===2?.83:.23,x=f===2?.04:-.11,y=f===2?.57:_i*.5;a(d,p,x,.374,.156,n_,y);for(let g=0;g<20;g++){let h=2*_i*g/20,b=Zr(h)*.52,w=Tr(h)*.52,m=new Kt().setFromEuler(new In(y,0,h));s(new un(.057,.111,.225),i_,d+b,p+w*Zr(y),x+w*Tr(y),m)}a(d,p-.102*Tr(y),x+.102*Zr(y),.295,.019,Ds,y)}o(0,.29,.473,1.86);for(let f of[-1,1])n(pl,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let d=f===0?-.48:.46,p=f===0?-.17:.09,x=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[d,0,p],[d,x,p],24);for(let y of[.04,x*.31,x*.68,x-.02])a(d,y,p,.42,.023,Ds,_i*.5);r(16768925,.422,[d,x*.38,p],[d,x*.61,p],24),r(Un,.083,[d+.21,x,p],[d+.21,x+.036,p],10),n(Un,d,.49*x,p+.428,.212,.212,.02,0,0,_i*.25),n(Wu,d,.49*x,p+.442,.162,.162,.015,0,0,_i*.25),n(Un,d,.51*x,p+.455,.042,.11,.012),n(Un,d,.423*x,p+.455,.04,.034,.012);for(let y=0;y<12;y++)n(y%2?pl:Ds,d+.36*Tr(y*.21),x*.21+.024*y,p+.415*Zr(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(pl,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Un,0,.19,.04,1.78,.23,1.13),n(Ds,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(Un,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let d=0;d<4;d++){let p=d*.25-.39;r(wr,.074,[.57*f,1.03,p],[.96*f,.69,p],8),r(Ds,.077,[.96*f,.69,p],[.92*f,.41,p],8),r(Un,.053,[.34*f,.78,p],[.34*f,1.18,p],8),r(pl,.109,[.34*f,1.18,p],[.34*f,1.21,p],8)}for(let d=0;d<6;d++)n(d%2?wr:Un,.52*f,.75+d*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,d,p]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,p,[f,d,.51],[f,d,.646],16),a(f,d,.655,p-.021,.018,wr),r(wr,p*.32,[f,d,.66],[f,d,.705],8);r(pl,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(Ds,0,2,0,.08,4.28,.083),n(Un,0,.27,0,.18,.61,.18),n(Wu,0,.55,0,.19,.102,.19),n(wr,0,4.17,0,1.23,.045,.075);else{let f=yi[i],d=i==="smoke"||i==="emp"||i==="bomb";if(n(Un,0,.54,0,1.48,.94,1.11),d){n(3490643,0,.574,0,1.46,.612,1.192);for(let p of[-1,1]){r(wr,.027,[.352*p,1.09,0],[.352*p,1.24,0]);for(let x=0;x<3;x++)n(f,.66*p,.429+x*.093,.627,.134,.05,.025,0,0,p*.25);for(let x of[.253,.848])n(f,0,x,.614*p,1.068,.039,.026)}r(Un,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(Ds,0,1.06,0,1.55,.124,1.14);for(let p of[-1,1]){n(Un,0,.55,.586*p,.94,.538,.042),n(Un,.767*p,.548,0,.09,.56,.68);for(let x of[-1,1])n(Un,.65*p,.556,.5*x,.242,1.11,.24),n(wr,.65*p,.873,.607*x,.146,.21,.054),r(wr,.039,[p*.637,.238,.6*x],[p*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(wr,.627*p,1.15,x*.17,.165,.068,.112);n(Un,0,.545+.484*p,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new tt(u,2)),l}function o_(i){let e="#"+(yi[i]??Wu).toString(16).padStart(6,"0");return Xu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*_i),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*_i),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?_i:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*_i),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function a_(i,e,t,n=!1){let r=new hn(e,t,64);return r.instanceMatrix.setUsage(Pt),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function l_(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new Qe;o.setAttribute("position",new tt(t,3)),o.setAttribute("color",new tt(n,3));let a=new Ba(o,new _o({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Pn}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let p of c.list){let x=s.get(p.i)||[0,0],y=p.flash||0,g=p.hit||0;if(!c.test&&e_(p.s-u.s)<70&&(y>x[0]+.15||g>x[1]+.08)){let h=y>x[0]&&t_[p.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let w=b%2?1:-1,m=Math.random;r.push({x:p.x+w*.92,y:p.y+.47+m()*.8,z:-p.s-.53,dx:w*(1+m()*10)+p.vx,dy:1+m()*9,dz:-p.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new Ge(b%4?h:16776416)})}}s.set(p.i,[y,g])}let d=0;for(let p=0;p<r.length;p++){let x=r[p];if(x.life-=f,x.dy-=f*20,x.life<=0)continue;r[d]=x;let y=.006+.009*u1(1,x.life*5);x.x+=x.dx*f,x.y+=x.dy*f,x.z+=x.dz*f;let g=u1(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*y,x.y-x.dy*y,x.z-x.dz*y],d*6),n.set([x.c.r*g*3,x.c.g*g*3,x.c.b*g*3,x.c.r*g*.1,x.c.g*g*.1,x.c.b*g*.1],d*6),d++}r.length=d,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function f1(i){let e={},t={},n=[],r=r_(),s=new kt(1,1),o=(h,b,w=!1)=>{let m=a_(i,h,b,w);return n.push(m),m};for(let h of["tires","barrel","wreck","jump",...Object.keys(yi)])e[h]=o(s_(h,r),r,!0);for(let h of["jump","danger",...Object.keys(yi)])t[h]=o(s,new bt({map:o_(h),alphaTest:.37,side:gt}));let a=Xu((h,b)=>{let w=h.createLinearGradient(0,0,b,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(v,"rgba(255,255,255,"+_+")");h.fillStyle=w,h.fillRect(0,0,b,b),h.globalCompositeOperation="destination-in";let m=h.createLinearGradient(0,0,0,b);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),h.fillStyle=m,h.fillRect(0,0,b,b)}),l=Xu((h,b)=>{let w=h.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),h.fillStyle=w,h.fillRect(0,0,b,b)});function c(h,b){return o(s,new bt({map:h,transparent:!0,opacity:b,blending:Pn,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),d=o(s,new bt({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),p=new Et,x=new Ge,y=l_(i);function g(h,b,w,m,v,_=1,A=1,T=0,S=0,M){p.position.set(b,w,m),p.rotation.set(T,v,S,"YXZ"),p.scale.set(_,A,1),p.updateMatrix(),M!==void 0&&h.setColorAt(h.count,x.setHex(M)),h.setMatrixAt(h.count++,p.matrix)}return(h,b,w)=>{for(let m of n)m.count=0;if(y(h,b,w),!h.test){for(let m=b.cursor||0;m<An.length;m++){let{x:v,s:_,kind:A}=An[m],T=_-b.s;if(T>196)break;if(T<0||A==="barrel"&&h.spent.includes(m))continue;let S=Pe(v,_),M=-Math.atan(wi(_)),I=yi[A],D=-_,E=Zr(M),R=Tr(M),B=Math.atan(Pe(v-R*.5,_+E*.5)-Pe(v+R*.5,_-E*.5)),z=Math.atan(Pe(v+E*.5,_+R*.5)-Pe(v-E*.5,_-R*.5));g(e[A],v,S,D,M,1,1,B,z),g(d,v,S+.048,D,M,3.65,2.72,-_i*.5+B,z);let J=Math.atan2(b.x-v,T+9),j=Fe((T-30)/95,0,1),ye=Fe(T/9,.035,1);if(I){let $=1+.09*Tr(h.t*6.3+m),pe=2.61+j*1.16,re=(1.44+j*1.5)*ye;g(f,v,S+1.05+3.6*ye,D,J,1.62*$*ye,7.2*ye,0,0,I),g(u,v,S+pe,D,J,re*2.9*$,re*2.9*$,0,0,I),g(t[A],v+.15*Tr(J),S+pe,D+.15*Zr(J),J,re,re),g(u,v,S+.075,D,M,4.5,4,-_i*.5+B,z,I),g(t[A],v+.654*Tr(M),S+.547,D+.654*Zr(M),M,.522,.522)}else{let $=(.92+1.32*j)*ye;g(t.danger,v,S+1.98+j*.78,D,J,$,$)}}for(let[m,,v]of ui){let _=m-v*.57;if(!(_<b.s-12||_>b.s+212))for(let A of[-1,1]){let T=vt(_)+A*(qt(_)+.38),S=Pe(T,_),M=-Math.atan(wi(_-27))-.18*A;g(e.jump,T,S,-_,M),g(t.jump,T+.068*Tr(M),S+2.82,-_+.068*Zr(M),M,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}var qu=X,{sin:gn,cos:Jr,PI:Ls}=Math,h1=new qu(0,1,0),Ni=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function ea(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*Ni((t-.25)/.31),r=Ni((.355-t)/.055)*Ni((e+1.2)/.062)*Ni((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*Ni((.78-t)/.24)}function Yu(){let i=new _t;i.name="42";function e(P,ue=.55,xe=.34){return new dt({color:P,metalness:ue,roughness:xe})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new bt({color:5303551}),f=new bt({color:16121855}),d=new bt({color:16731672}),p=new Map;function x(P,ue=0,xe=0,Ee=0){let ve=new _t;return ve.position.set(ue,xe,Ee),P.add(ve),ve}function y(P,ue,xe,Ee,ve,De){let Ie=new et(ue,xe);return Ie.position.set(Ee,ve,De),P.add(Ie),Ie.castShadow=!xe.isMeshBasicMaterial,Ie.receiveShadow=!0,Ie}function g(P,ue){return p.has(P)||p.set(P,ue()),p.get(P)}function h(P,ue,xe,Ee,ve,De,Ie,Ce,We=0){let Ye=We?g([De,Ie,Ce,We].join(),()=>new Gr(De,Ie,Ce,2,We)):g("cube",()=>new un),k=y(P,Ye,ue,xe,Ee,ve);return We||k.scale.set(De,Ie,Ce),k}function b(P,ue,xe,Ee,ve,De,Ie,Ce="y",We=16){let Ye=y(P,g("tube"+We,()=>new Yi(1,1,1,We)),ue,xe,Ee,ve);return Ye.scale.set(De,Ie,De),Ce==="x"&&(Ye.rotation.z=Ls/2),Ce==="z"&&(Ye.rotation.x=Ls/2),Ye}function w(P,ue,xe,Ee,ve,De){let Ie=y(P,g("sphere",()=>new tn(1,18,12)),ue,xe,Ee,ve);return Ie.scale.setScalar(De),Ie}function m(P,ue,xe){P.position.copy(ue),P.scale.y=P.position.distanceTo(xe),P.quaternion.setFromUnitVectors(h1,v.subVectors(xe,ue).normalize())}let v=new qu;function _(P,ue,xe=t){let Ee=x(P);return b(Ee,s,0,.5,0,ue*.65,1),b(Ee,r,0,.42,0,ue,.67),b(Ee,xe,0,.36,0,ue*1.08,.42),b(Ee,l,0,.68,0,ue*1.09,.065),Ee}let A=x(i),T=x(A),S=x(T,0,.148,-.028);b(T,r,0,-.101,0,.077,.081),b(T,s,0,-.114,0,.083,.015),h(T,o,0,0,0,.202,.185,.161,.042),h(T,t,0,.009,-.027,.211,.153,.148,.035),h(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let P=0;P<4;P++)h(T,P===3?n:u,-.029+.019*P,-.061,-.109,.011,.015,.003);h(T,r,0,.015,.081,.16,.14,.056,.012);for(let P=-2;P<=2;P++)h(T,s,0,.019+P*.018,.109,.113,.007,.013);for(let P of[-1,1])b(T,l,P*.076,.01,.084,.019,.143),b(T,o,P*.076,.054,.084,.022,.019),b(T,s,P*.112,.025,0,.039,.048,"x"),b(T,r,P*.14,.025,0,.035,.012,"x");b(T,r,0,.102,-.025,.058,.071),b(T,l,0,.105,-.025,.062,.016),h(S,r,0,.035,0,.291,.145,.143,.036),h(S,t,0,.059,.013,.31,.141,.142,.038),h(S,n,0,.108,-.041,.311,.026,.114,.012),h(S,r,0,.074,.083,.195,.052,.012,.005);for(let P=-3;P<=3;P++)h(S,P===-3?d:P===3?u:o,P*.023,.073,.09,.012,.026,.004);let M=[];for(let P of[-1,1]){let ue=x(S,P*.073,.032,-.066);b(ue,r,0,0,0,.072,.065,"z",32),b(ue,s,0,0,-.028,.065,.018,"z",32),b(ue,o,0,0,-.039,.059,.009,"z",32),b(ue,c,0,0,-.044,.053,.009,"z",32);let xe=x(ue,0,0,-.049);M.push(xe),b(xe,u,0,0,0,.034,.006,"z",32),b(xe,r,0,0,-.004,.026,.005,"z",32),b(xe,c,0,0,-.007,.018,.005,"z"),w(xe,f,-.011,.014,-.011,.008),w(xe,f,.007,-.004,-.011,.003),h(ue,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=P*.089,b(S,o,P*.155,.038,.009,.042,.025,"x"),b(S,s,P*.17,.038,.009,.028,.013,"x"),b(S,r,P*.18,.038,.009,.012,.013,"x",6)}let I=x(T,-.095,.069,.108);b(I,s,0,.034,0,.018,.042);for(let P=0;P<6;P++)b(I,r,0,.061+P*.009,0,.013,.006);b(I,s,0,.202,0,.004,.222),b(I,r,0,.313,0,.012,.031);let D=new bt({color:16729606}),E=w(I,D,0,.34,0,.019),R=w(I,new bt({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),B=["101101111001001","111001111100111"];function z(P,ue,xe,Ee,ve){for(let De=0;De<2;De++)for(let Ie=0;Ie<15;Ie++)B[De][Ie]==="1"&&h(P,f,ue-(De*4+Ie%3-3)*ve,xe+(2-Math.floor(Ie/3))*ve,Ee,ve*1.02,ve*1.02,.002)}h(T,n,0,.021,-.102,.113,.091,.012,.004),z(T,0,.021,-.11,.012),h(S,n,0,.114,-.1,.081,.049,.009,.004),z(S,0,.114,-.106,.008);let J=[];for(let P of[-1,1])for(let ue of[-1,1]){let xe=x(A);xe.name="Grip "+P+" "+ue,xe.rotation.y=-P*(ue<0?.54:2.43),h(xe,a,0,.011,0,.083,.022,.103,.008),h(xe,t,0,.027,0,.08,.028,.091,.009);for(let ve of[-1,1])h(xe,s,.023*ve,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(xe,r,0,.049,0,.023);let Ee=x(A);b(Ee,o,0,0,0,.033,.054,"x"),b(Ee,s,P*.028,0,0,.022,.013,"x"),b(Ee,r,P*.037,0,0,.011,.006,"x",6),J.push({s:P,front:ue,foot:xe,knee:Ee,upper:_(A,.019,o),lower:_(A,.021)})}let j=.85;A.scale.setScalar(j);let ye=x(i),$=e(1645342,.025,.76),pe=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y(ye,new Ii(pe.map(([P,ue])=>new Ne(P,ue)),48),$,0,0,0);let re=e(16777215,.02,.53),Q=256,_e=512,ce=new Uint8Array(Q*_e*4);for(let P=0;P<_e;P++)for(let ue=0;ue<Q;ue++){let xe=ue/Q*Ls*2,Ee=(P*Q+ue)*4,ve=xe*17+.74*gn(P*.021+2*xe)+.12*Jr(P*.013+6*xe),De=9*gn(ve)+5*gn(ve*3+.38)+2*gn(ve*6)+4*Jr(xe*32+P*.014)+5*Jr(xe*87+P*.07);ce.set([196+De,135+De,72+De,255],Ee)}re.map=new zn(ce,Q,_e),re.map.colorSpace=yt,re.map.magFilter=Yt,re.map.minFilter=nh,re.map.generateMipmaps=!0,re.map.needsUpdate=!0;let Z=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y(ye,new Ii(Z.map(([P,ue])=>new Ne(P,ue)),32),re,0,0,0).rotation.x=Ls/2;let V=[];for(let P of[-1,1]){let ue=x(i),xe=x(i);b(xe,o,0,0,0,.032,.054,"x"),b(xe,l,P*.03,0,0,.024,.012,"x"),h(ue,r,0,0,0,.069,.054,.061,.014);for(let Ee=-1;Ee<=1;Ee++)h(ue,s,-P*.014,.011,Ee*.023,.056,.031,.019,.005),h(ue,o,-P*.041,-.004,Ee*.023,.018,.027,.019,.005);h(ue,t,P*.029,0,0,.025,.05,.06,.009),h(ue,n,0,.034,0,.069,.02,.073,.009);for(let Ee=-1;Ee<=1;Ee++)h(ue,t,-P*.024,.03,Ee*.023,.033,.014,.019,.004),b(ue,r,P*.031,.016,.021*Ee,.006,.016,"x",8);h(ue,u,P*.018,.045,0,.006,.003,.05),b(xe,n,P*.025,0,0,.034,.013,"x"),b(xe,s,P*.036,0,0,.017,.008,"x",8),V.push({hand:ue,elbow:xe,s:P,upper:_(i,.022,o),fore:_(i,.024)})}let se=[];for(let P=0;P<18;P++){let ue=h(i,P%3?n:f,0,0,0,.003,.025,.003);ue.material=P%3?d:f,ue.castShadow=!1,se.push(ue)}let ge=new xs(16752949,0,.73,2);ge.position.set(.037,.075,-.36),i.add(ge);let oe=new qu,Re=new qu;function Me(P,ue,xe,Ee,ve=0,De){let{progress:Ie=1,dx:Ce=0,dz:We=0}=De||{},Ye=Math.hypot(Ce,We),k=Math.max(2,Math.round(Ye/.176)),L=Ie*k,ne=Ee*Ni(Ie*8)*Ni((1-Ie)*8),q=xe?gn(P*15)*Ee:gn(L*2*Ls)*ne,te=Ye?ne*Ce/Ye:0;A.visible=!xe,xe?(T.position.set(.014*q,.342-.044*ue+.012*Ee*Jr(P*30)+.003*gn(P*4),-.05*ue),T.rotation.set(-.13*ue-.08*Ee,.12*q,.058*q)):(T.position.set(.019*q+.022*te,.215-.034*ue-.018*ne+.006*ne*Jr(L*4*Ls)+.003*gn(P*4),-.035*ue-.015*ne),T.rotation.set(-.36-.1*ue-.1*ne,.09*q-.24*te,.078*q-.055*te),S.position.set(0,.123,-.067),S.rotation.set(.25-.14*ue+.038*gn(P*5),.12*gn(P*3.4)-.26*te,-.06*q+.04*gn(P*3)));let C=P%1.4,W=C<.14||C>.24&&C<.35||ve>0;D.color.setHex(W?16736272:7673607),R.visible=W,E.scale.setScalar(W?.021:.017),ve&&(T.position.y+=.016*ve,T.rotation.z+=.115*gn(P*13)*ve,S.rotation.y+=.27*Jr(P*13)*ve),I.rotation.set(.86+.31*ne+.12*gn(P*17),0,.15*gn(P*12));for(let Y of M)Y.position.x=.009*gn(P*3.4),Y.position.y=-.005-.006*ue,Y.scale.y=1-.92*Math.pow(Math.max(0,Jr(P*2.6)),170);for(let{s:Y,front:U,foot:O,knee:G,upper:K,lower:me}of J){let ee=(Y*U>0?.5:0)+(U>0?.055:0),he=Math.floor(L-ee),H=(L-ee-he)/.415,fe=he<=0?0:he>=k?1:Ni((he+ee-.29)/k),ie=he<0?0:he>=k-1?1:Ni((he+ee+.71)/k),Ae=(fe+(ie-fe)*Ni(H)-Ni(Ie))*i.scale.x,we=he>=0&&he<k&&H<1?.081*gn(Ls*H)**2:0,de=.264*Y+Ae*Ce,Le=.169*U+Ae*We,ze=i.position,ft=ea(ze.x+de,ze.z+Le)-ze.y;O.position.set(de/j,ft/j+we,Le/j),O.rotation.x=U*(.052+we*3),oe.set(.072*Y,-.076,.05*U).applyQuaternion(T.quaternion).add(T.position),G.position.lerpVectors(oe,O.position,.53),G.position.x+=.132*Y,G.position.z+=.085*U,G.position.y+=.175+.42*we-.022*ue-.014*ne,m(K,oe,G.position),Re.copy(O.position),Re.y+=.049,m(me,G.position,Re)}if(xe)ye.position.set(.038+.087*(1-ue),.109+.286*(1-ue)+.008*q+.17*ve,-.364+.089*(1-ue)),ye.rotation.set(.96-1.04*ue+.59*ve,.41,0,"YXZ");else{let Y=1-ue;ye.position.set(.038+.135*Y,.109+(.201-.073*ne)*Y+.008*q+.117*ve,-.364+.048*Y),ye.rotation.set((.77-.28*ne)*Y-.08+.54*ve,.41,0,"YXZ")}for(let{s:Y,elbow:U,hand:O,upper:G,fore:K}of V){if(oe.set(Y*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),xe||oe.multiplyScalar(j),Y===1)O.position.set(.013,0,.215).applyQuaternion(ye.quaternion).add(ye.position),O.quaternion.copy(ye.quaternion),xe?U.position.set(.231,.239-.091*ue,-.039+.024*q):U.position.set(.215,.18-.039*ue-.045*ne,-.051+.02*q);else if(xe)O.position.set(-.148,.058+.054*(1-ue)+.023*q,-.241+.048*q),O.rotation.set(-.24+.09*q,.4,.76),U.position.set(-.235,.216-.057*ue,-.071+.025*q);else{let ee=-.226+.076*ne,he=i.position;O.position.set(-.12,.036+ea(he.x+-.12,he.z+ee)-he.y+.072*ne,ee),O.rotation.set(-.08,.28,.15+.27*ne),U.position.set(-.192,.149-.044*ue,-.067+.018*q)}m(G,oe,U.position),m(K,U.position,O.position)}let F=Math.max(0,ue*10-9);ge.intensity=.19*F;for(let Y=0;Y<se.length;Y++){let U=se[Y],O=(P*7+.378*Y)%1,G=Y*2.4;U.visible=F>.005,U.visible&&(v.set(Jr(G),.5+gn(Y*21)*.4,gn(G)),U.position.copy(v).multiplyScalar(O*.19).add(oe.set(.038,.018-.049*O*O,-.365)),U.quaternion.setFromUnitVectors(h1,v.normalize()),U.scale.set(.003,.028,.003).multiplyScalar(F*(1-O)))}}return Me(0,0,!1,0),{group:i,update:Me}}var{sin:d1,cos:c_}=Math;function Zu(i){let e=new _t,[t,n]=yn[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,d,p,x,y,g){let h=new et(new un(f,d,p),new dt({color:u,metalness:.62,roughness:.38}));return h.position.set(x,y,g),h.castShadow=h.receiveShadow=!0,e.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new bt({color:16740373,transparent:!0,depthWrite:!1}),l=new et(new Va(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,d){l.visible=d&&f<3,l.scale.setScalar(1+.056*d1(u*7)),a.color.setHex(f===3?5701083:d?16757270:16726018),a.opacity=d?.88+.12*c_(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((p,x)=>{p.rotation.y=d1(x*4)*(3-f)*.067,p.position.y=.047+.007*(3-f)})}}}function p1(){let i=new _t,e=Yu(),t=yn.map((l,c)=>Zu(c));i.name="Atlas repair deck",i.add(e.group,...t.map(l=>l.part));let n=[[-.13,-.34],...yn.map(([l,c])=>[l-.038,c+.36])],r=[];function s(l){let c=l.children[0],u=c.getObjectByName("Hood cradle"),f=c.getObjectByName("Siege launcher"),d=f?.parent;r=f?.children.filter(p=>p.material?.blending===Pn)||[],u&&d&&(u.position.set(0,.434,.62),d.position.set(0,2.1,.62)),c.add(i),i.visible=!1}function o(l,c){if(i.visible=l.active&&!c.out&&!c.done&&!c.reboot,!i.visible)return;let{panel:u,elapsed:f,travel:d,hit:p,hits:x}=l,[y,g]=n[u],[h,b]=n[u+1],w=h-y,m=b-g,v=d*d*(3-2*d),_=y+w*v,A=g+m*v;e.group.position.set(_,ea(_,A),A),e.update(f,p,!1,d<1?1:0,0,{progress:d,dx:w,dz:m});for(let T=0;T<t.length;T++)t[T].update(f,Fe(x-3*T,0,3),T===u)}function a(l,c,u,f){for(let y of r)y.visible=!1;let d=Fe((1.32-u)/.9,0,1),p=1-Fe(f/.72,0,1),x=e.group.position.x*(.06+.94*d)+.1*(1-d);l.position.set(x,1.78+.04*p,-.25-.18*p),c.set(x,l.position.y-2.74+.64*p,l.position.z-10),i.localToWorld(l.position),i.localToWorld(c),l.fov=69+20*d+5*p}return{attach:s,detach(){i.removeFromParent(),r=[]},update:o,view:a}}var{min:u_,max:ia,abs:ri,sin:Zt,cos:Oi,PI:Ku}=Math,bi=i=>(i=Fe(i,0,1),i*i*(3-2*i)),ta=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function f_(){let e=ta(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=bi(o-c),d=bi(a-u),p=l-1,x=c&p,y=c+1&p,g=(u&p)*32,h=(u+1&p)*32;return(n[g+x]*(1-f)+n[g+y]*f)*(1-d)+(n[h+x]*(1-f)+n[h+y]*f)*d}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),d=(o*22+a*4)*Ku*2/512+c*14+u*1.3+f*.62,p=(o*19+a*7)*Ku*2/512+c*11+u*2.2,x=d+.31*Oi(d)+.33*Zt(p-d);t[l]=e()*255,t[l+1]=Fe(125+Zt(x)*83+Oi(2*x+.7)*25+Zt(p)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new zn(t,512,512,kn);return s.wrapT=s.wrapS=On,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Yt,s.minFilter=Mn,s.needsUpdate=!0,s}var h_=[.963,.963,1.036,.906,.897];function d_(i){let e=1.42*Zt(.039*i)+.47*Zt(.102*i);return[-2.65+e+.84*Zt(.061*i),2.65+e-.76*Zt(.084*i),-6.02+1.82*Zt(.026*i+.9)+.63*Zt(.124*i+.21),6.13+1.78*Zt(.043*i+2.45)+.74*Oi(.112*i),3.6*Zt(.031*i+.17)+.56*Oi(.106*i)]}function p_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Fe(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),d=4*((a-1&r)*e+l),p=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(p,d,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(p,d,3,.72)}let o=new zn(n,e,e,kn);return o.wrapS=o.wrapT=On,o.anisotropy=4,o.minFilter=Mn,o.magFilter=Yt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function m_(i){let e=new dt({roughness:.97,vertexColors:!0}),t={value:0},n=p_(i),r=new gs().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=Wi,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function m1(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,d,p=1){let x=i.length/3,y=n.get(d);return y||(y=new Ge(d),n.set(d,y)),i.push(c,u,f),e.push(y.r*p,y.g*p,y.b*p),x}function s(c,u,f,d){t.push(c,u,f,c,f,d)}function o(c,u,f,d,p,x=1,y=1){s(r(...c,p,x),r(...u,p,x),r(...f,p,y),r(...d,p,y))}function a(c,u,f,d,p,x,y){let g=c-d/2,h=c+d/2,b=f-x/2,w=f+x/2,m=u+p;o([g,u,w],[h,u,w],[h,m,w],[g,m,w],y,.77),o([h,u,w],[h,u,b],[h,m,b],[h,m,w],y,.77),o([h,u,b],[g,u,b],[g,m,b],[h,m,b],y,.77),o([g,u,b],[g,u,w],[g,m,w],[g,m,b],y,.77),o([g,m,w],[h,m,w],[h,m,b],[g,m,b],y)}function l(c){let u=new Qe;u.setAttribute("position",new Ze(i,3)),u.setAttribute("color",new Ze(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new et(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var nr=[0];for(let i=1;i<=40;i++)nr.push(i*.3);for(let i=1;i<=7;i++)nr.push(12+i*6/7);for(let i=1;i<=72;i++)nr.push(18+i*1.75);for(let i=1;i<=31;i++)nr.push(144+i*2.4);for(let i=1;i<=6;i++)nr.push(218.4+i*3.6);for(let i=1;i<=12;i++)nr.push(240+8*2**i);nr.unshift(...nr.slice(1).reverse().map(i=>-i));function*g_(i,e,t){let n=nr.length,r=e/2,s=new Qe,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),d=new Uint16Array(r*(n-1)*6),p=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let h=i+g*2,b=vt(h),w=qt(h),m=Si(h),v=d_(h),_=h<500?46:1e3*Math.round(h/1e3),A=ri(h-_)<2.5&&_<=vn;for(let T=0;T<n;T++){let S=nr[T],M=ri(S),I=b+S,D=Pe(I,h);if(M<w){let B=0;for(let z=0;z<5;z++){let J=ri(ri(S-v[z])-h_[z]);B=ia(B,bi(1-J/.48)*(z<2?1:.66))}D-=.019*B*bi(w-M)}let E=g*n+T;for(let B=0;B<4;B++)c[E*4+B]=v[B];u[E]=v[4],a[3*E]=I,a[3*E+1]=D,a[3*E+2]=-h,l[2*E]=S,l[2*E+1]=w;let R=.962+(1-bi((M-156)/84))*(.052*Oi(I*.19+h*.1)+.079*Zt(D*.32+I*.04));if(M>16&&M<178&&m<.95){let B=0;for(let z of[7,17,29]){let J=I+z*.786,j=h+z*.618,ye=Pe(J,j)-D;B=ia(B,bi((ye/z-.411)/.215))}R*=1-.44*B*bi((M-16)/12)*bi((178-M)/60)}if(A){let B=ri(I-vt(_))-qt(_)-1.38;R*=1-.64*bi(1-Math.hypot(B*.57,(h-_)*.48))}if(f[3*E]=(.887-.076*m)*R,f[3*E+1]=(.484+.226*m)*R,f[3*E+2]=(.219+.328*m)*R,g&&T){let B=E-n-1,z=E-n,J=E-1,j=!1;if(M>13&&M<240){let ye=a[B*3+1]+D,$=a[z*3+1]+a[J*3+1];if(ri(ye-$)>.01){let pe=2*Pe((I+a[B*3])*.5,h-1);j=ri(ye-pe)>ri($-pe)}}j?(d[p++]=B,d[p++]=z,d[p++]=J,d[p++]=z,d[p++]=E,d[p++]=J):(d[p++]=B,d[p++]=z,d[p++]=E,d[p++]=B,d[p++]=E,d[p++]=J)}}}yield,s.setAttribute("position",new tt(a,3)),s.setAttribute("uv",new tt(l,2)),s.setAttribute("color",new tt(f,3)),s.setAttribute("grooves",new tt(c,4)),s.setAttribute("skid",new tt(u,1)),s.setIndex(new tt(d,1)),s.computeVertexNormals();for(let g of[0,r]){let h=i+g*2;for(let b=0;b<n;b++){let w=g*n+b,m=a[w*3],v=Pe(m-.65,h)-Pe(m+.65,h),_=Pe(m,h+.65)-Pe(m,h-.65),A=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(w,A*v,A*1.3,A*_)}}let x=s.attributes.normal.array;for(let g=0;g<x.length;g+=3){let h=.69*x[g]+.48*x[g+1]-.54*x[g+2],b=bi((.43-h)/.48);f[g]*=1-.42*b,f[g+1]*=1-.43*b,f[g+2]*=1-.21*b}let y=new et(s,t);return y.receiveShadow=!0,y}function x_(i){let e=new Ga({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function v_(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let b=a+2*Ku*(h+.34*e())/34,w=e()**4,m=.93+.078*Zt(5*b)+.058*Oi(7*b)+e()*.1-.17*w,v=.012*Zt(b*3)+.03*e()-.08*w-f*bi((.46+Zt(b))*.9);l.push([Oi(b)*m,Zt(b)*m*u,v,.91+.15*e()-.51*w])}let d=.43+.19*e(),p=ta(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let h=0;h<x.length;h++){let[b,w,m]=x[h],v=[],_=h>=2&&h<=6?p:e;for(let A=0;A<34;A++){let[T,S,M,I]=l[A],D=w*(1+ia(0,b)*(c-.66))*(.96+.08*_())*s,E=r*(b+ia(0,b)**2*M)+.34*(p()-.5);v.push(i.pt(t+T*D,E,n+S*D,m,I*(.84+p()*.32)))}if(h)for(let A=0;A<34;A++){let T=(A+1)%34;i.quad(y[T],y[A],v[A],v[T])}y=v}let g=i.pt(t,r*(.998-f*.2),n,13074515);for(let h=0;h<34;h++)i.tri(y[h],g,y[(h+1)%34])}function g1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let d=0;d<5;d++){let p=l+d*2*Ku/5,x=s*(.69+e()*.52),y=Oi(p)*x,g=Zt(p)*x,h=i.pt(t+y,n-.31*s,r+g,o,.39);d||(f=h),i.pt(t+.61*y,n+c*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let d=0;d<5;d++){let p=f+d*2,x=f+(d+1)%5*2;i.quad(x,p,p+1,x+1),i.tri(x+1,p+1,u)}}function y_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=Oi(a)*c,d=Zt(a)*c,p=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+d*.16,p,.3),i.pt(t+f*.16+u,n-.09,r+d*.16+u,p,.42),i.pt(t+f+.18*l,n+l,r+d,p,1.55))}}var Bi=1384744,na=16774104,tr=16733964,Ju=6709849;function __(i,e,t){let n=vt(e)+t*(qt(e)+.3),r=Pe(n,e),s=-e,o=(wi(e+16)-wi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,na),i.post(n,r+.79,s,.118,.31,.103,tr),i.post(n,r+.68,s,.111,.11,.105,Bi),ri(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,Ju);let a=Math.atan(wi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*Oi(a)-f*Zt(a),r+u,s+c*Zt(a)+f*Oi(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),na),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),Bi);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,Bi);let a=(u,f)=>{let d=Fe((u-3.52)*1.42,0,1),p=Fe((u-1.21)/3,0,1);return[n+t*(f?.85-d*d*.8:.018),r+u,s+.11*Zt(4*p+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[Bi,na,Bi,tr,na,tr,tr,tr,tr,tr];for(let u=1;u<l.length;u++){let f=l[u-1],d=l[u];i.panel(a(f,0),a(f,1),a(d,1),a(d,0),c[u-1])}}}function b_(i,e,t){let n=vt(e),r=Pe(n,e),s=qt(e)+1.38,o=ia(r,Pe(n-s,e),Pe(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Pe(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,Bi),i.post(u,f-.94,a,1.39,1.19,1.19,Bi),i.post(u,f-.94,a,1.13,1.38,.86,Ju),i.post(u,f+.44,a,1.11,.84,.85,tr);for(let d=0;d<3;d++){let p=f+1.54+d*.66;i.panel([u-.51,p,a+.41],[u+.51,p+.41,a+.41],[u+.51,p+.72,a+.41],[u-.51,p+.31,a+.41],na)}for(let d of[-1,1])i.post(u+d*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let d of[-1,1]){let p=u+c*d*1.39;i.post(p,Pe(p,e)-.7,a,.056,o-Pe(p,e)+3.4,.056,Ju),i.post(p,Pe(p,e)-.7,a,.161,.884,.161,Bi),i.panel([p,o+1.41,a],[p+c*1.53,o+1.16,a-.43],[p+c*1.53,o+2.11,a-.43],[p,o+2.7,a],d>0?tr:Bi)}}i.post(n,o,a,2*s+1.05,1.91,1.04,Bi),i.post(n,o-.11,a,2*s+1.05,.12,1.04,tr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,Ju),i.post(n,o-.17,a,2*s+.25,.07,.77,Bi);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,na);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===vn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new dn(c);f.colorSpace=yt,f.anisotropy=4,t.set(e,new bt({map:f}))}let l=new et(new kt(u_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function rd(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],d;for(let p=0;p<=o;p++){let x=e+p*s,y=qt(x)+r+.48*Zt(p*.87),g=vt(x)+t*y,h=-x,b=Pe(g,x),w=p===u||p===o,m=.92-.36*n()-(w?.83:0),v=t*(.21*n()+(w?.57:0)),_=f.map(([A,T])=>[g+v*T-t*(A+.08),b+m+T,h+.18*T]);if(w||(i.post(g,b-.81,h,.143,m+1.23,.171,a),i.post(g,b+m+.306,h,.167,.095,.197,c),i.post(g-t*.134,b+m-.034,h,.142,.068,.072,2696997)),p&&p!==u+1){let A=n()>.5;for(let T=1;T<_.length;T++){let S=T===9||T===4?a:A&&T>5?c:l;i.panel(d[T-1],_[T-1],_[T],d[T],S,.64+.31*n(),.75+.33*n())}}d=_}}function M_(i){let e=new dt({vertexColors:!0,roughness:.92,side:gt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*S_(i,e,t,n,r){let s=m1(),o=ta(38708+i),a=!1,l=m1(),c=ta(i+9476),u=ta(8517+i),f=[],d=Si(i),p=i<2e3||i>5900&&i<8100,x=ta(11689+i*23);i>=0&&i<vn&&d<.65&&(i===0?(rd(l,19,1,x),rd(l,74,-1,x)):x()<(p?.67:.32)&&rd(l,i+7+x()*67,x()>.5?1:-1,x));for(let y of[-1,1]){for(let g=0;g<e;g+=12){let h=i+g;h>=0&&h<=vn&&ri(h-46)>4&&ri(h-1e3*Math.round(h/1e3))>3&&__(l,h,y)}if(yield,d<.5&&o()<(p?.81:.24)){let g=i+o()*e,h=vt(g)+y*(p?164+o()*51:184+o()*65),b=p?41+o()*44:22+o()*26,w=p?2+Math.floor(o()*3):2;for(let m=0;m<w;m++){let v=h+y*o()*25,_=-g+o()*90-45,A=m===0?34+o()*19:14+o()*19;v_(s,o,v,_,b*(1-m*.17)+o()*3,A),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let h=i+c()*e,b=qt(h)+.78+c()**2*19,w=vt(h)+b*y,m=.11+c()**2*(b<qt(h)+4?.29:.76);if(g%3===0&&d<.8){let v=2+c()*3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;y_(l,c,A,Pe(A,T)-.045,-T,.15+c()*.77)}}else if(d<.5||c()>.57){let v=1+c()*2.3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;g1(l,c,A,Pe(A,T)-m*.21,-T,m,c()>.42?10049332:12748883),m*=.47}}}}if(d<.7)for(let y=0;y<28;y++){y===14&&(yield);let g=i+u()*e,h=(u()>.5?-1:1)*(qt(g)-1.73+u()*5.26),b=.047+u()**2*.102,w=5+u()*12;for(let m=0;m<w;m++){let v=g+(u()-.5)*4.3,_=vt(v)+h+u()+u()-1,A=b*(.21+.81*u()**2);g1(l,u,_,Pe(_,v)-A*.34,-v,A,u()>.41?9133888:11501914)}}for(let y=Math.ceil(i/1e3)*1e3;y<i+e;y+=1e3)y>=0&&y<=vn&&f.push(b_(l,y===0?46:y,n));if(yield,a){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,f.push(y),yield}return f.push(l.finish(t)),f}function x1(i){let e=f_(),t=m_(e),n=x_(e),r=M_(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let f=u*s,d=yield*g_(f,s,t),p=yield*S_(f,s,r,a,n);return[d,...p]}return(u,f=vt(u))=>{let d=Math.floor(u/s);for(let[y,g]of o)if(y<d-1||y>d+5){for(let h of g)i.remove(h),h.geometry.dispose();o.delete(y)}for(let y of l.keys())(y<d-1||y>d+5)&&l.delete(y);for(let y=d-1;y<=d+5;y++)if(!o.has(y)){l.has(y)||l.set(y,c(y));let g=l.get(y),h=g.next();if(y<=d+2)for(;!h.done;)h=g.next();if(h.done&&(o.set(y,h.value),i.add(...h.value),l.delete(y)),y>d+2)break}let p=f-vt(u),x=Math.sign(p)*ia(0,ri(p)-20)*bi((ri(p)-20)/20);for(let y of o.values())for(let g of y)g.material===n&&(g.position.x=x)}}var{min:ml,max:w_,abs:sd,sin:$u,cos:T_,hypot:A_,random:Zn}=Math;function E_(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),d=l-u,p=c-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let x=u&255,y=u+1&255,g=(f&255)*256,h=(f+1&255)*256;return(s[g+x]*(1-d)+s[g+y]*d)*(1-p)+(s[h+x]*(1-d)+s[h+y]*d)*p}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,d=0,p=.77,x=2*u+o(u*3,f*3)*.62,y=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){d+=p*(o(x+23,y+16)-.5),p*=.57;let w=x;x=x*1.61-y*1.23,y=w*1.23+y*1.61}let g=u*u+f*f,h=w_(0,1-g);t[l*256+c]=Fe((h+d*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Fe(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Fe(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new zn(e,256,256);return a.magFilter=Yt,a.minFilter=Mn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function v1(i,e,t){let n=t?9e3:1900,r=t?new Qe:new mi,s=t?tt:fn,o=new s(new Float32Array(n*4),4).setUsage(Pt),a=new s(new Float32Array(n*4),4).setUsage(Pt),l=new s(new Float32Array(n*4),4).setUsage(Pt);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new tt(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new Ze([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new Mt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new pr(r,c):new et(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,d=0;return{add(p,x,y,g,h,b,w,m,v,_,A){let T=f++%n;o.setXYZW(T,p,x,-y,e.clock.value-A),a.setXYZW(T,g,h,b,w),l.setXYZW(T,t?Zn()**.68:Zn(),m,v,_),d++},update(){if(!d)return;let p=ml(n,f);t?r.setDrawRange(0,p):r.instanceCount=p;for(let x of[o,a,l])x.needsUpdate=!0;d=0},clear(){f=d=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function C_(i,e){let n=new Qe,r=new Uint16Array(2200*6),s=new tt(new Float32Array(2200*12),3).setUsage(Pt),o=new tt(new Float32Array(2200*16),4).setUsage(Pt);for(let d=0;d<2200;d++){let p=d*4;r.set([p,p+1,p+2,p+2,p+1,p+3],d*6)}n.setIndex(new tt(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new Mt({transparent:!0,uniforms:e,depthWrite:!1,side:gt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new et(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(d,p,x,y){let g=p.x+x*.302*p.cy,h=p.s-x*.302*p.sy;s.setXYZ(d,g,Pe(g,h)+.023,-h),o.setXYZW(d,x,p.travel,e.clock.value,y)}return{add(d,p,x){let y=c++%2200*4;f(y,d,-1,x),f(y+1,d,1,x),f(y+2,p,-1,x),f(y+3,p,1,x),u=!0},update(){u&&(n.setDrawRange(0,ml(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function y1(i){let e={cloud:{value:E_()},clock:{value:0},px:{value:720},pace:{value:new X},sun:{value:new X(42,29,-33).normalize()}},t=v1(i,e,!1),n=v1(i,e,!0),r=C_(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,d,p,x,y=f.i===0){if(d<=0)return;let g=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=$u(f.yaw),b=T_(f.yaw),w=f.model===1||f.model===3?1.37:1.327;y&&e.pace.value.set(f.vx,f.vy,-f.v*b);let m=Fe((sd(f.x-vt(f.s))-qt(f.s)+2)/4,0,1),v=Fe((f.vx-f.v*h)/6,-1,1),_=Fe(sd(v)+sd(f.steer)*.42,0,1.35),T=Fe(f.v/46,0,1.19)*(.86+m*.64+f.boost*.33+_*.44)*(1-Si(f.s)*.66);for(let S=0;S<4;S++){let M=x?.[S],I=f.i*4+S,D=M?.d??(S<2?-1:1),E=M?.z??(S%2?w:-w),R=E>0,B=M?.contact,z=B?.x??f.x+D*.93*b-E*h,J=B?.s??f.s-E*b-D*.93*h,j=B?.y??Pe(z,J),ye=B?.load??1;if((B?B.gap>.052||ye<=0:f.y-E*$u(f.pitch)+D*.93*$u(f.roll)-j>.237)||f.v<1.6&&!g){s[I]=null;continue}let pe=s[I],re=pe?A_(J-pe.s,z-pe.x):0;(re>9||pe&&J<pe.s)&&(pe=null);let Q=pe?pe.travel+re:0,_e=(g||!pe&&(f.land>.135||ye>1.48))&&e.clock.value-(a[I]??-1)>.16;_e&&(a[I]=e.clock.value);let ce=s[I]={x:z,s:J,sy:h,cy:b,travel:Q,y:j},Z=Fe(.42+.58*ye+.21*D*v,.33,1.38);pe&&re>.002&&r.add(pe,ce,(R?.84:.34)*(.78+m*.29+_*.21)*Z);let V=(pe?re:ml(f.v*d,.6))*Z,se=ml(1.65,(R?1:.56)*T*Z),ge=Math.floor(Zn()+V*(y?7.6:p?2.9:1.17)*(R?1:.42)+(_e?y?18:p?9:4:0)),oe=p?Math.floor(Zn()+V*(y?68:7)*(R?1:.24)*(1+_*.33)+(_e?y?138:39:0)):0;for(let Re=0;Re<ge+oe;Re++){let Me=Re>=ge,P=Me||Zn()<(y?.71:R?.52:.37),ue=pe&&!_e?Zn():0,xe=(Zn()-.5)*.36,Ee=z+(pe?(pe.x-z)*ue:0)+xe*b,ve=J+(pe?(pe.s-J)*ue:0)-xe*h,De=j+(pe?(pe.y-j)*ue:0),Ie=Zn(),Ce=(_e?1.85:.5+se)*(.32+.68*Ie),We=P?(.17+.38*Ie)*f.v:0,Ye=(D*(R?3.2:3.85)+(Zn()-.5)*4.2+v*2.9)*Ce,k=(R?Zn()*6:Zn()*4-6)*Ce-We,L=Ye*b-k*h,ne=Ye*h+k*b,q=(Me?5.14:P?4.2:3.25)*Ce+We*$u(f.pitch),te=Me?.23+.39*Ie:P?.29+.31*Ie:1.28+Zn()*.84,C=Me?.007+.025*Zn()**3:(P?.62:1.27)*(.64+Zn()*.66)*(_e?1.38:1),W=Me?.91:(P?.81:y?.263:.323)*ml(1.2,se+.14)*(p?1:1.18);(Me?n:t).add(Ee,De+.095,ve,L,q,ne,te,C,W,+P,(_e?0:ue-1)*d)}}}return{emit:u,clear:c,update(f,d){l||(l=i.children.find(p=>p.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=d,t.update(),n.update(),r.update()}}}var{PI:od,sin:Kr,cos:gl,abs:ra,random:R_,max:ir,min:Us}=Math,_1=X;function I_(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new dn(t);return n.colorSpace=yt,n}function P_(i){let e=new gs().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new dn(s);c.mapping=wo,c.colorSpace=yt,i.environmentIntensity=.24,i.environment=c});e.colorSpace=yt,e.wrapS=Wi;let t=new Mt({side:bn,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new et(new tn(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function D_(i){let e=new ps(1,1,Ji),t=new hi(1,1,{depthTexture:e,samples:0,colorSpace:yt}),n=new go,r=new vs(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new Ne},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Mt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new et(new kt(2,2),o)),(a,l,c,u)=>{let{width:f,height:d}=i.domElement,p=f*d>36e5?0:Us(2,i.capabilities?.maxSamples||0);t.samples!==p&&(t.dispose(),t.samples=p),t.setSize(f,d),s.px.value.set(1/f,1/d),s.focal.value=.5*d*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function b1(i,e,t=null){let n=new go,r=new _n(63,1,.14,1500),s=P_(n),o=x1(n),a=f1(n),l=y1(n),c=c1(n);n.fog=new Ua(16766629,.00345);let u=new Xa(16771271,3.2);n.add(u,u.target,new Wa(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=qa,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let f=I_(64,E=>{let R=E.createRadialGradient(32,32,1,32,32,32);R.addColorStop(0,"#fff"),R.addColorStop(.55,"#ffffffb0"),R.addColorStop(1,"#ffffff00"),E.fillStyle=R,E.fillRect(0,0,64,64)}),d=new hn(new kt(1,1).rotateX(-od/2),new bt({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),p=new Et;d.frustumCulled=!1,d.instanceMatrix.setUsage(Pt),d.renderOrder=-1,n.add(d);let x=D_(e),y=l1(n),g=[],h=0,b=0,w=0,m=0,v=1,_=!1,A=0,T;function S(E,R=0,B=!1){v=1,m=0,A=0,B!==_&&(_=B,u.shadow.mapSize.setScalar(Us(e.capabilities.maxTextureSize,B?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null),T?.detach();for(let z of g)n.remove(z.group,z.shade),z.shade.geometry.dispose(),z.shade.material.dispose(),z.dispose?.();y.reset(),l.clear(),w=b=h=0,g=E.list.map(z=>{let J=j0(z.model,z.i===R,z.i===R?z.shockColor:null,E.series||0,!!t&&z.i===R);return J.shade=new et(new kt(3.8,5.85,5,8).rotateX(-od/2),new bt({color:4661526,map:f,depthWrite:!1,transparent:!0})),n.add(J.group,J.shade),J}),E.service&&(T??=p1(),T.attach(g[R].group))}let M=new _1,I=new _1;function D(E,R,B,z,J=null){let j=innerWidth,ye=innerHeight,$=Us(3840/j,2160/ye,(e.capabilities.maxTextureSize||4096)/ir(j,ye)),pe=_||J?.capture?$:Us(ir(1,devicePixelRatio),$)*v;(e.domElement.width!==Math.floor(j*pe)||e.domElement.height!==Math.floor(ye*pe))&&e.setDrawingBufferSize(j,ye,pe),o(R.s,R.x),t||a(E,R,B),c(E,R,B);let re=R.y,Q=R.s,_e=R.x;u.position.set(_e+42,re+29,-Q-33),u.target.position.set(_e,re,-Q),E.service&&T.update(E.service,R),y.step(E,R,g,B),d.count=0;for(let oe of E.list){let Re=g[oe.i];if(Re.group.visible=Re.shade.visible=!oe.out&&ra(oe.s-Q)<290&&ra(oe.x-_e)<290&&(!oe.done||oe===R),oe.reboot||oe.out){Re.group.visible=Re.shade.visible=!1,y.tumble(oe,Re,B);continue}if(!Re.group.visible)continue;Re.update(oe,B,E.t);let Me=Pe(oe.x,oe.s),P=Re.shade.geometry.attributes.position,ue=Kr(oe.yaw),xe=gl(oe.yaw);for(let Ee=0;Ee<P.count;Ee++){let ve=P.getX(Ee),De=P.getZ(Ee);P.setY(Ee,Pe(oe.x+ve*xe-De*ue,oe.s-ve*ue-De*xe)-Me)}if(P.needsUpdate=!0,Re.shade.position.set(oe.x,Me+.048,-oe.s),Re.shade.rotation.y=-oe.yaw,Re.shade.material.opacity=.73/(1+ir(0,oe.y-Me)*2.5),ra(oe.s-Q)<50)for(let Ee of Re.tires){let ve=Ee.contact;if(!ve||ve.gap>.22)continue;let De=Math.sqrt(1-ve.gap/.22)*(.86+.14*Us(ve.load,1.6));p.position.set(ve.x,ve.y+.035,-ve.s);let Ie=Math.atan2(Pe(ve.x,ve.s+.38)-Pe(ve.x,ve.s-.38),.76),Ce=Math.atan2(Pe(ve.x+.27,ve.s)-Pe(ve.x-.27,ve.s),.54);p.rotation.set(Ie,-oe.yaw-(Ee.z<0?oe.steer*.37:0),Ce,"XZY"),p.scale.set(.69*De,1,.91*De),p.updateMatrix(),d.setMatrixAt(d.count++,p.matrix)}ra(oe.s-Q)<130&&ra(oe.x-_e)<130&&l.emit(oe,B,ra(oe.s-Q)<24,Re.tires,oe===R)}d.instanceMatrix.needsUpdate=!0,l.update(B,ye*pe*.89);let ce=1-Math.exp(-B*7);w+=(R.yaw*.78+Math.atan2(R.vx,Math.max(R.v,4))*.13-w)*ce;let Z=Fe((R.v-10)/55,0,1);h+=(R.boost-h)*ce;let V=z===1?13.1:z===4?7.35+.49*Z+.4*h:10.36+.48*Z+.29*h,se=z===1?6.07:z===4?2.83+.25*Z:3.98+.32*Z,ge=.091*y.shake+.049*R.hit+.034*R.land;if(J){let oe=J.angle-R.yaw,Re=J.dist*Math.cos(J.elev),Me=_e+Re*Kr(oe),P=Q-Re*gl(oe);r.position.set(Me,ir(re+1.05+J.dist*Kr(J.elev),Pe(Me,P)+.22),-P),M.set(_e,re+1.03,-Q)}else if(z===2)r.position.set(_e+8.93,re+1.33,-Q+3.2+2.8*Kr(E.t*1.12)),r.position.y=ir(r.position.y,Pe(r.position.x,-r.position.z)+.32),M.set(_e,re+1.03,-Q+.55);else if(z===3){let oe=Fe(E.t/5.8,0,1),Re=12+Kr(od*oe)*4;r.position.set(_e-Re,ir(Pe(_e-Re,Q+18-35*oe)+1.5,re+1.45),-Q-18+35*oe),M.set(_e,re+1.02,-Q-.47)}else{let oe=_e-V*Kr(w),Re=Q-V*gl(w),Me=ir(re+se+.16*h,Pe(oe,Re)+1.34);for(let ue=2;ue<6;ue++){let xe=ue/6,Ee=Pe(_e+xe*(oe-_e),Q+xe*(Re-Q));Me=ir(Me,re+1+(Ee+.48-re-1)/xe)}r.position.set(oe,Me,-Re);let P=Pe(_e+Kr(w)*14,Q+14*gl(w))-Pe(_e,Q);b+=(Fe(P*.52,-1.12,1.07)-b)*ce,M.set(_e+Kr(w)*11,re+1.28+b-ir(0,Me-re-se-.16*h)*11/V,-Q-11*gl(w))}J||y.follow(R,r,M),J||(r.position.y+=ge*(R_()-.5)*4),r.fov=J?34:z===3?23:z===2?40:(z===1?64:z===4?54:58)+Z*8.5+h*5.5,!J&&z===0&&E.service?.active&&!R.out&&!R.done&&!R.reboot&&T.view(r,M,j/ye,E.service.elapsed),t&&(r.aspect=j/ye,t.view(r,M,g[0].group,B)),r.aspect=j/ye,r.updateProjectionMatrix(),r.lookAt(M),!J&&!t&&r.rotateZ(-R.steer*.022),s.position.copy(r.position),y.update(B,r),J||v>.72?x(n,r,J||z===2||z===3?0:Z*Z*.009+h*.024,E.t):e.render(n,r),!_&&!J&&B>.001&&(m=m*.95+Us(.08,B)*.05,A++,A>42&&m>.031&&v>.53&&(v=ir(.53,v*.84),A=0,m=.019),A>220&&m<.018&&v<1&&(v=Us(1,v/.84),A=0,m=.021))}return{quality:!0,reset:S,replay(){w=b=h=0,y.reset(),l.clear()},draw:D,project(E){return I.set(E.x,E.y+3,-E.s).project(r),I.z<1&&I.z>0?[(I.x+1)*innerWidth/2,(1-I.y)*innerHeight/2]:null}}}function M1(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=yn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),d=Math.sin(e.pitch);function p(b,w){b-=e.x,w-=e.z;let m=u*b+c*w,v=c*b-u*w+.065,_=.51+e.bob,A=v*f+_*d;return[o*.5*A+l*m,a*.5*A+l*(_*f-v*d),0,A]}let x=p(-1.215,-2.16),y=(b,w)=>p(b-1.215,w-2.16).map((m,v)=>m-x[v]),g=[...y(.0025,0),...y(0,.0025),0,0,1,0,...x];t.style.transform="matrix3d("+g.join(",")+")",e.marks=yn.map(([b,w],m)=>{r[m].className=e.fix[m]===3?"fixed":m===e.target?"hot":"";let[v,_,,A]=p(b,w);return[100*v/A/o,100*_/A/a,A<.01?2:.5]});let h=Math.round(e.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{abs:Fs,cos:ad,sin:Qt,min:zi,max:Jn,PI:Ar,random:Mi,floor:Tn}=Math,He="#10171d",jt="#37404a",wt="#a6b0ac",si="#fff4d4",$r="#ff4917",S1=ss.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ki=i=>{let e=Qt(i*834.127)*6173.54;return e-Tn(e)},w1=["07","21","46","13","88"];function T1(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=C=>"#"+(C.shockColor??Vs[bl[n][C.model]]).toString(16).padStart(6,"0");function o(C,W){let F=W?1.06:1.23;l.drawImage(t,480*(n-1),280*(C.model+(W?5:0)),480,280,-2.4*F,-2.65*F,4.8*F,2.8*F)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let c,u,f,d,p,x,y,g=0,h=!1,b,w,m,v=(C,W,F,Y,U)=>{l.fillStyle=C,l.fillRect(W,F,Y,U)};function _(C,...W){l.beginPath(),l.moveTo(W[0],W[1]);for(let F=2;F<W.length;F+=2)l.lineTo(W[F],W[F+1]);l.closePath(),l.fillStyle=C,l.fill()}function A(C,W,...F){l.beginPath(),l.moveTo(F[0],F[1]);for(let Y=2;Y<F.length;Y+=2)l.lineTo(F[Y],F[Y+1]);l.lineWidth=W,l.strokeStyle=C,l.stroke()}function T(C,W,F,Y,U=Y){l.fillStyle=C,l.beginPath(),l.ellipse(W,F,Y,U,0,0,2*Ar),l.fill()}function S(C,W,F,Y,U){l.save(),l.translate(W,F),l.scale(Y/64,Y/64),l.fillStyle=U,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(C,0,0),l.restore()}function M(C,W,...F){let Y=l.createLinearGradient(0,C,0,W);return F.forEach((U,O)=>Y.addColorStop(O/(F.length-1),U)),Y}function I(){let C=document.createElement("canvas");C.width=C.height=96;let W=C.getContext("2d");for(let F=0;F<44;F++){let Y=27+Mi()*42,U=27+Mi()*42,O=6+Mi()*21,G=W.createRadialGradient(Y,U,0,Y,U,O);G.addColorStop(0,"#ffedc048"),G.addColorStop(.6,"#ffcf8a20"),G.addColorStop(1,"#ee994400"),W.fillStyle=G,W.fillRect(Y-O,U-O,O*2,O*2)}return C}let D=I(),E=new Image;E.src="sky.webp";let R=new Image,B;R.onload=()=>{let C=document.createElement("canvas");C.width=C.height=512;let W=C.getContext("2d");W.drawImage(R,0,0,512,512);let F=W.getImageData(0,0,512,512);for(let Y=0;Y<F.data.length;Y+=4){let U=127+(F.data[Y+1]-174)*2;F.data[Y]=F.data[Y+1]=F.data[Y+2]=U}W.putImageData(F,0,0),B=l.createPattern(C,"repeat")},R.src="sand.webp";function z(){if(v(M(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,u),E.naturalWidth){let C=Jn(c*1.62,u*2.9),W=C*E.naturalHeight/E.naturalWidth,F=h?.1+.04*Qt(b.s*.007):Fe(.08+g*.32,-.46,.46);l.drawImage(E,(c-C)*(.5+F),y-.844*W,C,W)}for(let C=0;C<3;C++){l.beginPath(),l.moveTo(0,u);for(let W=0;W<c+32;W+=32){let F=W/u+g*.83+(h?b.s*.007:b.x*.003);l.lineTo(W,y+u*(.024*C+.023+.023*Qt(F*6+C*5)+.013*Qt(F*17+1.3*C)))}l.lineTo(c,u),l.fillStyle=["#da985e","#c18149","#e6a35c"][C],l.fill()}v(M(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,c,.23*u)}function J(C,W,F){if(h)return[c*.51+(F-b.s)*w,m+(b.y-W)*w,w];let Y=F-p;if(Y<=.28)return null;let U=f/Y;return[c*.5+(C-d)*U-f*g,y+(x-W)*U,U]}function j(C){return!b||C.s<b.s-2||C.s>b.s+240?null:J(C.x,C.y+2.91,C.s)?.slice(0,2)||null}function ye(C){let W=vt(C),F=qt(C);for(let Y of[-1,1]){let U=W+Y*F,[O,G,K]=J(U,Pe(U,C),C);O<-K||O>c+K||(v(He,O-.072*K,G-1.8*K,.144*K,1.8*K),v(si,O-.085*K,G-1.56*K,.17*K,.38*K),v($r,O-.085*K,G-1.84*K,.17*K,.31*K),C%48===0&&(v(He,O-.04*K,G-4.9*K,.08*K,3.46*K),_($r,O,G-4.9*K,O+Y*K,G-4.75*K,O+Y*K,G-2.5*K,O,G-2.72*K),_(si,O,G-4.26*K,O+Y*K,G-4.11*K,O+Y*K,G-3.46*K,O,G-3.61*K)))}}function $(C){let W=vt(C),F=qt(C)+1,[Y,U,O]=J(W,Pe(W,C),C);l.save(),l.translate(Y,U),l.scale(O,O),v(He,-F-.48,-9.8,F*2+.96,2.19),v($r,-F-.48,-7.76,F*2+.96,.18);for(let G of[-1,1]){v(He,G*F-.48,-9.8,.96,11);for(let K=0;K<5;K++)v($r,G*F-.48,-7+K*1.54,.96,.66);for(let K=0;K<7;K++)for(let me=0;me<4;me++)(K+me)%2&&v(si,G*(F-.5*K)-.25,-9.8+me*.51,.51,.51)}S(C===46?"DUST  RIOT":C===vn?"FINISH":C/1e3+" KM",0,-8.12,1.71,si),l.restore()}let pe=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],re=!1;function Q(C){let W=vt(C),F=qt(C),Y=[],U=Fs(b.x-W);for(let O of pe){let G=Fs(O)<=16?O*F/16:O+Math.sign(O)*(F-16),K=W+(Fs(O)===450?Math.sign(O)*Jn(450,U+460):G);Y.push(J(K,Pe(K,C),C))}if(re){let O=Y[22],G=Y[0],K=[];for(let me of[-1,1]){let ee=[Y[11+me*5]];for(let he=14;he<=246;he+=8){let H=W+me*he;ee.push(J(H,Pe(H,C),C))}ee.push(me<0?G:O),K.push(ee)}Y.bands=K}return Y}function _e(C,W,F,Y,U,O){let[G,K,me]=C[F],[ee,he,H]=W[F];_(O,G+me*Y,K,G+me*(Y+U),K,ee+H*(Y+U),he+.65,ee+H*Y,he+.65)}function ce(C,W,F){let Y=Si(C),U=vt(C),O=Pe(U,C+1)-Pe(U,C),G=Fe((C-b.s)/270,0,.79);for(let K of W.bands?[-1,0,1]:[-1]){let me=K<0?W:W.bands[K],ee=K<0?F:F.bands[K];for(let he=K<0&&W.bands?6:0;he<(K<0&&W.bands?16:me.length-1);he++){let[H,fe]=me[he],[ie,Ae]=me[he+1],[we,de]=ee[he],[Le,ze]=ee[he+1];if(Jn(H,ie,we,Le)<0||zi(H,ie,we,Le)>c||zi(fe,Ae,de,ze)>u)continue;let ft=K<0&&he>=6&&he<16,ht=ie===H?0:(Ae-fe)/(ie-H),Ct=Fe(O*-.54+ht*.31+(ft?-.135:.003)+.032*Qt(he*.83+C*.034)+.03*ki(C),-.3,.17),zt="rgb("+Tn(236+Ct*121+Y*3)+","+Tn(166+Ct*144+Y*51+G*24)+","+Tn(93+Ct*106+Y*84+G*40)+")";_(zt,H-.75,fe-.35,ie+.75,Ae-.35,Le+.75,ze+1,we-.75,de+1)}}if(B&&C-b.s<28&&W[11][1]<u&&F[11][1]>0){let K=(W[11][2]+F[11][2])*.5,me=Jn(.2,F[11][1]-W[11][1]);l.save(),l.beginPath();for(let[ie,Ae]of W)l.lineTo(ie,Ae);for(let ie=F.length-1;ie>=0;ie--)l.lineTo(F[ie][0],F[ie][1]);l.clip(),l.globalCompositeOperation="overlay",l.globalAlpha=.52*(1-Fe((C-b.s)/28,0,1));let ee=c*.5-f*g-d%7*K,he=F[11][1]+C%7*me,H=K*7/512,fe=me*7/512;l.translate(ee,he),l.scale(H,fe),v(B,-ee/H,-he/fe,c/H,u/fe),l.restore()}if(C-b.s<95){for(let K of[8,11,14])for(let me of[-1,1]){let ee=1.02*me+Qt(C*.023+K*.61)*.54;_e(W,F,K,ee,.42,"#64371f37"),_e(W,F,K,ee+.42,.081,"#ffe4a33f")}for(let K=0;K<(C-b.s<25?18:2);K++){let me=7+Tn(ki(C*3+K)*9),[ee,he,H]=W[me],fe=ki(C+11*K)*3-.6;v(K%2?"#793c2833":"#ffe1a659",ee+fe*H,he,.11*H+.1,.022*H+.35)}}if(C%5===0){let K=ki(C+3)>.5?1:-1,me=U+K*(qt(C)+1+ki(C+2)*18),[ee,he,H]=J(me,Pe(me,C),C),fe=H*(.22+ki(C)*1.25);ee>-fe&&ee<c+fe&&(T("#9f542a8c",ee-fe*.5,he,fe*1.29,fe*.18),_("#794736",ee-fe,he,ee-.5*fe,he-fe*.71,ee+fe*.4,he-fe*.82,ee+fe,he-.11*fe,ee+.47*fe,he+fe*.09),_("#c77d4f",ee-.5*fe,he-fe*.71,ee+.41*fe,he-fe*.83,ee+fe,he-.1*fe,ee-.03*fe,he-.29*fe))}C%16===0&&ye(C),(C===46||C>0&&C<=vn&&C%1e3===0)&&$(C)}let Z=[],V=[],se=0;function ge(C){for(let W of C.list){let F=Z[W.i]??={};W.round>0&&F.round!==W.round&&(F.fired=C.t),F.round=W.round,F.age=W.round&&!W.reboot&&!W.out?Jn(0,C.t-F.fired):1/0}}function oe(C,W,F,Y){if(!e||W<8)return;let U=sr(C.model),O=U==="rocket",G=U==="twin",K=Z[C.i].age,me=la(C),ee=C.ammo?me===3?"#ffe955":me===2?"#ff9222":"#a2edff":$r,he=!O&&K<.068?J(C.x+C.dx,C.y+1.91+C.dy,C.s+C.beam):null;for(let H of G&&!h?[-1,1]:[0]){let fe=!H||H===(C.round%2?1:-1),ie=fe?Jn(0,1-K/.103):0,Ae=h?1.04:F*.76+H*.99,we=h?[-1.68,-1.56,-1.47,-1.48][n]:Y+(G?.1:0);if(l.save(),l.translate(Ae,we),h){if(A(He,.09,-.19,.32,.03,-.06,.49,.22),A(wt,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-ie*.12,0),O){v(He,-.21,-.227,1.4,.455),v(M(-.21,.2,wt,jt,He),-.18,-.21,1.42,.42);for(let de of[-.19,.16,.83,1.16])v(He,de,-.25,.11,.5);for(let de=0;de<3;de++)A("#ff9c22",.05,.39+de*.14,.081,.5+de*.14,-.081);v(wt,1.2,-.24,.09,.48)}else{let de=G?.12:.19;v(He,-.22,-de,.71,de*2),v(wt,-.19,-de,.67,.036),v(He,.46,-de*.42,.94,de*.84),v(wt,.59,-de*.36,.8,.025);for(let Le=0;Le<5;Le++)v(jt,.52+.086*Le,-de*.65,.05,de*1.3);v(jt,1.29,-de*.6,.19,de*1.2);for(let Le=0;Le<4;Le++)v("#c7934e",-.15+Le*.069,-de*.6,.042,de)}v(ee,.19,-.054,.057,.07),l.translate(O?1.31:1.49,0)}else{let de=G?-.57*H:0;for(let Le of[-1,1])A(He,.074,Le*.063,0,de+Le*.086,.68),A(wt,.021,Le*.063,0,de+Le*.086,.68);if(l.translate(0,ie*.082),O){v(He,-.32,-.28,.64,.42),T(He,0,-.31,.24,.2),T(wt,0,-.31,.203,.17),T(He,0,-.31,.165,.136),T(jt,0,-.11,.35,.31),T(wt,0,-.11,.29,.265),T(He,0,-.11,.26,.233),T("#452621",0,-.11,.21,.179);for(let Le=0;Le<8;Le++)T("#f6bd60",ad(Le*Ar/4)*.309,-.11+Qt(Le*Ar/4)*.273,.02);v(ee,-.1,.071,.2,.039)}else{let Le=G?.124:.22;if(v(He,-.084,-.38,.168,.39),v(jt,-.11,-.43,.22,.118),v(wt,-.108,-.43,.216,.025),v(He,-Le,-.24,2*Le,.41),v(jt,-Le+.02,-.215,2*Le-.04,.33),v(wt,-Le+.03,-.195,2*Le-.06,.03),v(ee,-Le*.54,-.098,Le*1.08,.046),!G)for(let ze=0;ze<4;ze++)v("#ddb45d",Le+.01,-.15+ze*.065,.101,.046)}l.translate(0,O?-.51:-.435)}if(fe&&K<.068){if(he){let Le=l.getTransform(),ze=a.width/c;l.save(),l.setTransform(ze,0,0,ze,0,0),A("#ff7829c2",G?3:5,Le.e/ze,Le.f/ze,he[0],he[1]),A("#fff9be",G?1:2,Le.e/ze,Le.f/ze,he[0],he[1]),l.restore()}let de=(O?.44:G?.19:.28)*(.66+ie*.42);T("#ff862886",0,0,de*1.32),T("#ffe05a",0,0,de*.75),T(si,0,0,de*.46)}if(!O&&fe&&K<.28){let de=K,Le=H||1;l.translate(Le*(.22+3*de)*(h?-1:1),.4-3*de+9*de*de),l.rotate(de*29),v("#f1b954",-.069,-.027,.138,.054),v(si,-.06,-.021,.1,.012)}l.restore()}}function Re(C,W){let F=ee=>J(C.rx+(C.ex-C.rx)*ee,C.ry+(C.ey-C.ry)*ee,C.rs+(C.es-C.rs)*ee),Y=F(W),U=F(Jn(0,W-.07));if(!Y||!U)return;let[O,G,K]=Y;if(O<-3*K||O>c+3*K||G<-3*K||G>u+3*K)return;l.save();for(let ee=10;ee>0;ee--){if(W<ee*.025)continue;let he=F(W-ee*.025);if(!he||he[2]>u*.32)continue;let H=he[2]*(.21+ee*.065);l.globalAlpha=(11-ee)*.066,l.drawImage(D,he[0]-H,he[1]-H,2*H,2*H)}l.globalAlpha=1,A("#ff622baf",Jn(2,K*.18),U[0],U[1],O,G),A("#fff496",Jn(1,K*.077),U[0],U[1],O,G),l.translate(O,G),l.rotate(Math.atan2(G-U[1],O-U[0]));let me=Jn(K,10);l.scale(me,me),_(He,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(wt,-.21,-.08,.33,.057),T("#ff782195",-.2,0,.25),T(si,-.2,0,.105),l.restore()}function Me(C,W){for(;se<C.spent.length;){let F=An[C.spent[se++]];V.push({x:F.x,s:F.s,y:Pe(F.x,F.s),t:0})}for(let F of C.list){let Y=Z[F.i]??={};if(F.round&&F.rocketT>=0&&F.exploded!==F.round){let U=(C.t-F.rocketT)/.32;U>=0&&U<=1&&Re(F,U)}if(F.exploded&&F.exploded!==Y.exploded&&V.push({x:F.ex,y:F.ey,s:F.es,t:0}),Y.exploded=F.exploded,F.wreck&&Y.wreck!==F.wreck&&V.push({x:F.x,s:F.s,y:F.y,t:0,driver:!0}),F.det&&Y.det!==F.det&&V.push({x:F.tx,s:F.ts,y:F.ty,t:0}),F.use&&Y.use!==F.use&&F.used!==1&&V.push({x:F.ox,s:F.os,y:F.oy,t:0,kind:F.used}),F.used===1&&C.t-F.useT<.8){let U=Fe((C.t-F.useT)/.8,0,1),O=J(F.ox+U*(F.tx-F.ox),F.oy+U*(F.ty-F.oy)+20*U*(1-U),F.os+U*(F.ts-F.os));O&&(T(He,O[0],O[1],O[2]*.24),T("#ff7821",O[0],O[1],O[2]*.17))}Y.wreck=F.wreck,Y.det=F.det,Y.use=F.use}for(let F=V.length-1;F>=0;F--){let Y=V[F],U=Y.t+=W,O=Y.kind===3?4:Y.kind===2?.65:2.2;if(U>O){V.splice(F,1);continue}let G=J(Y.x,Y.y,Y.s);if(!G)continue;let[K,me,ee]=G;if(!(K<-6*ee||K>c+6*ee||ee>u*.5)){if(l.save(),l.translate(K,me),l.scale(ee,ee),l.globalAlpha=Fe((O-U)*1.7,0,1),Y.kind===2)l.beginPath(),l.ellipse(0,0,22*U,4*U,0,0,Ar*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let he=0;he<16;he++){let H=(1+ki(23*he))*zi(1,.2+4*U),fe=ad(he*2.4)*H*1.2,ie=-H*(1+.6*Qt(he))-U*2,Ae=l.createRadialGradient(fe,ie,0,fe,ie,H*1.8);!Y.kind&&U<.5+.18*ki(he)?(Ae.addColorStop(0,"#fffadc"),Ae.addColorStop(.38,"#ffb911"),Ae.addColorStop(.72,"#fc4300bd")):(Ae.addColorStop(0,"#26242bd9"),Ae.addColorStop(.51,"#504b49b3")),Ae.addColorStop(1,"#52453700"),T(Ae,fe,ie,H*1.8)}if(Y.driver){l.translate(6*U,-1.3-Jn(0,U*(10-6*U))),l.rotate(U*6),A(He,.36,0,-.3,0,.37),T(wt,0,-.57,.22);for(let he of[-1,1])A(He,.145,0,-.21,he*.52,-.36,he*.73,.06),A(jt,.18,0,.27,he*.32,.61,he*.46,1.02)}}l.restore()}}}let P=[[0,-1.77],[-.48,-1.44],[0,-1.27],[.48,-1.44]],ue=C=>C<=0?0:C>=1?1:C*C*(3-2*C);function xe({elapsed:C,travel:W,panel:F,hit:Y}){let[U,O]=P[F],[G,K]=P[F+1],me=ue(W),ee=G-U,he=K-O,H=F?3:5,fe=W*H,ie=Qt(fe*2*Ar)*.024,Ae="#144dcc",we="#eff7ff";l.save(),l.translate(U+ee*me,O+he*me),l.lineJoin=l.lineCap="round",T("#07102488",0,0,.44,.105);for(let Ct of[-1,1])for(let zt of[-1,1]){let Fn=Ct*zt>0?.5:0,xn=Tn(fe-Fn),es=(fe-Fn-xn)/.43,sa=xn<=0?0:xn===H?1:ue((xn+Fn-.29)/H),yl=xn<0?0:xn>=H-1?1:ue((xn+Fn+.71)/H),Cr=sa+(yl-sa)*ue(es)-me,oa=xn>=0&&xn<H&&es<1?.085*Qt(Ar*es)**2:0,rr=zt*(.36+.061*Ct)+Cr*ee,ts=.096*Ct+Cr*he-oa,Rr=zt*.386+Cr*ee*.4,ns=-.21+Ct*.069-oa*.55+Y*.029,_l=[ie,-.136,Rr,ns,rr,ts];A(He,.085,..._l),A(Ct<0?jt:wt,.044,..._l),A(Ct<0?wt:we,.042,Rr,ns,Rr*.5+rr*.5,(ns+ts)*.5),T(jt,Rr,ns,.052),T(we,Rr,ns,.027),T(He,rr,ts,.068,.033),T(wt,rr,ts-.018,.053,.02)}let de=.048*Y+.008*Qt(C*12),Le=.268+.042*Qt(C*16),ze=C%1.4;A(He,.022,.117,-.2,Le,-.63+de);let ft=ze<.14||ze>.24&&ze<.35;ft&&T("#ff520063",Le,-.63+de,.094),T(ft?"#ff4d08":"#611d11",Le,-.63+de,.041),ft&&T("#fff6ad",Le,-.64+de,.022),l.save(),l.translate(ie,de),l.rotate(ie*3),v(He,-.142,-.27,.284,.208),v(Ae,-.116,-.246,.232,.153),S("42",0,-.112,.142,we);let ht=M(-.467,-.23,we,"#b9d3ec","#44546b");A(He,.25,-.114,-.341,.114,-.341),A(ht,.21,-.114,-.35,.114,-.35),A(Ae,.053,-.163,-.433,.163,-.433);for(let Ct of[-1,1]){let zt=Ct*.098,Fn=-.323;T(He,zt,Fn,.099),T("#56f1ff",zt,Fn,.066),T("#041023",zt,Fn,.042),T(we,zt-.022,Fn-.019,.017)}if(l.restore(),A(He,.077,.13,-.18,.26,-.13,.172,.082),A(we,.041,.13,-.18,.26,-.13,.172,.082),T(Ae,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*Y),l.rotate(.97-1.24*Y),A("#663712",.06,.05,0,-.307,0),A("#ecbe7e",.038,.05,0,-.307,0),A("#10121a",.175,-.307,-.05,-.307,.05),A("#363b48",.139,-.307,-.051,-.307,.051),T("#171822",-.307,-.091,.082,.041),T(Ae,0,0,.065),T(we,0,-.023,.039,.023),l.restore(),Y>.88){for(let Ct=0;Ct<7;Ct++){let zt=Ct*.94,Fn=.11+.11*ki(Ct+Tn(C*24));A(Ct%2?si:"#ff9c19",.025,-.5,0,-.5+Fn*ad(zt),Fn*Qt(zt))}T("#fff6c0",-.5,0,.066)}l.restore()}function Ee(C,W){let[F,Y,U]=J(C.x,C.y,C.s),O=S1[C.model],G=Pe(C.x,C.s),K=J(C.x,G,C.s);if(F<-4*U||F>c+4*U||Y<0||Y>u+4*U)return;l.save(),l.translate(...K.slice(0,2)),l.scale(U,U),l.globalAlpha=Fe(.71-(C.y-G)*.11,.1,.7),T("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(F,Y),l.scale(U,U);let me=Fe(C.roll,-.28,.28),ee=C.model===2?.21:C.model===1||C.model===3?-.12:0,he=Fe((C.vx/Jn(8,C.v)-g)*.58,-.33,.33),H=.27*C.land*Qt(C.land*14)+.025*Qt(C.s*1.9)-zi(.13,C.air*.7);for(let ie of[-1,1]){l.save(),l.translate(ie*1.24,-.53-me*ie),l.rotate(-me*.55),v(He,-.34,-.45,.68,.96),v(jt,-.24,-.47,.49,.95);for(let Ae=0;Ae<10;Ae++){let we=-.46+(C.s*.78+Ae*.1)%.98;_("#1a1a1e",-.35,we,0,we+.06,.35,we,.35,we+.064,0,we+.117,-.35,we+.064),A("#5f554a",.012,-.3,we,0,we+.06,.3,we)}v("#c8995d6b",.26,-.41,.035,.82),l.restore(),A(He,.083,ie*.35,-.45,ie*1.29,-.51-me*ie,ie*.67,-1.05),A(wt,.033,ie*.35,-.47,ie*1.29,-.53-me*ie),A(He,.118,ie*1.2,-.58-me*ie,ie*.76,-1.25+H);for(let Ae=0;Ae<7;Ae++){let we=Ae/7;A(Ae%3?s(C):wt,.044,ie*(1.14-.44*we),-.58-me*ie*(1-we)-we*(.65-H),ie*(1.25-.44*we),-.65-me*ie*(1-we)-we*(.65-H))}}if(l.translate(0,H),l.rotate(-me),n&&r){oe(C,U,he,n===1?-2.49:n===2?-2.02:C.model===0?-2.67:-2.31),o(C,!1),W?.active&&xe(W);for(let ie of[-1,1]){let Ae=ie*(n===1?.46:n===2?.164:.68);if(C.boost&&(_("#51e9ff",Ae-.09,-.81,Ae,.04+Qt(C.s)*.08,Ae+.09,-.81),_(si,Ae-.05,-.81,Ae,-.32,Ae+.05,-.81)),C.ram>1.34&&C.dir===ie){let we=ie*(1+2.6*Qt((1.8-C.ram)*6.82));v(jt,0,-.89,we,.16),v(O,we-.19,-1.1,.38,.62)}}l.restore();return}let fe=-1.88-ee;oe(C,U,he,fe-.07),v(He,-.88,-1.17,1.76,.74),_(O,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,he-.69,fe,he+.69,fe,.83,-1.27),_("#275063",he-.67,fe,he+.4,fe,-.78,-1.28);for(let ie of[-1,1])if(A(He,.1,.86*ie,-1.13,he+ie*.68,fe),A(He,.065,-.66*ie,-1.25,he+ie*.62,fe),A(wt,.019,.89*ie,-1.21,he+.71*ie,fe),v(He,ie*.83-.2,-1.15,.4,.22),v("#ff2312",ie*.83-.16,-1.11,.32,.105),v("#ffc477",ie*.83-.14,-1.1,.25,.026),T(wt,ie*.6,-.71,.133),T(He,ie*.6,-.71,.097),C.boost&&(_("#51e9ff",ie*.69,-.7,ie*.6,-.12+Qt(C.s)*.08,ie*.49,-.7),_(si,ie*.65,-.7,ie*.6,-.32,ie*.55,-.7)),C.ram>1.34&&C.dir===ie){let Ae=ie*(1+2.6*Qt((1.8-C.ram)*6.82));v(jt,0,-.89,Ae,.16),v(O,Ae-.19,-1.1,.38,.62)}v(He,-.54,-1.23,1.08,.39);for(let ie=-4;ie<=4;ie++)v(wt,ie*.107-.014,-1.17,.029,.27);if(v(jt,-.84,-.61,1.68,.102),v(wt,-.84,-.62,1.68,.028),v(He,he-.82,fe-.12,1.64,.17),v(O,he-.8,fe-.099,1.6,.084),[1,3,4].includes(C.model)){for(let ie of[-1,1])v(ie===1?jt:He,ie*.72,-1.64,.084,.33);v(He,-1.18,-1.76,2.36,.17),v(O,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),S(w1[C.model],0,-1.33,.33,si),A(wt,.018,-.86,-1.37,-.22,-1.37),A("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let ie of[-1,1]){A(He,.032,ie*.49,-.48,ie*.79,-.78,ie*1.11,-.78),A(wt,.025,ie*.53,-.48,ie*.83,-.78),v("#e13a09",ie*.84-.15,-1.04,.29,.032),v(jt,he+ie*.72-.06,fe-.17,.12,.088);for(let Ae=0;Ae<4;Ae++)T(wt,ie*(.31+.08*Ae),-.53,.017)}if(A(He,.022,.82,-1.29,.97,-2.72),_($r,.97,-2.72,1.51+Qt(C.s*.54)*.07,-2.49,.94,-2.38),C.model===0||C.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let ie=M(-.5,.46,"#4f4842","#18181c","#352f2b");T(ie,0,0,.49);for(let Ae=0;Ae<24;Ae++)l.rotate(Ar/12),v(Ae%2?"#242429":"#393736",-.047,-.507,.093,.075);T(jt,0,0,.31),T(He,0,0,.253);for(let Ae=0;Ae<8;Ae++)l.rotate(Ar/4),A(wt,.023,0,0,0,.227);T("#676157",0,0,.112),T(He,0,0,.059);for(let Ae of[-1,1])A("#a0804e",.04,-.42,Ae*.41,.42,-Ae*.41);l.restore()}C.hit>.29&&(l.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),W?.active&&(l.globalAlpha=1,xe(W)),l.restore()}function ve(C){let[W,F,Y]=J(C.x,C.y,C.s),U=S1[C.model];l.save(),l.translate(W,F),l.scale(Y,Y),l.rotate(-C.pitch);let O=.42*C.land*Qt(C.land*14);for(let G of[-1,1]){let K=1.45*G;A(He,.12,K,-.58,G*.62,-1.29+O);for(let me=0;me<7;me++)A(me%3?s(C):wt,.06,K-G*(me*.11),-.66-me*(.1-O/7),K-G*(me*.11+.11),-.51-me*(.1-O/7))}l.save(),l.translate(0,O),n&&r?o(C,!0):(_(He,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),A(He,.07,-.59,-1.96,.24,-1.34),_(U,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_(He,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),A(wt,.06,-.91,-.69,.83,-.69),v(U,-.86,-2.09,1.38,.092),v(si,1.93,-1.2,.209,.122),v($r,-1.91,-1.28,.14,.12),A(He,.026,-1.41,-1.14,-1.55,-2.93),_($r,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),S(w1[C.model],-.21,-.94,.41,si)),oe(C,Y,0,0),l.restore();for(let G of[-1,1]){l.save(),l.translate(G*1.45,-.56+zi(.1,C.air)),l.rotate(C.s*1.7),T(He,0,0,.58),T(jt,0,0,.47),T(He,0,0,.41),T(U,0,0,.32),T(He,0,0,.27);for(let K=0;K<18;K++)l.rotate(Ar/9),v("#363338",-.079,-.61,.164,.08),K%2===0&&A(wt,.028,0,0,0,.26);T(U,0,0,.088),l.restore()}l.restore()}let De=[],Ie=[];function Ce(C,W){let F=C.land>.19&&C.land>(Ie[C.i]||0)+.035;if(Ie[C.i]=C.land,!W||C.v<2||C.air>.06)return;let Y=Fs(C.s-b.s)<16,U=(1-Si(C.s)*.52)*(.23+C.v/43+Fs(C.steer)*.6),O=F?Y?95:13:Tn(Mi()+W*(Y?122:25)*U);for(let G=0;G<O;G++){let K=Mi()>.5?1:-1,me=Y&&Mi()<.69,ee=(F?8.8:4.2*U)*Mi(),he=C.x+K*1.23,H=C.s-1.38+Mi()*.39;De.push({x:he,s:H,y:Pe(he,H)+.15,vx:C.vx*.37+K*(1+ee),vy:ee*(me?1:.38),vs:h?C.v*(F?.54:.34)-Mi()*5:-Mi()*3,t:0,r:me?.014+Mi()*.045:.72+Mi()*.66,grit:me})}}function We(C){let W=[];for(let F of De){if(F.t+=C,F.t>1.24||F.s<b.s-36||F.grit&&F.y<Pe(F.x,F.s))continue;F.x+=F.vx*C,F.y+=F.vy*C,F.s+=F.vs*C,F.vy-=C*(F.grit?9.81:1.25);let Y=J(F.x,F.y,F.s);if(!Y||F.s>b.s+164)continue;W.push(F);let[U,O,G]=Y,K=G*(F.r+(F.grit?0:F.t*2.51));O-K>u||U+K<0||U-K>c||(F.grit?(l.globalAlpha=.8*(1-F.t/1.24),T("#8a441e",U,O,zi(2.2,K*.47),zi(1.5,K*.3))):(l.globalAlpha=(1-F.t/1.24)**2*(h?.57:.42),l.drawImage(D,U-K,O-K,2*K,2*K)))}De=W,l.globalAlpha=1}function Ye(C){let W=Jn(0,C.y-Pe(C.x,C.s));w=zi(c/10.6,u/(7.25+.8*W)),m=u*(.68-.36*Fe(W/8,0,1)),y=u*.49-W*w*.29,z();let F=c/w;for(let Y=Tn(C.s-F);Y<=C.s+F;Y++){let U=J(C.x,Pe(C.x,Y),Y),O=J(C.x,Pe(C.x,Y+1),Y+1),G=(U[1]-O[1])/w,K=Fe(G*1.9,-.75,.75);_("rgb("+Tn(232+22*K)+","+Tn(156+38*K)+","+Tn(75+31*K)+")",U[0]-.6,U[1],O[0]+.6,O[1],O[0]+.6,u,U[0]-.6,u),A("#ffdb8d",2,U[0],U[1],O[0],O[1]);for(let me=1;me<16;me++){let ee=ki(Y+me*2.16);v(me%2?"#893d272c":"#ffcd7888",U[0]+ee*w,U[1]+(O[1]-U[1])*ee+ki(Y*me*.06)*u*.44,w*.062,1.6)}}if(B){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let Y=w*8/512,U=C.s%8*w;l.translate(-U,m),l.scale(Y,Y*.43),v(B,U/Y,0,c/Y,(u-m)/(Y*.43)),l.restore()}T("#59311d6e",c*.51,m+W*w,w*2.4,w*.092),ve(C)}function k(C){let W=J(C.x,Pe(C.x,C.s),C.s);if(!W)return;let[F,Y,U]=W;if(F<-U*3||F>c+U*3||Y<-U*4)return;let O={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[C.kind],G=Fe((C.s-b.s)*.014,1,2.5);if(l.save(),l.translate(F,Y),l.scale(U,U),T("#491c1088",0,.04,1.45,.22),O){v(O+"33",-.49,-6,.98,5),v(He,-.8,-1.35,1.6,1.35);for(let K of[-1,1])v(jt,K*.66-.07,-1.33,.14,1.28),v(O,K*.49-.035,-1.27,.07,1.16);v(O,-.81,-1.3,1.62,.14),T(He,0,-2.4*G,.75*G),T(O,0,-2.4*G,.68*G),S({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[C.kind],0,-2.09*G,.87*G,He)}else{if(C.kind==="tires")for(let K=0;K<3;K++)v(K===1?"#38373a":He,-.85,-.36*(K+1),1.7,.33),T(jt,0,-.36*(K+1),.85,.079);else if(C.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),T(jt,0,-1.24,.56,.1);for(let K of[.3,.93])v(wt,-.58,-K,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(jt,-.66,-1.22,1,.42);for(let K=-3;K<=3;K++)v(wt,K*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*G,.73*G,-1.53*G,-.73*G,-1.53*G),S("!",0,-1.71*G,.91*G,He)}l.restore()}function L(C){for(let W of[-1,1]){let F=vt(C.s)+W*qt(C.s),Y=J(F,Pe(F,C.s),C.s);if(!Y)continue;let[U,O,G]=Y;v(He,U-.12*G,O-4*G,.24*G,4*G),v("#ffbb26",U-.65*G,O-4*G,1.3*G,2.3*G);for(let K of[3.8,3])A(He,G*.24,U-.54*G,O-(K-.52)*G,U,O-K*G),A(He,G*.24,U,O-K*G,U+.54*G,O-(K-.52)*G)}}function ne(C,W,F){let Y=F===3?18:F===1?13.8:F===4?7.8:10.25,U=F===3?2.68:F===1?6.18:F===4?3.13:4.15;f=F===3?zi(c*1.66,u*2.18):zi(c*.89,u*.93)*(1-W.v*.00155-W.boost*.041),d=W.x-Y*g,p=W.s-Y;let O=Fe(W.pitch,-.25,.24)*.56;x=Jn(W.y+U-O*Y,Pe(d,p)+1.6),y=u*(F===3?.75:.787)-(x-W.y)*f/Y,z();let G=C.list.filter(ee=>!ee.out&&!ee.reboot&&ee.s>p+2.4&&ee.s<b.s+278&&(!ee.done||ee===W)).sort((ee,he)=>ee.s-he.s);if(!C.test){for(let ee=W.cursor;ee<An.length&&An[ee].s-W.s<210;ee++)C.spent.includes(ee)||G.push(An[ee]);for(let[ee,,he]of ui){let H=ee-he*.57;H>W.s-5&&H<W.s+212&&G.push({kind:"jump",s:H})}G.sort((ee,he)=>ee.s-he.s)}re=Fs(W.x-vt(W.s))>12;let K=Tn(W.s+280),me=Q(K);for(let ee=K-1;ee>p+.29;ee--){let he=ee-W.s,H=he>130?8:he>60?4:he>24?2:1;if(ee%H&&ee!==46)continue;let fe=Q(ee);for(ce(ee,me,fe),me=fe;G.length&&G[G.length-1].s>=ee;){let ie=G.pop();ie.kind==="jump"?L(ie):ie.kind?k(ie):Ee(ie,ie===W?C.service:null)}}}function q(C,W,F,Y){n=C.series||0,c=innerWidth,u=innerHeight;let U=zi(devicePixelRatio,1.6,2048/c);(a.width!==Tn(c*U)||a.height!==Tn(u*U))&&(a.width=Tn(c*U),a.height=Tn(u*U)),l.setTransform(U,0,0,U,0,0),b=W,h=Y===2,g+=(Math.tan(W.yaw*.89)-g)*(1-Math.exp(-F*7.2)),f=u*.91,l.save(),e&&ge(C),h?Ye(W):ne(C,W,Y);for(let G of C.list)!G.out&&!G.reboot&&(!h||G===W)&&Fs(G.s-W.s)<125&&Ce(G,F);We(F),e&&Me(C,F);let O=l.createRadialGradient(c*.5,u*.48,u*.25,c*.5,u*.48,Math.hypot(c,u)*.55);O.addColorStop(0,"#06101d00"),O.addColorStop(1,"#07101c55"),v(O,0,0,c,u),l.restore()}function te(){Z.length=V.length=se=0,g=0,De=[],Ie=[],b=null}return{draw:q,project:j,reset:te}}var ld={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function A1(i,e){let t=T1(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let g of Object.keys(ld)){let h=s[g]=new Image;h.src=g+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(g){if(!l.length)for(let D=0;D<8;D++){let E=new Image;E.src="crawl-"+D+".webp?v=17",l.push(E)}let h=r.idx,b=r.time%1.4,w=b<.14||b>.24&&b<.35,m=0;r.deployed&&(r.done&&r.cheer>.05?m=89+Math.floor(r.time*11)%7:r.done?m=95:r.moving?m=o[h]+Math.floor(r.travel*(a[h]-o[h])):m=a[h]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(m/12)]?.naturalWidth||(m=c);let v=l[Math.floor(m/12)];if(!v?.naturalWidth)return;c=m;let _=innerWidth,A=innerHeight,T=Math.min(Math.max(A,_*9/16),_*1.22),S=T*16/9,M=(_-S)*.5,I=A-T+Math.sin(g.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/_,0,0,n.canvas.height/A,0,0),n.drawImage(v,m%3*864,Math.floor(m%12/3)*486,864,486,M,I,S,T),n.restore()}let f=M1(i,r),d=e.sim.list.slice(1),p=null,x=1;function y(g,h,b){let w=r.mode==="eyes",m=r.mode==="drive";if(t.draw({...g,test:!0,list:m?g.list:d},h,b,m?0:4),f()){p=null;return}if(r.crew){r.marks=[],p=null,u(h);return}if(m){r.marks=[],p=null;return}let v=(w?"visor":"unit")+r.idx,_=s[v],A=innerWidth,T=innerHeight,S=Math.max(T,A*9/16),M=S*16/9,I=(A-M)*.5-(w?r.turn*A*.1:0),D=(T-S)*.5+Math.sin(h.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=ld[v].map(([R,B,z])=>[(I+M*R*.01)*100/A,(D+S*B*.01)*100/T,z]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!_.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let E=Math.round(r.hit*5);p!==v&&(x=0,p=v),x=Math.min(1,x+b*9),n.drawImage(_,E%2*800,Math.floor(E/2)*450,800,450,I,D+T*(1-x)*.028,M,S);for(let[R,[B,z]]of r.marks.entries())r.fix[R]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(B*A/100,z*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",B*A/100,z*T/100+6));n.restore()}return{draw:y,replay:t.reset,reset:t.reset}}function E1(i){let e,t,n,r,s,o=!1,a=0,l=1;function c(b){o=!!b,t&&!i&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!i||!i.bus||(e=i.ctx,t=i.bus,s=i.noise)}function f(){if(i){u();return}let b=globalThis.AudioContext||globalThis.webkitAudioContext;if(b){if(!e)try{e=new b({latencyHint:"interactive"});let w=e.createDynamicsCompressor();w.threshold.value=-13,w.knee.value=7,w.ratio.value=7,w.attack.value=.002,w.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(w).connect(e.destination);let m=(_,A)=>{let T=e.createBuffer(1,Math.round(_*e.sampleRate),e.sampleRate),S=T.getChannelData(0);for(let M=0;M<S.length;M++)S[M]=A(M/S.length);return T};s=m(2,()=>2*Math.random()-1);let v=(_,A)=>{let T=e.createBufferSource(),S=e.createBiquadFilter(),M=e.createGain();return M.gain.value=0,S.frequency.value=A,T.buffer=_,T.loop=!0,T.connect(S).connect(M).connect(t),T.start(),{gain:M.gain,rate:T.playbackRate,cut:S.frequency}};n=v(m(.32,_=>{let A=2*Math.PI*32*_+.105*Math.sin(_*16*Math.PI);return Math.tanh(Math.sin(A)+.6*Math.sin(.5*A)+.32*Math.sin(2*A)+.21*Math.sin(3.5*A))}),480),r=v(s,830),c(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function d(b,w,m,v,_,A=0,T=0){if(!e||o||e.state!=="running")return;let S=e.currentTime+T,M=b==="bandpass",I=M?e.createBufferSource():e.createOscillator(),D=M?e.createBiquadFilter():I;M&&(I.buffer=s,I.connect(D)),D.type=b,D.frequency.setValueAtTime(w,S),D.frequency.exponentialRampToValueAtTime(m,S+_);let E=e.createGain(),R=e.createStereoPanner();R.pan.value=A,E.gain.setValueAtTime(0,S),E.gain.linearRampToValueAtTime(v,S+.002),E.gain.exponentialRampToValueAtTime(1e-4,S+_),D.connect(E).connect(R).connect(t),M?I.start(S,Math.random()):I.start(S),I.stop(S+_+.005)}function p(b,w,m,v,_=0,A=0,T=.084){if(!e||o||e.state!=="running")return;let S=e.currentTime+A,M=.965+Math.random()*.07,I=e.createGain(),D=e.createStereoPanner();I.connect(D).connect(t),D.pan.value=_,I.gain.setValueAtTime(1e-4,S),I.gain.linearRampToValueAtTime(T,S+.014),I.gain.exponentialRampToValueAtTime(T*.44,S+v*.68),I.gain.exponentialRampToValueAtTime(1e-4,S+v);for(let E of[1,2.06]){let R=e.createOscillator(),B=e.createGain();B.gain.value=E===1?1:.19,R.type=E===1?"sine":"triangle";let z=R.frequency;z.setValueAtTime(b*E*M,S),z.exponentialRampToValueAtTime(w*E*M,S+.38*v),z.exponentialRampToValueAtTime(m*E*M,S+v),R.connect(B).connect(I),R.start(S),R.stop(S+v+.01)}}function x(b){b==="out"?(d("bandpass",2200,420,.45,.13),p(490,1520,1190,.19,-.14,.042),p(1270,813,1880,.24,.15,.23)):b==="home"?p(1520,760,280,.35,.2):p(570,1040,640,.12,-.22,0,.054)}function y(b=0,w=0){if(!e||e.state!=="running")return;let m=e.currentTime,v=Math.min(1,Math.abs(b)/54);if(!i){let _=.54+1.29*v+.014*Math.sin(21*m)+.009*Math.sin(13*m);n.rate.setTargetAtTime(_,m,.06),n.cut.setTargetAtTime(205+v*610,m,.08),n.gain.setTargetAtTime(.069+.066*v,m,.05),r.cut.setTargetAtTime(460+v*1250,m,.12),r.gain.setTargetAtTime(.019+.245*v,m,.1)}if(w>.025&&m>=a){a=m+.28-.12*w,l*=-1;let _=.32*l,A=.38+.62*w;l>0&&p(620,920+Math.random()*440,490,.142,_,.014,.031*A),d("triangle",380+42*l,1130,.034*A,.175,_),d("bandpass",1220,3300,.094*A,.136,_),d("sine",413,191,.078*A,.088,_,.098),d("bandpass",3800,1840,.17*A,.074,_,.098)}}function g(){let b=.95+.1*Math.random();d("sine",157*b,47,.56,.174),d("bandpass",954,260,.48,.135),d("bandpass",2580,1080,.18,.068,.15);for(let[w,m,v,_]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])d("sine",w*b,w*b*.987,m,v,_);d("bandpass",3900,1560,.094,.079,-.22,.045),p(340,665,420,.1,.16,.073,.037)}function h(){p(890,1320,880,.112,-.17,.08),p(1080,1980,1680,.218,.15,.19)}return{start:f,update:y,hammer:g,success:h,mute:c,call:x}}var{sin:Er,cos:C1,atan:cd,hypot:U_,exp:ju,max:ud,min:fd}=Math,oi=i=>i<=0?0:i>=1?1:i*i*(3-2*i),hd=X;function R1(i){let e=Md([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=Yu(),r=yn.map(($,pe)=>Zu(pe)),s=new _t;s.add(n.group,...r.map($=>$.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,d=0,p=0,x=0,y=-1,g=0,h=0,b=0,w=!1,m=-1,v=0,_=0,A=0,T=0,S=0,M=wd(o,t,i),I=[0,2,1];function D($=!0){_=0,a=e.t=0,l=c=-10,y=-1,u=f=h=g=S=b=0,w=!1,M.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:$,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,E(0)}function E($){$<0||$>2||(_=0,y=-1,o.idx=$,p=A,x=T,d=a,f=.32+U_(yn[$][0]-.11-A,yn[$][1]+.36-T)*.71,g=a+f,o.turn=o.look=0)}function R($){if($==="demo"){D(!0);return}if($==="restart"){D(!1);return}if($==="standby"){D(!1),o.crew=!0,o.loop=1,u=0;return}if($==="deploy"){if((o.demo||o.done)&&R("standby"),o.crew&&o.deployed){o.deployed=!1,_=0,y=-1,u=0,i.call?.("home");return}o.pilot&&(M.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,m=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,E(o.fix.findIndex(re=>re<3)),f=1.52,g=a+f,v=a,i.call?.("out");return}if(o.crew&&$!=="pilot"&&$!=="drive")return;if($==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,M.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&D(!1),o.pilot||M.init(),_=0,y=-1,u=1,M.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){$==="drive"?(M.stop(),o.mode="drive",n.group.visible=!1):$==="camera"?o.mode="eyes":$==="center"?M.center():$==="strike"&&o.mode==="eyes"&&M.strike();return}if($==="strike"||$==="repair"){if(o.demo&&o.done&&D(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let re=o.fix.findIndex(Q=>Q<3);if(re<0)return;E(re)}_=fd(3-o.fix[o.idx],$==="repair"?3:_+1);return}if($==="drive"){o.crew&&(o.pilot=!0,M.init(),M.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,_=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let pe=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}pe&&$!=="camera"&&(o.mode="eyes"),$==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),($==="left"||$==="right")&&E((o.idx+($==="left"?2:1))%3),typeof $=="number"&&o.idx!==$&&E($)}D();function B($,pe={}){a+=$,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?D(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=oi((a-4.15)/.6)*(1-oi((a-5.25)/.6)),(S===0&&a>5.72||S===1&&a>8.64)&&(S++,E(I[S]))):b=0;let re=o.mode==="drive",Q=0;if(o.pilot)re||(Q=M.walk($,pe,a,n));else{let V=o.crew&&o.deployed;V&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(E(o.fix.findIndex(Ie=>Ie<3)),f=1.06,g=a+f,i.call?.("move")),o.look+=((o.crew?0:pe.look||b||0)-o.look)*(1-ju(-$*9)),o.turn+=((o.crew?0:pe.turn||0)-o.turn)*(1-ju(-$*8)),u=Fe(u+(re?-$:$)*1.38,0,1);let se=yn[o.idx],ge=Fe((a-d)/f,0,1),oe=oi(ge);A=p+(se[0]-.038-p)*oe,T=x+(se[1]+.36-x)*oe;let Re=(!o.crew||V)&&!re&&oe===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,Me=V?a>g+.24:o.demo?a>1.79&&a>g+.24:pe.hit||_>0;Re||(y=-1),Re&&Me&&a-l>(V?.62:.354)&&o.fix[o.idx]<3&&y<0&&(y=a),y>=0&&a-y>=.127&&(y=-1,c=l=a,i.hammer(),_=ud(0,_-1),o.fix[o.idx]++,t.hp=fd(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0,m=a));let P=y>=0?.88*oi((a-y)/.127):1-oi((a-c)/.276);o.busy=_>0||y>=0,o.hit=P,o.done=w,o.moving=oe<1||u<1,o.label=se[2],Q=o.moving?1:0;let ue=oi(u),xe=-.31+(T+.31)*ue,Ee=o.mode==="eyes"&&u>.8,ve=.102*(1-oi((Math.abs(A)-.26)/.13))*(1-oi((-xe-1.03)/.22)),De=Ee?1.133+.063*(xe+1.5)+ve+.012*Q*Er(24*a):ea(A*ue,xe);n.group.position.set(A*ue,De,xe),o.travel=ge,o.cheer=V&&o.done?oi((a-m-.28)*3)*(1-oi((a-m-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!V&&(Q=0),n.group.visible=u>.015&&(!o.crew||V),n.group.scale.setScalar(ud(.01,ue)),n.update(a,P,Ee,Q,o.cheer,{progress:ge,dx:se[0]-.038-p,dz:se[1]+.36-x})}r.forEach((V,se)=>V.update(a,o.fix[se],se===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,re&&!o.demo?(h=Fe(h+(pe.steer||0)*$*7,-6.3,6.3),t.v=Fe(t.v+(pe.gas?10:pe.brake?-14:0)*$,12,39)):(h*=ju(-$*1.5),t.v+=(25+2*Er(a*.85)-t.v)*(1-ju(-$*1.5))),t.s+=$*t.v,o.distance=fd(900,t.s-38);let _e=a%36,ce=[h,-4.8,4.8,-4.4],Z=[0,-35+_e*6,46-_e*4,28+_e*2];for(let V of e.list){let se=V.i;V.s=t.s+Z[se],se&&(V.v=t.v+[0,6,-4,2][se]),V.x=vt(V.s)+ce[se]+(se?.36*Er(a+se):0),V.y=Pe(V.x,V.s),V.yaw=cd(wi(V.s))+(se||!re?0:(pe.steer||0)*.113),V.pitch=cd((Pe(V.x,V.s+1)-Pe(V.x,V.s-1))*.5),V.roll=cd((Pe(V.x+.9,V.s)-Pe(V.x-.9,V.s))*.556),V.vx=V.v*Er(V.yaw),V.steer=Fe(wi(V.s+6)-wi(V.s-6),-.5,.5)}i.update(t.v,Q*(re?0:1))}let z=new hd,J=new hd,j=new hd;function ye($,pe,re){let Q=re.children[0];if(s.parent!==Q&&Q.add(s),Q.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let ce=n.group.position;if(o.pilot){let Z=Er(o.yaw),V=C1(o.yaw),se=C1(o.pitch);z.set(ce.x-.065*Z,ce.y+.51,ce.z+.065*V),J.set(z.x+Z*se,z.y-Er(o.pitch),z.z-V*se)}else z.set(ce.x,ce.y+.51+.004*Er(a*19),ce.z+.065),J.set(ce.x+.032+.6*o.turn,ce.y+.113+.455*o.look,ce.z-.382);$.fov=70,$.near=.026}else if(o.crew){let ce=o.deployed?oi((a-v)/1.37):0,Z=n.group.position,V=ud(0,.94-$.aspect)*1.85,se=Z.x*ce,ge=-1.06+(Z.z+1.1)*ce;z.set(se-1.43+.38*ce+.15*Er(a*.71),2.39-.37*ce+V*.39,ge-3.18+1.4*ce-V),J.set(se*.89,1.43+ce*.023,ge-.062),$.fov=35+V*7,$.near=.056}else if(o.mode==="drive")z.set(0,3.54,7.4),J.set(0,1.16,-7.8),$.fov=57,$.near=.14;else{let ce=o.demo?1-oi((a-.22)/2.04)+oi((a-12.1)/2.6):.105,Z=Er(a*.43)*.27;z.set(-1.71-1.7*ce+Z,2.03+.58*ce,-3.33-2.72*ce),J.set(-.075,1.395-.32*ce,-1.03+.96*ce),$.fov=37,$.near=.074}$.position.copy(Q.localToWorld(z)),pe.copy(Q.localToWorld(J)),$.lookAt(pe),$.updateProjectionMatrix(),$.updateMatrixWorld(),o.marks=r.map(({part:ce})=>(j.set(0,.104,0),ce.localToWorld(j).project($),[(1+j.x)*50,(1-j.y)*50,j.z]))}return{sim:e,p:t,state:o,view:ye,update:B,act:R,bot:n}}var Ke=i=>document.getElementById(i),sf=[...document.querySelectorAll(".mark")],I1=[...document.querySelectorAll(".panelButton")],xl=new Set,Ns=i=>xl.has(i),af=E1(),Lt=R1(af),Te=Lt.state,ef=["Left intake","Nose plate","Right intake"],jr=!1,pd=!1,md=!1,Os=!1,Qr=!1,tf=new URLSearchParams(location.search),F_=gd(),Vi=xd(Ke,Te,vl,tf),zs,nf,of=!1,dd=0,rf=0,xt=(i,e)=>{Ke(i).textContent!==String(e)&&(Ke(i).textContent=e)};function vl(){if(!pd){pd=!0,jr=!0;try{af.start()}catch{jr=!1}xt("sound",jr?"Sound on":"Sound off")}}function Bs(){of||(of=!0,zs=A1(Ke("road"),Lt),zs.reset(),nf?.dispose(),Ke("quality").hidden=!0,xt("renderer","Lite"))}function N_(){if(new URLSearchParams(location.search).has("lite"))return Bs();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return Bs();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return Bs();i.addEventListener("webglcontextlost",Bs),nf=new el({canvas:i,context:e,antialias:!1,alpha:!1}),nf.setSize(innerWidth,innerHeight,!1),zs=b1(Ke("road"),nf,Lt),zs.reset(Lt.sim)}catch{Bs()}}function Jt(i){vl(),Qr=!1,Te.crew&&i==="reset"?Lt.act("standby"):Te.crew&&i==="cycle"?Lt.act("drive"):Te.pilot&&i==="reset"?(Lt.act("restart"),Lt.act("pilot")):Te.pilot&&typeof i=="number"?Lt.act("strike"):i==="try"||i==="reset"?(Lt.act("restart"),Lt.act("camera"),i==="try"&&Lt.act("repair")):i==="cycle"?Lt.act(Te.mode==="drive"?"camera":"drive"):typeof i=="number"?(Te.mode==="drive"&&Lt.act("camera"),Lt.act(i),Lt.act("repair")):Lt.act(i),xt("status",i==="demo"?"Replaying demo":i==="cycle"&&Te.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+ef[Te.idx]:"Switching view")}Ke("sound").onclick=()=>{if(!pd){vl();return}jr=!jr,af.mute(!jr),xt("sound",jr?"Sound on":"Sound off")};Ke("deploy").onclick=()=>Jt("deploy");Ke("pilot").onclick=()=>Jt("pilot");Ke("replay").onclick=()=>Jt("demo");Ke("reset").onclick=()=>Jt("reset");Ke("eye").onclick=()=>Jt("camera");Ke("exit").onclick=()=>Jt("cycle");Ke("look").onclick=()=>{if(Te.pilot)return Jt("center");vl(),Qr=!Qr};var P1=-1/0;Ke("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Te.pilot||Te.mode!=="eyes"||Te.done||(i.preventDefault(),P1=performance.now(),Jt("strike"))};Ke("primary").onclick=i=>{i.detail&&performance.now()-P1<650||(Te.crew?Jt(Te.done?"standby":"deploy"):Te.pilot?Jt(Te.mode==="drive"?"pilot":Te.done?"drive":"strike"):Te.demo||Te.mode==="drive"&&Te.done?Jt("try"):Te.mode==="drive"?Jt("camera"):Te.done?Jt("drive"):Jt("repair"))};for(let i of[sf,I1])i.forEach((e,t)=>e.onclick=()=>Jt(t));Ke("road").onclick=i=>{if(Te.pilot||Te.crew)return;if(Te.demo){Jt("try");return}if(Te.mode==="drive"||Te.done)return;if(Qr){Qr=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Te.idx;for(let[s,[o,a,l]]of(Te.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?Jt(r):Jt("strike")};var Qu={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!Qu[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(xl.add(e),vl(),Te.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&Jt(t);return}if(Te.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&Jt(t);return}Te.mode==="drive"&&["left","right"].includes(Qu[e])||Qu[e]&&Jt(Qu[e])}});addEventListener("keyup",i=>xl.delete(i.code));addEventListener("blur",()=>{xl.clear(),Vi.reset()});document.addEventListener("visibilitychange",()=>{md=document.hidden,af.mute(md||!jr),xl.clear(),Vi.reset(),rf=0});function B_(){let i;try{i=navigator.getGamepads?.()}catch{}let e=F_(i,Te,Jt),t=Vi.axes;Os=e.connected;let n=(l,c)=>Number(Ns(l))-Number(Ns(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:Ns("Space")||e.hit,look:Ns("KeyW")||Ns("ArrowUp")||e.up||Qr?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||Ns("ArrowUp")||e.gas,brake:s>.23||Ns("ArrowDown")||e.brake}}function O_(i){let e=Vi.enabled;xt("mode",i?"Manual drive":"Autodrive  /  "+(Os?"Pad online":e?"Touch":"Manual bot")),xt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Te.target>=0,n=i?"You have the wheel":Te.done?"Armor restored":Te.notice>0?Te.feedback:Te.label+"  \xB7  "+(t?Te.fix[Te.idx]+"/3  \xB7  In reach":Te.pitch<=.32?"Look down":Te.range<.45?"Step closer":"Follow the orange dots");xt("status",n),xt("help",i?e?"Move stick up for gas, down to brake":Os?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Te.done?"Take the wheel or reset to practice again":e?(Vi.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":Os?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),xt("primary",i?"Pilot 42":Te.done?"Drive":"Hammer"),Ke("primary").disabled=!1,Ke("primary").classList.toggle("armed",t&&!Te.done&&!i),Ke("primary").classList.toggle("swing",Te.hit>.48),Ke("eye").hidden=Ke("stations").hidden=!0,Ke("look").hidden=i,Ke("exit").hidden=i||Te.done,xt("look","Center");let r=Ke("pointer").style;r.left=50+Te.x*53+"%",r.top=50+Te.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Te.yaw+"rad)",yn.forEach(([s,o],a)=>{let l=Ke("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Te.fix[a]===3?"fixed":a===Te.target?"hot":""}),Ke("scope").hidden=i}function z_(){Ke("scope").hidden=Ke("stations").hidden=Ke("eye").hidden=Ke("look").hidden=!0,Ke("exit").hidden=Ke("reset").hidden=!1,Ke("primary").disabled=!1;for(let i of sf)i.hidden=!0;xt("primary",Te.done?"Reset track":Te.deployed?"Recall 42":"Deploy 42"),xt("exit","Drive"),xt("view","42   /   Exterior"),xt("mode","Autodrive  /  "+(Te.deployed?Te.done?"All clear":"Repairing":"Standby")),xt("status",Te.done?"42  /  Armor restored":Te.deployed?Te.label+"  \xB7  "+(Te.moving?"Crawling":Te.fix[Te.idx]===3?"Repaired":Te.fix[Te.idx]+" / 3 hits"):"42 ready  /  "+(3-Te.fix.filter(i=>i===3).length)+" panels left"),xt("help",Te.done?"Drive or reset the repair loop":Os?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function k_(){let i=Te.mode==="drive",e=Te.mode==="eyes",t=Te.fix.filter(r=>r===3).length;if(Vi.refresh(),document.body.classList.toggle("crew",Te.crew),Ke("deploy").hidden=Te.crew||Te.done&&Te.pilot,xt("pilot","Pilot 42"),xt("reset","Reset"),Ke("pilot").hidden=Te.pilot,Ke("layout").hidden=!(Te.pilot&&Vi.enabled),Ke("quality").href=Te.pilot?"?lite=1&pilot=1"+(Vi.enabled?"&layout="+Vi.layout:""):Te.crew?"?lite=1&crew=1":"?lite=1",xt("hp",Lt.p.hp),xt("repaired",t+" / 3 repaired"),Ke("bar").firstElementChild.style.cssText="width:"+Lt.p.hp+"%;background:"+(Te.done?"var(--mint)":"var(--orange)"),xt("mph",Math.round(Lt.p.v*2.237)),xt("lap","Loop "+String(Te.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Te.distance)+" / 900 m"),Te.crew){z_();return}if(Te.pilot){Ke("reset").hidden=!1,xt("exit","Drive");for(let r of sf)r.hidden=!0;O_(i);return}Ke("scope").hidden=!0;let n=Te.fix[Te.idx]<3?Te.idx:Te.fix.findIndex(r=>r<3);xt("mode",Te.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),xt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),xt("status",Te.done?"Armor restored":i?"You have the wheel":Te.look>.55?"Road ahead":Te.label+"   /   "+(Te.moving?"Moving":Te.fix[Te.idx]===3?"Repaired":Te.fix[Te.idx]+" of 3 strikes")),xt("help",Te.demo?"Click Start repair to fix the first panel.":i?Os?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Te.done?"All panels repaired. Take the wheel or reset.":Os?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),xt("primary",Te.demo||i&&Te.done?"Start repair":i?"Pilot 42":Te.done?"Drive":Te.busy?"Repairing\u2026":"Repair "+ef[n]),Ke("primary").disabled=!!(Te.busy&&!Te.demo&&!i&&!Te.done),Ke("eye").hidden=i||Te.demo,Ke("look").hidden=!e||Te.demo,Ke("exit").hidden=i||Te.done||Te.demo,Ke("reset").hidden=Te.demo,Ke("stations").hidden=Te.demo||i||Te.done,xt("look",Qr?"Look down":"Look up"),xt("eye",e?"Exterior":"Bot view"),xt("exit","Drive"),Ke("primary").classList.remove("armed","swing"),I1.forEach((r,s)=>{r.textContent=ef[s]+"  "+(Te.fix[s]===3?"\u2713":Te.fix[s]+"/3"),r.className="panelButton "+(Te.fix[s]===3?"fixed":s===Te.idx?"active":""),r.disabled=Te.fix[s]===3}),sf.forEach((r,s)=>{let[o,a,l]=Te.marks?.[s]||[0,0,2];r.hidden=i||Te.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Te.fix[s]===3||Te.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Te.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Te.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+ef[s]))})}function D1(i){let e=rf?(i-rf)*.001:.016;if(rf=i,!md){of||(dd=e>.18?dd+1:0,(dd>=3||e>1.5)&&Bs());let t=B_(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);Lt.update(r,t),n-=r,(Te.wrapped||Te.time<.07)&&(Qr=!1,zs.replay())}while(n>1e-5);try{zs.draw(Lt.sim,Lt.p,Math.min(e,.064),0)}catch(r){if(of)throw r;Bs(),zs.draw(Lt.sim,Lt.p,.016,0)}k_(),Ke("load").hidden=!0}requestAnimationFrame(D1)}tf.has("pilot")||tf.has("layout")?Lt.act("pilot"):tf.has("crew")&&Lt.act("standby");Ke("load").querySelector("a").href=Te.pilot?"?lite=1&pilot=1"+(Vi.enabled?"&layout="+Vi.layout:""):Te.crew?"?lite=1&crew=1":"?lite=1";N_();requestAnimationFrame(D1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
