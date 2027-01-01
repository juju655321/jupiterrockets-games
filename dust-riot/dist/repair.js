(()=>{function Md(){let i=[],e,t=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(h=>h?.connected),a=o.find(h=>/8bitdo|pro 2/i.test(h.id))||o[0],l=a&&a.index+" "+a.id;e!==l&&(i=[]),e=l;let c=Array.from(a?.buttons||[],h=>h.pressed||h.value>.52),u=h=>c[h]&&!i[h],f=t(a?.axes[0]),d=t(a?.axes[1]),p=t(a?.axes[2]),x=t(a?.axes[3]),y=c[14]?-1:c[15]?1:f,g=c[12]?-1:c[13]?1:d;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=y<-.65,c[18]=y>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:y,dy:g,pan:p,tilt:x,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function Sd(i,e,t,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let g of u)g();a=null}for(let[g,h,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let _=function(){v=null,c[h]=c[b]=0,m.style.transform=""},A=function(T){if(v!==T.pointerId)return;let S=w.getBoundingClientRect(),M=S.width*.36,R=T.clientX-S.left-S.width/2,I=T.clientY-S.top-S.height/2,E=M/Math.max(M,Math.hypot(R,I));c[h]=R*E/M,c[b]=I*E/M,m.style.transform="translate("+R*E+"px,"+I*E+"px)"},w=i(g),m=w.firstElementChild,v;u.push(_),w.onpointerdown=T=>{v==null&&(T.preventDefault(),t(),v=T.pointerId,w.setPointerCapture?.(v),A(T))},w.onpointermove=A,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===v&&_()}}let d=i("road");d.onpointerdown=g=>{!e.pilot||e.mode==="drive"||a||o==="twin"&&l||(t(),a={id:g.pointerId,x:g.clientX,y:g.clientY},d.setPointerCapture?.(g.pointerId))},d.onpointermove=g=>{if(a?.id!==g.pointerId)return;let h=2.65/Math.min(innerWidth,innerHeight);e.yaw+=(g.clientX-a.x)*h,e.pitch=Math.min(1.36,Math.max(-.26,e.pitch+(g.clientY-a.y)*h)),a.x=g.clientX,a.y=g.clientY},d.onpointerup=d.onpointercancel=d.onlostpointercapture=g=>{a?.id===g.pointerId&&(a=null)};function p(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],p();try{localStorage.setItem("dust.repair.layout",o)}catch{}},p();let x="";function y(){let g=e.pilot?e.mode:"guided";x!==g&&(f(),x=g,s.classList.toggle("manual",e.pilot),s.classList.toggle("driving",g==="drive"),s.classList.toggle("phone",!!(l&&e.pilot)),i("walk").lastElementChild.textContent=g==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:y,reset:f,enabled:l,get layout(){return o}}}var q1=["twin","heavy","rocket","twin","heavy"],fr=i=>q1[i]||"twin";var wd=i=>fr(i.model)==="rocket"?1:36;function da(i){return fr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var Y1=.127;var i3=.62+Y1;var Tl=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var Z1=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function Td(i){return[i,...Z1.map(([e,t,n,r,s])=>i.map((o,a)=>({...o,name:e[a],color:t[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var Xs=[16735235,40959,16759809,16716581,13511935,63642];var as=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],Ed=Td(as),Sn=12e3;var{sin:fn,cos:qs,abs:ma,atan:v3,exp:y3,max:J1,min:pf}=Math,Be=(i,e,t)=>J1(e,pf(i,t));function Ys(i){return i=Be(i,0,1),i*i*(3-2*i)}var Ii=i=>Ys(pf((i-3920)/260,(6110-i)/260)),jt=i=>9.64+.55*fn(i/131)+.32*fn(i/64)+Ii(i)*1.2-.79*Ys(pf((i-6e3)/250,(8050-i)/240)),os=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],El=new Float32Array(Sn+1);function Ad(i){if(!i||i===os.length-1)return 0;let[e,t]=os[i],[n,r]=os[i-1],[s,o]=os[i+1],a=(t-r)/(e-n),l=(o-t)/(s-e);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<os.length;i++){let[e,t]=os[i-1],[n,r]=os[i],s=n-e,o=Ad(i-1)*s,a=Ad(i)*s;for(let l=e;l<=n;l++){let c=(l-e)/s;El[l]=t+(r-t)*Ys(c)+c*(1-c)*(o*(1-c)-a*c)}}function At(i){if(i<=0||i>=Sn)return 0;let e=Math.floor(i);return El[e]+(i-e)*(El[e+1]-El[e])}var Pi=i=>(At(i+2)-At(i-2))*.25,vi=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],Al=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],Ln=[];function xi(i,e,t){Ln.push({s:i,x:At(i)+e,kind:t})}xi(65,-2.65,"nitro");xi(65,2.65,"shield");for(let i=0;i<vi.length;i++){let[e]=vi[i],t=i%2?1:-1,n=vi[i+1]?.[0]??Sn,r=n-e,s=i===0?-2.65:i%4===2?0:t*2.45;if(xi(e+25,s,Al[i%3]),i%4===2&&xi(e+25,-4.3*t,"tires"),r>235){let o=e+Math.floor(r*.52),a=t*(i%3===0?3.1:1.8);xi(o,-a,Al[(i+1)%3]),xi(o,a,Al[3+[2,3,1,0,1,3][i%6]])}i+1<vi.length&&r>270&&xi(n-76,-t*(i%4===1?.25:2.8),Al[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let e=94+191*i;Ln.every(t=>ma(t.s-e)>14)&&vi.every(t=>ma(t[0]-e)>22)&&xi(e,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let e=42+i*171;for(let t of[0,23,-23,45,-45]){let n=e+t;if(!(Ln.some(r=>ma(r.s-n)<14)||vi.some(r=>n>=r[0]-13&&n<r[0]+48))){xi(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}xi(87,-1.2,"fury");xi(245,0,"fury");var pa=Ln.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,e)=>i-e);for(let i=1;i<pa.length;i++){let e=Math.round((pa[i]+pa[i-1])/2);if(!(pa[i]-pa[i-1]<500))for(let t of[0,-40,40,-80,80,-120,120]){let n=e+t;if(!(Ln.some(r=>ma(r.s-n)<18)||vi.some(r=>n>=r[0]-15&&n<r[0]+70))){xi(n,0,"fury");break}}}Ln.sort((i,e)=>i.s-e.s).forEach((i,e)=>{i.id=e});var Cl=new Float32Array(Sn+1);for(let[i,e,t]of vi)for(let n=-t;n<=t;n++)Cl[i+n]=e*.5*(1+qs(n*Math.PI/t));function K1(i){let e=Math.floor(i);return(i>0&&i<Sn?Cl[e]+(i-e)*(Cl[e+1]-Cl[e]):0)+(1-Ii(i))*(3.5*fn(i*.011)+1.3*fn(i*.023)+.28*fn(i*.047))+.19*fn(i*.031)}function Ue(i,e){let t=i-At(e),n=ma(t);if(n>=240)return 0;let r=1-Ii(e),s=0;if(n<84){s=K1(e)+r*(t*.019*fn(e*.026)+.067*fn(e*.095+i*.22)+.028*qs(e*.159-i*.16));let x=Ys((n-jt(e)+1.1)/51);if(x&&(s+=x*(13+8*fn(e/48+i/26)+3*fn(i/11+e/17)+6*qs(e/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*e+.44*fn(.024*e-.013*i)+.15*fn(.038*i+.017*e)-1.22,a=.021*i-.028*e+.29*qs(e*.052+i*.017),l=.058*i-.019*e+.81*fn(.018*i+.027*e),c=fn(o+.24*qs(2*o)+.065*fn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=fn(l*.73+fn(o)*1.23),d=1.1-1.09*Math.sqrt(f*f+.018),p=1.7+(.09+.91*r)*(u*(16.8+6.5*qs(a))+5.2*fn(a*.73)+2.3*fn(.041*i+.023*e)+d*(2.3+2.8*u));return n<84?s+Ys((n-20)/64)*(p-s):p*(1-Ys((n-120)/120))}var $1=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function j1(i,e={},t=!1){let n=e.model??i%5,r=t?48:Math.floor(i/2)*7,s=t?0:i%2?2.65:-2.65;return{i,name:e.name||$1[i],model:n,bot:!e.name,x:s,s:r,y:Ue(s,r),v:t?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:wd({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function Cd(i=[],e=!1){let t=e?1:Be(i.length,2,10),n=Array.from({length:t},(r,s)=>j1(s,i[s],e));return t===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),{t:e?0:-3.2,test:e,list:n,spent:[]}}var{sin:mf,cos:Q1,hypot:gf,abs:Rd,min:ga,max:vf}=Math,on=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],xf=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function em(i,e){let t=xf.findIndex(l=>l[0]>=e),[n,r]=xf[t-1],[s,o]=xf[t],a=Be((.39-Rd(i))*10,0,1)*Be(ga(-.42-e,e+1.24)*6,0,1);return r+(e-n)/(s-n)*(o-r)+.102*a+.1*vf(0,1-Rd(e-.11)*6)}function Id(i,e,t){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=ga(2,r+1))}function c(u,f,d,p){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Be(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let x=mf(i.yaw),y=Q1(i.yaw),g=f.dx||0,h=f.dy||0,b=.78*u/vf(1,gf(g,h)),w=Be(i.z+b*(x*g+y*h),-1.66,1.52),m=.58-.16*Be(ga(w+.44,1.53-w)*3,0,1),v=Be(i.x+b*(y*g-x*h),-m,m),_=ga(1,gf(v-i.x,w-i.z)/b);i.x=v,i.z=w,i.moving=_>.03,i.notice-=u;let A=v+x*.364+y*.038,T=w-y*.364+x*.038,S=1/0;for(let[M,[R,I]]of on.entries()){let E=gf(R-A,I-T);i.fix[M]<3&&E<S&&(S=E,i.idx=M)}return i.target=S<=.198&&i.pitch>.32?i.idx:-1,i.label=on[i.idx][2],i.range=S,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(t.hammer(),i.notice=.48,i.target>=0?(e.hp=ga(100,e.hp+9),i.fix[i.idx]++,i.done=e.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(t.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:vf(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*_*mf(24*d)+.003*mf(d*19),p.group.position.set(v,em(v,w)+i.bob,w),p.group.rotation.y=-i.yaw,p.group.scale.setScalar(1),p.group.visible=!0,p.update(d,i.hit,!0,_),_}return{init:o,stop:a,center:s,strike:l,walk:c}}var lp=0,ih=1,cp=2;var Ka=1,up=2,er=3,Ni=0,En=1,wt=2,br=0,ds=1,Bn=2,rh=3,sh=4,fp=5,Wr=100,hp=101,dp=102,pp=103,mp=104,gp=200,xp=201,vp=202,yp=203,sc=204,oc=205,_p=206,bp=207,Mp=208,Sp=209,wp=210,Tp=211,Ap=212,Ep=213,Cp=214,Oc=0,zc=1,kc=2,ps=3,Vc=4,Gc=5,Hc=6,Wc=7,Xc=0,Rp=1,Ip=2,Mr=0,Pp=1,Dp=2,Lp=3,Up=4,Fp=5,Np=6,Bp=7;var oh=300,Ms=301,Ss=302,Co=303,qc=304,$a=306,Tn=1e3,Gr=1001,Ki=1002,jn=1003,Op=1004;var ja=1005;var qt=1006,Yc=1007;var Cn=1008,ah=1008,Oi=1009,lh=1010,ch=1011,Ro=1012,Zc=1013,tr=1014,zi=1015,Io=1016,Jc=1017,Kc=1018,Po=1020,uh=35902,fh=35899,hh=1021,dh=1022,Wn=1023,po=1026,Do=1027,Lo=1028,$c=1029,ph=1030,jc=1031;var Qc=1033,Qa=33776,el=33777,tl=33778,nl=33779,eu=35840,tu=35841,nu=35842,iu=35843,ru=36196,su=37492,ou=37496,au=37808,lu=37809,cu=37810,uu=37811,fu=37812,hu=37813,du=37814,pu=37815,mu=37816,gu=37817,xu=37818,vu=37819,yu=37820,_u=37821,bu=36492,Mu=36494,Su=36495,wu=36283,Tu=36284,Au=36285,Eu=36286;var Ia=2300,ac=2301,ic=2302,Jf=2400,Kf=2401,$f=2402;var zp=3200,kp=3201;var Cu=0,Vp=1,ki="",Et="srgb",ms="srgb-linear",Pa="linear",It="srgb";var hs=7680;var jf=519,Gp=512,Hp=513,Wp=514,mh=515,Xp=516,qp=517,Yp=518,Zp=519,lc=35044,Ut=35048;var gh="300 es",Fi=2e3,Da=2001;var yr=class{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[e]===void 0&&(n[e]=[]),n[e].indexOf(t)===-1&&n[e].push(t)}hasEventListener(e,t){let n=this._listeners;return n===void 0?!1:n[e]!==void 0&&n[e].indexOf(t)!==-1}removeEventListener(e,t){let n=this._listeners;if(n===void 0)return;let r=n[e];if(r!==void 0){let s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){let t=this._listeners;if(t===void 0)return;let n=t[e.type];if(n!==void 0){e.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,e);e.target=null}}},Un=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var yf=Math.PI/180,cc=180/Math.PI;function Hr(){let i=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Un[i&255]+Un[i>>8&255]+Un[i>>16&255]+Un[i>>24&255]+"-"+Un[e&255]+Un[e>>8&255]+"-"+Un[e>>16&15|64]+Un[e>>24&255]+"-"+Un[t&63|128]+Un[t>>8&255]+"-"+Un[t>>16&255]+Un[t>>24&255]+Un[n&255]+Un[n>>8&255]+Un[n>>16&255]+Un[n>>24&255]).toLowerCase()}function ft(i,e,t){return Math.max(e,Math.min(t,i))}function tm(i,e){return(i%e+e)%e}function _f(i,e,t){return(1-t)*i+t*e}function Ji(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Lt(i,e){switch(e.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ke=class i{constructor(e=0,t=0){i.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){let t=this.x,n=this.y,r=e.elements;return this.x=r[0]*t+r[3]*n+r[6],this.y=r[1]*t+r[4]*n+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y;return t*t+n*n}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){let n=Math.cos(t),r=Math.sin(t),s=this.x-e.x,o=this.y-e.y;return this.x=s*n-o*r+e.x,this.y=s*r+o*n+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Yt=class{constructor(e=0,t=0,n=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=n,this._w=r}static slerpFlat(e,t,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],d=s[o+0],p=s[o+1],x=s[o+2],y=s[o+3];if(a===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f;return}if(a===1){e[t+0]=d,e[t+1]=p,e[t+2]=x,e[t+3]=y;return}if(f!==y||l!==d||c!==p||u!==x){let g=1-a,h=l*d+c*p+u*x+f*y,b=h>=0?1:-1,w=1-h*h;if(w>Number.EPSILON){let v=Math.sqrt(w),_=Math.atan2(v,h*b);g=Math.sin(g*_)/v,a=Math.sin(a*_)/v}let m=a*b;if(l=l*g+d*m,c=c*g+p*m,u=u*g+x*m,f=f*g+y*m,g===1-a){let v=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=v,c*=v,u*=v,f*=v}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=f}static multiplyQuaternionsFlat(e,t,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],d=s[o+1],p=s[o+2],x=s[o+3];return e[t]=a*x+u*f+l*p-c*d,e[t+1]=l*x+u*d+c*f-a*p,e[t+2]=c*x+u*p+a*d-l*f,e[t+3]=u*x-a*f-l*d-c*p,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,n,r){return this._x=e,this._y=t,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){let n=e._x,r=e._y,s=e._z,o=e._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),d=l(n/2),p=l(r/2),x=l(s/2);switch(o){case"XYZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"YXZ":this._x=d*u*f+c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"ZXY":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f-d*p*x;break;case"ZYX":this._x=d*u*f-c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f+d*p*x;break;case"YZX":this._x=d*u*f+c*p*x,this._y=c*p*f+d*u*x,this._z=c*u*x-d*p*f,this._w=c*u*f-d*p*x;break;case"XZY":this._x=d*u*f-c*p*x,this._y=c*p*f-d*u*x,this._z=c*u*x+d*p*f,this._w=c*u*f+d*p*x;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){let n=t/2,r=Math.sin(n);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(e){let t=e.elements,n=t[0],r=t[4],s=t[8],o=t[1],a=t[5],l=t[9],c=t[2],u=t[6],f=t[10],d=n+a+f;if(d>0){let p=.5/Math.sqrt(d+1);this._w=.25/p,this._x=(u-l)*p,this._y=(s-c)*p,this._z=(o-r)*p}else if(n>a&&n>f){let p=2*Math.sqrt(1+n-a-f);this._w=(u-l)/p,this._x=.25*p,this._y=(r+o)/p,this._z=(s+c)/p}else if(a>f){let p=2*Math.sqrt(1+a-n-f);this._w=(s-c)/p,this._x=(r+o)/p,this._y=.25*p,this._z=(l+u)/p}else{let p=2*Math.sqrt(1+f-n-a);this._w=(o-r)/p,this._x=(s+c)/p,this._y=(l+u)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let n=e.dot(t)+1;return n<1e-8?(n=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=n):(this._x=0,this._y=-e.z,this._z=e.y,this._w=n)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=n),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(ft(this.dot(e),-1,1)))}rotateTowards(e,t){let n=this.angleTo(e);if(n===0)return this;let r=Math.min(1,t/n);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){let n=e._x,r=e._y,s=e._z,o=e._w,a=t._x,l=t._y,c=t._z,u=t._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*e._w+n*e._x+r*e._y+s*e._z;if(a<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,a=-a):this.copy(e),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let p=1-t;return this._w=p*o+t*this._w,this._x=p*n+t*this._x,this._y=p*r+t*this._y,this._z=p*s+t*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-t)*u)/c,d=Math.sin(t*u)/c;return this._w=o*f+this._w*d,this._x=n*f+this._x*d,this._y=r*f+this._y*d,this._z=s*f+this._z*d,this._onChangeCallback(),this}slerpQuaternions(e,t,n){return this.copy(e).slerp(t,n)}random(){let e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},V=class i{constructor(e=0,t=0,n=0){i.prototype.isVector3=!0,this.x=e,this.y=t,this.z=n}set(e,t,n){return n===void 0&&(n=this.z),this.x=e,this.y=t,this.z=n,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Pd.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Pd.setFromAxisAngle(e,t))}applyMatrix3(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*n+s[6]*r,this.y=s[1]*t+s[4]*n+s[7]*r,this.z=s[2]*t+s[5]*n+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=e.elements,o=1/(s[3]*t+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*t+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*t+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(e){let t=this.x,n=this.y,r=this.z,s=e.x,o=e.y,a=e.z,l=e.w,c=2*(o*r-a*n),u=2*(a*t-s*r),f=2*(s*n-o*t);return this.x=t+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){let t=this.x,n=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*n+s[8]*r,this.y=s[1]*t+s[5]*n+s[9]*r,this.z=s[2]*t+s[6]*n+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){let n=e.x,r=e.y,s=e.z,o=t.x,a=t.y,l=t.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(e){let t=e.lengthSq();if(t===0)return this.set(0,0,0);let n=e.dot(this)/t;return this.copy(e).multiplyScalar(n)}projectOnPlane(e){return bf.copy(this).projectOnVector(e),this.sub(bf)}reflect(e){return this.sub(bf.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){let t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;let n=this.dot(e)/t;return Math.acos(ft(n,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){let t=this.x-e.x,n=this.y-e.y,r=this.z-e.z;return t*t+n*n+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,n){let r=Math.sin(t)*e;return this.x=r*Math.sin(n),this.y=Math.cos(t)*e,this.z=r*Math.cos(n),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,n){return this.x=e*Math.sin(t),this.y=n,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){let t=this.setFromMatrixColumn(e,0).length(),n=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=n,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let e=Math.random()*Math.PI*2,t=Math.random()*2-1,n=Math.sqrt(1-t*t);return this.x=n*Math.cos(e),this.y=t,this.z=n*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},bf=new V,Pd=new Yt,lt=class i{constructor(e,t,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c)}set(e,t,n,r,s,o,a,l,c){let u=this.elements;return u[0]=e,u[1]=r,u[2]=a,u[3]=t,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],this}extractBasis(e,t,n){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(e){let t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],d=n[2],p=n[5],x=n[8],y=r[0],g=r[3],h=r[6],b=r[1],w=r[4],m=r[7],v=r[2],_=r[5],A=r[8];return s[0]=o*y+a*b+l*v,s[3]=o*g+a*w+l*_,s[6]=o*h+a*m+l*A,s[1]=c*y+u*b+f*v,s[4]=c*g+u*w+f*_,s[7]=c*h+u*m+f*A,s[2]=d*y+p*b+x*v,s[5]=d*g+p*w+x*_,s[8]=d*h+p*m+x*A,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8];return t*o*u-t*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=u*o-a*c,d=a*l-u*s,p=c*s-o*l,x=t*f+n*d+r*p;if(x===0)return this.set(0,0,0,0,0,0,0,0,0);let y=1/x;return e[0]=f*y,e[1]=(r*c-u*n)*y,e[2]=(a*n-r*o)*y,e[3]=d*y,e[4]=(u*t-r*l)*y,e[5]=(r*s-a*t)*y,e[6]=p*y,e[7]=(n*l-c*t)*y,e[8]=(o*t-n*s)*y,this}transpose(){let e,t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){let t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+e,-r*c,r*l,-r*(-c*o+l*a)+a+t,0,0,1),this}scale(e,t){return this.premultiply(Mf.makeScale(e,t)),this}rotate(e){return this.premultiply(Mf.makeRotation(-e)),this}translate(e,t){return this.premultiply(Mf.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,n,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<9;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<9;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e}clone(){return new this.constructor().fromArray(this.elements)}},Mf=new lt;function xh(i){for(let e=i.length-1;e>=0;--e)if(i[e]>=65535)return!0;return!1}function mo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Jp(){let i=mo("canvas");return i.style.display="block",i}var Dd={};function go(i){i in Dd||(Dd[i]=!0,console.warn(i))}function Kp(i,e,t){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(e,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:n()}}setTimeout(s,t)})}var Ld=new lt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ud=new lt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function nm(){let i={enabled:!0,workingColorSpace:ms,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===It&&(r.r=vr(r.r),r.g=vr(r.g),r.b=vr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===It&&(r.r=ho(r.r),r.g=ho(r.g),r.b=ho(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===ki?Pa:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},e=[.64,.33,.3,.6,.15,.06],t=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[ms]:{primaries:e,whitePoint:n,transfer:Pa,toXYZ:Ld,fromXYZ:Ud,luminanceCoefficients:t,workingColorSpaceConfig:{unpackColorSpace:Et},outputColorSpaceConfig:{drawingBufferColorSpace:Et}},[Et]:{primaries:e,whitePoint:n,transfer:It,toXYZ:Ld,fromXYZ:Ud,luminanceCoefficients:t,outputColorSpaceConfig:{drawingBufferColorSpace:Et}}}),i}var vt=nm();function vr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ho(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Zs,uc=class{static getDataURL(e,t="image/png"){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let n;if(e instanceof HTMLCanvasElement)n=e;else{Zs===void 0&&(Zs=mo("canvas")),Zs.width=e.width,Zs.height=e.height;let r=Zs.getContext("2d");e instanceof ImageData?r.putImageData(e,0,0):r.drawImage(e,0,0,e.width,e.height),n=Zs}return n.toDataURL(t)}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){let t=mo("canvas");t.width=e.width,t.height=e.height;let n=t.getContext("2d");n.drawImage(e,0,0,e.width,e.height);let r=n.getImageData(0,0,e.width,e.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=vr(s[o]/255)*255;return n.putImageData(r,0,0),t}else if(e.data){let t=e.data.slice(0);for(let n=0;n<t.length;n++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[n]=Math.floor(vr(t[n]/255)*255):t[n]=vr(t[n]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}},im=0,xo=class{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:im++}),this.uuid=Hr(),this.data=e,this.dataReady=!0,this.version=0}getSize(e){let t=this.data;return typeof HTMLVideoElement<"u"&&t instanceof HTMLVideoElement?e.set(t.videoWidth,t.videoHeight,0):t instanceof VideoFrame?e.set(t.displayHeight,t.displayWidth,0):t!==null?e.set(t.width,t.height,t.depth||0):e.set(0,0,0),e}set needsUpdate(e){e===!0&&this.version++}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(Sf(r[o].image)):s.push(Sf(r[o]))}else s=Sf(r);n.url=s}return t||(e.images[this.uuid]=n),n}};function Sf(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?uc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var rm=0,wf=new V,Nn=class i extends yr{constructor(e=i.DEFAULT_IMAGE,t=i.DEFAULT_MAPPING,n=Gr,r=Gr,s=qt,o=Cn,a=Wn,l=Oi,c=i.DEFAULT_ANISOTROPY,u=ki){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:rm++}),this.uuid=Hr(),this.name="",this.source=new xo(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new ke(0,0),this.repeat=new ke(1,1),this.center=new ke(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new lt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(e&&e.depth&&e.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(wf).x}get height(){return this.source.getSize(wf).y}get depth(){return this.source.getSize(wf).z}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.renderTarget=e.renderTarget,this.isRenderTargetTexture=e.isRenderTargetTexture,this.isArrayTexture=e.isArrayTexture,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}setValues(e){for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${t}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),t||(e.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==oh)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case Tn:e.x=e.x-Math.floor(e.x);break;case Gr:e.x=e.x<0?0:1;break;case Ki:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case Tn:e.y=e.y-Math.floor(e.y);break;case Gr:e.y=e.y<0?0:1;break;case Ki:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}};Nn.DEFAULT_IMAGE=null;Nn.DEFAULT_MAPPING=oh;Nn.DEFAULT_ANISOTROPY=1;var Rt=class i{constructor(e=0,t=0,n=0,r=1){i.prototype.isVector4=!0,this.x=e,this.y=t,this.z=n,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,n,r){return this.x=e,this.y=t,this.z=n,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){let t=this.x,n=this.y,r=this.z,s=this.w,o=e.elements;return this.x=o[0]*t+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*t+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*t+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*t+o[7]*n+o[11]*r+o[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);let t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,n,r,s,l=e.elements,c=l[0],u=l[4],f=l[8],d=l[1],p=l[5],x=l[9],y=l[2],g=l[6],h=l[10];if(Math.abs(u-d)<.01&&Math.abs(f-y)<.01&&Math.abs(x-g)<.01){if(Math.abs(u+d)<.1&&Math.abs(f+y)<.1&&Math.abs(x+g)<.1&&Math.abs(c+p+h-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;let w=(c+1)/2,m=(p+1)/2,v=(h+1)/2,_=(u+d)/4,A=(f+y)/4,T=(x+g)/4;return w>m&&w>v?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=_/n,s=A/n):m>v?m<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(m),n=_/r,s=T/r):v<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(v),n=A/s,r=T/s),this.set(n,r,s,t),this}let b=Math.sqrt((g-x)*(g-x)+(f-y)*(f-y)+(d-u)*(d-u));return Math.abs(b)<.001&&(b=1),this.x=(g-x)/b,this.y=(f-y)/b,this.z=(d-u)/b,this.w=Math.acos((c+p+h-1)/2),this}setFromMatrixPosition(e){let t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=ft(this.x,e.x,t.x),this.y=ft(this.y,e.y,t.y),this.z=ft(this.z,e.z,t.z),this.w=ft(this.w,e.w,t.w),this}clampScalar(e,t){return this.x=ft(this.x,e,t),this.y=ft(this.y,e,t),this.z=ft(this.z,e,t),this.w=ft(this.w,e,t),this}clampLength(e,t){let n=this.length();return this.divideScalar(n||1).multiplyScalar(ft(n,e,t))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,n){return this.x=e.x+(t.x-e.x)*n,this.y=e.y+(t.y-e.y)*n,this.z=e.z+(t.z-e.z)*n,this.w=e.w+(t.w-e.w)*n,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},fc=class extends yr{constructor(e=1,t=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:qt,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=n.depth,this.scissor=new Rt(0,0,e,t),this.scissorTest=!1,this.viewport=new Rt(0,0,e,t);let r={width:e,height:t,depth:n.depth},s=new Nn(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(e={}){let t={minFilter:qt,generateMipmaps:!1,flipY:!1,internalFormat:null};e.mapping!==void 0&&(t.mapping=e.mapping),e.wrapS!==void 0&&(t.wrapS=e.wrapS),e.wrapT!==void 0&&(t.wrapT=e.wrapT),e.wrapR!==void 0&&(t.wrapR=e.wrapR),e.magFilter!==void 0&&(t.magFilter=e.magFilter),e.minFilter!==void 0&&(t.minFilter=e.minFilter),e.format!==void 0&&(t.format=e.format),e.type!==void 0&&(t.type=e.type),e.anisotropy!==void 0&&(t.anisotropy=e.anisotropy),e.colorSpace!==void 0&&(t.colorSpace=e.colorSpace),e.flipY!==void 0&&(t.flipY=e.flipY),e.generateMipmaps!==void 0&&(t.generateMipmaps=e.generateMipmaps),e.internalFormat!==void 0&&(t.internalFormat=e.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(t)}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}set depthTexture(e){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),e!==null&&(e.renderTarget=this),this._depthTexture=e}get depthTexture(){return this._depthTexture}setSize(e,t,n=1){if(this.width!==e||this.height!==t||this.depth!==n){this.width=e,this.height=t,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let t=0,n=e.textures.length;t<n;t++){this.textures[t]=e.textures[t].clone(),this.textures[t].isRenderTargetTexture=!0,this.textures[t].renderTarget=this;let r=Object.assign({},e.textures[t].image);this.textures[t].source=new xo(r)}return this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},_i=class extends fc{constructor(e=1,t=1,n={}){super(e,t,n),this.isWebGLRenderTarget=!0}},La=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}};var hc=class extends Nn{constructor(e=null,t=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:n,depth:r},this.magFilter=jn,this.minFilter=jn,this.wrapR=Gr,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var $i=class{constructor(e=new V(1/0,1/0,1/0),t=new V(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t+=3)this.expandByPoint(Di.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,n=e.count;t<n;t++)this.expandByPoint(Di.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,n=e.length;t<n;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){let n=Di.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(n),this.max.copy(e).add(n),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);let n=e.geometry;if(n!==void 0){let s=n.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)e.isMesh===!0?e.getVertexPosition(o,Di):Di.fromBufferAttribute(s,o),Di.applyMatrix4(e.matrixWorld),this.expandByPoint(Di);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Il.copy(e.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Il.copy(n.boundingBox)),Il.applyMatrix4(e.matrixWorld),this.union(Il)}let r=e.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,Di),Di.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,n;return e.normal.x>0?(t=e.normal.x*this.min.x,n=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,n=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,n+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,n+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,n+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,n+=e.normal.z*this.min.z),t<=-e.constant&&n>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(xa),Pl.subVectors(this.max,xa),Js.subVectors(e.a,xa),Ks.subVectors(e.b,xa),$s.subVectors(e.c,xa),Nr.subVectors(Ks,Js),Br.subVectors($s,Ks),ls.subVectors(Js,$s);let t=[0,-Nr.z,Nr.y,0,-Br.z,Br.y,0,-ls.z,ls.y,Nr.z,0,-Nr.x,Br.z,0,-Br.x,ls.z,0,-ls.x,-Nr.y,Nr.x,0,-Br.y,Br.x,0,-ls.y,ls.x,0];return!Tf(t,Js,Ks,$s,Pl)||(t=[1,0,0,0,1,0,0,0,1],!Tf(t,Js,Ks,$s,Pl))?!1:(Dl.crossVectors(Nr,Br),t=[Dl.x,Dl.y,Dl.z],Tf(t,Js,Ks,$s,Pl))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,Di).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(Di).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(hr[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),hr[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),hr[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),hr[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),hr[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),hr[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),hr[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),hr[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(hr),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(e){return this.min.fromArray(e.min),this.max.fromArray(e.max),this}},hr=[new V,new V,new V,new V,new V,new V,new V,new V],Di=new V,Il=new $i,Js=new V,Ks=new V,$s=new V,Nr=new V,Br=new V,ls=new V,xa=new V,Pl=new V,Dl=new V,cs=new V;function Tf(i,e,t,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){cs.fromArray(i,s);let a=r.x*Math.abs(cs.x)+r.y*Math.abs(cs.y)+r.z*Math.abs(cs.z),l=e.dot(cs),c=t.dot(cs),u=n.dot(cs);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var sm=new $i,va=new V,Af=new V,ji=class{constructor(e=new V,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){let n=this.center;t!==void 0?n.copy(t):sm.setFromPoints(e).getCenter(n);let r=0;for(let s=0,o=e.length;s<o;s++)r=Math.max(r,n.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){let t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){let n=this.center.distanceToSquared(e);return t.copy(e),n>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;va.subVectors(e,this.center);let t=va.lengthSq();if(t>this.radius*this.radius){let n=Math.sqrt(t),r=(n-this.radius)*.5;this.center.addScaledVector(va,r/n),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Af.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(va.copy(e.center).add(Af)),this.expandByPoint(va.copy(e.center).sub(Af))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(e){return this.radius=e.radius,this.center.fromArray(e.center),this}},dr=new V,Ef=new V,Ll=new V,Or=new V,Cf=new V,Ul=new V,Rf=new V,vo=class{constructor(e=new V,t=new V(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,dr)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);let n=t.dot(this.direction);return n<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){let t=dr.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(dr.copy(this.origin).addScaledVector(this.direction,t),dr.distanceToSquared(e))}distanceSqToSegment(e,t,n,r){Ef.copy(e).add(t).multiplyScalar(.5),Ll.copy(t).sub(e).normalize(),Or.copy(this.origin).sub(Ef);let s=e.distanceTo(t)*.5,o=-this.direction.dot(Ll),a=Or.dot(this.direction),l=-Or.dot(Ll),c=Or.lengthSq(),u=Math.abs(1-o*o),f,d,p,x;if(u>0)if(f=o*l-a,d=o*a-l,x=s*u,f>=0)if(d>=-x)if(d<=x){let y=1/u;f*=y,d*=y,p=f*(f+o*d+2*a)+d*(o*f+d+2*l)+c}else d=s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d=-s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;else d<=-x?(f=Math.max(0,-(-o*s+a)),d=f>0?-s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c):d<=x?(f=0,d=Math.min(Math.max(-s,-l),s),p=d*(d+2*l)+c):(f=Math.max(0,-(o*s+a)),d=f>0?s:Math.min(Math.max(-s,-l),s),p=-f*f+d*(d+2*l)+c);else d=o>0?-s:s,f=Math.max(0,-(o*d+a)),p=-f*f+d*(d+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(Ef).addScaledVector(Ll,d),p}intersectSphere(e,t){dr.subVectors(e.center,this.origin);let n=dr.dot(this.direction),r=dr.dot(dr)-n*n,s=e.radius*e.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,t):this.at(a,t)}intersectsSphere(e){return e.radius<0?!1:this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){let t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(e.normal)+e.constant)/t;return n>=0?n:null}intersectPlane(e,t){let n=this.distanceToPlane(e);return n===null?null:this.at(n,t)}intersectsPlane(e){let t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,d=this.origin;return c>=0?(n=(e.min.x-d.x)*c,r=(e.max.x-d.x)*c):(n=(e.max.x-d.x)*c,r=(e.min.x-d.x)*c),u>=0?(s=(e.min.y-d.y)*u,o=(e.max.y-d.y)*u):(s=(e.max.y-d.y)*u,o=(e.min.y-d.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(e.min.z-d.z)*f,l=(e.max.z-d.z)*f):(a=(e.max.z-d.z)*f,l=(e.min.z-d.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,t)}intersectsBox(e){return this.intersectBox(e,dr)!==null}intersectTriangle(e,t,n,r,s){Cf.subVectors(t,e),Ul.subVectors(n,e),Rf.crossVectors(Cf,Ul);let o=this.direction.dot(Rf),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;Or.subVectors(this.origin,e);let l=a*this.direction.dot(Ul.crossVectors(Or,Ul));if(l<0)return null;let c=a*this.direction.dot(Cf.cross(Or));if(c<0||l+c>o)return null;let u=-a*Or.dot(Rf);return u<0?null:this.at(u/o,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},mt=class i{constructor(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,g){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,g)}set(e,t,n,r,s,o,a,l,c,u,f,d,p,x,y,g){let h=this.elements;return h[0]=e,h[4]=t,h[8]=n,h[12]=r,h[1]=s,h[5]=o,h[9]=a,h[13]=l,h[2]=c,h[6]=u,h[10]=f,h[14]=d,h[3]=p,h[7]=x,h[11]=y,h[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(e){let t=this.elements,n=e.elements;return t[0]=n[0],t[1]=n[1],t[2]=n[2],t[3]=n[3],t[4]=n[4],t[5]=n[5],t[6]=n[6],t[7]=n[7],t[8]=n[8],t[9]=n[9],t[10]=n[10],t[11]=n[11],t[12]=n[12],t[13]=n[13],t[14]=n[14],t[15]=n[15],this}copyPosition(e){let t=this.elements,n=e.elements;return t[12]=n[12],t[13]=n[13],t[14]=n[14],this}setFromMatrix3(e){let t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,n){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(e,t,n){return this.set(e.x,t.x,n.x,0,e.y,t.y,n.y,0,e.z,t.z,n.z,0,0,0,0,1),this}extractRotation(e){let t=this.elements,n=e.elements,r=1/js.setFromMatrixColumn(e,0).length(),s=1/js.setFromMatrixColumn(e,1).length(),o=1/js.setFromMatrixColumn(e,2).length();return t[0]=n[0]*r,t[1]=n[1]*r,t[2]=n[2]*r,t[3]=0,t[4]=n[4]*s,t[5]=n[5]*s,t[6]=n[6]*s,t[7]=0,t[8]=n[8]*o,t[9]=n[9]*o,t[10]=n[10]*o,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){let t=this.elements,n=e.x,r=e.y,s=e.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(e.order==="XYZ"){let d=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=-l*f,t[8]=c,t[1]=p+x*c,t[5]=d-y*c,t[9]=-a*l,t[2]=y-d*c,t[6]=x+p*c,t[10]=o*l}else if(e.order==="YXZ"){let d=l*u,p=l*f,x=c*u,y=c*f;t[0]=d+y*a,t[4]=x*a-p,t[8]=o*c,t[1]=o*f,t[5]=o*u,t[9]=-a,t[2]=p*a-x,t[6]=y+d*a,t[10]=o*l}else if(e.order==="ZXY"){let d=l*u,p=l*f,x=c*u,y=c*f;t[0]=d-y*a,t[4]=-o*f,t[8]=x+p*a,t[1]=p+x*a,t[5]=o*u,t[9]=y-d*a,t[2]=-o*c,t[6]=a,t[10]=o*l}else if(e.order==="ZYX"){let d=o*u,p=o*f,x=a*u,y=a*f;t[0]=l*u,t[4]=x*c-p,t[8]=d*c+y,t[1]=l*f,t[5]=y*c+d,t[9]=p*c-x,t[2]=-c,t[6]=a*l,t[10]=o*l}else if(e.order==="YZX"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=y-d*f,t[8]=x*f+p,t[1]=f,t[5]=o*u,t[9]=-a*u,t[2]=-c*u,t[6]=p*f+x,t[10]=d-y*f}else if(e.order==="XZY"){let d=o*l,p=o*c,x=a*l,y=a*c;t[0]=l*u,t[4]=-f,t[8]=c*u,t[1]=d*f+y,t[5]=o*u,t[9]=p*f-x,t[2]=x*f-p,t[6]=a*u,t[10]=y*f+d}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(om,e,am)}lookAt(e,t,n){let r=this.elements;return oi.subVectors(e,t),oi.lengthSq()===0&&(oi.z=1),oi.normalize(),zr.crossVectors(n,oi),zr.lengthSq()===0&&(Math.abs(n.z)===1?oi.x+=1e-4:oi.z+=1e-4,oi.normalize(),zr.crossVectors(n,oi)),zr.normalize(),Fl.crossVectors(oi,zr),r[0]=zr.x,r[4]=Fl.x,r[8]=oi.x,r[1]=zr.y,r[5]=Fl.y,r[9]=oi.y,r[2]=zr.z,r[6]=Fl.z,r[10]=oi.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){let n=e.elements,r=t.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],d=n[9],p=n[13],x=n[2],y=n[6],g=n[10],h=n[14],b=n[3],w=n[7],m=n[11],v=n[15],_=r[0],A=r[4],T=r[8],S=r[12],M=r[1],R=r[5],I=r[9],E=r[13],C=r[2],F=r[6],O=r[10],H=r[14],X=r[3],ye=r[7],q=r[11],he=r[15];return s[0]=o*_+a*M+l*C+c*X,s[4]=o*A+a*R+l*F+c*ye,s[8]=o*T+a*I+l*O+c*q,s[12]=o*S+a*E+l*H+c*he,s[1]=u*_+f*M+d*C+p*X,s[5]=u*A+f*R+d*F+p*ye,s[9]=u*T+f*I+d*O+p*q,s[13]=u*S+f*E+d*H+p*he,s[2]=x*_+y*M+g*C+h*X,s[6]=x*A+y*R+g*F+h*ye,s[10]=x*T+y*I+g*O+h*q,s[14]=x*S+y*E+g*H+h*he,s[3]=b*_+w*M+m*C+v*X,s[7]=b*A+w*R+m*F+v*ye,s[11]=b*T+w*I+m*O+v*q,s[15]=b*S+w*E+m*H+v*he,this}multiplyScalar(e){let t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){let e=this.elements,t=e[0],n=e[4],r=e[8],s=e[12],o=e[1],a=e[5],l=e[9],c=e[13],u=e[2],f=e[6],d=e[10],p=e[14],x=e[3],y=e[7],g=e[11],h=e[15];return x*(+s*l*f-r*c*f-s*a*d+n*c*d+r*a*p-n*l*p)+y*(+t*l*p-t*c*d+s*o*d-r*o*p+r*c*u-s*l*u)+g*(+t*c*f-t*a*p-s*o*f+n*o*p+s*a*u-n*c*u)+h*(-r*a*u-t*l*f+t*a*d+r*o*f-n*o*d+n*l*u)}transpose(){let e=this.elements,t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,n){let r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=n),this}invert(){let e=this.elements,t=e[0],n=e[1],r=e[2],s=e[3],o=e[4],a=e[5],l=e[6],c=e[7],u=e[8],f=e[9],d=e[10],p=e[11],x=e[12],y=e[13],g=e[14],h=e[15],b=f*g*c-y*d*c+y*l*p-a*g*p-f*l*h+a*d*h,w=x*d*c-u*g*c-x*l*p+o*g*p+u*l*h-o*d*h,m=u*y*c-x*f*c+x*a*p-o*y*p-u*a*h+o*f*h,v=x*f*l-u*y*l-x*a*d+o*y*d+u*a*g-o*f*g,_=t*b+n*w+r*m+s*v;if(_===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/_;return e[0]=b*A,e[1]=(y*d*s-f*g*s-y*r*p+n*g*p+f*r*h-n*d*h)*A,e[2]=(a*g*s-y*l*s+y*r*c-n*g*c-a*r*h+n*l*h)*A,e[3]=(f*l*s-a*d*s-f*r*c+n*d*c+a*r*p-n*l*p)*A,e[4]=w*A,e[5]=(u*g*s-x*d*s+x*r*p-t*g*p-u*r*h+t*d*h)*A,e[6]=(x*l*s-o*g*s-x*r*c+t*g*c+o*r*h-t*l*h)*A,e[7]=(o*d*s-u*l*s+u*r*c-t*d*c-o*r*p+t*l*p)*A,e[8]=m*A,e[9]=(x*f*s-u*y*s-x*n*p+t*y*p+u*n*h-t*f*h)*A,e[10]=(o*y*s-x*a*s+x*n*c-t*y*c-o*n*h+t*a*h)*A,e[11]=(u*a*s-o*f*s-u*n*c+t*f*c+o*n*p-t*a*p)*A,e[12]=v*A,e[13]=(u*y*r-x*f*r+x*n*d-t*y*d-u*n*g+t*f*g)*A,e[14]=(x*a*r-o*y*r-x*n*l+t*y*l+o*n*g-t*a*g)*A,e[15]=(o*f*r-u*a*r+u*n*l-t*f*l-o*n*d+t*a*d)*A,this}scale(e){let t=this.elements,n=e.x,r=e.y,s=e.z;return t[0]*=n,t[4]*=r,t[8]*=s,t[1]*=n,t[5]*=r,t[9]*=s,t[2]*=n,t[6]*=r,t[10]*=s,t[3]*=n,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){let e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],n=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,n,r))}makeTranslation(e,t,n){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,n,0,0,0,1),this}makeRotationX(e){let t=Math.cos(e),n=Math.sin(e);return this.set(1,0,0,0,0,t,-n,0,0,n,t,0,0,0,0,1),this}makeRotationY(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,0,n,0,0,1,0,0,-n,0,t,0,0,0,0,1),this}makeRotationZ(e){let t=Math.cos(e),n=Math.sin(e);return this.set(t,-n,0,0,n,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){let n=Math.cos(t),r=Math.sin(t),s=1-n,o=e.x,a=e.y,l=e.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(e,t,n){return this.set(e,0,0,0,0,t,0,0,0,0,n,0,0,0,0,1),this}makeShear(e,t,n,r,s,o){return this.set(1,n,s,0,e,1,o,0,t,r,1,0,0,0,0,1),this}compose(e,t,n){let r=this.elements,s=t._x,o=t._y,a=t._z,l=t._w,c=s+s,u=o+o,f=a+a,d=s*c,p=s*u,x=s*f,y=o*u,g=o*f,h=a*f,b=l*c,w=l*u,m=l*f,v=n.x,_=n.y,A=n.z;return r[0]=(1-(y+h))*v,r[1]=(p+m)*v,r[2]=(x-w)*v,r[3]=0,r[4]=(p-m)*_,r[5]=(1-(d+h))*_,r[6]=(g+b)*_,r[7]=0,r[8]=(x+w)*A,r[9]=(g-b)*A,r[10]=(1-(d+y))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,n){let r=this.elements,s=js.set(r[0],r[1],r[2]).length(),o=js.set(r[4],r[5],r[6]).length(),a=js.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],Li.copy(this);let c=1/s,u=1/o,f=1/a;return Li.elements[0]*=c,Li.elements[1]*=c,Li.elements[2]*=c,Li.elements[4]*=u,Li.elements[5]*=u,Li.elements[6]*=u,Li.elements[8]*=f,Li.elements[9]*=f,Li.elements[10]*=f,t.setFromRotationMatrix(Li),n.x=s,n.y=o,n.z=a,this}makePerspective(e,t,n,r,s,o,a=Fi,l=!1){let c=this.elements,u=2*s/(t-e),f=2*s/(n-r),d=(t+e)/(t-e),p=(n+r)/(n-r),x,y;if(l)x=s/(o-s),y=o*s/(o-s);else if(a===Fi)x=-(o+s)/(o-s),y=-2*o*s/(o-s);else if(a===Da)x=-o/(o-s),y=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=d,c[12]=0,c[1]=0,c[5]=f,c[9]=p,c[13]=0,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(e,t,n,r,s,o,a=Fi,l=!1){let c=this.elements,u=2/(t-e),f=2/(n-r),d=-(t+e)/(t-e),p=-(n+r)/(n-r),x,y;if(l)x=1/(o-s),y=o/(o-s);else if(a===Fi)x=-2/(o-s),y=-(o+s)/(o-s);else if(a===Da)x=-1/(o-s),y=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=d,c[1]=0,c[5]=f,c[9]=0,c[13]=p,c[2]=0,c[6]=0,c[10]=x,c[14]=y,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(e){let t=this.elements,n=e.elements;for(let r=0;r<16;r++)if(t[r]!==n[r])return!1;return!0}fromArray(e,t=0){for(let n=0;n<16;n++)this.elements[n]=e[n+t];return this}toArray(e=[],t=0){let n=this.elements;return e[t]=n[0],e[t+1]=n[1],e[t+2]=n[2],e[t+3]=n[3],e[t+4]=n[4],e[t+5]=n[5],e[t+6]=n[6],e[t+7]=n[7],e[t+8]=n[8],e[t+9]=n[9],e[t+10]=n[10],e[t+11]=n[11],e[t+12]=n[12],e[t+13]=n[13],e[t+14]=n[14],e[t+15]=n[15],e}},js=new V,Li=new mt,om=new V(0,0,0),am=new V(1,1,1),zr=new V,Fl=new V,oi=new V,Fd=new mt,Nd=new Yt,xn=class i{constructor(e=0,t=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=n,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,n,r=this._order){return this._x=e,this._y=t,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,n=!0){let r=e.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],d=r[6],p=r[10];switch(t){case"XYZ":this._y=Math.asin(ft(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,p),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(d,c),this._z=0);break;case"YXZ":this._x=Math.asin(-ft(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(ft(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-f,p),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-ft(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(d,p),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(ft(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,p));break;case"XZY":this._z=Math.asin(-ft(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(d,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,n===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,n){return Fd.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Fd,t,n)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Nd.setFromEuler(this),this.setFromQuaternion(Nd,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};xn.DEFAULT_ORDER="XYZ";var Ua=class{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}},lm=0,Bd=new V,Qs=new Yt,pr=new mt,Nl=new V,ya=new V,cm=new V,um=new Yt,Od=new V(1,0,0),zd=new V(0,1,0),kd=new V(0,0,1),Vd={type:"added"},fm={type:"removed"},eo={type:"childadded",child:null},If={type:"childremoved",child:null},Pt=class i extends yr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:lm++}),this.uuid=Hr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let e=new V,t=new xn,n=new Yt,r=new V(1,1,1);function s(){n.setFromEuler(t,!1)}function o(){t.setFromQuaternion(n,void 0,!1)}t._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new mt},normalMatrix:{value:new lt}}),this.matrix=new mt,this.matrixWorld=new mt,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Ua,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.multiply(Qs),this}rotateOnWorldAxis(e,t){return Qs.setFromAxisAngle(e,t),this.quaternion.premultiply(Qs),this}rotateX(e){return this.rotateOnAxis(Od,e)}rotateY(e){return this.rotateOnAxis(zd,e)}rotateZ(e){return this.rotateOnAxis(kd,e)}translateOnAxis(e,t){return Bd.copy(e).applyQuaternion(this.quaternion),this.position.add(Bd.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(Od,e)}translateY(e){return this.translateOnAxis(zd,e)}translateZ(e){return this.translateOnAxis(kd,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(pr.copy(this.matrixWorld).invert())}lookAt(e,t,n){e.isVector3?Nl.copy(e):Nl.set(e,t,n);let r=this.parent;this.updateWorldMatrix(!0,!1),ya.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?pr.lookAt(ya,Nl,this.up):pr.lookAt(Nl,ya,this.up),this.quaternion.setFromRotationMatrix(pr),r&&(pr.extractRotation(r.matrixWorld),Qs.setFromRotationMatrix(pr),this.quaternion.premultiply(Qs.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Vd),eo.child=e,this.dispatchEvent(eo),eo.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent(fm),If.child=e,this.dispatchEvent(If),If.child=null),this}removeFromParent(){let e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),pr.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),pr.multiply(e.parent.matrixWorld)),e.applyMatrix4(pr),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Vd),eo.child=e,this.dispatchEvent(eo),eo.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(e,t);if(o!==void 0)return o}}getObjectsByProperty(e,t,n=[]){this[e]===t&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(e,t,n);return n}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,e,cm),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(ya,um,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);let t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].traverseVisible(e)}traverseAncestors(e){let t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);let t=this.children;for(let n=0,r=t.length;n<r;n++)t[n].updateMatrixWorld(e)}updateWorldMatrix(e,t){let n=this.parent;if(e===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){let t=e===void 0||typeof e=="string",n={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(e),r.indirectTexture=this._indirectTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(e.shapes,f)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(e.materials,this.material[l]));r.material=a}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(e.animations,l))}}if(t){let a=o(e.geometries),l=o(e.materials),c=o(e.textures),u=o(e.images),f=o(e.shapes),d=o(e.skeletons),p=o(e.animations),x=o(e.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),d.length>0&&(n.skeletons=d),p.length>0&&(n.animations=p),x.length>0&&(n.nodes=x)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let n=0;n<e.children.length;n++){let r=e.children[n];this.add(r.clone())}return this}};Pt.DEFAULT_UP=new V(0,1,0);Pt.DEFAULT_MATRIX_AUTO_UPDATE=!0;Pt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ui=new V,mr=new V,Pf=new V,gr=new V,to=new V,no=new V,Gd=new V,Df=new V,Lf=new V,Uf=new V,Ff=new Rt,Nf=new Rt,Bf=new Rt,xr=class i{constructor(e=new V,t=new V,n=new V){this.a=e,this.b=t,this.c=n}static getNormal(e,t,n,r){r.subVectors(n,t),Ui.subVectors(e,t),r.cross(Ui);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,n,r,s){Ui.subVectors(r,t),mr.subVectors(n,t),Pf.subVectors(e,t);let o=Ui.dot(Ui),a=Ui.dot(mr),l=Ui.dot(Pf),c=mr.dot(mr),u=mr.dot(Pf),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let d=1/f,p=(c*l-a*u)*d,x=(o*u-a*l)*d;return s.set(1-p-x,x,p)}static containsPoint(e,t,n,r){return this.getBarycoord(e,t,n,r,gr)===null?!1:gr.x>=0&&gr.y>=0&&gr.x+gr.y<=1}static getInterpolation(e,t,n,r,s,o,a,l){return this.getBarycoord(e,t,n,r,gr)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,gr.x),l.addScaledVector(o,gr.y),l.addScaledVector(a,gr.z),l)}static getInterpolatedAttribute(e,t,n,r,s,o){return Ff.setScalar(0),Nf.setScalar(0),Bf.setScalar(0),Ff.fromBufferAttribute(e,t),Nf.fromBufferAttribute(e,n),Bf.fromBufferAttribute(e,r),o.setScalar(0),o.addScaledVector(Ff,s.x),o.addScaledVector(Nf,s.y),o.addScaledVector(Bf,s.z),o}static isFrontFacing(e,t,n,r){return Ui.subVectors(n,t),mr.subVectors(e,t),Ui.cross(mr).dot(r)<0}set(e,t,n){return this.a.copy(e),this.b.copy(t),this.c.copy(n),this}setFromPointsAndIndices(e,t,n,r){return this.a.copy(e[t]),this.b.copy(e[n]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,n,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,n),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return Ui.subVectors(this.c,this.b),mr.subVectors(this.a,this.b),Ui.cross(mr).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return i.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return i.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,n,r,s){return i.getInterpolation(e,this.a,this.b,this.c,t,n,r,s)}containsPoint(e){return i.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return i.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){let n=this.a,r=this.b,s=this.c,o,a;to.subVectors(r,n),no.subVectors(s,n),Df.subVectors(e,n);let l=to.dot(Df),c=no.dot(Df);if(l<=0&&c<=0)return t.copy(n);Lf.subVectors(e,r);let u=to.dot(Lf),f=no.dot(Lf);if(u>=0&&f<=u)return t.copy(r);let d=l*f-u*c;if(d<=0&&l>=0&&u<=0)return o=l/(l-u),t.copy(n).addScaledVector(to,o);Uf.subVectors(e,s);let p=to.dot(Uf),x=no.dot(Uf);if(x>=0&&p<=x)return t.copy(s);let y=p*c-l*x;if(y<=0&&c>=0&&x<=0)return a=c/(c-x),t.copy(n).addScaledVector(no,a);let g=u*x-p*f;if(g<=0&&f-u>=0&&p-x>=0)return Gd.subVectors(s,r),a=(f-u)/(f-u+(p-x)),t.copy(r).addScaledVector(Gd,a);let h=1/(g+y+d);return o=y*h,a=d*h,t.copy(n).addScaledVector(to,o).addScaledVector(no,a)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}},$p={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},kr={h:0,s:0,l:0},Bl={h:0,s:0,l:0};function Of(i,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?i+(e-i)*6*t:t<1/2?e:t<2/3?i+(e-i)*6*(2/3-t):i}var qe=class{constructor(e,t,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,n)}set(e,t,n){if(t===void 0&&n===void 0){let r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,n);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=Et){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,vt.colorSpaceToWorking(this,t),this}setRGB(e,t,n,r=vt.workingColorSpace){return this.r=e,this.g=t,this.b=n,vt.colorSpaceToWorking(this,r),this}setHSL(e,t,n,r=vt.workingColorSpace){if(e=tm(e,1),t=ft(t,0,1),n=ft(n,0,1),t===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+t):n+t-n*t,o=2*n-s;this.r=Of(o,s,e+1/3),this.g=Of(o,s,e),this.b=Of(o,s,e-1/3)}return vt.colorSpaceToWorking(this,r),this}setStyle(e,t=Et){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(o===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=Et){let n=$p[e.toLowerCase()];return n!==void 0?this.setHex(n,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}copyLinearToSRGB(e){return this.r=ho(e.r),this.g=ho(e.g),this.b=ho(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=Et){return vt.workingToColorSpace(Fn.copy(this),e),Math.round(ft(Fn.r*255,0,255))*65536+Math.round(ft(Fn.g*255,0,255))*256+Math.round(ft(Fn.b*255,0,255))}getHexString(e=Et){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=vt.workingColorSpace){vt.workingToColorSpace(Fn.copy(this),t);let n=Fn.r,r=Fn.g,s=Fn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=vt.workingColorSpace){return vt.workingToColorSpace(Fn.copy(this),t),e.r=Fn.r,e.g=Fn.g,e.b=Fn.b,e}getStyle(e=Et){vt.workingToColorSpace(Fn.copy(this),e);let t=Fn.r,n=Fn.g,r=Fn.b;return e!==Et?`color(${e} ${t.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(e,t,n){return this.getHSL(kr),this.setHSL(kr.h+e,kr.s+t,kr.l+n)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,n){return this.r=e.r+(t.r-e.r)*n,this.g=e.g+(t.g-e.g)*n,this.b=e.b+(t.b-e.b)*n,this}lerpHSL(e,t){this.getHSL(kr),e.getHSL(Bl);let n=_f(kr.h,Bl.h,t),r=_f(kr.s,Bl.s,t),s=_f(kr.l,Bl.l,t);return this.setHSL(n,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){let t=this.r,n=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*n+s[6]*r,this.g=s[1]*t+s[4]*n+s[7]*r,this.b=s[2]*t+s[5]*n+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Fn=new qe;qe.NAMES=$p;var hm=0,bi=class extends yr{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:hm++}),this.uuid=Hr(),this.name="",this.type="Material",this.blending=ds,this.side=Ni,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=sc,this.blendDst=oc,this.blendEquation=Wr,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new qe(0,0,0),this.blendAlpha=0,this.depthFunc=ps,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=jf,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=hs,this.stencilZFail=hs,this.stencilZPass=hs,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(let t in e){let n=e[t];if(n===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}let r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[t]=n}}toJSON(e){let t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(e).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(e).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(e).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(e).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(e).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(e).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(e).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ds&&(n.blending=this.blending),this.side!==Ni&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==sc&&(n.blendSrc=this.blendSrc),this.blendDst!==oc&&(n.blendDst=this.blendDst),this.blendEquation!==Wr&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ps&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==jf&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==hs&&(n.stencilFail=this.stencilFail),this.stencilZFail!==hs&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==hs&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(t){let s=r(e.textures),o=r(e.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;let t=e.clippingPlanes,n=null;if(t!==null){let r=t.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=t[s].clone()}return this.clippingPlanes=n,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}},bt=class extends bi{constructor(e){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}};var an=new V,Ol=new ke,dm=0,at=class{constructor(e,t,n=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:dm++}),this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=n,this.usage=lc,this.updateRanges=[],this.gpuType=zi,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,n){e*=this.itemSize,n*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[n+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,n=this.count;t<n;t++)Ol.fromBufferAttribute(this,t),Ol.applyMatrix3(e),this.setXY(t,Ol.x,Ol.y);else if(this.itemSize===3)for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix3(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyMatrix4(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyMatrix4(e),this.setXYZ(t,an.x,an.y,an.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.applyNormalMatrix(e),this.setXYZ(t,an.x,an.y,an.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)an.fromBufferAttribute(this,t),an.transformDirection(e),this.setXYZ(t,an.x,an.y,an.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let n=this.array[e*this.itemSize+t];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.array[e*this.itemSize+t]=n,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=Ji(t,this.array)),t}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=Ji(t,this.array)),t}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=Ji(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=Ji(t,this.array)),t}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,n){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.array[e+0]=t,this.array[e+1]=n,this}setXYZ(e,t,n,r){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e*=this.itemSize,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.array[e+0]=t,this.array[e+1]=n,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==lc&&(e.usage=this.usage),e}};var Fa=class extends at{constructor(e,t,n){super(new Uint16Array(e),t,n)}};var Na=class extends at{constructor(e,t,n){super(new Uint32Array(e),t,n)}};var et=class extends at{constructor(e,t,n){super(new Float32Array(e),t,n)}},pm=0,yi=new mt,zf=new Pt,io=new V,ai=new $i,_a=new $i,gn=new V,ot=class i extends yr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:pm++}),this.uuid=Hr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(xh(e)?Na:Fa)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,n=0){this.groups.push({start:e,count:t,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){let t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new lt().getNormalMatrix(e);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return yi.makeRotationFromQuaternion(e),this.applyMatrix4(yi),this}rotateX(e){return yi.makeRotationX(e),this.applyMatrix4(yi),this}rotateY(e){return yi.makeRotationY(e),this.applyMatrix4(yi),this}rotateZ(e){return yi.makeRotationZ(e),this.applyMatrix4(yi),this}translate(e,t,n){return yi.makeTranslation(e,t,n),this.applyMatrix4(yi),this}scale(e,t,n){return yi.makeScale(e,t,n),this.applyMatrix4(yi),this}lookAt(e){return zf.lookAt(e),zf.updateMatrix(),this.applyMatrix4(zf.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(io).negate(),this.translate(io.x,io.y,io.z),this}setFromPoints(e){let t=this.getAttribute("position");if(t===void 0){let n=[];for(let r=0,s=e.length;r<s;r++){let o=e[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new et(n,3))}else{let n=Math.min(e.length,t.count);for(let r=0;r<n;r++){let s=e[r];t.setXYZ(r,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new $i);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new V(-1/0,-1/0,-1/0),new V(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let n=0,r=t.length;n<r;n++){let s=t[n];ai.setFromBufferAttribute(s),this.morphTargetsRelative?(gn.addVectors(this.boundingBox.min,ai.min),this.boundingBox.expandByPoint(gn),gn.addVectors(this.boundingBox.max,ai.max),this.boundingBox.expandByPoint(gn)):(this.boundingBox.expandByPoint(ai.min),this.boundingBox.expandByPoint(ai.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new ji);let e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new V,1/0);return}if(e){let n=this.boundingSphere.center;if(ai.setFromBufferAttribute(e),t)for(let s=0,o=t.length;s<o;s++){let a=t[s];_a.setFromBufferAttribute(a),this.morphTargetsRelative?(gn.addVectors(ai.min,_a.min),ai.expandByPoint(gn),gn.addVectors(ai.max,_a.max),ai.expandByPoint(gn)):(ai.expandByPoint(_a.min),ai.expandByPoint(_a.max))}ai.getCenter(n);let r=0;for(let s=0,o=e.count;s<o;s++)gn.fromBufferAttribute(e,s),r=Math.max(r,n.distanceToSquared(gn));if(t)for(let s=0,o=t.length;s<o;s++){let a=t[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)gn.fromBufferAttribute(a,c),l&&(io.fromBufferAttribute(e,c),gn.add(io)),r=Math.max(r,n.distanceToSquared(gn))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new at(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new V,l[T]=new V;let c=new V,u=new V,f=new V,d=new ke,p=new ke,x=new ke,y=new V,g=new V;function h(T,S,M){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,S),f.fromBufferAttribute(n,M),d.fromBufferAttribute(s,T),p.fromBufferAttribute(s,S),x.fromBufferAttribute(s,M),u.sub(c),f.sub(c),p.sub(d),x.sub(d);let R=1/(p.x*x.y-x.x*p.y);isFinite(R)&&(y.copy(u).multiplyScalar(x.y).addScaledVector(f,-p.y).multiplyScalar(R),g.copy(f).multiplyScalar(p.x).addScaledVector(u,-x.x).multiplyScalar(R),a[T].add(y),a[S].add(y),a[M].add(y),l[T].add(g),l[S].add(g),l[M].add(g))}let b=this.groups;b.length===0&&(b=[{start:0,count:e.count}]);for(let T=0,S=b.length;T<S;++T){let M=b[T],R=M.start,I=M.count;for(let E=R,C=R+I;E<C;E+=3)h(e.getX(E+0),e.getX(E+1),e.getX(E+2))}let w=new V,m=new V,v=new V,_=new V;function A(T){v.fromBufferAttribute(r,T),_.copy(v);let S=a[T];w.copy(S),w.sub(v.multiplyScalar(v.dot(S))).normalize(),m.crossVectors(_,S);let R=m.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,R)}for(let T=0,S=b.length;T<S;++T){let M=b[T],R=M.start,I=M.count;for(let E=R,C=R+I;E<C;E+=3)A(e.getX(E+0)),A(e.getX(E+1)),A(e.getX(E+2))}}computeVertexNormals(){let e=this.index,t=this.getAttribute("position");if(t!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new at(new Float32Array(t.count*3),3),this.setAttribute("normal",n);else for(let d=0,p=n.count;d<p;d++)n.setXYZ(d,0,0,0);let r=new V,s=new V,o=new V,a=new V,l=new V,c=new V,u=new V,f=new V;if(e)for(let d=0,p=e.count;d<p;d+=3){let x=e.getX(d+0),y=e.getX(d+1),g=e.getX(d+2);r.fromBufferAttribute(t,x),s.fromBufferAttribute(t,y),o.fromBufferAttribute(t,g),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,x),l.fromBufferAttribute(n,y),c.fromBufferAttribute(n,g),a.add(u),l.add(u),c.add(u),n.setXYZ(x,a.x,a.y,a.z),n.setXYZ(y,l.x,l.y,l.z),n.setXYZ(g,c.x,c.y,c.z)}else for(let d=0,p=t.count;d<p;d+=3)r.fromBufferAttribute(t,d+0),s.fromBufferAttribute(t,d+1),o.fromBufferAttribute(t,d+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(d+0,u.x,u.y,u.z),n.setXYZ(d+1,u.x,u.y,u.z),n.setXYZ(d+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let e=this.attributes.normal;for(let t=0,n=e.count;t<n;t++)gn.fromBufferAttribute(e,t),gn.normalize(),e.setXYZ(t,gn.x,gn.y,gn.z)}toNonIndexed(){function e(a,l){let c=a.array,u=a.itemSize,f=a.normalized,d=new c.constructor(l.length*u),p=0,x=0;for(let y=0,g=l.length;y<g;y++){a.isInterleavedBufferAttribute?p=l[y]*a.data.stride+a.offset:p=l[y]*u;for(let h=0;h<u;h++)d[x++]=c[p++]}return new at(d,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let t=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=e(l,n);t.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let d=c[u],p=e(d,n);l.push(p)}t.morphAttributes[a]=l}t.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){let e={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};let t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});let n=this.attributes;for(let l in n){let c=n[l];e.data.attributes[l]=c.toJSON(e.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,d=c.length;f<d;f++){let p=c[f];u.push(p.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(e.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(e.data.boundingSphere=a.toJSON()),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let t={};this.name=e.name;let n=e.index;n!==null&&this.setIndex(n.clone());let r=e.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(t))}let s=e.morphAttributes;for(let c in s){let u=[],f=s[c];for(let d=0,p=f.length;d<p;d++)u.push(f[d].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;let o=e.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=e.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Hd=new mt,us=new vo,zl=new ji,Wd=new V,kl=new V,Vl=new V,Gl=new V,kf=new V,Hl=new V,Xd=new V,Wl=new V,tt=class extends Pt{constructor(e=new ot,t=new bt){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(e,t){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;t.fromBufferAttribute(r,e);let a=this.morphTargetInfluences;if(s&&a){Hl.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(kf.fromBufferAttribute(f,e),o?Hl.addScaledVector(kf,u):Hl.addScaledVector(kf.sub(t),u))}t.add(Hl)}return t}raycast(e,t){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),zl.copy(n.boundingSphere),zl.applyMatrix4(s),us.copy(e.ray).recast(e.near),!(zl.containsPoint(us.origin)===!1&&(us.intersectSphere(zl,Wd)===null||us.origin.distanceToSquared(Wd)>(e.far-e.near)**2))&&(Hd.copy(s).invert(),us.copy(e.ray).applyMatrix4(Hd),!(n.boundingBox!==null&&us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(e,t,us)))}_computeIntersections(e,t,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,d=s.groups,p=s.drawRange;if(a!==null)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let g=d[x],h=o[g.materialIndex],b=Math.max(g.start,p.start),w=Math.min(a.count,Math.min(g.start+g.count,p.start+p.count));for(let m=b,v=w;m<v;m+=3){let _=a.getX(m),A=a.getX(m+1),T=a.getX(m+2);r=Xl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(a.count,p.start+p.count);for(let g=x,h=y;g<h;g+=3){let b=a.getX(g),w=a.getX(g+1),m=a.getX(g+2);r=Xl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let x=0,y=d.length;x<y;x++){let g=d[x],h=o[g.materialIndex],b=Math.max(g.start,p.start),w=Math.min(l.count,Math.min(g.start+g.count,p.start+p.count));for(let m=b,v=w;m<v;m+=3){let _=m,A=m+1,T=m+2;r=Xl(this,h,e,n,c,u,f,_,A,T),r&&(r.faceIndex=Math.floor(m/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{let x=Math.max(0,p.start),y=Math.min(l.count,p.start+p.count);for(let g=x,h=y;g<h;g+=3){let b=g,w=g+1,m=g+2;r=Xl(this,o,e,n,c,u,f,b,w,m),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}};function mm(i,e,t,n,r,s,o,a){let l;if(e.side===En?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,e.side===Ni,a),l===null)return null;Wl.copy(a),Wl.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Wl);return c<t.near||c>t.far?null:{distance:c,point:Wl.clone(),object:i}}function Xl(i,e,t,n,r,s,o,a,l,c){i.getVertexPosition(a,kl),i.getVertexPosition(l,Vl),i.getVertexPosition(c,Gl);let u=mm(i,e,t,n,kl,Vl,Gl,Xd);if(u){let f=new V;xr.getBarycoord(Xd,kl,Vl,Gl,f),r&&(u.uv=xr.getInterpolatedAttribute(r,a,l,c,f,new ke)),s&&(u.uv1=xr.getInterpolatedAttribute(s,a,l,c,f,new ke)),o&&(u.normal=xr.getInterpolatedAttribute(o,a,l,c,f,new V),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let d={a,b:l,c,normal:new V,materialIndex:0};xr.getNormal(kl,Vl,Gl,d.normal),u.face=d,u.barycoord=f}return u}var Qt=class i extends ot{constructor(e=1,t=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],d=0,p=0;x("z","y","x",-1,-1,n,t,e,o,s,0),x("z","y","x",1,-1,n,t,-e,o,s,1),x("x","z","y",1,1,e,n,t,r,o,2),x("x","z","y",1,-1,e,n,-t,r,o,3),x("x","y","z",1,-1,e,t,n,r,s,4),x("x","y","z",-1,-1,e,t,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new et(c,3)),this.setAttribute("normal",new et(u,3)),this.setAttribute("uv",new et(f,2));function x(y,g,h,b,w,m,v,_,A,T,S){let M=m/A,R=v/T,I=m/2,E=v/2,C=_/2,F=A+1,O=T+1,H=0,X=0,ye=new V;for(let q=0;q<O;q++){let he=q*R-E;for(let le=0;le<F;le++){let ne=le*M-I;ye[y]=ne*b,ye[g]=he*w,ye[h]=C,c.push(ye.x,ye.y,ye.z),ye[y]=0,ye[g]=0,ye[h]=_>0?1:-1,u.push(ye.x,ye.y,ye.z),f.push(le/A),f.push(1-q/T),H+=1}}for(let q=0;q<T;q++)for(let he=0;he<A;he++){let le=d+he+F*q,ne=d+he+F*(q+1),_e=d+(he+1)+F*(q+1),se=d+(he+1)+F*q;l.push(le,ne,se),l.push(ne,_e,se),X+=6}a.addGroup(p,X,S),p+=X,d+=H}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}};function ws(i){let e={};for(let t in i){e[t]={};for(let n in i[t]){let r=i[t][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][n]=null):e[t][n]=r.clone():Array.isArray(r)?e[t][n]=r.slice():e[t][n]=r}}return e}function On(i){let e={};for(let t=0;t<i.length;t++){let n=ws(i[t]);for(let r in n)e[r]=n[r]}return e}function gm(i){let e=[];for(let t=0;t<i.length;t++)e.push(i[t].clone());return e}function vh(i){let e=i.getRenderTarget();return e===null?i.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:vt.workingColorSpace}var jp={clone:ws,merge:On},xm=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,vm=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Mt=class extends bi{constructor(e){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=xm,this.fragmentShader=vm,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=ws(e.uniforms),this.uniformsGroups=gm(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){let t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?t.uniforms[r]={type:"t",value:o.toJSON(e).uuid}:o&&o.isColor?t.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?t.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?t.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?t.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?t.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?t.uniforms[r]={type:"m4",value:o.toArray()}:t.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(t.extensions=n),t}},Ba=class extends Pt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new mt,this.projectionMatrix=new mt,this.projectionMatrixInverse=new mt,this.coordinateSystem=Fi,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Vr=new V,qd=new ke,Yd=new ke,wn=class extends Ba{constructor(e=50,t=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){let t=.5*this.getFilmHeight()/e;this.fov=cc*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){let e=Math.tan(yf*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cc*2*Math.atan(Math.tan(yf*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,n){Vr.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(Vr.x,Vr.y).multiplyScalar(-e/Vr.z),Vr.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Vr.x,Vr.y).multiplyScalar(-e/Vr.z)}getViewSize(e,t){return this.getViewBounds(e,qd,Yd),t.subVectors(Yd,qd)}setViewOffset(e,t,n,r,s,o){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=this.near,t=e*Math.tan(yf*.5*this.fov)/this.zoom,n=2*t,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,t-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=e*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-n,e,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}},ro=-90,so=1,dc=class extends Pt{constructor(e,t,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new wn(ro,so,e,t);r.layers=this.layers,this.add(r);let s=new wn(ro,so,e,t);s.layers=this.layers,this.add(s);let o=new wn(ro,so,e,t);o.layers=this.layers,this.add(o);let a=new wn(ro,so,e,t);a.layers=this.layers,this.add(a);let l=new wn(ro,so,e,t);l.layers=this.layers,this.add(l);let c=new wn(ro,so,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let e=this.coordinateSystem,t=this.children.concat(),[n,r,s,o,a,l]=t;for(let c of t)this.remove(c);if(e===Fi)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===Da)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(let c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=e.getRenderTarget(),d=e.getActiveCubeFace(),p=e.getActiveMipmapLevel(),x=e.xr.enabled;e.xr.enabled=!1;let y=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,e.setRenderTarget(n,0,r),e.render(t,s),e.setRenderTarget(n,1,r),e.render(t,o),e.setRenderTarget(n,2,r),e.render(t,a),e.setRenderTarget(n,3,r),e.render(t,l),e.setRenderTarget(n,4,r),e.render(t,c),n.texture.generateMipmaps=y,e.setRenderTarget(n,5,r),e.render(t,u),e.setRenderTarget(f,d,p),e.xr.enabled=x,n.texture.needsPMREMUpdate=!0}},Oa=class extends Nn{constructor(e=[],t=Ms,n,r,s,o,a,l,c,u){super(e,t,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}},pc=class extends _i{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;let n={width:e,height:e,depth:1},r=[n,n,n,n,n,n];this.texture=new Oa(r),this._setTextureOptions(t),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new Qt(5,5,5),s=new Mt({name:"CubemapFromEquirect",uniforms:ws(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:En,blending:br});s.uniforms.tEquirect.value=t;let o=new tt(r,s),a=t.minFilter;return t.minFilter===Cn&&(t.minFilter=qt),new dc(1,10,this).update(e,o),t.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(e,t=!0,n=!0,r=!0){let s=e.getRenderTarget();for(let o=0;o<6;o++)e.setRenderTarget(this,o),e.clear(t,n,r);e.setRenderTarget(s)}},_t=class extends Pt{constructor(){super(),this.isGroup=!0,this.type="Group"}},ym={type:"move"},yo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new _t,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new _t,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new V,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new V),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new _t,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new V,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new V),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){let t=this._hand;if(t)for(let n of e.hand.values())this._getHandJoint(t,n)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){o=!0;for(let y of e.hand.values()){let g=t.getJointPose(y,n),h=this._getHandJoint(c,y);g!==null&&(h.matrix.fromArray(g.transform.matrix),h.matrix.decompose(h.position,h.rotation,h.scale),h.matrixWorldNeedsUpdate=!0,h.jointRadius=g.radius),h.visible=g!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],d=u.position.distanceTo(f.position),p=.02,x=.005;c.inputState.pinching&&d>p+x?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&d<=p-x&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=t.getPose(e.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(ym)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){let n=new _t;n.matrixAutoUpdate=!1,n.visible=!1,e.joints[t.jointName]=n,e.add(n)}return e.joints[t.jointName]}},za=class i{constructor(e,t=25e-5){this.isFogExp2=!0,this.name="",this.color=new qe(e),this.density=t}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var _o=class extends Pt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new xn,this.environmentIntensity=1,this.environmentRotation=new xn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){let t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}},ka=class{constructor(e,t){this.isInterleavedBuffer=!0,this.array=e,this.stride=t,this.count=e!==void 0?e.length/t:0,this.usage=lc,this.updateRanges=[],this.version=0,this.uuid=Hr()}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.array=new e.array.constructor(e.array),this.count=e.count,this.stride=e.stride,this.usage=e.usage,this}copyAt(e,t,n){e*=this.stride,n*=t.stride;for(let r=0,s=this.stride;r<s;r++)this.array[e+r]=t.array[n+r];return this}set(e,t=0){return this.array.set(e,t),this}clone(e){e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let t=new this.array.constructor(e.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(t,this.stride);return n.setUsage(this.usage),n}onUpload(e){return this.onUploadCallback=e,this}toJSON(e){return e.arrayBuffers===void 0&&(e.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Hr()),e.arrayBuffers[this.array.buffer._uuid]===void 0&&(e.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},Hn=new V,bo=class i{constructor(e,t,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=e,this.itemSize=t,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(e){this.data.needsUpdate=e}applyMatrix4(e){for(let t=0,n=this.data.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyMatrix4(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}applyNormalMatrix(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.applyNormalMatrix(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}transformDirection(e){for(let t=0,n=this.count;t<n;t++)Hn.fromBufferAttribute(this,t),Hn.transformDirection(e),this.setXYZ(t,Hn.x,Hn.y,Hn.z);return this}getComponent(e,t){let n=this.array[e*this.data.stride+this.offset+t];return this.normalized&&(n=Ji(n,this.array)),n}setComponent(e,t,n){return this.normalized&&(n=Lt(n,this.array)),this.data.array[e*this.data.stride+this.offset+t]=n,this}setX(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset]=t,this}setY(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+1]=t,this}setZ(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+2]=t,this}setW(e,t){return this.normalized&&(t=Lt(t,this.array)),this.data.array[e*this.data.stride+this.offset+3]=t,this}getX(e){let t=this.data.array[e*this.data.stride+this.offset];return this.normalized&&(t=Ji(t,this.array)),t}getY(e){let t=this.data.array[e*this.data.stride+this.offset+1];return this.normalized&&(t=Ji(t,this.array)),t}getZ(e){let t=this.data.array[e*this.data.stride+this.offset+2];return this.normalized&&(t=Ji(t,this.array)),t}getW(e){let t=this.data.array[e*this.data.stride+this.offset+3];return this.normalized&&(t=Ji(t,this.array)),t}setXY(e,t,n){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this}setXYZ(e,t,n,r){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this}setXYZW(e,t,n,r,s){return e=e*this.data.stride+this.offset,this.normalized&&(t=Lt(t,this.array),n=Lt(n,this.array),r=Lt(r,this.array),s=Lt(s,this.array)),this.data.array[e+0]=t,this.data.array[e+1]=n,this.data.array[e+2]=r,this.data.array[e+3]=s,this}clone(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return new at(new this.array.constructor(t),this.itemSize,this.normalized)}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.clone(e)),new i(e.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(e){if(e===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let t=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)t.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:t,normalized:this.normalized}}else return e.interleavedBuffers===void 0&&(e.interleavedBuffers={}),e.interleavedBuffers[this.data.uuid]===void 0&&(e.interleavedBuffers[this.data.uuid]=this.data.toJSON(e)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Mo=class extends bi{constructor(e){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.rotation=e.rotation,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},oo,ba=new V,ao=new V,lo=new V,co=new ke,Ma=new ke,Qp=new mt,ql=new V,Sa=new V,Yl=new V,Zd=new ke,Vf=new ke,Jd=new ke,Va=class extends Pt{constructor(e=new Mo){if(super(),this.isSprite=!0,this.type="Sprite",oo===void 0){oo=new ot;let t=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new ka(t,5);oo.setIndex([0,1,2,0,2,3]),oo.setAttribute("position",new bo(n,3,0,!1)),oo.setAttribute("uv",new bo(n,2,3,!1))}this.geometry=oo,this.material=e,this.center=new ke(.5,.5),this.count=1}raycast(e,t){e.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),ao.setFromMatrixScale(this.matrixWorld),Qp.copy(e.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(e.camera.matrixWorldInverse,this.matrixWorld),lo.setFromMatrixPosition(this.modelViewMatrix),e.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&ao.multiplyScalar(-lo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Zl(ql.set(-.5,-.5,0),lo,o,ao,r,s),Zl(Sa.set(.5,-.5,0),lo,o,ao,r,s),Zl(Yl.set(.5,.5,0),lo,o,ao,r,s),Zd.set(0,0),Vf.set(1,0),Jd.set(1,1);let a=e.ray.intersectTriangle(ql,Sa,Yl,!1,ba);if(a===null&&(Zl(Sa.set(-.5,.5,0),lo,o,ao,r,s),Vf.set(0,1),a=e.ray.intersectTriangle(ql,Yl,Sa,!1,ba),a===null))return;let l=e.ray.origin.distanceTo(ba);l<e.near||l>e.far||t.push({distance:l,point:ba.clone(),uv:xr.getInterpolation(ba,ql,Sa,Yl,Zd,Vf,Jd,new ke),face:null,object:this})}copy(e,t){return super.copy(e,t),e.center!==void 0&&this.center.copy(e.center),this.material=e.material,this}};function Zl(i,e,t,n,r,s){co.subVectors(i,t).addScalar(.5).multiply(n),r!==void 0?(Ma.x=s*co.x-r*co.y,Ma.y=r*co.x+s*co.y):Ma.copy(co),i.copy(e),i.x+=Ma.x,i.y+=Ma.y,i.applyMatrix4(Qp)}var An=class extends Nn{constructor(e=null,t=1,n=1,r,s,o,a,l,c=jn,u=jn,f,d){super(null,o,a,l,c,u,r,s,f,d),this.isDataTexture=!0,this.image={data:e,width:t,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var rn=class extends at{constructor(e,t,n,r=1){super(e,t,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){let e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}},uo=new mt,Kd=new mt,Jl=[],$d=new $i,_m=new mt,wa=new tt,Ta=new ji,vn=class extends tt{constructor(e,t,n){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new rn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,_m)}computeBoundingBox(){let e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new $i),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),$d.copy(e.boundingBox).applyMatrix4(uo),this.boundingBox.union($d)}computeBoundingSphere(){let e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new ji),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<t;n++)this.getMatrixAt(n,uo),Ta.copy(e.boundingSphere).applyMatrix4(uo),this.boundingSphere.union(Ta)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){let n=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=e*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(e,t){let n=this.matrixWorld,r=this.count;if(wa.geometry=this.geometry,wa.material=this.material,wa.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Ta.copy(this.boundingSphere),Ta.applyMatrix4(n),e.ray.intersectsSphere(Ta)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,uo),Kd.multiplyMatrices(n,uo),wa.matrixWorld=Kd,wa.raycast(e,Jl);for(let o=0,a=Jl.length;o<a;o++){let l=Jl[o];l.instanceId=s,l.object=this,t.push(l)}Jl.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new rn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){let n=t.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new An(new Float32Array(r*this.count),r,this.count,Lo,zi));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*e;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},Gf=new V,bm=new V,Mm=new lt,Zi=class{constructor(e=new V(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,n,r){return this.normal.set(e,t,n),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,n){let r=Gf.subVectors(n,t).cross(bm.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){let e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){let n=e.delta(Gf),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;let s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(n,s)}intersectsLine(e){let t=this.distanceToPoint(e.start),n=this.distanceToPoint(e.end);return t<0&&n>0||n<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){let n=t||Mm.getNormalMatrix(e),r=this.coplanarPoint(Gf).applyMatrix4(e),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}},fs=new ji,Sm=new ke(.5,.5),Kl=new V,So=class{constructor(e=new Zi,t=new Zi,n=new Zi,r=new Zi,s=new Zi,o=new Zi){this.planes=[e,t,n,r,s,o]}set(e,t,n,r,s,o){let a=this.planes;return a[0].copy(e),a[1].copy(t),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(e){let t=this.planes;for(let n=0;n<6;n++)t[n].copy(e.planes[n]);return this}setFromProjectionMatrix(e,t=Fi,n=!1){let r=this.planes,s=e.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],d=s[6],p=s[7],x=s[8],y=s[9],g=s[10],h=s[11],b=s[12],w=s[13],m=s[14],v=s[15];if(r[0].setComponents(c-o,p-u,h-x,v-b).normalize(),r[1].setComponents(c+o,p+u,h+x,v+b).normalize(),r[2].setComponents(c+a,p+f,h+y,v+w).normalize(),r[3].setComponents(c-a,p-f,h-y,v-w).normalize(),n)r[4].setComponents(l,d,g,m).normalize(),r[5].setComponents(c-l,p-d,h-g,v-m).normalize();else if(r[4].setComponents(c-l,p-d,h-g,v-m).normalize(),t===Fi)r[5].setComponents(c+l,p+d,h+g,v+m).normalize();else if(t===Da)r[5].setComponents(l,d,g,m).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),fs.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{let t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),fs.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(fs)}intersectsSprite(e){fs.center.set(0,0,0);let t=Sm.distanceTo(e.center);return fs.radius=.7071067811865476+t,fs.applyMatrix4(e.matrixWorld),this.intersectsSphere(fs)}intersectsSphere(e){let t=this.planes,n=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(e){let t=this.planes;for(let n=0;n<6;n++){let r=t[n];if(Kl.x=r.normal.x>0?e.max.x:e.min.x,Kl.y=r.normal.y>0?e.max.y:e.min.y,Kl.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Kl)<0)return!1}return!0}containsPoint(e){let t=this.planes;for(let n=0;n<6;n++)if(t[n].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var wo=class extends bi{constructor(e){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new qe(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.linewidth=e.linewidth,this.linecap=e.linecap,this.linejoin=e.linejoin,this.fog=e.fog,this}},mc=new V,gc=new V,jd=new mt,Aa=new vo,$l=new ji,Hf=new V,Qd=new V,xc=class extends Pt{constructor(e=new ot,t=new wo){super(),this.isLine=!0,this.type="Line",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[0];for(let r=1,s=t.count;r<s;r++)mc.fromBufferAttribute(t,r-1),gc.fromBufferAttribute(t,r),n[r]=n[r-1],n[r]+=mc.distanceTo(gc);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),$l.copy(n.boundingSphere),$l.applyMatrix4(r),$l.radius+=s,e.ray.intersectsSphere($l)===!1)return;jd.copy(r).invert(),Aa.copy(e.ray).applyMatrix4(jd);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,d=n.attributes.position;if(u!==null){let p=Math.max(0,o.start),x=Math.min(u.count,o.start+o.count);for(let y=p,g=x-1;y<g;y+=c){let h=u.getX(y),b=u.getX(y+1),w=jl(this,e,Aa,l,h,b,y);w&&t.push(w)}if(this.isLineLoop){let y=u.getX(x-1),g=u.getX(p),h=jl(this,e,Aa,l,y,g,x-1);h&&t.push(h)}}else{let p=Math.max(0,o.start),x=Math.min(d.count,o.start+o.count);for(let y=p,g=x-1;y<g;y+=c){let h=jl(this,e,Aa,l,y,y+1,y);h&&t.push(h)}if(this.isLineLoop){let y=jl(this,e,Aa,l,x-1,p,x-1);y&&t.push(y)}}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function jl(i,e,t,n,r,s,o){let a=i.geometry.attributes.position;if(mc.fromBufferAttribute(a,r),gc.fromBufferAttribute(a,s),t.distanceSqToSegment(mc,gc,Hf,Qd)>n)return;Hf.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Hf);if(!(c<e.near||c>e.far))return{distance:c,point:Qd.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var ep=new V,tp=new V,Ga=class extends xc{constructor(e,t){super(e,t),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let e=this.geometry;if(e.index===null){let t=e.attributes.position,n=[];for(let r=0,s=t.count;r<s;r+=2)ep.fromBufferAttribute(t,r),tp.fromBufferAttribute(t,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+ep.distanceTo(tp);e.setAttribute("lineDistance",new et(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var To=class extends bi{constructor(e){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new qe(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}},np=new mt,Qf=new vo,Ql=new ji,ec=new V,_r=class extends Pt{constructor(e=new ot,t=new To){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){let n=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Ql.copy(n.boundingSphere),Ql.applyMatrix4(r),Ql.radius+=s,e.ray.intersectsSphere(Ql)===!1)return;np.copy(r).invert(),Qf.copy(e.ray).applyMatrix4(np);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let d=Math.max(0,o.start),p=Math.min(c.count,o.start+o.count);for(let x=d,y=p;x<y;x++){let g=c.getX(x);ec.fromBufferAttribute(f,g),ip(ec,g,l,r,e,t,this)}}else{let d=Math.max(0,o.start),p=Math.min(f.count,o.start+o.count);for(let x=d,y=p;x<y;x++)ec.fromBufferAttribute(f,x),ip(ec,x,l,r,e,t,this)}}updateMorphTargets(){let t=this.geometry.morphAttributes,n=Object.keys(t);if(n.length>0){let r=t[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function ip(i,e,t,n,r,s,o){let a=Qf.distanceSqToPoint(i);if(a<t){let l=new V;Qf.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:o})}}var yn=class extends Nn{constructor(e,t,n,r,s,o,a,l,c){super(e,t,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},gs=class extends Nn{constructor(e,t,n=tr,r,s,o,a=jn,l=jn,c,u=po,f=1){if(u!==po&&u!==Do)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let d={width:e,height:t,depth:f};super(d,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.source=new xo(Object.assign({},e.image)),this.compareFunction=e.compareFunction,this}toJSON(e){let t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}},Ha=class extends Nn{constructor(e=null){super(),this.sourceTexture=e,this.isExternalTexture=!0}copy(e){return super.copy(e),this.sourceTexture=e.sourceTexture,this}};var Qi=class i extends ot{constructor(e=1,t=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],d=[],p=[],x=0,y=[],g=n/2,h=0;b(),o===!1&&(e>0&&w(!0),t>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function b(){let m=new V,v=new V,_=0,A=(t-e)/n;for(let T=0;T<=s;T++){let S=[],M=T/s,R=M*(t-e)+e;for(let I=0;I<=r;I++){let E=I/r,C=E*l+a,F=Math.sin(C),O=Math.cos(C);v.x=R*F,v.y=-M*n+g,v.z=R*O,f.push(v.x,v.y,v.z),m.set(F,A,O).normalize(),d.push(m.x,m.y,m.z),p.push(E,1-M),S.push(x++)}y.push(S)}for(let T=0;T<r;T++)for(let S=0;S<s;S++){let M=y[S][T],R=y[S+1][T],I=y[S+1][T+1],E=y[S][T+1];(e>0||S!==0)&&(u.push(M,R,E),_+=3),(t>0||S!==s-1)&&(u.push(R,I,E),_+=3)}c.addGroup(h,_,0),h+=_}function w(m){let v=x,_=new ke,A=new V,T=0,S=m===!0?e:t,M=m===!0?1:-1;for(let I=1;I<=r;I++)f.push(0,g*M,0),d.push(0,M,0),p.push(.5,.5),x++;let R=x;for(let I=0;I<=r;I++){let C=I/r*l+a,F=Math.cos(C),O=Math.sin(C);A.x=S*O,A.y=g*M,A.z=S*F,f.push(A.x,A.y,A.z),d.push(0,M,0),_.x=F*.5+.5,_.y=O*.5*M+.5,p.push(_.x,_.y),x++}for(let I=0;I<r;I++){let E=v+I,C=R+I;m===!0?u.push(C,C+1,E):u.push(C+1,C,E),T+=3}c.addGroup(h,T,m===!0?1:2),h+=T}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}};var Mi=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(e,t){let n=this.getUtoTmapping(e);return this.getPoint(n,t)}getPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPoint(n/e));return t}getSpacedPoints(e=5){let t=[];for(let n=0;n<=e;n++)t.push(this.getPointAt(n/e));return t}getLength(){let e=this.getLengths();return e[e.length-1]}getLengths(e=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===e+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let t=[],n,r=this.getPoint(0),s=0;t.push(0);for(let o=1;o<=e;o++)n=this.getPoint(o/e),s+=n.distanceTo(r),t.push(s),r=n;return this.cacheArcLengths=t,t}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(e,t=null){let n=this.getLengths(),r=0,s=n.length,o;t?o=t:o=e*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],d=n[r+1]-u,p=(o-u)/d;return(r+p)/(s-1)}getTangent(e,t){let r=e-1e-4,s=e+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=t||(o.isVector2?new ke:new V);return l.copy(a).sub(o).normalize(),l}getTangentAt(e,t){let n=this.getUtoTmapping(e);return this.getTangent(n,t)}computeFrenetFrames(e,t=!1){let n=new V,r=[],s=[],o=[],a=new V,l=new mt;for(let p=0;p<=e;p++){let x=p/e;r[p]=this.getTangentAt(x,new V)}s[0]=new V,o[0]=new V;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),d=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),d<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let p=1;p<=e;p++){if(s[p]=s[p-1].clone(),o[p]=o[p-1].clone(),a.crossVectors(r[p-1],r[p]),a.length()>Number.EPSILON){a.normalize();let x=Math.acos(ft(r[p-1].dot(r[p]),-1,1));s[p].applyMatrix4(l.makeRotationAxis(a,x))}o[p].crossVectors(r[p],s[p])}if(t===!0){let p=Math.acos(ft(s[0].dot(s[e]),-1,1));p/=e,r[0].dot(a.crossVectors(s[0],s[e]))>0&&(p=-p);for(let x=1;x<=e;x++)s[x].applyMatrix4(l.makeRotationAxis(r[x],p*x)),o[x].crossVectors(r[x],s[x])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}toJSON(){let e={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return e.arcLengthDivisions=this.arcLengthDivisions,e.type=this.type,e}fromJSON(e){return this.arcLengthDivisions=e.arcLengthDivisions,this}},Wa=class extends Mi{constructor(e=0,t=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=e,this.aY=t,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(e,t=new ke){let n=t,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+e*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),d=l-this.aX,p=c-this.aY;l=d*u-p*f+this.aX,c=d*f+p*u+this.aY}return n.set(l,c)}copy(e){return super.copy(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}toJSON(){let e=super.toJSON();return e.aX=this.aX,e.aY=this.aY,e.xRadius=this.xRadius,e.yRadius=this.yRadius,e.aStartAngle=this.aStartAngle,e.aEndAngle=this.aEndAngle,e.aClockwise=this.aClockwise,e.aRotation=this.aRotation,e}fromJSON(e){return super.fromJSON(e),this.aX=e.aX,this.aY=e.aY,this.xRadius=e.xRadius,this.yRadius=e.yRadius,this.aStartAngle=e.aStartAngle,this.aEndAngle=e.aEndAngle,this.aClockwise=e.aClockwise,this.aRotation=e.aRotation,this}},vc=class extends Wa{constructor(e,t,n,r,s,o){super(e,t,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function yh(){let i=0,e=0,t=0,n=0;function r(s,o,a,l){i=s,e=a,t=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let d=(o-s)/c-(a-s)/(c+u)+(a-o)/u,p=(a-o)/u-(l-o)/(u+f)+(l-a)/f;d*=u,p*=u,r(o,a,d,p)},calc:function(s){let o=s*s,a=o*s;return i+e*s+t*o+n*a}}}var tc=new V,Wf=new yh,Xf=new yh,qf=new yh,li=class extends Mi{constructor(e=[],t=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=e,this.closed=t,this.curveType=n,this.tension=r}getPoint(e,t=new V){let n=t,r=this.points,s=r.length,o=(s-(this.closed?0:1))*e,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(tc.subVectors(r[0],r[1]).add(r[0]),c=tc);let f=r[a%s],d=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(tc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=tc),this.curveType==="centripetal"||this.curveType==="chordal"){let p=this.curveType==="chordal"?.5:.25,x=Math.pow(c.distanceToSquared(f),p),y=Math.pow(f.distanceToSquared(d),p),g=Math.pow(d.distanceToSquared(u),p);y<1e-4&&(y=1),x<1e-4&&(x=y),g<1e-4&&(g=y),Wf.initNonuniformCatmullRom(c.x,f.x,d.x,u.x,x,y,g),Xf.initNonuniformCatmullRom(c.y,f.y,d.y,u.y,x,y,g),qf.initNonuniformCatmullRom(c.z,f.z,d.z,u.z,x,y,g)}else this.curveType==="catmullrom"&&(Wf.initCatmullRom(c.x,f.x,d.x,u.x,this.tension),Xf.initCatmullRom(c.y,f.y,d.y,u.y,this.tension),qf.initCatmullRom(c.z,f.z,d.z,u.z,this.tension));return n.set(Wf.calc(l),Xf.calc(l),qf.calc(l)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e.closed=this.closed,e.curveType=this.curveType,e.tension=this.tension,e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new V().fromArray(r))}return this.closed=e.closed,this.curveType=e.curveType,this.tension=e.tension,this}};function rp(i,e,t,n,r){let s=(n-e)*.5,o=(r-t)*.5,a=i*i,l=i*a;return(2*t-2*n+s+o)*l+(-3*t+3*n-2*s-o)*a+s*i+t}function wm(i,e){let t=1-i;return t*t*e}function Tm(i,e){return 2*(1-i)*i*e}function Am(i,e){return i*i*e}function Ca(i,e,t,n){return wm(i,e)+Tm(i,t)+Am(i,n)}function Em(i,e){let t=1-i;return t*t*t*e}function Cm(i,e){let t=1-i;return 3*t*t*i*e}function Rm(i,e){return 3*(1-i)*i*i*e}function Im(i,e){return i*i*i*e}function Ra(i,e,t,n,r){return Em(i,e)+Cm(i,t)+Rm(i,n)+Im(i,r)}var yc=class extends Mi{constructor(e=new ke,t=new ke,n=new ke,r=new ke){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new ke){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},_c=class extends Mi{constructor(e=new V,t=new V,n=new V,r=new V){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=e,this.v1=t,this.v2=n,this.v3=r}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(Ra(e,r.x,s.x,o.x,a.x),Ra(e,r.y,s.y,o.y,a.y),Ra(e,r.z,s.z,o.z,a.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this.v3.copy(e.v3),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e.v3=this.v3.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this.v3.fromArray(e.v3),this}},bc=class extends Mi{constructor(e=new ke,t=new ke){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=e,this.v2=t}getPoint(e,t=new ke){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new ke){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Mc=class extends Mi{constructor(e=new V,t=new V){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=e,this.v2=t}getPoint(e,t=new V){let n=t;return e===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(e).add(this.v1)),n}getPointAt(e,t){return this.getPoint(e,t)}getTangent(e,t=new V){return t.subVectors(this.v2,this.v1).normalize()}getTangentAt(e,t){return this.getTangent(e,t)}copy(e){return super.copy(e),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Sc=class extends Mi{constructor(e=new ke,t=new ke,n=new ke){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new ke){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},Xa=class extends Mi{constructor(e=new V,t=new V,n=new V){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=e,this.v1=t,this.v2=n}getPoint(e,t=new V){let n=t,r=this.v0,s=this.v1,o=this.v2;return n.set(Ca(e,r.x,s.x,o.x),Ca(e,r.y,s.y,o.y),Ca(e,r.z,s.z,o.z)),n}copy(e){return super.copy(e),this.v0.copy(e.v0),this.v1.copy(e.v1),this.v2.copy(e.v2),this}toJSON(){let e=super.toJSON();return e.v0=this.v0.toArray(),e.v1=this.v1.toArray(),e.v2=this.v2.toArray(),e}fromJSON(e){return super.fromJSON(e),this.v0.fromArray(e.v0),this.v1.fromArray(e.v1),this.v2.fromArray(e.v2),this}},wc=class extends Mi{constructor(e=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=e}getPoint(e,t=new ke){let n=t,r=this.points,s=(r.length-1)*e,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(rp(a,l.x,c.x,u.x,f.x),rp(a,l.y,c.y,u.y,f.y)),n}copy(e){super.copy(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(r.clone())}return this}toJSON(){let e=super.toJSON();e.points=[];for(let t=0,n=this.points.length;t<n;t++){let r=this.points[t];e.points.push(r.toArray())}return e}fromJSON(e){super.fromJSON(e),this.points=[];for(let t=0,n=e.points.length;t<n;t++){let r=e.points[t];this.points.push(new ke().fromArray(r))}return this}},Pm=Object.freeze({__proto__:null,ArcCurve:vc,CatmullRomCurve3:li,CubicBezierCurve:yc,CubicBezierCurve3:_c,EllipseCurve:Wa,LineCurve:bc,LineCurve3:Mc,QuadraticBezierCurve:Sc,QuadraticBezierCurve3:Xa,SplineCurve:wc});var Bi=class i extends ot{constructor(e=[new ke(0,-.5),new ke(.5,0),new ke(0,.5)],t=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:e,segments:t,phiStart:n,phiLength:r},t=Math.floor(t),r=ft(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/t,f=new V,d=new ke,p=new V,x=new V,y=new V,g=0,h=0;for(let b=0;b<=e.length-1;b++)switch(b){case 0:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-g,p.z=h*0,y.copy(p),p.normalize(),l.push(p.x,p.y,p.z);break;case e.length-1:l.push(y.x,y.y,y.z);break;default:g=e[b+1].x-e[b].x,h=e[b+1].y-e[b].y,p.x=h*1,p.y=-g,p.z=h*0,x.copy(p),p.x+=y.x,p.y+=y.y,p.z+=y.z,p.normalize(),l.push(p.x,p.y,p.z),y.copy(x)}for(let b=0;b<=t;b++){let w=n+b*u*r,m=Math.sin(w),v=Math.cos(w);for(let _=0;_<=e.length-1;_++){f.x=e[_].x*m,f.y=e[_].y,f.z=e[_].x*v,o.push(f.x,f.y,f.z),d.x=b/t,d.y=_/(e.length-1),a.push(d.x,d.y);let A=l[3*_+0]*m,T=l[3*_+1],S=l[3*_+0]*v;c.push(A,T,S)}}for(let b=0;b<t;b++)for(let w=0;w<e.length-1;w++){let m=w+b*e.length,v=m,_=m+e.length,A=m+e.length+1,T=m+1;s.push(v,_,T),s.push(A,T,_)}this.setIndex(s),this.setAttribute("position",new et(o,3)),this.setAttribute("uv",new et(a,2)),this.setAttribute("normal",new et(c,3))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.points,e.segments,e.phiStart,e.phiLength)}};var Ot=class i extends ot{constructor(e=1,t=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:n,heightSegments:r};let s=e/2,o=t/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=e/a,d=t/l,p=[],x=[],y=[],g=[];for(let h=0;h<u;h++){let b=h*d-o;for(let w=0;w<c;w++){let m=w*f-s;x.push(m,-b,0),y.push(0,0,1),g.push(w/a),g.push(1-h/l)}}for(let h=0;h<l;h++)for(let b=0;b<a;b++){let w=b+c*h,m=b+c*(h+1),v=b+1+c*(h+1),_=b+1+c*h;p.push(w,m,_),p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.width,e.height,e.widthSegments,e.heightSegments)}},xs=class i extends ot{constructor(e=.5,t=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:e,outerRadius:t,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=e,d=(t-e)/r,p=new V,x=new ke;for(let y=0;y<=r;y++){for(let g=0;g<=n;g++){let h=s+g/n*o;p.x=f*Math.cos(h),p.y=f*Math.sin(h),l.push(p.x,p.y,p.z),c.push(0,0,1),x.x=(p.x/t+1)/2,x.y=(p.y/t+1)/2,u.push(x.x,x.y)}f+=d}for(let y=0;y<r;y++){let g=y*(n+1);for(let h=0;h<n;h++){let b=h+g,w=b,m=b+n+1,v=b+n+2,_=b+1;a.push(w,m,_),a.push(m,v,_)}}this.setIndex(a),this.setAttribute("position",new et(l,3)),this.setAttribute("normal",new et(c,3)),this.setAttribute("uv",new et(u,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.innerRadius,e.outerRadius,e.thetaSegments,e.phiSegments,e.thetaStart,e.thetaLength)}};var ln=class i extends ot{constructor(e=1,t=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},t=Math.max(3,Math.floor(t)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new V,d=new V,p=[],x=[],y=[],g=[];for(let h=0;h<=n;h++){let b=[],w=h/n,m=0;h===0&&o===0?m=.5/t:h===n&&l===Math.PI&&(m=-.5/t);for(let v=0;v<=t;v++){let _=v/t;f.x=-e*Math.cos(r+_*s)*Math.sin(o+w*a),f.y=e*Math.cos(o+w*a),f.z=e*Math.sin(r+_*s)*Math.sin(o+w*a),x.push(f.x,f.y,f.z),d.copy(f).normalize(),y.push(d.x,d.y,d.z),g.push(_+m,1-w),b.push(c++)}u.push(b)}for(let h=0;h<n;h++)for(let b=0;b<t;b++){let w=u[h][b+1],m=u[h][b],v=u[h+1][b],_=u[h+1][b+1];(h!==0||o>0)&&p.push(w,m,_),(h!==n-1||l<Math.PI)&&p.push(m,v,_)}this.setIndex(p),this.setAttribute("position",new et(x,3)),this.setAttribute("normal",new et(y,3)),this.setAttribute("uv",new et(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}};var Ct=class i extends ot{constructor(e=1,t=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:e,tube:t,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new V,f=new V,d=new V;for(let p=0;p<=n;p++)for(let x=0;x<=r;x++){let y=x/r*s,g=p/n*Math.PI*2;f.x=(e+t*Math.cos(g))*Math.cos(y),f.y=(e+t*Math.cos(g))*Math.sin(y),f.z=t*Math.sin(g),a.push(f.x,f.y,f.z),u.x=e*Math.cos(y),u.y=e*Math.sin(y),d.subVectors(f,u).normalize(),l.push(d.x,d.y,d.z),c.push(x/r),c.push(p/n)}for(let p=1;p<=n;p++)for(let x=1;x<=r;x++){let y=(r+1)*p+x-1,g=(r+1)*(p-1)+x-1,h=(r+1)*(p-1)+x,b=(r+1)*p+x;o.push(y,g,b),o.push(g,h,b)}this.setIndex(o),this.setAttribute("position",new et(a,3)),this.setAttribute("normal",new et(l,3)),this.setAttribute("uv",new et(c,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new i(e.radius,e.tube,e.radialSegments,e.tubularSegments,e.arc)}};var Xr=class i extends ot{constructor(e=new Xa(new V(-1,-1,0),new V(-1,1,0),new V(1,1,0)),t=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:e,tubularSegments:t,radius:n,radialSegments:r,closed:s};let o=e.computeFrenetFrames(t,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new V,l=new V,c=new ke,u=new V,f=[],d=[],p=[],x=[];y(),this.setIndex(x),this.setAttribute("position",new et(f,3)),this.setAttribute("normal",new et(d,3)),this.setAttribute("uv",new et(p,2));function y(){for(let w=0;w<t;w++)g(w);g(s===!1?t:0),b(),h()}function g(w){u=e.getPointAt(w/t,u);let m=o.normals[w],v=o.binormals[w];for(let _=0;_<=r;_++){let A=_/r*Math.PI*2,T=Math.sin(A),S=-Math.cos(A);l.x=S*m.x+T*v.x,l.y=S*m.y+T*v.y,l.z=S*m.z+T*v.z,l.normalize(),d.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function h(){for(let w=1;w<=t;w++)for(let m=1;m<=r;m++){let v=(r+1)*(w-1)+(m-1),_=(r+1)*w+(m-1),A=(r+1)*w+m,T=(r+1)*(w-1)+m;x.push(v,_,T),x.push(_,A,T)}}function b(){for(let w=0;w<=t;w++)for(let m=0;m<=r;m++)c.x=w/t,c.y=m/r,p.push(c.x,c.y)}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}toJSON(){let e=super.toJSON();return e.path=this.parameters.path.toJSON(),e}static fromJSON(e){return new i(new Pm[e.path.type]().fromJSON(e.path),e.tubularSegments,e.radius,e.radialSegments,e.closed)}};var ht=class extends bi{constructor(e){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new qe(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}};var qa=class extends bi{constructor(e){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new qe(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new qe(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=Cu,this.normalScale=new ke(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new xn,this.combine=Xc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}},Tc=class extends bi{constructor(e){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=zp,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}},Ac=class extends bi{constructor(e){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}};function nc(i,e){return!i||i.constructor===e?i:typeof e.BYTES_PER_ELEMENT=="number"?new e(i):Array.prototype.slice.call(i)}function Dm(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var vs=class{constructor(e,t,n,r){this.parameterPositions=e,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new t.constructor(n),this.sampleValues=t,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(e){let t=this.parameterPositions,n=this._cachedIndex,r=t[n],s=t[n-1];n:{e:{let o;t:{i:if(!(e<r)){for(let a=n+2;;){if(r===void 0){if(e<s)break i;return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=t[++n],e<r)break e}o=t.length;break t}if(!(e>=s)){let a=t[1];e<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=t[--n-1],e>=s)break e}o=n,n=0;break t}break n}for(;n<o;){let a=n+o>>>1;e<t[a]?o=a:n=a+1}if(r=t[n],s=t[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=t.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,e,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(e){let t=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=e*r;for(let o=0;o!==r;++o)t[o]=n[s+o];return t}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Ec=class extends vs{constructor(e,t,n,r){super(e,t,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Jf,endingEnd:Jf}}intervalChanged_(e,t,n){let r=this.parameterPositions,s=e-2,o=e+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Kf:s=e,a=2*t-n;break;case $f:s=r.length-2,a=t+r[s]-r[s+1];break;default:s=e,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Kf:o=e,l=2*n-t;break;case $f:o=1,l=n+r[1]-r[0];break;default:o=e-1,l=t}let c=(n-t)*.5,u=this.valueSize;this._weightPrev=c/(t-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,d=this._weightPrev,p=this._weightNext,x=(n-t)/(r-t),y=x*x,g=y*x,h=-d*g+2*d*y-d*x,b=(1+d)*g+(-1.5-2*d)*y+(-.5+d)*x+1,w=(-1-p)*g+(1.5+p)*y+.5*x,m=p*g-p*y;for(let v=0;v!==a;++v)s[v]=h*o[u+v]+b*o[c+v]+w*o[l+v]+m*o[f+v];return s}},Cc=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=e*a,c=l-a,u=(n-t)/(r-t),f=1-u;for(let d=0;d!==a;++d)s[d]=o[c+d]*f+o[l+d]*u;return s}},Rc=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e){return this.copySampleValue_(e-1)}},ci=class{constructor(e,t,n,r){if(e===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(t===void 0||t.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+e);this.name=e,this.times=nc(t,this.TimeBufferType),this.values=nc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(e){let t=e.constructor,n;if(t.toJSON!==this.toJSON)n=t.toJSON(e);else{n={name:e.name,times:nc(e.times,Array),values:nc(e.values,Array)};let r=e.getInterpolation();r!==e.DefaultInterpolation&&(n.interpolation=r)}return n.type=e.ValueTypeName,n}InterpolantFactoryMethodDiscrete(e){return new Rc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodLinear(e){return new Cc(this.times,this.values,this.getValueSize(),e)}InterpolantFactoryMethodSmooth(e){return new Ec(this.times,this.values,this.getValueSize(),e)}setInterpolation(e){let t;switch(e){case Ia:t=this.InterpolantFactoryMethodDiscrete;break;case ac:t=this.InterpolantFactoryMethodLinear;break;case ic:t=this.InterpolantFactoryMethodSmooth;break}if(t===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(e!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=t,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ia;case this.InterpolantFactoryMethodLinear:return ac;case this.InterpolantFactoryMethodSmooth:return ic}}getValueSize(){return this.values.length/this.times.length}shift(e){if(e!==0){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]+=e}return this}scale(e){if(e!==1){let t=this.times;for(let n=0,r=t.length;n!==r;++n)t[n]*=e}return this}trim(e,t){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<e;)++s;for(;o!==-1&&n[o]>t;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let e=!0,t=this.getValueSize();t-Math.floor(t)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),e=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),e=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),e=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),e=!1;break}o=l}if(r!==void 0&&Dm(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),e=!1;break}}return e}optimize(){let e=this.times.slice(),t=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===ic,s=e.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=e[a],u=e[a+1];if(c!==u&&(a!==1||c!==e[0]))if(r)l=!0;else{let f=a*n,d=f-n,p=f+n;for(let x=0;x!==n;++x){let y=t[f+x];if(y!==t[d+x]||y!==t[p+x]){l=!0;break}}}if(l){if(a!==o){e[o]=e[a];let f=a*n,d=o*n;for(let p=0;p!==n;++p)t[d+p]=t[f+p]}++o}}if(s>0){e[o]=e[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)t[l+c]=t[a+c];++o}return o!==e.length?(this.times=e.slice(0,o),this.values=t.slice(0,o*n)):(this.times=e,this.values=t),this}clone(){let e=this.times.slice(),t=this.values.slice(),n=this.constructor,r=new n(this.name,e,t);return r.createInterpolant=this.createInterpolant,r}};ci.prototype.ValueTypeName="";ci.prototype.TimeBufferType=Float32Array;ci.prototype.ValueBufferType=Float32Array;ci.prototype.DefaultInterpolation=ac;var qr=class extends ci{constructor(e,t,n){super(e,t,n)}};qr.prototype.ValueTypeName="bool";qr.prototype.ValueBufferType=Array;qr.prototype.DefaultInterpolation=Ia;qr.prototype.InterpolantFactoryMethodLinear=void 0;qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ic=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}};Ic.prototype.ValueTypeName="color";var Pc=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}};Pc.prototype.ValueTypeName="number";var Dc=class extends vs{constructor(e,t,n,r){super(e,t,n,r)}interpolate_(e,t,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-t)/(r-t),c=e*a;for(let u=c+a;c!==u;c+=4)Yt.slerpFlat(s,0,o,c-a,o,c,l);return s}},Ya=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}InterpolantFactoryMethodLinear(e){return new Dc(this.times,this.values,this.getValueSize(),e)}};Ya.prototype.ValueTypeName="quaternion";Ya.prototype.InterpolantFactoryMethodSmooth=void 0;var Yr=class extends ci{constructor(e,t,n){super(e,t,n)}};Yr.prototype.ValueTypeName="string";Yr.prototype.ValueBufferType=Array;Yr.prototype.DefaultInterpolation=Ia;Yr.prototype.InterpolantFactoryMethodLinear=void 0;Yr.prototype.InterpolantFactoryMethodSmooth=void 0;var Lc=class extends ci{constructor(e,t,n,r){super(e,t,n,r)}};Lc.prototype.ValueTypeName="vector";var rc={enabled:!1,files:{},add:function(i,e){this.enabled!==!1&&(this.files[i]=e)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},Uc=class{constructor(e,t,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,d=c.length;f<d;f+=2){let p=c[f],x=c[f+1];if(p.global&&(p.lastIndex=0),p.test(u))return x}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},e0=new Uc,Ao=class{constructor(e){this.manager=e!==void 0?e:e0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){let n=this;return new Promise(function(r,s){n.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}abort(){return this}};Ao.DEFAULT_MATERIAL_NAME="__DEFAULT";var fo=new WeakMap,Fc=class extends Ao{constructor(e){super(e)}load(e,t,n,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);let s=this,o=rc.get(`image:${e}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(e),setTimeout(function(){t&&t(o),s.manager.itemEnd(e)},0);else{let f=fo.get(o);f===void 0&&(f=[],fo.set(o,f)),f.push({onLoad:t,onError:r})}return o}let a=mo("img");function l(){u(),t&&t(this);let f=fo.get(this)||[];for(let d=0;d<f.length;d++){let p=f[d];p.onLoad&&p.onLoad(this)}fo.delete(this),s.manager.itemEnd(e)}function c(f){u(),r&&r(f),rc.remove(`image:${e}`);let d=fo.get(this)||[];for(let p=0;p<d.length;p++){let x=d[p];x.onError&&x.onError(f)}fo.delete(this),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),rc.add(`image:${e}`,a),s.manager.itemStart(e),a.src=e,a}};var ys=class extends Ao{constructor(e){super(e)}load(e,t,n,r){let s=new Nn,o=new Fc(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(e,function(a){s.image=a,s.needsUpdate=!0,t!==void 0&&t(s)},n,r),s}},Eo=class extends Pt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new qe(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){let t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}},Za=class extends Eo{constructor(e,t,n){super(e,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new qe(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}},Yf=new mt,sp=new V,op=new V,Nc=class{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new ke(512,512),this.mapType=Oi,this.map=null,this.mapPass=null,this.matrix=new mt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new So,this._frameExtents=new ke(1,1),this._viewportCount=1,this._viewports=[new Rt(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){let t=this.camera,n=this.matrix;sp.setFromMatrixPosition(e.matrixWorld),t.position.copy(sp),op.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(op),t.updateMatrixWorld(),Yf.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Yf,t.coordinateSystem,t.reversedDepth),t.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Yf)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.autoUpdate=e.autoUpdate,this.needsUpdate=e.needsUpdate,this.normalBias=e.normalBias,this.blurSamples=e.blurSamples,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}};var ap=new mt,Ea=new V,Zf=new V,eh=class extends Nc{constructor(){super(new wn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new ke(4,2),this._viewportCount=6,this._viewports=[new Rt(2,1,1,1),new Rt(0,1,1,1),new Rt(3,1,1,1),new Rt(1,1,1,1),new Rt(3,0,1,1),new Rt(1,0,1,1)],this._cubeDirections=[new V(1,0,0),new V(-1,0,0),new V(0,0,1),new V(0,0,-1),new V(0,1,0),new V(0,-1,0)],this._cubeUps=[new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,1,0),new V(0,0,1),new V(0,0,-1)]}updateMatrices(e,t=0){let n=this.camera,r=this.matrix,s=e.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),Ea.setFromMatrixPosition(e.matrixWorld),n.position.copy(Ea),Zf.copy(n.position),Zf.add(this._cubeDirections[t]),n.up.copy(this._cubeUps[t]),n.lookAt(Zf),n.updateMatrixWorld(),r.makeTranslation(-Ea.x,-Ea.y,-Ea.z),ap.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ap,n.coordinateSystem,n.reversedDepth)}},_s=class extends Eo{constructor(e,t,n=0,r=2){super(e,t),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new eh}get power(){return this.intensity*4*Math.PI}set power(e){this.intensity=e/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(e,t){return super.copy(e,t),this.distance=e.distance,this.decay=e.decay,this.shadow=e.shadow.clone(),this}},bs=class extends Ba{constructor(e=-1,t=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-e,o=n+e,a=r+t,l=r-t;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){let t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}},th=class extends Nc{constructor(){super(new bs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},Ja=class extends Eo{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Pt.DEFAULT_UP),this.updateMatrix(),this.target=new Pt,this.shadow=new th}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}};var Qn=class extends ot{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(e){return super.copy(e),this.instanceCount=e.instanceCount,this}toJSON(){let e=super.toJSON();return e.instanceCount=this.instanceCount,e.isInstancedBufferGeometry=!0,e}};var Bc=class extends wn{constructor(e=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=e}};var _h="\\[\\]\\.:\\/",Lm=new RegExp("["+_h+"]","g"),bh="[^"+_h+"]",Um="[^"+_h.replace("\\.","")+"]",Fm=/((?:WC+[\/:])*)/.source.replace("WC",bh),Nm=/(WCOD+)?/.source.replace("WCOD",Um),Bm=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",bh),Om=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",bh),zm=new RegExp("^"+Fm+Nm+Bm+Om+"$"),km=["material","materials","bones","map"],nh=class{constructor(e,t,n){let r=n||Ht.parseTrackName(t);this._targetGroup=e,this._bindings=e.subscribe_(t,r)}getValue(e,t){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(e,t)}setValue(e,t){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(e,t)}bind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].bind()}unbind(){let e=this._bindings;for(let t=this._targetGroup.nCachedObjects_,n=e.length;t!==n;++t)e[t].unbind()}},Ht=class i{constructor(e,t,n){this.path=t,this.parsedPath=n||i.parseTrackName(t),this.node=i.findNode(e,this.parsedPath.nodeName),this.rootNode=e,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(e,t,n){return e&&e.isAnimationObjectGroup?new i.Composite(e,t,n):new i(e,t,n)}static sanitizeNodeName(e){return e.replace(/\s/g,"_").replace(Lm,"")}static parseTrackName(e){let t=zm.exec(e);if(t===null)throw new Error("PropertyBinding: Cannot parse trackName: "+e);let n={nodeName:t[2],objectName:t[3],objectIndex:t[4],propertyName:t[5],propertyIndex:t[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);km.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+e);return n}static findNode(e,t){if(t===void 0||t===""||t==="."||t===-1||t===e.name||t===e.uuid)return e;if(e.skeleton){let n=e.skeleton.getBoneByName(t);if(n!==void 0)return n}if(e.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===t||a.uuid===t)return a;let l=n(a.children);if(l)return l}return null},r=n(e.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(e,t){e[t]=this.targetObject[this.propertyName]}_getValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)e[t++]=n[r]}_getValue_arrayElement(e,t){e[t]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(e,t){this.resolvedProperty.toArray(e,t)}_setValue_direct(e,t){this.targetObject[this.propertyName]=e[t]}_setValue_direct_setNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(e,t){this.targetObject[this.propertyName]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++]}_setValue_array_setNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(e,t){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=e[t++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(e,t){this.resolvedProperty[this.propertyIndex]=e[t]}_setValue_arrayElement_setNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty[this.propertyIndex]=e[t],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(e,t){this.resolvedProperty.fromArray(e,t)}_setValue_fromArray_setNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(e,t){this.resolvedProperty.fromArray(e,t),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(e,t){this.bind(),this.getValue(e,t)}_setValue_unbound(e,t){this.bind(),this.setValue(e,t)}bind(){let e=this.node,t=this.parsedPath,n=t.objectName,r=t.propertyName,s=t.propertyIndex;if(e||(e=i.findNode(this.rootNode,t.nodeName),this.node=e),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!e){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=t.objectIndex;switch(n){case"materials":if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}e=e.material.materials;break;case"bones":if(!e.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}e=e.skeleton.bones;for(let u=0;u<e.length;u++)if(e[u].name===c){c=u;break}break;case"map":if("map"in e){e=e.map;break}if(!e.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!e.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}e=e.material.map;break;default:if(e[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}e=e[n]}if(c!==void 0){if(e[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,e);return}e=e[c]}}let o=e[r];if(o===void 0){let c=t.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",e);return}let a=this.Versioning.None;this.targetObject=e,e.isMaterial===!0?a=this.Versioning.NeedsUpdate:e.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!e.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!e.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}e.morphTargetDictionary[s]!==void 0&&(s=e.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Ht.Composite=nh;Ht.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Ht.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Ht.prototype.GetterByBindingType=[Ht.prototype._getValue_direct,Ht.prototype._getValue_array,Ht.prototype._getValue_arrayElement,Ht.prototype._getValue_toArray];Ht.prototype.SetterByBindingTypeAndVersioning=[[Ht.prototype._setValue_direct,Ht.prototype._setValue_direct_setNeedsUpdate,Ht.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_array,Ht.prototype._setValue_array_setNeedsUpdate,Ht.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_arrayElement,Ht.prototype._setValue_arrayElement_setNeedsUpdate,Ht.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Ht.prototype._setValue_fromArray,Ht.prototype._setValue_fromArray_setNeedsUpdate,Ht.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var S3=new Float32Array(1);function Mh(i,e,t,n){let r=Vm(n);switch(t){case hh:return i*e;case Lo:return i*e/r.components*r.byteLength;case $c:return i*e/r.components*r.byteLength;case ph:return i*e*2/r.components*r.byteLength;case jc:return i*e*2/r.components*r.byteLength;case dh:return i*e*3/r.components*r.byteLength;case Wn:return i*e*4/r.components*r.byteLength;case Qc:return i*e*4/r.components*r.byteLength;case Qa:case el:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case tl:case nl:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case tu:case iu:return Math.max(i,16)*Math.max(e,8)/4;case eu:case nu:return Math.max(i,8)*Math.max(e,8)/2;case ru:case su:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*8;case ou:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case au:return Math.floor((i+3)/4)*Math.floor((e+3)/4)*16;case lu:return Math.floor((i+4)/5)*Math.floor((e+3)/4)*16;case cu:return Math.floor((i+4)/5)*Math.floor((e+4)/5)*16;case uu:return Math.floor((i+5)/6)*Math.floor((e+4)/5)*16;case fu:return Math.floor((i+5)/6)*Math.floor((e+5)/6)*16;case hu:return Math.floor((i+7)/8)*Math.floor((e+4)/5)*16;case du:return Math.floor((i+7)/8)*Math.floor((e+5)/6)*16;case pu:return Math.floor((i+7)/8)*Math.floor((e+7)/8)*16;case mu:return Math.floor((i+9)/10)*Math.floor((e+4)/5)*16;case gu:return Math.floor((i+9)/10)*Math.floor((e+5)/6)*16;case xu:return Math.floor((i+9)/10)*Math.floor((e+7)/8)*16;case vu:return Math.floor((i+9)/10)*Math.floor((e+9)/10)*16;case yu:return Math.floor((i+11)/12)*Math.floor((e+9)/10)*16;case _u:return Math.floor((i+11)/12)*Math.floor((e+11)/12)*16;case bu:case Mu:case Su:return Math.ceil(i/4)*Math.ceil(e/4)*16;case wu:case Tu:return Math.ceil(i/4)*Math.ceil(e/4)*8;case Au:case Eu:return Math.ceil(i/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function Vm(i){switch(i){case Oi:case lh:return{byteLength:1,components:1};case Ro:case ch:case Io:return{byteLength:2,components:1};case Jc:case Kc:return{byteLength:2,components:4};case tr:case Zc:case zi:return{byteLength:4,components:1};case uh:case fh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function w0(){let i=null,e=!1,t=null,n=null;function r(s,o){t(s,o),n=i.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(n=i.requestAnimationFrame(r),e=!0)},stop:function(){i.cancelAnimationFrame(n),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){i=s}}}function qm(i){let e=new WeakMap;function t(a,l){let c=a.array,u=a.usage,f=c.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,c,u),a.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)p=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:d,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((p,x)=>p.start-x.start);let d=0;for(let p=1;p<f.length;p++){let x=f[d],y=f[p];y.start<=x.start+x.count+1?x.count=Math.max(x.count,y.start+y.count-x.start):(++d,f[d]=y)}f.length=d+1;for(let p=0,x=f.length;p<x;p++){let y=f[p];i.bufferSubData(c,y.start*u.BYTES_PER_ELEMENT,u,y.start,y.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),e.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=e.get(a);l&&(i.deleteBuffer(l.buffer),e.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=e.get(a);(!u||u.version<a.version)&&e.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=e.get(a);if(c===void 0)e.set(a,t(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var Ym=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,Zm=`#ifdef USE_ALPHAHASH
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
#endif`,Jm=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,Km=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,$m=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,jm=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Qm=`#ifdef USE_AOMAP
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
#endif`,eg=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,tg=`#ifdef USE_BATCHING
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
#endif`,ng=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,ig=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,rg=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,sg=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,og=`#ifdef USE_IRIDESCENCE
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
#endif`,ag=`#ifdef USE_BUMPMAP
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
#endif`,lg=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,cg=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,ug=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,fg=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,hg=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,dg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,pg=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,mg=`#if defined( USE_COLOR_ALPHA )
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
#endif`,gg=`#define PI 3.141592653589793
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
} // validated`,xg=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,vg=`vec3 transformedNormal = objectNormal;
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
#endif`,yg=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,_g=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,bg=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Mg=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Sg="gl_FragColor = linearToOutputTexel( gl_FragColor );",wg=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Tg=`#ifdef USE_ENVMAP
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
#endif`,Ag=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Eg=`#ifdef USE_ENVMAP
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
#endif`,Cg=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Rg=`#ifdef USE_ENVMAP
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
#endif`,Ig=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Pg=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Dg=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Lg=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Ug=`#ifdef USE_GRADIENTMAP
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
}`,Fg=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Ng=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Bg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Og=`uniform bool receiveShadow;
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
#endif`,zg=`#ifdef USE_ENVMAP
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
#endif`,kg=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Vg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Gg=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Hg=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Wg=`PhysicalMaterial material;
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
#endif`,Xg=`struct PhysicalMaterial {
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
}`,qg=`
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
#endif`,Yg=`#if defined( RE_IndirectDiffuse )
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
#endif`,Zg=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Jg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Kg=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,$g=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,jg=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Qg=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,e2=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,t2=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,n2=`#if defined( USE_POINTS_UV )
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
#endif`,i2=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,r2=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,s2=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,o2=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,a2=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,l2=`#ifdef USE_MORPHTARGETS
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
#endif`,c2=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,u2=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,f2=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,h2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,d2=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,p2=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,m2=`#ifdef USE_NORMALMAP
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
#endif`,g2=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,x2=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,v2=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,y2=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,_2=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,b2=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,M2=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,S2=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,w2=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,T2=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,A2=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,E2=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,C2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,R2=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,I2=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,P2=`float getShadowMask() {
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
}`,D2=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,L2=`#ifdef USE_SKINNING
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
#endif`,U2=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,F2=`#ifdef USE_SKINNING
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
#endif`,N2=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,B2=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,O2=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,z2=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,k2=`#ifdef USE_TRANSMISSION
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
#endif`,V2=`#ifdef USE_TRANSMISSION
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
#endif`,G2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,H2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,W2=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,X2=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,q2=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Y2=`uniform sampler2D t2D;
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
}`,Z2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,J2=`#ifdef ENVMAP_TYPE_CUBE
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
}`,K2=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,$2=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,j2=`#include <common>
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
}`,Q2=`#if DEPTH_PACKING == 3200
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
}`,ex=`#define DISTANCE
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
}`,tx=`#define DISTANCE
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
}`,nx=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,ix=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,rx=`uniform float scale;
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
}`,sx=`uniform vec3 diffuse;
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
}`,ox=`#include <common>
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
}`,ax=`uniform vec3 diffuse;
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
}`,lx=`#define LAMBERT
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
}`,cx=`#define LAMBERT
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
}`,ux=`#define MATCAP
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
}`,fx=`#define MATCAP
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
}`,hx=`#define NORMAL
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
}`,dx=`#define NORMAL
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
}`,px=`#define PHONG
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
}`,mx=`#define PHONG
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
}`,gx=`#define STANDARD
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
}`,xx=`#define STANDARD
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
}`,vx=`#define TOON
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
}`,yx=`#define TOON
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
}`,_x=`uniform float size;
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
}`,bx=`uniform vec3 diffuse;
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
}`,Mx=`#include <common>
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
}`,Sx=`uniform vec3 color;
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
}`,wx=`uniform float rotation;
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
}`,Tx=`uniform vec3 diffuse;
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
}`,ct={alphahash_fragment:Ym,alphahash_pars_fragment:Zm,alphamap_fragment:Jm,alphamap_pars_fragment:Km,alphatest_fragment:$m,alphatest_pars_fragment:jm,aomap_fragment:Qm,aomap_pars_fragment:eg,batching_pars_vertex:tg,batching_vertex:ng,begin_vertex:ig,beginnormal_vertex:rg,bsdfs:sg,iridescence_fragment:og,bumpmap_pars_fragment:ag,clipping_planes_fragment:lg,clipping_planes_pars_fragment:cg,clipping_planes_pars_vertex:ug,clipping_planes_vertex:fg,color_fragment:hg,color_pars_fragment:dg,color_pars_vertex:pg,color_vertex:mg,common:gg,cube_uv_reflection_fragment:xg,defaultnormal_vertex:vg,displacementmap_pars_vertex:yg,displacementmap_vertex:_g,emissivemap_fragment:bg,emissivemap_pars_fragment:Mg,colorspace_fragment:Sg,colorspace_pars_fragment:wg,envmap_fragment:Tg,envmap_common_pars_fragment:Ag,envmap_pars_fragment:Eg,envmap_pars_vertex:Cg,envmap_physical_pars_fragment:zg,envmap_vertex:Rg,fog_vertex:Ig,fog_pars_vertex:Pg,fog_fragment:Dg,fog_pars_fragment:Lg,gradientmap_pars_fragment:Ug,lightmap_pars_fragment:Fg,lights_lambert_fragment:Ng,lights_lambert_pars_fragment:Bg,lights_pars_begin:Og,lights_toon_fragment:kg,lights_toon_pars_fragment:Vg,lights_phong_fragment:Gg,lights_phong_pars_fragment:Hg,lights_physical_fragment:Wg,lights_physical_pars_fragment:Xg,lights_fragment_begin:qg,lights_fragment_maps:Yg,lights_fragment_end:Zg,logdepthbuf_fragment:Jg,logdepthbuf_pars_fragment:Kg,logdepthbuf_pars_vertex:$g,logdepthbuf_vertex:jg,map_fragment:Qg,map_pars_fragment:e2,map_particle_fragment:t2,map_particle_pars_fragment:n2,metalnessmap_fragment:i2,metalnessmap_pars_fragment:r2,morphinstance_vertex:s2,morphcolor_vertex:o2,morphnormal_vertex:a2,morphtarget_pars_vertex:l2,morphtarget_vertex:c2,normal_fragment_begin:u2,normal_fragment_maps:f2,normal_pars_fragment:h2,normal_pars_vertex:d2,normal_vertex:p2,normalmap_pars_fragment:m2,clearcoat_normal_fragment_begin:g2,clearcoat_normal_fragment_maps:x2,clearcoat_pars_fragment:v2,iridescence_pars_fragment:y2,opaque_fragment:_2,packing:b2,premultiplied_alpha_fragment:M2,project_vertex:S2,dithering_fragment:w2,dithering_pars_fragment:T2,roughnessmap_fragment:A2,roughnessmap_pars_fragment:E2,shadowmap_pars_fragment:C2,shadowmap_pars_vertex:R2,shadowmap_vertex:I2,shadowmask_pars_fragment:P2,skinbase_vertex:D2,skinning_pars_vertex:L2,skinning_vertex:U2,skinnormal_vertex:F2,specularmap_fragment:N2,specularmap_pars_fragment:B2,tonemapping_fragment:O2,tonemapping_pars_fragment:z2,transmission_fragment:k2,transmission_pars_fragment:V2,uv_pars_fragment:G2,uv_pars_vertex:H2,uv_vertex:W2,worldpos_vertex:X2,background_vert:q2,background_frag:Y2,backgroundCube_vert:Z2,backgroundCube_frag:J2,cube_vert:K2,cube_frag:$2,depth_vert:j2,depth_frag:Q2,distanceRGBA_vert:ex,distanceRGBA_frag:tx,equirect_vert:nx,equirect_frag:ix,linedashed_vert:rx,linedashed_frag:sx,meshbasic_vert:ox,meshbasic_frag:ax,meshlambert_vert:lx,meshlambert_frag:cx,meshmatcap_vert:ux,meshmatcap_frag:fx,meshnormal_vert:hx,meshnormal_frag:dx,meshphong_vert:px,meshphong_frag:mx,meshphysical_vert:gx,meshphysical_frag:xx,meshtoon_vert:vx,meshtoon_frag:yx,points_vert:_x,points_frag:bx,shadow_vert:Mx,shadow_frag:Sx,sprite_vert:wx,sprite_frag:Tx},Ve={common:{diffuse:{value:new qe(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new lt}},envmap:{envMap:{value:null},envMapRotation:{value:new lt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new lt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new lt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new lt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new lt},normalScale:{value:new ke(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new lt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new lt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new lt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new lt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new qe(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new qe(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0},uvTransform:{value:new lt}},sprite:{diffuse:{value:new qe(16777215)},opacity:{value:1},center:{value:new ke(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new lt},alphaMap:{value:null},alphaMapTransform:{value:new lt},alphaTest:{value:0}}},nr={basic:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.fog]),vertexShader:ct.meshbasic_vert,fragmentShader:ct.meshbasic_frag},lambert:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:ct.meshlambert_vert,fragmentShader:ct.meshlambert_frag},phong:{uniforms:On([Ve.common,Ve.specularmap,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},specular:{value:new qe(1118481)},shininess:{value:30}}]),vertexShader:ct.meshphong_vert,fragmentShader:ct.meshphong_frag},standard:{uniforms:On([Ve.common,Ve.envmap,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.roughnessmap,Ve.metalnessmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag},toon:{uniforms:On([Ve.common,Ve.aomap,Ve.lightmap,Ve.emissivemap,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.gradientmap,Ve.fog,Ve.lights,{emissive:{value:new qe(0)}}]),vertexShader:ct.meshtoon_vert,fragmentShader:ct.meshtoon_frag},matcap:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,Ve.fog,{matcap:{value:null}}]),vertexShader:ct.meshmatcap_vert,fragmentShader:ct.meshmatcap_frag},points:{uniforms:On([Ve.points,Ve.fog]),vertexShader:ct.points_vert,fragmentShader:ct.points_frag},dashed:{uniforms:On([Ve.common,Ve.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:ct.linedashed_vert,fragmentShader:ct.linedashed_frag},depth:{uniforms:On([Ve.common,Ve.displacementmap]),vertexShader:ct.depth_vert,fragmentShader:ct.depth_frag},normal:{uniforms:On([Ve.common,Ve.bumpmap,Ve.normalmap,Ve.displacementmap,{opacity:{value:1}}]),vertexShader:ct.meshnormal_vert,fragmentShader:ct.meshnormal_frag},sprite:{uniforms:On([Ve.sprite,Ve.fog]),vertexShader:ct.sprite_vert,fragmentShader:ct.sprite_frag},background:{uniforms:{uvTransform:{value:new lt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:ct.background_vert,fragmentShader:ct.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new lt}},vertexShader:ct.backgroundCube_vert,fragmentShader:ct.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:ct.cube_vert,fragmentShader:ct.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:ct.equirect_vert,fragmentShader:ct.equirect_frag},distanceRGBA:{uniforms:On([Ve.common,Ve.displacementmap,{referencePosition:{value:new V},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:ct.distanceRGBA_vert,fragmentShader:ct.distanceRGBA_frag},shadow:{uniforms:On([Ve.lights,Ve.fog,{color:{value:new qe(0)},opacity:{value:1}}]),vertexShader:ct.shadow_vert,fragmentShader:ct.shadow_frag}};nr.physical={uniforms:On([nr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new lt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new lt},clearcoatNormalScale:{value:new ke(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new lt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new lt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new lt},sheen:{value:0},sheenColor:{value:new qe(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new lt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new lt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new lt},transmissionSamplerSize:{value:new ke},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new lt},attenuationDistance:{value:0},attenuationColor:{value:new qe(0)},specularColor:{value:new qe(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new lt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new lt},anisotropyVector:{value:new ke},anisotropyMap:{value:null},anisotropyMapTransform:{value:new lt}}]),vertexShader:ct.meshphysical_vert,fragmentShader:ct.meshphysical_frag};var Ru={r:0,b:0,g:0},Ts=new xn,Ax=new mt;function Ex(i,e,t,n,r,s,o){let a=new qe(0),l=s===!0?0:1,c,u,f=null,d=0,p=null;function x(w){let m=w.isScene===!0?w.background:null;return m&&m.isTexture&&(m=(w.backgroundBlurriness>0?t:e).get(m)),m}function y(w){let m=!1,v=x(w);v===null?h(a,l):v&&v.isColor&&(h(v,1),m=!0);let _=i.xr.getEnvironmentBlendMode();_==="additive"?n.buffers.color.setClear(0,0,0,1,o):_==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||m)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function g(w,m){let v=x(m);v&&(v.isCubeTexture||v.mapping===$a)?(u===void 0&&(u=new tt(new Qt(1,1,1),new Mt({name:"BackgroundCubeMaterial",uniforms:ws(nr.backgroundCube.uniforms),vertexShader:nr.backgroundCube.vertexShader,fragmentShader:nr.backgroundCube.fragmentShader,side:En,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(_,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ts.copy(m.backgroundRotation),Ts.x*=-1,Ts.y*=-1,Ts.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ts.y*=-1,Ts.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=m.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Ax.makeRotationFromEuler(Ts)),u.material.toneMapped=vt.getTransfer(v.colorSpace)!==It,(f!==v||d!==v.version||p!==i.toneMapping)&&(u.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new tt(new Ot(2,2),new Mt({name:"BackgroundMaterial",uniforms:ws(nr.background.uniforms),vertexShader:nr.background.vertexShader,fragmentShader:nr.background.fragmentShader,side:Ni,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=m.backgroundIntensity,c.material.toneMapped=vt.getTransfer(v.colorSpace)!==It,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(f!==v||d!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,f=v,d=v.version,p=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function h(w,m){w.getRGB(Ru,vh(i)),n.buffers.color.setClear(Ru.r,Ru.g,Ru.b,m,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,m=1){a.set(w),l=m,h(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,h(a,l)},render:y,addToRenderList:g,dispose:b}}function Cx(i,e){let t=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=d(null),s=r,o=!1;function a(M,R,I,E,C){let F=!1,O=f(E,I,R);s!==O&&(s=O,c(s.object)),F=p(M,E,I,C),F&&x(M,E,I,C),C!==null&&e.update(C,i.ELEMENT_ARRAY_BUFFER),(F||o)&&(o=!1,m(M,R,I,E),C!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,e.get(C).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function u(M){return i.deleteVertexArray(M)}function f(M,R,I){let E=I.wireframe===!0,C=n[M.id];C===void 0&&(C={},n[M.id]=C);let F=C[R.id];F===void 0&&(F={},C[R.id]=F);let O=F[E];return O===void 0&&(O=d(l()),F[E]=O),O}function d(M){let R=[],I=[],E=[];for(let C=0;C<t;C++)R[C]=0,I[C]=0,E[C]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:I,attributeDivisors:E,object:M,attributes:{},index:null}}function p(M,R,I,E){let C=s.attributes,F=R.attributes,O=0,H=I.getAttributes();for(let X in H)if(H[X].location>=0){let q=C[X],he=F[X];if(he===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(he=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(he=M.instanceColor)),q===void 0||q.attribute!==he||he&&q.data!==he.data)return!0;O++}return s.attributesNum!==O||s.index!==E}function x(M,R,I,E){let C={},F=R.attributes,O=0,H=I.getAttributes();for(let X in H)if(H[X].location>=0){let q=F[X];q===void 0&&(X==="instanceMatrix"&&M.instanceMatrix&&(q=M.instanceMatrix),X==="instanceColor"&&M.instanceColor&&(q=M.instanceColor));let he={};he.attribute=q,q&&q.data&&(he.data=q.data),C[X]=he,O++}s.attributes=C,s.attributesNum=O,s.index=E}function y(){let M=s.newAttributes;for(let R=0,I=M.length;R<I;R++)M[R]=0}function g(M){h(M,0)}function h(M,R){let I=s.newAttributes,E=s.enabledAttributes,C=s.attributeDivisors;I[M]=1,E[M]===0&&(i.enableVertexAttribArray(M),E[M]=1),C[M]!==R&&(i.vertexAttribDivisor(M,R),C[M]=R)}function b(){let M=s.newAttributes,R=s.enabledAttributes;for(let I=0,E=R.length;I<E;I++)R[I]!==M[I]&&(i.disableVertexAttribArray(I),R[I]=0)}function w(M,R,I,E,C,F,O){O===!0?i.vertexAttribIPointer(M,R,I,C,F):i.vertexAttribPointer(M,R,I,E,C,F)}function m(M,R,I,E){y();let C=E.attributes,F=I.getAttributes(),O=R.defaultAttributeValues;for(let H in F){let X=F[H];if(X.location>=0){let ye=C[H];if(ye===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(ye=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(ye=M.instanceColor)),ye!==void 0){let q=ye.normalized,he=ye.itemSize,le=e.get(ye);if(le===void 0)continue;let ne=le.buffer,_e=le.type,se=le.bytesPerElement,W=_e===i.INT||_e===i.UNSIGNED_INT||ye.gpuType===Zc;if(ye.isInterleavedBufferAttribute){let k=ye.data,ae=k.stride,ge=ye.offset;if(k.isInstancedInterleavedBuffer){for(let Se=0;Se<X.locationSize;Se++)h(X.location+Se,k.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=k.meshPerAttribute*k.count)}else for(let Se=0;Se<X.locationSize;Se++)g(X.location+Se);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let Se=0;Se<X.locationSize;Se++)w(X.location+Se,he/X.locationSize,_e,q,ae*se,(ge+he/X.locationSize*Se)*se,W)}else{if(ye.isInstancedBufferAttribute){for(let k=0;k<X.locationSize;k++)h(X.location+k,ye.meshPerAttribute);M.isInstancedMesh!==!0&&E._maxInstanceCount===void 0&&(E._maxInstanceCount=ye.meshPerAttribute*ye.count)}else for(let k=0;k<X.locationSize;k++)g(X.location+k);i.bindBuffer(i.ARRAY_BUFFER,ne);for(let k=0;k<X.locationSize;k++)w(X.location+k,he/X.locationSize,_e,q,he*se,he/X.locationSize*k*se,W)}}else if(O!==void 0){let q=O[H];if(q!==void 0)switch(q.length){case 2:i.vertexAttrib2fv(X.location,q);break;case 3:i.vertexAttrib3fv(X.location,q);break;case 4:i.vertexAttrib4fv(X.location,q);break;default:i.vertexAttrib1fv(X.location,q)}}}}b()}function v(){T();for(let M in n){let R=n[M];for(let I in R){let E=R[I];for(let C in E)u(E[C].object),delete E[C];delete R[I]}delete n[M]}}function _(M){if(n[M.id]===void 0)return;let R=n[M.id];for(let I in R){let E=R[I];for(let C in E)u(E[C].object),delete E[C];delete R[I]}delete n[M.id]}function A(M){for(let R in n){let I=n[R];if(I[M.id]===void 0)continue;let E=I[M.id];for(let C in E)u(E[C].object),delete E[C];delete I[M.id]}}function T(){S(),o=!0,s!==r&&(s=r,c(s.object))}function S(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:S,dispose:v,releaseStatesOfGeometry:_,releaseStatesOfProgram:A,initAttributes:y,enableAttribute:g,disableUnusedAttributes:b}}function Rx(i,e,t){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),t.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),t.update(u,n,f))}function a(c,u,f){if(f===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let p=0;for(let x=0;x<f;x++)p+=u[x];t.update(p,n,1)}function l(c,u,f,d){if(f===0)return;let p=e.get("WEBGL_multi_draw");if(p===null)for(let x=0;x<c.length;x++)o(c[x],u[x],d[x]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,u,0,d,0,f);let x=0;for(let y=0;y<f;y++)x+=u[y]*d[y];t.update(x,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function Ix(i,e,t,n){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){let A=e.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==Wn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===Io&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==Oi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==zi&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=t.logarithmicDepthBuffer===!0,d=t.reversedDepthBuffer===!0&&e.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),y=i.getParameter(i.MAX_TEXTURE_SIZE),g=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),h=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),m=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),v=x>0,_=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:d,maxTextures:p,maxVertexTextures:x,maxTextureSize:y,maxCubemapSize:g,maxAttributes:h,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:m,vertexTextures:v,maxSamples:_}}function Px(i){let e=this,t=null,n=0,r=!1,s=!1,o=new Zi,a=new lt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,d){let p=f.length!==0||d||n!==0||r;return r=d,n=f.length,p},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,d){t=u(f,d,0)},this.setState=function(f,d,p){let x=f.clippingPlanes,y=f.clipIntersection,g=f.clipShadows,h=i.get(f);if(!r||x===null||x.length===0||s&&!g)s?u(null):c();else{let b=s?0:n,w=b*4,m=h.clippingState||null;l.value=m,m=u(x,d,w,p);for(let v=0;v!==w;++v)m[v]=t[v];h.clippingState=m,this.numIntersection=y?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=n>0),e.numPlanes=n,e.numIntersection=0}function u(f,d,p,x){let y=f!==null?f.length:0,g=null;if(y!==0){if(g=l.value,x!==!0||g===null){let h=p+y*4,b=d.matrixWorldInverse;a.getNormalMatrix(b),(g===null||g.length<h)&&(g=new Float32Array(h));for(let w=0,m=p;w!==y;++w,m+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(g,m),g[m+3]=o.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=y,e.numIntersection=0,g}}function Dx(i){let e=new WeakMap;function t(o,a){return a===Co?o.mapping=Ms:a===qc&&(o.mapping=Ss),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===Co||a===qc)if(e.has(o)){let l=e.get(o).texture;return t(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new pc(l.height);return c.fromEquirectangularTexture(i,o),e.set(o,c),o.addEventListener("dispose",r),t(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=e.get(a);l!==void 0&&(e.delete(a),l.dispose())}function s(){e=new WeakMap}return{get:n,dispose:s}}var Fo=4,t0=[.125,.215,.35,.446,.526,.582],Cs=20,Sh=new bs,n0=new qe,wh=null,Th=0,Ah=0,Eh=!1,Es=(1+Math.sqrt(5))/2,Uo=1/Es,i0=[new V(-Es,Uo,0),new V(Es,Uo,0),new V(-Uo,0,Es),new V(Uo,0,Es),new V(0,Es,-Uo),new V(0,Es,Uo),new V(-1,1,-1),new V(1,1,-1),new V(-1,1,1),new V(1,1,1)],Lx=new V,Du=class{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,n=.1,r=100,s={}){let{size:o=256,position:a=Lx}=s;wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(e,n,r,l,a),t>0&&this._blur(l,0,0,t),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=o0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=s0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(wh,Th,Ah),this._renderer.xr.enabled=Eh,e.scissorTest=!1,Iu(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===Ms||e.mapping===Ss?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),wh=this._renderer.getRenderTarget(),Th=this._renderer.getActiveCubeFace(),Ah=this._renderer.getActiveMipmapLevel(),Eh=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=t||this._allocateTargets();return this._textureToCubeUV(e,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,n={magFilter:qt,minFilter:qt,generateMipmaps:!1,type:Io,format:Wn,colorSpace:ms,depthBuffer:!1},r=r0(e,t,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=r0(e,t,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Ux(s)),this._blurMaterial=Fx(s,e,t)}return r}_compileMaterial(e){let t=new tt(this._lodPlanes[0],e);this._renderer.compile(t,Sh)}_sceneToCubeUV(e,t,n,r,s){let l=new wn(90,1,t,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,d=f.autoClear,p=f.toneMapping;f.getClearColor(n0),f.toneMapping=Mr,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let y=new bt({name:"PMREM.Background",side:En,depthWrite:!1,depthTest:!1}),g=new tt(new Qt,y),h=!1,b=e.background;b?b.isColor&&(y.color.copy(b),e.background=null,h=!0):(y.color.copy(n0),h=!0);for(let w=0;w<6;w++){let m=w%3;m===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):m===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let v=this._cubeSize;Iu(r,m*v,w>2?v:0,v,v),f.setRenderTarget(r),h&&f.render(g,l),f.render(e,l)}g.geometry.dispose(),g.material.dispose(),f.toneMapping=p,f.autoClear=d,e.background=b}_textureToCubeUV(e,t){let n=this._renderer,r=e.mapping===Ms||e.mapping===Ss;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=o0()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=s0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new tt(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=e;let l=this._cubeSize;Iu(t,0,0,3*l,2*l),n.setRenderTarget(t),n.render(o,Sh)}_applyPMREM(e){let t=this._renderer,n=t.autoClear;t.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=i0[(r-s-1)%i0.length];this._blur(e,s-1,s,o,a)}t.autoClear=n}_blur(e,t,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(e,o,t,n,r,"latitudinal",s),this._halfBlur(o,e,n,n,r,"longitudinal",s)}_halfBlur(e,t,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new tt(this._lodPlanes[r],c),d=c.uniforms,p=this._sizeLods[n]-1,x=isFinite(s)?Math.PI/(2*p):2*Math.PI/(2*Cs-1),y=s/x,g=isFinite(s)?1+Math.floor(u*y):Cs;g>Cs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${Cs}`);let h=[],b=0;for(let A=0;A<Cs;++A){let T=A/y,S=Math.exp(-T*T/2);h.push(S),A===0?b+=S:A<g&&(b+=2*S)}for(let A=0;A<h.length;A++)h[A]=h[A]/b;d.envMap.value=e.texture,d.samples.value=g,d.weights.value=h,d.latitudinal.value=o==="latitudinal",a&&(d.poleAxis.value=a);let{_lodMax:w}=this;d.dTheta.value=x,d.mipInt.value=w-n;let m=this._sizeLods[r],v=3*m*(r>w-Fo?r-w+Fo:0),_=4*(this._cubeSize-m);Iu(t,v,_,3*m,2*m),l.setRenderTarget(t),l.render(f,Sh)}};function Ux(i){let e=[],t=[],n=[],r=i,s=i-Fo+1+t0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);t.push(a);let l=1/a;o>i-Fo?l=t0[o-i+Fo-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,d=[u,u,f,u,f,f,u,u,f,f,u,f],p=6,x=6,y=3,g=2,h=1,b=new Float32Array(y*x*p),w=new Float32Array(g*x*p),m=new Float32Array(h*x*p);for(let _=0;_<p;_++){let A=_%3*2/3-1,T=_>2?0:-1,S=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];b.set(S,y*x*_),w.set(d,g*x*_);let M=[_,_,_,_,_,_];m.set(M,h*x*_)}let v=new ot;v.setAttribute("position",new at(b,y)),v.setAttribute("uv",new at(w,g)),v.setAttribute("faceIndex",new at(m,h)),e.push(v),r>Fo&&r--}return{lodPlanes:e,sizeLods:t,sigmas:n}}function r0(i,e,t){let n=new _i(i,e,t);return n.texture.mapping=$a,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Iu(i,e,t,n,r){i.viewport.set(e,t,n,r),i.scissor.set(e,t,n,r)}function Fx(i,e,t){let n=new Float32Array(Cs),r=new V(0,1,0);return new Mt({name:"SphericalGaussianBlur",defines:{n:Cs,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function s0(){return new Mt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Bh(),fragmentShader:`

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
		`,blending:br,depthTest:!1,depthWrite:!1})}function o0(){return new Mt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Bh(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:br,depthTest:!1,depthWrite:!1})}function Bh(){return`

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
	`}function Nx(i){let e=new WeakMap,t=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===Co||l===qc,u=l===Ms||l===Ss;if(c||u){let f=e.get(a),d=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==d)return t===null&&(t=new Du(i)),f=c?t.fromEquirectangular(a,f):t.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),f.texture;if(f!==void 0)return f.texture;{let p=a.image;return c&&p&&p.height>0||u&&p&&r(p)?(t===null&&(t=new Du(i)),f=c?t.fromEquirectangular(a):t.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,e.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function o(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:n,dispose:o}}function Bx(i){let e={};function t(n){if(e[n]!==void 0)return e[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return e[n]=r,r}return{has:function(n){return t(n)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(n){let r=t(n);return r===null&&go("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function Ox(i,e,t,n){let r={},s=new WeakMap;function o(f){let d=f.target;d.index!==null&&e.remove(d.index);for(let x in d.attributes)e.remove(d.attributes[x]);d.removeEventListener("dispose",o),delete r[d.id];let p=s.get(d);p&&(e.remove(p),s.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,t.memory.geometries--}function a(f,d){return r[d.id]===!0||(d.addEventListener("dispose",o),r[d.id]=!0,t.memory.geometries++),d}function l(f){let d=f.attributes;for(let p in d)e.update(d[p],i.ARRAY_BUFFER)}function c(f){let d=[],p=f.index,x=f.attributes.position,y=0;if(p!==null){let b=p.array;y=p.version;for(let w=0,m=b.length;w<m;w+=3){let v=b[w+0],_=b[w+1],A=b[w+2];d.push(v,_,_,A,A,v)}}else if(x!==void 0){let b=x.array;y=x.version;for(let w=0,m=b.length/3-1;w<m;w+=3){let v=w+0,_=w+1,A=w+2;d.push(v,_,_,A,A,v)}}else return;let g=new(xh(d)?Na:Fa)(d,1);g.version=y;let h=s.get(f);h&&e.remove(h),s.set(f,g)}function u(f){let d=s.get(f);if(d){let p=f.index;p!==null&&d.version<p.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function zx(i,e,t){let n;function r(d){n=d}let s,o;function a(d){s=d.type,o=d.bytesPerElement}function l(d,p){i.drawElements(n,p,s,d*o),t.update(p,n,1)}function c(d,p,x){x!==0&&(i.drawElementsInstanced(n,p,s,d*o,x),t.update(p,n,x))}function u(d,p,x){if(x===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,s,d,0,x);let g=0;for(let h=0;h<x;h++)g+=p[h];t.update(g,n,1)}function f(d,p,x,y){if(x===0)return;let g=e.get("WEBGL_multi_draw");if(g===null)for(let h=0;h<d.length;h++)c(d[h]/o,p[h],y[h]);else{g.multiDrawElementsInstancedWEBGL(n,p,0,s,d,0,y,0,x);let h=0;for(let b=0;b<x;b++)h+=p[b]*y[b];t.update(h,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function kx(i){let e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(t.calls++,o){case i.TRIANGLES:t.triangles+=a*(s/3);break;case i.LINES:t.lines+=a*(s/2);break;case i.LINE_STRIP:t.lines+=a*(s-1);break;case i.LINE_LOOP:t.lines+=a*s;break;case i.POINTS:t.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:n}}function Vx(i,e,t){let n=new WeakMap,r=new Rt;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,d=n.get(a);if(d===void 0||d.count!==f){let S=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",S)};d!==void 0&&d.texture.dispose();let p=a.morphAttributes.position!==void 0,x=a.morphAttributes.normal!==void 0,y=a.morphAttributes.color!==void 0,g=a.morphAttributes.position||[],h=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;p===!0&&(w=1),x===!0&&(w=2),y===!0&&(w=3);let m=a.attributes.position.count*w,v=1;m>e.maxTextureSize&&(v=Math.ceil(m/e.maxTextureSize),m=e.maxTextureSize);let _=new Float32Array(m*v*4*f),A=new La(_,m,v,f);A.type=zi,A.needsUpdate=!0;let T=w*4;for(let M=0;M<f;M++){let R=g[M],I=h[M],E=b[M],C=m*v*4*M;for(let F=0;F<R.count;F++){let O=F*T;p===!0&&(r.fromBufferAttribute(R,F),_[C+O+0]=r.x,_[C+O+1]=r.y,_[C+O+2]=r.z,_[C+O+3]=0),x===!0&&(r.fromBufferAttribute(I,F),_[C+O+4]=r.x,_[C+O+5]=r.y,_[C+O+6]=r.z,_[C+O+7]=0),y===!0&&(r.fromBufferAttribute(E,F),_[C+O+8]=r.x,_[C+O+9]=r.y,_[C+O+10]=r.z,_[C+O+11]=E.itemSize===4?r.w:1)}}d={count:f,texture:A,size:new ke(m,v)},n.set(a,d),a.addEventListener("dispose",S)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,t);else{let p=0;for(let y=0;y<c.length;y++)p+=c[y];let x=a.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",x),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,t),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:s}}function Gx(i,e,t,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=e.get(l,u);if(r.get(f)!==c&&(e.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(t.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let d=l.skeleton;r.get(d)!==c&&(d.update(),r.set(d,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:o}}var T0=new Nn,a0=new gs(1,1),A0=new La,E0=new hc,C0=new Oa,l0=[],c0=[],u0=new Float32Array(16),f0=new Float32Array(9),h0=new Float32Array(4);function Bo(i,e,t){let n=i[0];if(n<=0||n>0)return i;let r=e*t,s=l0[r];if(s===void 0&&(s=new Float32Array(r),l0[r]=s),e!==0){n.toArray(s,0);for(let o=1,a=0;o!==e;++o)a+=t,i[o].toArray(s,a)}return s}function hn(i,e){if(i.length!==e.length)return!1;for(let t=0,n=i.length;t<n;t++)if(i[t]!==e[t])return!1;return!0}function dn(i,e){for(let t=0,n=e.length;t<n;t++)i[t]=e[t]}function Lu(i,e){let t=c0[e];t===void 0&&(t=new Int32Array(e),c0[e]=t);for(let n=0;n!==e;++n)t[n]=i.allocateTextureUnit();return t}function Hx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1f(this.addr,e),t[0]=e)}function Wx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2fv(this.addr,e),dn(t,e)}}function Xx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(i.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(hn(t,e))return;i.uniform3fv(this.addr,e),dn(t,e)}}function qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4fv(this.addr,e),dn(t,e)}}function Yx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix2fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;h0.set(n),i.uniformMatrix2fv(this.addr,!1,h0),dn(t,n)}}function Zx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix3fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;f0.set(n),i.uniformMatrix3fv(this.addr,!1,f0),dn(t,n)}}function Jx(i,e){let t=this.cache,n=e.elements;if(n===void 0){if(hn(t,e))return;i.uniformMatrix4fv(this.addr,!1,e),dn(t,e)}else{if(hn(t,n))return;u0.set(n),i.uniformMatrix4fv(this.addr,!1,u0),dn(t,n)}}function Kx(i,e){let t=this.cache;t[0]!==e&&(i.uniform1i(this.addr,e),t[0]=e)}function $x(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2iv(this.addr,e),dn(t,e)}}function jx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3iv(this.addr,e),dn(t,e)}}function Qx(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4iv(this.addr,e),dn(t,e)}}function ev(i,e){let t=this.cache;t[0]!==e&&(i.uniform1ui(this.addr,e),t[0]=e)}function tv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(i.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(hn(t,e))return;i.uniform2uiv(this.addr,e),dn(t,e)}}function nv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(i.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(hn(t,e))return;i.uniform3uiv(this.addr,e),dn(t,e)}}function iv(i,e){let t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(i.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(hn(t,e))return;i.uniform4uiv(this.addr,e),dn(t,e)}}function rv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(a0.compareFunction=mh,s=a0):s=T0,t.setTexture2D(e||s,r)}function sv(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture3D(e||E0,r)}function ov(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTextureCube(e||C0,r)}function av(i,e,t){let n=this.cache,r=t.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),t.setTexture2DArray(e||A0,r)}function lv(i){switch(i){case 5126:return Hx;case 35664:return Wx;case 35665:return Xx;case 35666:return qx;case 35674:return Yx;case 35675:return Zx;case 35676:return Jx;case 5124:case 35670:return Kx;case 35667:case 35671:return $x;case 35668:case 35672:return jx;case 35669:case 35673:return Qx;case 5125:return ev;case 36294:return tv;case 36295:return nv;case 36296:return iv;case 35678:case 36198:case 36298:case 36306:case 35682:return rv;case 35679:case 36299:case 36307:return sv;case 35680:case 36300:case 36308:case 36293:return ov;case 36289:case 36303:case 36311:case 36292:return av}}function cv(i,e){i.uniform1fv(this.addr,e)}function uv(i,e){let t=Bo(e,this.size,2);i.uniform2fv(this.addr,t)}function fv(i,e){let t=Bo(e,this.size,3);i.uniform3fv(this.addr,t)}function hv(i,e){let t=Bo(e,this.size,4);i.uniform4fv(this.addr,t)}function dv(i,e){let t=Bo(e,this.size,4);i.uniformMatrix2fv(this.addr,!1,t)}function pv(i,e){let t=Bo(e,this.size,9);i.uniformMatrix3fv(this.addr,!1,t)}function mv(i,e){let t=Bo(e,this.size,16);i.uniformMatrix4fv(this.addr,!1,t)}function gv(i,e){i.uniform1iv(this.addr,e)}function xv(i,e){i.uniform2iv(this.addr,e)}function vv(i,e){i.uniform3iv(this.addr,e)}function yv(i,e){i.uniform4iv(this.addr,e)}function _v(i,e){i.uniform1uiv(this.addr,e)}function bv(i,e){i.uniform2uiv(this.addr,e)}function Mv(i,e){i.uniform3uiv(this.addr,e)}function Sv(i,e){i.uniform4uiv(this.addr,e)}function wv(i,e,t){let n=this.cache,r=e.length,s=Lu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==r;++o)t.setTexture2D(e[o]||T0,s[o])}function Tv(i,e,t){let n=this.cache,r=e.length,s=Lu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==r;++o)t.setTexture3D(e[o]||E0,s[o])}function Av(i,e,t){let n=this.cache,r=e.length,s=Lu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==r;++o)t.setTextureCube(e[o]||C0,s[o])}function Ev(i,e,t){let n=this.cache,r=e.length,s=Lu(t,r);hn(n,s)||(i.uniform1iv(this.addr,s),dn(n,s));for(let o=0;o!==r;++o)t.setTexture2DArray(e[o]||A0,s[o])}function Cv(i){switch(i){case 5126:return cv;case 35664:return uv;case 35665:return fv;case 35666:return hv;case 35674:return dv;case 35675:return pv;case 35676:return mv;case 5124:case 35670:return gv;case 35667:case 35671:return xv;case 35668:case 35672:return vv;case 35669:case 35673:return yv;case 5125:return _v;case 36294:return bv;case 36295:return Mv;case 36296:return Sv;case 35678:case 36198:case 36298:case 36306:case 35682:return wv;case 35679:case 36299:case 36307:return Tv;case 35680:case 36300:case 36308:case 36293:return Av;case 36289:case 36303:case 36311:case 36292:return Ev}}var Rh=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.setValue=lv(t.type)}},Ih=class{constructor(e,t,n){this.id=e,this.addr=n,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Cv(t.type)}},Ph=class{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(e,t[a.id],n)}}},Ch=/(\w+)(\])?(\[|\.)?/g;function d0(i,e){i.seq.push(e),i.map[e.id]=e}function Rv(i,e,t){let n=i.name,r=n.length;for(Ch.lastIndex=0;;){let s=Ch.exec(n),o=Ch.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){d0(t,c===void 0?new Rh(a,i,e):new Ih(a,i,e));break}else{let f=t.map[a];f===void 0&&(f=new Ph(a),d0(t,f)),t=f}}}var No=class{constructor(e,t){this.seq=[],this.map={};let n=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=e.getActiveUniform(t,r),o=e.getUniformLocation(t,s.name);Rv(s,o,this)}}setValue(e,t,n,r){let s=this.map[t];s!==void 0&&s.setValue(e,n,r)}setOptional(e,t,n){let r=t[n];r!==void 0&&this.setValue(e,n,r)}static upload(e,t,n,r){for(let s=0,o=t.length;s!==o;++s){let a=t[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(e,l.value,r)}}static seqWithValue(e,t){let n=[];for(let r=0,s=e.length;r!==s;++r){let o=e[r];o.id in t&&n.push(o)}return n}};function p0(i,e,t){let n=i.createShader(e);return i.shaderSource(n,t),i.compileShader(n),n}var Iv=37297,Pv=0;function Dv(i,e){let t=i.split(`
`),n=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===e?">":" "} ${a}: ${t[o]}`)}return n.join(`
`)}var m0=new lt;function Lv(i){vt._getMatrix(m0,vt.workingColorSpace,i);let e=`mat3( ${m0.elements.map(t=>t.toFixed(4))} )`;switch(vt.getTransfer(i)){case Pa:return[e,"LinearTransferOETF"];case It:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[e,"LinearTransferOETF"]}}function g0(i,e,t){let n=i.getShaderParameter(e,i.COMPILE_STATUS),s=(i.getShaderInfoLog(e)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return t.toUpperCase()+`

`+s+`

`+Dv(i.getShaderSource(e),a)}else return s}function Uv(i,e){let t=Lv(e);return[`vec4 ${i}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Fv(i,e){let t;switch(e){case Pp:t="Linear";break;case Dp:t="Reinhard";break;case Lp:t="Cineon";break;case Up:t="ACESFilmic";break;case Np:t="AgX";break;case Bp:t="Neutral";break;case Fp:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+i+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}var Pu=new V;function Nv(){vt.getLuminanceCoefficients(Pu);let i=Pu.x.toFixed(4),e=Pu.y.toFixed(4),t=Pu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function Bv(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(il).join(`
`)}function Ov(i){let e=[];for(let t in i){let n=i[t];n!==!1&&e.push("#define "+t+" "+n)}return e.join(`
`)}function zv(i,e){let t={},n=i.getProgramParameter(e,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(e,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),t[o]={type:s.type,location:i.getAttribLocation(e,o),locationSize:a}}return t}function il(i){return i!==""}function x0(i,e){let t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function v0(i,e){return i.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}var kv=/^[ \t]*#include +<([\w\d./]+)>/gm;function Dh(i){return i.replace(kv,Gv)}var Vv=new Map;function Gv(i,e){let t=ct[e];if(t===void 0){let n=Vv.get(e);if(n!==void 0)t=ct[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,n);else throw new Error("Can not resolve #include <"+e+">")}return Dh(t)}var Hv=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function y0(i){return i.replace(Hv,Wv)}function Wv(i,e,t,n){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function _0(i){let e=`precision ${i.precision} float;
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
#define LOW_PRECISION`),e}function Xv(i){let e="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ka?e="SHADOWMAP_TYPE_PCF":i.shadowMapType===up?e="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===er&&(e="SHADOWMAP_TYPE_VSM"),e}function qv(i){let e="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ms:case Ss:e="ENVMAP_TYPE_CUBE";break;case $a:e="ENVMAP_TYPE_CUBE_UV";break}return e}function Yv(i){let e="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Ss&&(e="ENVMAP_MODE_REFRACTION"),e}function Zv(i){let e="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Xc:e="ENVMAP_BLENDING_MULTIPLY";break;case Rp:e="ENVMAP_BLENDING_MIX";break;case Ip:e="ENVMAP_BLENDING_ADD";break}return e}function Jv(i){let e=i.envMapCubeUVHeight;if(e===null)return null;let t=Math.log2(e)-2,n=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),112)),texelHeight:n,maxMip:t}}function Kv(i,e,t,n){let r=i.getContext(),s=t.defines,o=t.vertexShader,a=t.fragmentShader,l=Xv(t),c=qv(t),u=Yv(t),f=Zv(t),d=Jv(t),p=Bv(t),x=Ov(s),y=r.createProgram(),g,h,b=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(il).join(`
`),g.length>0&&(g+=`
`),h=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x].filter(il).join(`
`),h.length>0&&(h+=`
`)):(g=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(il).join(`
`),h=[_0(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,x,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+f:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",t.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==Mr?"#define TONE_MAPPING":"",t.toneMapping!==Mr?ct.tonemapping_pars_fragment:"",t.toneMapping!==Mr?Fv("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",ct.colorspace_pars_fragment,Uv("linearToOutputTexel",t.outputColorSpace),Nv(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(il).join(`
`)),o=Dh(o),o=x0(o,t),o=v0(o,t),a=Dh(a),a=x0(a,t),a=v0(a,t),o=y0(o),a=y0(a),t.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,g=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,h=["#define varying in",t.glslVersion===gh?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===gh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+h);let w=b+g+o,m=b+h+a,v=p0(r,r.VERTEX_SHADER,w),_=p0(r,r.FRAGMENT_SHADER,m);r.attachShader(y,v),r.attachShader(y,_),t.index0AttributeName!==void 0?r.bindAttribLocation(y,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(y,0,"position"),r.linkProgram(y);function A(R){if(i.debug.checkShaderErrors){let I=r.getProgramInfoLog(y)||"",E=r.getShaderInfoLog(v)||"",C=r.getShaderInfoLog(_)||"",F=I.trim(),O=E.trim(),H=C.trim(),X=!0,ye=!0;if(r.getProgramParameter(y,r.LINK_STATUS)===!1)if(X=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,y,v,_);else{let q=g0(r,v,"vertex"),he=g0(r,_,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(y,r.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+F+`
`+q+`
`+he)}else F!==""?console.warn("THREE.WebGLProgram: Program Info Log:",F):(O===""||H==="")&&(ye=!1);ye&&(R.diagnostics={runnable:X,programLog:F,vertexShader:{log:O,prefix:g},fragmentShader:{log:H,prefix:h}})}r.deleteShader(v),r.deleteShader(_),T=new No(r,y),S=zv(r,y)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let M=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=r.getProgramParameter(y,Iv)),M},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(y),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=Pv++,this.cacheKey=e,this.usedTimes=1,this.program=y,this.vertexShader=v,this.fragmentShader=_,this}var $v=0,Lh=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){let t=e.vertexShader,n=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(e);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(e){let t=this.materialCache.get(e);for(let n of t)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){let t=this.materialCache,n=t.get(e);return n===void 0&&(n=new Set,t.set(e,n)),n}_getShaderStage(e){let t=this.shaderCache,n=t.get(e);return n===void 0&&(n=new Uh(e),t.set(e,n)),n}},Uh=class{constructor(e){this.id=$v++,this.code=e,this.usedTimes=0}};function jv(i,e,t,n,r,s,o){let a=new Ua,l=new Lh,c=new Set,u=[],f=r.logarithmicDepthBuffer,d=r.vertexTextures,p=r.precision,x={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function y(S){return c.add(S),S===0?"uv":`uv${S}`}function g(S,M,R,I,E){let C=I.fog,F=E.geometry,O=S.isMeshStandardMaterial?I.environment:null,H=(S.isMeshStandardMaterial?t:e).get(S.envMap||O),X=H&&H.mapping===$a?H.image.height:null,ye=x[S.type];S.precision!==null&&(p=r.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let q=F.morphAttributes.position||F.morphAttributes.normal||F.morphAttributes.color,he=q!==void 0?q.length:0,le=0;F.morphAttributes.position!==void 0&&(le=1),F.morphAttributes.normal!==void 0&&(le=2),F.morphAttributes.color!==void 0&&(le=3);let ne,_e,se,W;if(ye){let Re=nr[ye];ne=Re.vertexShader,_e=Re.fragmentShader}else ne=S.vertexShader,_e=S.fragmentShader,l.update(S),se=l.getVertexShaderID(S),W=l.getFragmentShaderID(S);let k=i.getRenderTarget(),ae=i.state.buffers.depth.getReversed(),ge=E.isInstancedMesh===!0,Se=E.isBatchedMesh===!0,Te=!!S.map,pe=!!S.matcap,P=!!H,ue=!!S.aoMap,xe=!!S.lightMap,De=!!S.bumpMap,we=!!S.normalMap,Pe=!!S.displacementMap,Le=!!S.emissiveMap,Ie=!!S.metalnessMap,We=!!S.roughnessMap,Qe=S.anisotropy>0,z=S.clearcoat>0,D=S.dispersion>0,ie=S.iridescence>0,G=S.sheen>0,re=S.transmission>0,J=Qe&&!!S.anisotropyMap,Ae=z&&!!S.clearcoatMap,Me=z&&!!S.clearcoatNormalMap,Ee=z&&!!S.clearcoatRoughnessMap,K=ie&&!!S.iridescenceMap,te=ie&&!!S.iridescenceThicknessMap,me=G&&!!S.sheenColorMap,L=G&&!!S.sheenRoughnessMap,Y=!!S.specularMap,B=!!S.specularColorMap,ee=!!S.specularIntensityMap,U=re&&!!S.transmissionMap,$=re&&!!S.thicknessMap,j=!!S.gradientMap,Z=!!S.alphaMap,ce=S.alphaTest>0,Q=!!S.alphaHash,de=!!S.extensions,Fe=Mr;S.toneMapped&&(k===null||k.isXRRenderTarget===!0)&&(Fe=i.toneMapping);let Ne={shaderID:ye,shaderType:S.type,shaderName:S.name,vertexShader:ne,fragmentShader:_e,defines:S.defines,customVertexShaderID:se,customFragmentShaderID:W,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Se,batchingColor:Se&&E._colorsTexture!==null,instancing:ge,instancingColor:ge&&E.instanceColor!==null,instancingMorph:ge&&E.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:k===null?i.outputColorSpace:k.isXRRenderTarget===!0?k.texture.colorSpace:ms,alphaToCoverage:!!S.alphaToCoverage,map:Te,matcap:pe,envMap:P,envMapMode:P&&H.mapping,envMapCubeUVHeight:X,aoMap:ue,lightMap:xe,bumpMap:De,normalMap:we,displacementMap:d&&Pe,emissiveMap:Le,normalMapObjectSpace:we&&S.normalMapType===Vp,normalMapTangentSpace:we&&S.normalMapType===Cu,metalnessMap:Ie,roughnessMap:We,anisotropy:Qe,anisotropyMap:J,clearcoat:z,clearcoatMap:Ae,clearcoatNormalMap:Me,clearcoatRoughnessMap:Ee,dispersion:D,iridescence:ie,iridescenceMap:K,iridescenceThicknessMap:te,sheen:G,sheenColorMap:me,sheenRoughnessMap:L,specularMap:Y,specularColorMap:B,specularIntensityMap:ee,transmission:re,transmissionMap:U,thicknessMap:$,gradientMap:j,opaque:S.transparent===!1&&S.blending===ds&&S.alphaToCoverage===!1,alphaMap:Z,alphaTest:ce,alphaHash:Q,combine:S.combine,mapUv:Te&&y(S.map.channel),aoMapUv:ue&&y(S.aoMap.channel),lightMapUv:xe&&y(S.lightMap.channel),bumpMapUv:De&&y(S.bumpMap.channel),normalMapUv:we&&y(S.normalMap.channel),displacementMapUv:Pe&&y(S.displacementMap.channel),emissiveMapUv:Le&&y(S.emissiveMap.channel),metalnessMapUv:Ie&&y(S.metalnessMap.channel),roughnessMapUv:We&&y(S.roughnessMap.channel),anisotropyMapUv:J&&y(S.anisotropyMap.channel),clearcoatMapUv:Ae&&y(S.clearcoatMap.channel),clearcoatNormalMapUv:Me&&y(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Ee&&y(S.clearcoatRoughnessMap.channel),iridescenceMapUv:K&&y(S.iridescenceMap.channel),iridescenceThicknessMapUv:te&&y(S.iridescenceThicknessMap.channel),sheenColorMapUv:me&&y(S.sheenColorMap.channel),sheenRoughnessMapUv:L&&y(S.sheenRoughnessMap.channel),specularMapUv:Y&&y(S.specularMap.channel),specularColorMapUv:B&&y(S.specularColorMap.channel),specularIntensityMapUv:ee&&y(S.specularIntensityMap.channel),transmissionMapUv:U&&y(S.transmissionMap.channel),thicknessMapUv:$&&y(S.thicknessMap.channel),alphaMapUv:Z&&y(S.alphaMap.channel),vertexTangents:!!F.attributes.tangent&&(we||Qe),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!F.attributes.color&&F.attributes.color.itemSize===4,pointsUvs:E.isPoints===!0&&!!F.attributes.uv&&(Te||Z),fog:!!C,useFog:S.fog===!0,fogExp2:!!C&&C.isFogExp2,flatShading:S.flatShading===!0&&S.wireframe===!1,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ae,skinning:E.isSkinnedMesh===!0,morphTargets:F.morphAttributes.position!==void 0,morphNormals:F.morphAttributes.normal!==void 0,morphColors:F.morphAttributes.color!==void 0,morphTargetsCount:he,morphTextureStride:le,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:Fe,decodeVideoTexture:Te&&S.map.isVideoTexture===!0&&vt.getTransfer(S.map.colorSpace)===It,decodeVideoTextureEmissive:Le&&S.emissiveMap.isVideoTexture===!0&&vt.getTransfer(S.emissiveMap.colorSpace)===It,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===wt,flipSided:S.side===En,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:de&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(de&&S.extensions.multiDraw===!0||Se)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Ne.vertexUv1s=c.has(1),Ne.vertexUv2s=c.has(2),Ne.vertexUv3s=c.has(3),c.clear(),Ne}function h(S){let M=[];if(S.shaderID?M.push(S.shaderID):(M.push(S.customVertexShaderID),M.push(S.customFragmentShaderID)),S.defines!==void 0)for(let R in S.defines)M.push(R),M.push(S.defines[R]);return S.isRawShaderMaterial===!1&&(b(M,S),w(M,S),M.push(i.outputColorSpace)),M.push(S.customProgramCacheKey),M.join()}function b(S,M){S.push(M.precision),S.push(M.outputColorSpace),S.push(M.envMapMode),S.push(M.envMapCubeUVHeight),S.push(M.mapUv),S.push(M.alphaMapUv),S.push(M.lightMapUv),S.push(M.aoMapUv),S.push(M.bumpMapUv),S.push(M.normalMapUv),S.push(M.displacementMapUv),S.push(M.emissiveMapUv),S.push(M.metalnessMapUv),S.push(M.roughnessMapUv),S.push(M.anisotropyMapUv),S.push(M.clearcoatMapUv),S.push(M.clearcoatNormalMapUv),S.push(M.clearcoatRoughnessMapUv),S.push(M.iridescenceMapUv),S.push(M.iridescenceThicknessMapUv),S.push(M.sheenColorMapUv),S.push(M.sheenRoughnessMapUv),S.push(M.specularMapUv),S.push(M.specularColorMapUv),S.push(M.specularIntensityMapUv),S.push(M.transmissionMapUv),S.push(M.thicknessMapUv),S.push(M.combine),S.push(M.fogExp2),S.push(M.sizeAttenuation),S.push(M.morphTargetsCount),S.push(M.morphAttributeCount),S.push(M.numDirLights),S.push(M.numPointLights),S.push(M.numSpotLights),S.push(M.numSpotLightMaps),S.push(M.numHemiLights),S.push(M.numRectAreaLights),S.push(M.numDirLightShadows),S.push(M.numPointLightShadows),S.push(M.numSpotLightShadows),S.push(M.numSpotLightShadowsWithMaps),S.push(M.numLightProbes),S.push(M.shadowMapType),S.push(M.toneMapping),S.push(M.numClippingPlanes),S.push(M.numClipIntersection),S.push(M.depthPacking)}function w(S,M){a.disableAll(),M.supportsVertexTextures&&a.enable(0),M.instancing&&a.enable(1),M.instancingColor&&a.enable(2),M.instancingMorph&&a.enable(3),M.matcap&&a.enable(4),M.envMap&&a.enable(5),M.normalMapObjectSpace&&a.enable(6),M.normalMapTangentSpace&&a.enable(7),M.clearcoat&&a.enable(8),M.iridescence&&a.enable(9),M.alphaTest&&a.enable(10),M.vertexColors&&a.enable(11),M.vertexAlphas&&a.enable(12),M.vertexUv1s&&a.enable(13),M.vertexUv2s&&a.enable(14),M.vertexUv3s&&a.enable(15),M.vertexTangents&&a.enable(16),M.anisotropy&&a.enable(17),M.alphaHash&&a.enable(18),M.batching&&a.enable(19),M.dispersion&&a.enable(20),M.batchingColor&&a.enable(21),M.gradientMap&&a.enable(22),S.push(a.mask),a.disableAll(),M.fog&&a.enable(0),M.useFog&&a.enable(1),M.flatShading&&a.enable(2),M.logarithmicDepthBuffer&&a.enable(3),M.reversedDepthBuffer&&a.enable(4),M.skinning&&a.enable(5),M.morphTargets&&a.enable(6),M.morphNormals&&a.enable(7),M.morphColors&&a.enable(8),M.premultipliedAlpha&&a.enable(9),M.shadowMapEnabled&&a.enable(10),M.doubleSided&&a.enable(11),M.flipSided&&a.enable(12),M.useDepthPacking&&a.enable(13),M.dithering&&a.enable(14),M.transmission&&a.enable(15),M.sheen&&a.enable(16),M.opaque&&a.enable(17),M.pointsUvs&&a.enable(18),M.decodeVideoTexture&&a.enable(19),M.decodeVideoTextureEmissive&&a.enable(20),M.alphaToCoverage&&a.enable(21),S.push(a.mask)}function m(S){let M=x[S.type],R;if(M){let I=nr[M];R=jp.clone(I.uniforms)}else R=S.uniforms;return R}function v(S,M){let R;for(let I=0,E=u.length;I<E;I++){let C=u[I];if(C.cacheKey===M){R=C,++R.usedTimes;break}}return R===void 0&&(R=new Kv(i,M,S,s),u.push(R)),R}function _(S){if(--S.usedTimes===0){let M=u.indexOf(S);u[M]=u[u.length-1],u.pop(),S.destroy()}}function A(S){l.remove(S)}function T(){l.dispose()}return{getParameters:g,getProgramCacheKey:h,getUniforms:m,acquireProgram:v,releaseProgram:_,releaseShaderCache:A,programs:u,dispose:T}}function Qv(){let i=new WeakMap;function e(o){return i.has(o)}function t(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:e,get:t,remove:n,update:r,dispose:s}}function ey(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.material.id!==e.material.id?i.material.id-e.material.id:i.z!==e.z?i.z-e.z:i.id-e.id}function b0(i,e){return i.groupOrder!==e.groupOrder?i.groupOrder-e.groupOrder:i.renderOrder!==e.renderOrder?i.renderOrder-e.renderOrder:i.z!==e.z?e.z-i.z:i.id-e.id}function M0(){let i=[],e=0,t=[],n=[],r=[];function s(){e=0,t.length=0,n.length=0,r.length=0}function o(f,d,p,x,y,g){let h=i[e];return h===void 0?(h={id:f.id,object:f,geometry:d,material:p,groupOrder:x,renderOrder:f.renderOrder,z:y,group:g},i[e]=h):(h.id=f.id,h.object=f,h.geometry=d,h.material=p,h.groupOrder=x,h.renderOrder=f.renderOrder,h.z=y,h.group=g),e++,h}function a(f,d,p,x,y,g){let h=o(f,d,p,x,y,g);p.transmission>0?n.push(h):p.transparent===!0?r.push(h):t.push(h)}function l(f,d,p,x,y,g){let h=o(f,d,p,x,y,g);p.transmission>0?n.unshift(h):p.transparent===!0?r.unshift(h):t.unshift(h)}function c(f,d){t.length>1&&t.sort(f||ey),n.length>1&&n.sort(d||b0),r.length>1&&r.sort(d||b0)}function u(){for(let f=e,d=i.length;f<d;f++){let p=i[f];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:t,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function ty(){let i=new WeakMap;function e(n,r){let s=i.get(n),o;return s===void 0?(o=new M0,i.set(n,[o])):r>=s.length?(o=new M0,s.push(o)):o=s[r],o}function t(){i=new WeakMap}return{get:e,dispose:t}}function ny(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new V,color:new qe};break;case"SpotLight":t={position:new V,direction:new V,color:new qe,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new V,color:new qe,distance:0,decay:0};break;case"HemisphereLight":t={direction:new V,skyColor:new qe,groundColor:new qe};break;case"RectAreaLight":t={color:new qe,position:new V,halfWidth:new V,halfHeight:new V};break}return i[e.id]=t,t}}}function iy(){let i={};return{get:function(e){if(i[e.id]!==void 0)return i[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ke,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[e.id]=t,t}}}var ry=0;function sy(i,e){return(e.castShadow?2:0)-(i.castShadow?2:0)+(e.map?1:0)-(i.map?1:0)}function oy(i){let e=new ny,t=iy(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new V);let r=new V,s=new mt,o=new mt;function a(c){let u=0,f=0,d=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,x=0,y=0,g=0,h=0,b=0,w=0,m=0,v=0,_=0,A=0;c.sort(sy);for(let S=0,M=c.length;S<M;S++){let R=c[S],I=R.color,E=R.intensity,C=R.distance,F=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)u+=I.r*E,f+=I.g*E,d+=I.b*E;else if(R.isLightProbe){for(let O=0;O<9;O++)n.probe[O].addScaledVector(R.sh.coefficients[O],E);A++}else if(R.isDirectionalLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let H=R.shadow,X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=F,n.directionalShadowMatrix[p]=R.shadow.matrix,b++}n.directional[p]=O,p++}else if(R.isSpotLight){let O=e.get(R);O.position.setFromMatrixPosition(R.matrixWorld),O.color.copy(I).multiplyScalar(E),O.distance=C,O.coneCos=Math.cos(R.angle),O.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),O.decay=R.decay,n.spot[y]=O;let H=R.shadow;if(R.map&&(n.spotLightMap[v]=R.map,v++,H.updateMatrices(R),R.castShadow&&_++),n.spotLightMatrix[y]=H.matrix,R.castShadow){let X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,n.spotShadow[y]=X,n.spotShadowMap[y]=F,m++}y++}else if(R.isRectAreaLight){let O=e.get(R);O.color.copy(I).multiplyScalar(E),O.halfWidth.set(R.width*.5,0,0),O.halfHeight.set(0,R.height*.5,0),n.rectArea[g]=O,g++}else if(R.isPointLight){let O=e.get(R);if(O.color.copy(R.color).multiplyScalar(R.intensity),O.distance=R.distance,O.decay=R.decay,R.castShadow){let H=R.shadow,X=t.get(R);X.shadowIntensity=H.intensity,X.shadowBias=H.bias,X.shadowNormalBias=H.normalBias,X.shadowRadius=H.radius,X.shadowMapSize=H.mapSize,X.shadowCameraNear=H.camera.near,X.shadowCameraFar=H.camera.far,n.pointShadow[x]=X,n.pointShadowMap[x]=F,n.pointShadowMatrix[x]=R.shadow.matrix,w++}n.point[x]=O,x++}else if(R.isHemisphereLight){let O=e.get(R);O.skyColor.copy(R.color).multiplyScalar(E),O.groundColor.copy(R.groundColor).multiplyScalar(E),n.hemi[h]=O,h++}}g>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Ve.LTC_FLOAT_1,n.rectAreaLTC2=Ve.LTC_FLOAT_2):(n.rectAreaLTC1=Ve.LTC_HALF_1,n.rectAreaLTC2=Ve.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=d;let T=n.hash;(T.directionalLength!==p||T.pointLength!==x||T.spotLength!==y||T.rectAreaLength!==g||T.hemiLength!==h||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==m||T.numSpotMaps!==v||T.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=y,n.rectArea.length=g,n.point.length=x,n.hemi.length=h,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=m,n.spotShadowMap.length=m,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=m+v-_,n.spotLightMap.length=v,n.numSpotLightShadowsWithMaps=_,n.numLightProbes=A,T.directionalLength=p,T.pointLength=x,T.spotLength=y,T.rectAreaLength=g,T.hemiLength=h,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=m,T.numSpotMaps=v,T.numLightProbes=A,n.version=ry++)}function l(c,u){let f=0,d=0,p=0,x=0,y=0,g=u.matrixWorldInverse;for(let h=0,b=c.length;h<b;h++){let w=c[h];if(w.isDirectionalLight){let m=n.directional[f];m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),f++}else if(w.isSpotLight){let m=n.spot[p];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),m.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),m.direction.sub(r),m.direction.transformDirection(g),p++}else if(w.isRectAreaLight){let m=n.rectArea[x];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),o.identity(),s.copy(w.matrixWorld),s.premultiply(g),o.extractRotation(s),m.halfWidth.set(w.width*.5,0,0),m.halfHeight.set(0,w.height*.5,0),m.halfWidth.applyMatrix4(o),m.halfHeight.applyMatrix4(o),x++}else if(w.isPointLight){let m=n.point[d];m.position.setFromMatrixPosition(w.matrixWorld),m.position.applyMatrix4(g),d++}else if(w.isHemisphereLight){let m=n.hemi[y];m.direction.setFromMatrixPosition(w.matrixWorld),m.direction.transformDirection(g),y++}}}return{setup:a,setupView:l,state:n}}function S0(i){let e=new oy(i),t=[],n=[];function r(u){c.camera=u,t.length=0,n.length=0}function s(u){t.push(u)}function o(u){n.push(u)}function a(){e.setup(t)}function l(u){e.setupView(t,u)}let c={lightsArray:t,shadowsArray:n,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function ay(i){let e=new WeakMap;function t(r,s=0){let o=e.get(r),a;return o===void 0?(a=new S0(i),e.set(r,[a])):s>=o.length?(a=new S0(i),o.push(a)):a=o[s],a}function n(){e=new WeakMap}return{get:t,dispose:n}}var ly=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,cy=`uniform sampler2D shadow_pass;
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
}`;function uy(i,e,t){let n=new So,r=new ke,s=new ke,o=new Rt,a=new Tc({depthPacking:kp}),l=new Ac,c={},u=t.maxTextureSize,f={[Ni]:En,[En]:Ni,[wt]:wt},d=new Mt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ke},radius:{value:4}},vertexShader:ly,fragmentShader:cy}),p=d.clone();p.defines.HORIZONTAL_PASS=1;let x=new ot;x.setAttribute("position",new at(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let y=new tt(x,d),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ka;let h=this.type;this.render=function(_,A,T){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||_.length===0)return;let S=i.getRenderTarget(),M=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),I=i.state;I.setBlending(br),I.buffers.depth.getReversed()===!0?I.buffers.color.setClear(0,0,0,0):I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let E=h!==er&&this.type===er,C=h===er&&this.type!==er;for(let F=0,O=_.length;F<O;F++){let H=_[F],X=H.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",H,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;r.copy(X.mapSize);let ye=X.getFrameExtents();if(r.multiply(ye),s.copy(X.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/ye.x),r.x=s.x*ye.x,X.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/ye.y),r.y=s.y*ye.y,X.mapSize.y=s.y)),X.map===null||E===!0||C===!0){let he=this.type!==er?{minFilter:jn,magFilter:jn}:{};X.map!==null&&X.map.dispose(),X.map=new _i(r.x,r.y,he),X.map.texture.name=H.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let q=X.getViewportCount();for(let he=0;he<q;he++){let le=X.getViewport(he);o.set(s.x*le.x,s.y*le.y,s.x*le.z,s.y*le.w),I.viewport(o),X.updateMatrices(H,he),n=X.getFrustum(),m(A,T,X.camera,H,this.type)}X.isPointLightShadow!==!0&&this.type===er&&b(X,T),X.needsUpdate=!1}h=this.type,g.needsUpdate=!1,i.setRenderTarget(S,M,R)};function b(_,A){let T=e.update(y);d.defines.VSM_SAMPLES!==_.blurSamples&&(d.defines.VSM_SAMPLES=_.blurSamples,p.defines.VSM_SAMPLES=_.blurSamples,d.needsUpdate=!0,p.needsUpdate=!0),_.mapPass===null&&(_.mapPass=new _i(r.x,r.y)),d.uniforms.shadow_pass.value=_.map.texture,d.uniforms.resolution.value=_.mapSize,d.uniforms.radius.value=_.radius,i.setRenderTarget(_.mapPass),i.clear(),i.renderBufferDirect(A,null,T,d,y,null),p.uniforms.shadow_pass.value=_.mapPass.texture,p.uniforms.resolution.value=_.mapSize,p.uniforms.radius.value=_.radius,i.setRenderTarget(_.map),i.clear(),i.renderBufferDirect(A,null,T,p,y,null)}function w(_,A,T,S){let M=null,R=T.isPointLight===!0?_.customDistanceMaterial:_.customDepthMaterial;if(R!==void 0)M=R;else if(M=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let I=M.uuid,E=A.uuid,C=c[I];C===void 0&&(C={},c[I]=C);let F=C[E];F===void 0&&(F=M.clone(),C[E]=F,A.addEventListener("dispose",v)),M=F}if(M.visible=A.visible,M.wireframe=A.wireframe,S===er?M.side=A.shadowSide!==null?A.shadowSide:A.side:M.side=A.shadowSide!==null?A.shadowSide:f[A.side],M.alphaMap=A.alphaMap,M.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,M.map=A.map,M.clipShadows=A.clipShadows,M.clippingPlanes=A.clippingPlanes,M.clipIntersection=A.clipIntersection,M.displacementMap=A.displacementMap,M.displacementScale=A.displacementScale,M.displacementBias=A.displacementBias,M.wireframeLinewidth=A.wireframeLinewidth,M.linewidth=A.linewidth,T.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=T}return M}function m(_,A,T,S,M){if(_.visible===!1)return;if(_.layers.test(A.layers)&&(_.isMesh||_.isLine||_.isPoints)&&(_.castShadow||_.receiveShadow&&M===er)&&(!_.frustumCulled||n.intersectsObject(_))){_.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,_.matrixWorld);let E=e.update(_),C=_.material;if(Array.isArray(C)){let F=E.groups;for(let O=0,H=F.length;O<H;O++){let X=F[O],ye=C[X.materialIndex];if(ye&&ye.visible){let q=w(_,ye,S,M);_.onBeforeShadow(i,_,A,T,E,q,X),i.renderBufferDirect(T,null,E,q,_,X),_.onAfterShadow(i,_,A,T,E,q,X)}}}else if(C.visible){let F=w(_,C,S,M);_.onBeforeShadow(i,_,A,T,E,F,null),i.renderBufferDirect(T,null,E,F,_,null),_.onAfterShadow(i,_,A,T,E,F,null)}}let I=_.children;for(let E=0,C=I.length;E<C;E++)m(I[E],A,T,S,M)}function v(_){_.target.removeEventListener("dispose",v);for(let T in c){let S=c[T],M=_.target.uuid;M in S&&(S[M].dispose(),delete S[M])}}}var fy={[Oc]:zc,[kc]:Hc,[Vc]:Wc,[ps]:Gc,[zc]:Oc,[Hc]:kc,[Wc]:Vc,[Gc]:ps};function hy(i,e){function t(){let U=!1,$=new Rt,j=null,Z=new Rt(0,0,0,0);return{setMask:function(ce){j!==ce&&!U&&(i.colorMask(ce,ce,ce,ce),j=ce)},setLocked:function(ce){U=ce},setClear:function(ce,Q,de,Fe,Ne){Ne===!0&&(ce*=Fe,Q*=Fe,de*=Fe),$.set(ce,Q,de,Fe),Z.equals($)===!1&&(i.clearColor(ce,Q,de,Fe),Z.copy($))},reset:function(){U=!1,j=null,Z.set(-1,0,0,0)}}}function n(){let U=!1,$=!1,j=null,Z=null,ce=null;return{setReversed:function(Q){if($!==Q){let de=e.get("EXT_clip_control");Q?de.clipControlEXT(de.LOWER_LEFT_EXT,de.ZERO_TO_ONE_EXT):de.clipControlEXT(de.LOWER_LEFT_EXT,de.NEGATIVE_ONE_TO_ONE_EXT),$=Q;let Fe=ce;ce=null,this.setClear(Fe)}},getReversed:function(){return $},setTest:function(Q){Q?k(i.DEPTH_TEST):ae(i.DEPTH_TEST)},setMask:function(Q){j!==Q&&!U&&(i.depthMask(Q),j=Q)},setFunc:function(Q){if($&&(Q=fy[Q]),Z!==Q){switch(Q){case Oc:i.depthFunc(i.NEVER);break;case zc:i.depthFunc(i.ALWAYS);break;case kc:i.depthFunc(i.LESS);break;case ps:i.depthFunc(i.LEQUAL);break;case Vc:i.depthFunc(i.EQUAL);break;case Gc:i.depthFunc(i.GEQUAL);break;case Hc:i.depthFunc(i.GREATER);break;case Wc:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Z=Q}},setLocked:function(Q){U=Q},setClear:function(Q){ce!==Q&&($&&(Q=1-Q),i.clearDepth(Q),ce=Q)},reset:function(){U=!1,j=null,Z=null,ce=null,$=!1}}}function r(){let U=!1,$=null,j=null,Z=null,ce=null,Q=null,de=null,Fe=null,Ne=null;return{setTest:function(Re){U||(Re?k(i.STENCIL_TEST):ae(i.STENCIL_TEST))},setMask:function(Re){$!==Re&&!U&&(i.stencilMask(Re),$=Re)},setFunc:function(Re,ze,Je){(j!==Re||Z!==ze||ce!==Je)&&(i.stencilFunc(Re,ze,Je),j=Re,Z=ze,ce=Je)},setOp:function(Re,ze,Je){(Q!==Re||de!==ze||Fe!==Je)&&(i.stencilOp(Re,ze,Je),Q=Re,de=ze,Fe=Je)},setLocked:function(Re){U=Re},setClear:function(Re){Ne!==Re&&(i.clearStencil(Re),Ne=Re)},reset:function(){U=!1,$=null,j=null,Z=null,ce=null,Q=null,de=null,Fe=null,Ne=null}}}let s=new t,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},d=new WeakMap,p=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new qe(0,0,0),T=0,S=!1,M=null,R=null,I=null,E=null,C=null,F=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),O=!1,H=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(H=parseFloat(/^WebGL (\d)/.exec(X)[1]),O=H>=1):X.indexOf("OpenGL ES")!==-1&&(H=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),O=H>=2);let ye=null,q={},he=i.getParameter(i.SCISSOR_BOX),le=i.getParameter(i.VIEWPORT),ne=new Rt().fromArray(he),_e=new Rt().fromArray(le);function se(U,$,j,Z){let ce=new Uint8Array(4),Q=i.createTexture();i.bindTexture(U,Q),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let de=0;de<j;de++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D($,0,i.RGBA,1,1,Z,0,i.RGBA,i.UNSIGNED_BYTE,ce):i.texImage2D($+de,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,ce);return Q}let W={};W[i.TEXTURE_2D]=se(i.TEXTURE_2D,i.TEXTURE_2D,1),W[i.TEXTURE_CUBE_MAP]=se(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),W[i.TEXTURE_2D_ARRAY]=se(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),W[i.TEXTURE_3D]=se(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),k(i.DEPTH_TEST),o.setFunc(ps),De(!1),we(ih),k(i.CULL_FACE),ue(br);function k(U){u[U]!==!0&&(i.enable(U),u[U]=!0)}function ae(U){u[U]!==!1&&(i.disable(U),u[U]=!1)}function ge(U,$){return f[U]!==$?(i.bindFramebuffer(U,$),f[U]=$,U===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=$),U===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=$),!0):!1}function Se(U,$){let j=p,Z=!1;if(U){j=d.get($),j===void 0&&(j=[],d.set($,j));let ce=U.textures;if(j.length!==ce.length||j[0]!==i.COLOR_ATTACHMENT0){for(let Q=0,de=ce.length;Q<de;Q++)j[Q]=i.COLOR_ATTACHMENT0+Q;j.length=ce.length,Z=!0}}else j[0]!==i.BACK&&(j[0]=i.BACK,Z=!0);Z&&i.drawBuffers(j)}function Te(U){return x!==U?(i.useProgram(U),x=U,!0):!1}let pe={[Wr]:i.FUNC_ADD,[hp]:i.FUNC_SUBTRACT,[dp]:i.FUNC_REVERSE_SUBTRACT};pe[pp]=i.MIN,pe[mp]=i.MAX;let P={[gp]:i.ZERO,[xp]:i.ONE,[vp]:i.SRC_COLOR,[sc]:i.SRC_ALPHA,[wp]:i.SRC_ALPHA_SATURATE,[Mp]:i.DST_COLOR,[_p]:i.DST_ALPHA,[yp]:i.ONE_MINUS_SRC_COLOR,[oc]:i.ONE_MINUS_SRC_ALPHA,[Sp]:i.ONE_MINUS_DST_COLOR,[bp]:i.ONE_MINUS_DST_ALPHA,[Tp]:i.CONSTANT_COLOR,[Ap]:i.ONE_MINUS_CONSTANT_COLOR,[Ep]:i.CONSTANT_ALPHA,[Cp]:i.ONE_MINUS_CONSTANT_ALPHA};function ue(U,$,j,Z,ce,Q,de,Fe,Ne,Re){if(U===br){y===!0&&(ae(i.BLEND),y=!1);return}if(y===!1&&(k(i.BLEND),y=!0),U!==fp){if(U!==g||Re!==S){if((h!==Wr||m!==Wr)&&(i.blendEquation(i.FUNC_ADD),h=Wr,m=Wr),Re)switch(U){case ds:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFunc(i.ONE,i.ONE);break;case rh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case sh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case ds:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Bn:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case rh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case sh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}b=null,w=null,v=null,_=null,A.set(0,0,0),T=0,g=U,S=Re}return}ce=ce||$,Q=Q||j,de=de||Z,($!==h||ce!==m)&&(i.blendEquationSeparate(pe[$],pe[ce]),h=$,m=ce),(j!==b||Z!==w||Q!==v||de!==_)&&(i.blendFuncSeparate(P[j],P[Z],P[Q],P[de]),b=j,w=Z,v=Q,_=de),(Fe.equals(A)===!1||Ne!==T)&&(i.blendColor(Fe.r,Fe.g,Fe.b,Ne),A.copy(Fe),T=Ne),g=U,S=!1}function xe(U,$){U.side===wt?ae(i.CULL_FACE):k(i.CULL_FACE);let j=U.side===En;$&&(j=!j),De(j),U.blending===ds&&U.transparent===!1?ue(br):ue(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),o.setFunc(U.depthFunc),o.setTest(U.depthTest),o.setMask(U.depthWrite),s.setMask(U.colorWrite);let Z=U.stencilWrite;a.setTest(Z),Z&&(a.setMask(U.stencilWriteMask),a.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),a.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Le(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?k(i.SAMPLE_ALPHA_TO_COVERAGE):ae(i.SAMPLE_ALPHA_TO_COVERAGE)}function De(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function we(U){U!==lp?(k(i.CULL_FACE),U!==R&&(U===ih?i.cullFace(i.BACK):U===cp?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ae(i.CULL_FACE),R=U}function Pe(U){U!==I&&(O&&i.lineWidth(U),I=U)}function Le(U,$,j){U?(k(i.POLYGON_OFFSET_FILL),(E!==$||C!==j)&&(i.polygonOffset($,j),E=$,C=j)):ae(i.POLYGON_OFFSET_FILL)}function Ie(U){U?k(i.SCISSOR_TEST):ae(i.SCISSOR_TEST)}function We(U){U===void 0&&(U=i.TEXTURE0+F-1),ye!==U&&(i.activeTexture(U),ye=U)}function Qe(U,$,j){j===void 0&&(ye===null?j=i.TEXTURE0+F-1:j=ye);let Z=q[j];Z===void 0&&(Z={type:void 0,texture:void 0},q[j]=Z),(Z.type!==U||Z.texture!==$)&&(ye!==j&&(i.activeTexture(j),ye=j),i.bindTexture(U,$||W[U]),Z.type=U,Z.texture=$)}function z(){let U=q[ye];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function D(){try{i.compressedTexImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ie(){try{i.compressedTexImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function G(){try{i.texSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function re(){try{i.texSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function J(){try{i.compressedTexSubImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ae(){try{i.compressedTexSubImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Me(){try{i.texStorage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ee(){try{i.texStorage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function K(){try{i.texImage2D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function te(){try{i.texImage3D(...arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function me(U){ne.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),ne.copy(U))}function L(U){_e.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),_e.copy(U))}function Y(U,$){let j=c.get($);j===void 0&&(j=new WeakMap,c.set($,j));let Z=j.get(U);Z===void 0&&(Z=i.getUniformBlockIndex($,U.name),j.set(U,Z))}function B(U,$){let Z=c.get($).get(U);l.get($)!==Z&&(i.uniformBlockBinding($,Z,U.__bindingPointIndex),l.set($,Z))}function ee(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},ye=null,q={},f={},d=new WeakMap,p=[],x=null,y=!1,g=null,h=null,b=null,w=null,m=null,v=null,_=null,A=new qe(0,0,0),T=0,S=!1,M=null,R=null,I=null,E=null,C=null,ne.set(0,0,i.canvas.width,i.canvas.height),_e.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:k,disable:ae,bindFramebuffer:ge,drawBuffers:Se,useProgram:Te,setBlending:ue,setMaterial:xe,setFlipSided:De,setCullFace:we,setLineWidth:Pe,setPolygonOffset:Le,setScissorTest:Ie,activeTexture:We,bindTexture:Qe,unbindTexture:z,compressedTexImage2D:D,compressedTexImage3D:ie,texImage2D:K,texImage3D:te,updateUBOMapping:Y,uniformBlockBinding:B,texStorage2D:Me,texStorage3D:Ee,texSubImage2D:G,texSubImage3D:re,compressedTexSubImage2D:J,compressedTexSubImage3D:Ae,scissor:me,viewport:L,reset:ee}}function dy(i,e,t,n,r,s,o){let a=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ke,u=new WeakMap,f,d=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function x(z,D){return p?new OffscreenCanvas(z,D):mo("canvas")}function y(z,D,ie){let G=1,re=Qe(z);if((re.width>ie||re.height>ie)&&(G=ie/Math.max(re.width,re.height)),G<1)if(typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&z instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&z instanceof ImageBitmap||typeof VideoFrame<"u"&&z instanceof VideoFrame){let J=Math.floor(G*re.width),Ae=Math.floor(G*re.height);f===void 0&&(f=x(J,Ae));let Me=D?x(J,Ae):f;return Me.width=J,Me.height=Ae,Me.getContext("2d").drawImage(z,0,0,J,Ae),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+re.width+"x"+re.height+") to ("+J+"x"+Ae+")."),Me}else return"data"in z&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+re.width+"x"+re.height+")."),z;return z}function g(z){return z.generateMipmaps}function h(z){i.generateMipmap(z)}function b(z){return z.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:z.isWebGL3DRenderTarget?i.TEXTURE_3D:z.isWebGLArrayRenderTarget||z.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(z,D,ie,G,re=!1){if(z!==null){if(i[z]!==void 0)return i[z];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+z+"'")}let J=D;if(D===i.RED&&(ie===i.FLOAT&&(J=i.R32F),ie===i.HALF_FLOAT&&(J=i.R16F),ie===i.UNSIGNED_BYTE&&(J=i.R8)),D===i.RED_INTEGER&&(ie===i.UNSIGNED_BYTE&&(J=i.R8UI),ie===i.UNSIGNED_SHORT&&(J=i.R16UI),ie===i.UNSIGNED_INT&&(J=i.R32UI),ie===i.BYTE&&(J=i.R8I),ie===i.SHORT&&(J=i.R16I),ie===i.INT&&(J=i.R32I)),D===i.RG&&(ie===i.FLOAT&&(J=i.RG32F),ie===i.HALF_FLOAT&&(J=i.RG16F),ie===i.UNSIGNED_BYTE&&(J=i.RG8)),D===i.RG_INTEGER&&(ie===i.UNSIGNED_BYTE&&(J=i.RG8UI),ie===i.UNSIGNED_SHORT&&(J=i.RG16UI),ie===i.UNSIGNED_INT&&(J=i.RG32UI),ie===i.BYTE&&(J=i.RG8I),ie===i.SHORT&&(J=i.RG16I),ie===i.INT&&(J=i.RG32I)),D===i.RGB_INTEGER&&(ie===i.UNSIGNED_BYTE&&(J=i.RGB8UI),ie===i.UNSIGNED_SHORT&&(J=i.RGB16UI),ie===i.UNSIGNED_INT&&(J=i.RGB32UI),ie===i.BYTE&&(J=i.RGB8I),ie===i.SHORT&&(J=i.RGB16I),ie===i.INT&&(J=i.RGB32I)),D===i.RGBA_INTEGER&&(ie===i.UNSIGNED_BYTE&&(J=i.RGBA8UI),ie===i.UNSIGNED_SHORT&&(J=i.RGBA16UI),ie===i.UNSIGNED_INT&&(J=i.RGBA32UI),ie===i.BYTE&&(J=i.RGBA8I),ie===i.SHORT&&(J=i.RGBA16I),ie===i.INT&&(J=i.RGBA32I)),D===i.RGB&&(ie===i.UNSIGNED_INT_5_9_9_9_REV&&(J=i.RGB9_E5),ie===i.UNSIGNED_INT_10F_11F_11F_REV&&(J=i.R11F_G11F_B10F)),D===i.RGBA){let Ae=re?Pa:vt.getTransfer(G);ie===i.FLOAT&&(J=i.RGBA32F),ie===i.HALF_FLOAT&&(J=i.RGBA16F),ie===i.UNSIGNED_BYTE&&(J=Ae===It?i.SRGB8_ALPHA8:i.RGBA8),ie===i.UNSIGNED_SHORT_4_4_4_4&&(J=i.RGBA4),ie===i.UNSIGNED_SHORT_5_5_5_1&&(J=i.RGB5_A1)}return(J===i.R16F||J===i.R32F||J===i.RG16F||J===i.RG32F||J===i.RGBA16F||J===i.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function m(z,D){let ie;return z?D===null||D===tr||D===Po?ie=i.DEPTH24_STENCIL8:D===zi?ie=i.DEPTH32F_STENCIL8:D===Ro&&(ie=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):D===null||D===tr||D===Po?ie=i.DEPTH_COMPONENT24:D===zi?ie=i.DEPTH_COMPONENT32F:D===Ro&&(ie=i.DEPTH_COMPONENT16),ie}function v(z,D){return g(z)===!0||z.isFramebufferTexture&&z.minFilter!==jn&&z.minFilter!==qt?Math.log2(Math.max(D.width,D.height))+1:z.mipmaps!==void 0&&z.mipmaps.length>0?z.mipmaps.length:z.isCompressedTexture&&Array.isArray(z.image)?D.mipmaps.length:1}function _(z){let D=z.target;D.removeEventListener("dispose",_),T(D),D.isVideoTexture&&u.delete(D)}function A(z){let D=z.target;D.removeEventListener("dispose",A),M(D)}function T(z){let D=n.get(z);if(D.__webglInit===void 0)return;let ie=z.source,G=d.get(ie);if(G){let re=G[D.__cacheKey];re.usedTimes--,re.usedTimes===0&&S(z),Object.keys(G).length===0&&d.delete(ie)}n.remove(z)}function S(z){let D=n.get(z);i.deleteTexture(D.__webglTexture);let ie=z.source,G=d.get(ie);delete G[D.__cacheKey],o.memory.textures--}function M(z){let D=n.get(z);if(z.depthTexture&&(z.depthTexture.dispose(),n.remove(z.depthTexture)),z.isWebGLCubeRenderTarget)for(let G=0;G<6;G++){if(Array.isArray(D.__webglFramebuffer[G]))for(let re=0;re<D.__webglFramebuffer[G].length;re++)i.deleteFramebuffer(D.__webglFramebuffer[G][re]);else i.deleteFramebuffer(D.__webglFramebuffer[G]);D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer[G])}else{if(Array.isArray(D.__webglFramebuffer))for(let G=0;G<D.__webglFramebuffer.length;G++)i.deleteFramebuffer(D.__webglFramebuffer[G]);else i.deleteFramebuffer(D.__webglFramebuffer);if(D.__webglDepthbuffer&&i.deleteRenderbuffer(D.__webglDepthbuffer),D.__webglMultisampledFramebuffer&&i.deleteFramebuffer(D.__webglMultisampledFramebuffer),D.__webglColorRenderbuffer)for(let G=0;G<D.__webglColorRenderbuffer.length;G++)D.__webglColorRenderbuffer[G]&&i.deleteRenderbuffer(D.__webglColorRenderbuffer[G]);D.__webglDepthRenderbuffer&&i.deleteRenderbuffer(D.__webglDepthRenderbuffer)}let ie=z.textures;for(let G=0,re=ie.length;G<re;G++){let J=n.get(ie[G]);J.__webglTexture&&(i.deleteTexture(J.__webglTexture),o.memory.textures--),n.remove(ie[G])}n.remove(z)}let R=0;function I(){R=0}function E(){let z=R;return z>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+z+" texture units while this GPU supports only "+r.maxTextures),R+=1,z}function C(z){let D=[];return D.push(z.wrapS),D.push(z.wrapT),D.push(z.wrapR||0),D.push(z.magFilter),D.push(z.minFilter),D.push(z.anisotropy),D.push(z.internalFormat),D.push(z.format),D.push(z.type),D.push(z.generateMipmaps),D.push(z.premultiplyAlpha),D.push(z.flipY),D.push(z.unpackAlignment),D.push(z.colorSpace),D.join()}function F(z,D){let ie=n.get(z);if(z.isVideoTexture&&Ie(z),z.isRenderTargetTexture===!1&&z.isExternalTexture!==!0&&z.version>0&&ie.__version!==z.version){let G=z.image;if(G===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(G.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(ie,z,D);return}}else z.isExternalTexture&&(ie.__webglTexture=z.sourceTexture?z.sourceTexture:null);t.bindTexture(i.TEXTURE_2D,ie.__webglTexture,i.TEXTURE0+D)}function O(z,D){let ie=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){W(ie,z,D);return}t.bindTexture(i.TEXTURE_2D_ARRAY,ie.__webglTexture,i.TEXTURE0+D)}function H(z,D){let ie=n.get(z);if(z.isRenderTargetTexture===!1&&z.version>0&&ie.__version!==z.version){W(ie,z,D);return}t.bindTexture(i.TEXTURE_3D,ie.__webglTexture,i.TEXTURE0+D)}function X(z,D){let ie=n.get(z);if(z.version>0&&ie.__version!==z.version){k(ie,z,D);return}t.bindTexture(i.TEXTURE_CUBE_MAP,ie.__webglTexture,i.TEXTURE0+D)}let ye={[Tn]:i.REPEAT,[Gr]:i.CLAMP_TO_EDGE,[Ki]:i.MIRRORED_REPEAT},q={[jn]:i.NEAREST,[Op]:i.NEAREST_MIPMAP_NEAREST,[ja]:i.NEAREST_MIPMAP_LINEAR,[qt]:i.LINEAR,[Yc]:i.LINEAR_MIPMAP_NEAREST,[Cn]:i.LINEAR_MIPMAP_LINEAR},he={[Gp]:i.NEVER,[Zp]:i.ALWAYS,[Hp]:i.LESS,[mh]:i.LEQUAL,[Wp]:i.EQUAL,[Yp]:i.GEQUAL,[Xp]:i.GREATER,[qp]:i.NOTEQUAL};function le(z,D){if(D.type===zi&&e.has("OES_texture_float_linear")===!1&&(D.magFilter===qt||D.magFilter===Yc||D.magFilter===ja||D.magFilter===Cn||D.minFilter===qt||D.minFilter===Yc||D.minFilter===ja||D.minFilter===Cn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(z,i.TEXTURE_WRAP_S,ye[D.wrapS]),i.texParameteri(z,i.TEXTURE_WRAP_T,ye[D.wrapT]),(z===i.TEXTURE_3D||z===i.TEXTURE_2D_ARRAY)&&i.texParameteri(z,i.TEXTURE_WRAP_R,ye[D.wrapR]),i.texParameteri(z,i.TEXTURE_MAG_FILTER,q[D.magFilter]),i.texParameteri(z,i.TEXTURE_MIN_FILTER,q[D.minFilter]),D.compareFunction&&(i.texParameteri(z,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(z,i.TEXTURE_COMPARE_FUNC,he[D.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(D.magFilter===jn||D.minFilter!==ja&&D.minFilter!==Cn||D.type===zi&&e.has("OES_texture_float_linear")===!1)return;if(D.anisotropy>1||n.get(D).__currentAnisotropy){let ie=e.get("EXT_texture_filter_anisotropic");i.texParameterf(z,ie.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(D.anisotropy,r.getMaxAnisotropy())),n.get(D).__currentAnisotropy=D.anisotropy}}}function ne(z,D){let ie=!1;z.__webglInit===void 0&&(z.__webglInit=!0,D.addEventListener("dispose",_));let G=D.source,re=d.get(G);re===void 0&&(re={},d.set(G,re));let J=C(D);if(J!==z.__cacheKey){re[J]===void 0&&(re[J]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,ie=!0),re[J].usedTimes++;let Ae=re[z.__cacheKey];Ae!==void 0&&(re[z.__cacheKey].usedTimes--,Ae.usedTimes===0&&S(D)),z.__cacheKey=J,z.__webglTexture=re[J].texture}return ie}function _e(z,D,ie){return Math.floor(Math.floor(z/ie)/D)}function se(z,D,ie,G){let J=z.updateRanges;if(J.length===0)t.texSubImage2D(i.TEXTURE_2D,0,0,0,D.width,D.height,ie,G,D.data);else{J.sort((te,me)=>te.start-me.start);let Ae=0;for(let te=1;te<J.length;te++){let me=J[Ae],L=J[te],Y=me.start+me.count,B=_e(L.start,D.width,4),ee=_e(me.start,D.width,4);L.start<=Y+1&&B===ee&&_e(L.start+L.count-1,D.width,4)===B?me.count=Math.max(me.count,L.start+L.count-me.start):(++Ae,J[Ae]=L)}J.length=Ae+1;let Me=i.getParameter(i.UNPACK_ROW_LENGTH),Ee=i.getParameter(i.UNPACK_SKIP_PIXELS),K=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,D.width);for(let te=0,me=J.length;te<me;te++){let L=J[te],Y=Math.floor(L.start/4),B=Math.ceil(L.count/4),ee=Y%D.width,U=Math.floor(Y/D.width),$=B,j=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,U),t.texSubImage2D(i.TEXTURE_2D,0,ee,U,$,j,ie,G,D.data)}z.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,Me),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Ee),i.pixelStorei(i.UNPACK_SKIP_ROWS,K)}}function W(z,D,ie){let G=i.TEXTURE_2D;(D.isDataArrayTexture||D.isCompressedArrayTexture)&&(G=i.TEXTURE_2D_ARRAY),D.isData3DTexture&&(G=i.TEXTURE_3D);let re=ne(z,D),J=D.source;t.bindTexture(G,z.__webglTexture,i.TEXTURE0+ie);let Ae=n.get(J);if(J.version!==Ae.__version||re===!0){t.activeTexture(i.TEXTURE0+ie);let Me=vt.getPrimaries(vt.workingColorSpace),Ee=D.colorSpace===ki?null:vt.getPrimaries(D.colorSpace),K=D.colorSpace===ki||Me===Ee?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,K);let te=y(D.image,!1,r.maxTextureSize);te=We(D,te);let me=s.convert(D.format,D.colorSpace),L=s.convert(D.type),Y=w(D.internalFormat,me,L,D.colorSpace,D.isVideoTexture);le(G,D);let B,ee=D.mipmaps,U=D.isVideoTexture!==!0,$=Ae.__version===void 0||re===!0,j=J.dataReady,Z=v(D,te);if(D.isDepthTexture)Y=m(D.format===Do,D.type),$&&(U?t.texStorage2D(i.TEXTURE_2D,1,Y,te.width,te.height):t.texImage2D(i.TEXTURE_2D,0,Y,te.width,te.height,0,me,L,null));else if(D.isDataTexture)if(ee.length>0){U&&$&&t.texStorage2D(i.TEXTURE_2D,Z,Y,ee[0].width,ee[0].height);for(let ce=0,Q=ee.length;ce<Q;ce++)B=ee[ce],U?j&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,B.width,B.height,me,L,B.data):t.texImage2D(i.TEXTURE_2D,ce,Y,B.width,B.height,0,me,L,B.data);D.generateMipmaps=!1}else U?($&&t.texStorage2D(i.TEXTURE_2D,Z,Y,te.width,te.height),j&&se(D,te,me,L)):t.texImage2D(i.TEXTURE_2D,0,Y,te.width,te.height,0,me,L,te.data);else if(D.isCompressedTexture)if(D.isCompressedArrayTexture){U&&$&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Y,ee[0].width,ee[0].height,te.depth);for(let ce=0,Q=ee.length;ce<Q;ce++)if(B=ee[ce],D.format!==Wn)if(me!==null)if(U){if(j)if(D.layerUpdates.size>0){let de=Mh(B.width,B.height,D.format,D.type);for(let Fe of D.layerUpdates){let Ne=B.data.subarray(Fe*de/B.data.BYTES_PER_ELEMENT,(Fe+1)*de/B.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,Fe,B.width,B.height,1,me,Ne)}D.clearLayerUpdates()}else t.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,B.width,B.height,te.depth,me,B.data)}else t.compressedTexImage3D(i.TEXTURE_2D_ARRAY,ce,Y,B.width,B.height,te.depth,0,B.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else U?j&&t.texSubImage3D(i.TEXTURE_2D_ARRAY,ce,0,0,0,B.width,B.height,te.depth,me,L,B.data):t.texImage3D(i.TEXTURE_2D_ARRAY,ce,Y,B.width,B.height,te.depth,0,me,L,B.data)}else{U&&$&&t.texStorage2D(i.TEXTURE_2D,Z,Y,ee[0].width,ee[0].height);for(let ce=0,Q=ee.length;ce<Q;ce++)B=ee[ce],D.format!==Wn?me!==null?U?j&&t.compressedTexSubImage2D(i.TEXTURE_2D,ce,0,0,B.width,B.height,me,B.data):t.compressedTexImage2D(i.TEXTURE_2D,ce,Y,B.width,B.height,0,B.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):U?j&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,B.width,B.height,me,L,B.data):t.texImage2D(i.TEXTURE_2D,ce,Y,B.width,B.height,0,me,L,B.data)}else if(D.isDataArrayTexture)if(U){if($&&t.texStorage3D(i.TEXTURE_2D_ARRAY,Z,Y,te.width,te.height,te.depth),j)if(D.layerUpdates.size>0){let ce=Mh(te.width,te.height,D.format,D.type);for(let Q of D.layerUpdates){let de=te.data.subarray(Q*ce/te.data.BYTES_PER_ELEMENT,(Q+1)*ce/te.data.BYTES_PER_ELEMENT);t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Q,te.width,te.height,1,me,L,de)}D.clearLayerUpdates()}else t.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,te.width,te.height,te.depth,me,L,te.data)}else t.texImage3D(i.TEXTURE_2D_ARRAY,0,Y,te.width,te.height,te.depth,0,me,L,te.data);else if(D.isData3DTexture)U?($&&t.texStorage3D(i.TEXTURE_3D,Z,Y,te.width,te.height,te.depth),j&&t.texSubImage3D(i.TEXTURE_3D,0,0,0,0,te.width,te.height,te.depth,me,L,te.data)):t.texImage3D(i.TEXTURE_3D,0,Y,te.width,te.height,te.depth,0,me,L,te.data);else if(D.isFramebufferTexture){if($)if(U)t.texStorage2D(i.TEXTURE_2D,Z,Y,te.width,te.height);else{let ce=te.width,Q=te.height;for(let de=0;de<Z;de++)t.texImage2D(i.TEXTURE_2D,de,Y,ce,Q,0,me,L,null),ce>>=1,Q>>=1}}else if(ee.length>0){if(U&&$){let ce=Qe(ee[0]);t.texStorage2D(i.TEXTURE_2D,Z,Y,ce.width,ce.height)}for(let ce=0,Q=ee.length;ce<Q;ce++)B=ee[ce],U?j&&t.texSubImage2D(i.TEXTURE_2D,ce,0,0,me,L,B):t.texImage2D(i.TEXTURE_2D,ce,Y,me,L,B);D.generateMipmaps=!1}else if(U){if($){let ce=Qe(te);t.texStorage2D(i.TEXTURE_2D,Z,Y,ce.width,ce.height)}j&&t.texSubImage2D(i.TEXTURE_2D,0,0,0,me,L,te)}else t.texImage2D(i.TEXTURE_2D,0,Y,me,L,te);g(D)&&h(G),Ae.__version=J.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function k(z,D,ie){if(D.image.length!==6)return;let G=ne(z,D),re=D.source;t.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+ie);let J=n.get(re);if(re.version!==J.__version||G===!0){t.activeTexture(i.TEXTURE0+ie);let Ae=vt.getPrimaries(vt.workingColorSpace),Me=D.colorSpace===ki?null:vt.getPrimaries(D.colorSpace),Ee=D.colorSpace===ki||Ae===Me?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,D.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,D.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,D.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Ee);let K=D.isCompressedTexture||D.image[0].isCompressedTexture,te=D.image[0]&&D.image[0].isDataTexture,me=[];for(let Q=0;Q<6;Q++)!K&&!te?me[Q]=y(D.image[Q],!0,r.maxCubemapSize):me[Q]=te?D.image[Q].image:D.image[Q],me[Q]=We(D,me[Q]);let L=me[0],Y=s.convert(D.format,D.colorSpace),B=s.convert(D.type),ee=w(D.internalFormat,Y,B,D.colorSpace),U=D.isVideoTexture!==!0,$=J.__version===void 0||G===!0,j=re.dataReady,Z=v(D,L);le(i.TEXTURE_CUBE_MAP,D);let ce;if(K){U&&$&&t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ee,L.width,L.height);for(let Q=0;Q<6;Q++){ce=me[Q].mipmaps;for(let de=0;de<ce.length;de++){let Fe=ce[de];D.format!==Wn?Y!==null?U?j&&t.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,Fe.width,Fe.height,Y,Fe.data):t.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ee,Fe.width,Fe.height,0,Fe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):U?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,0,0,Fe.width,Fe.height,Y,B,Fe.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de,ee,Fe.width,Fe.height,0,Y,B,Fe.data)}}}else{if(ce=D.mipmaps,U&&$){ce.length>0&&Z++;let Q=Qe(me[0]);t.texStorage2D(i.TEXTURE_CUBE_MAP,Z,ee,Q.width,Q.height)}for(let Q=0;Q<6;Q++)if(te){U?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,me[Q].width,me[Q].height,Y,B,me[Q].data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,me[Q].width,me[Q].height,0,Y,B,me[Q].data);for(let de=0;de<ce.length;de++){let Ne=ce[de].image[Q].image;U?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Ne.width,Ne.height,Y,B,Ne.data):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ee,Ne.width,Ne.height,0,Y,B,Ne.data)}}else{U?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,0,0,Y,B,me[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,0,ee,Y,B,me[Q]);for(let de=0;de<ce.length;de++){let Fe=ce[de];U?j&&t.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,0,0,Y,B,Fe.image[Q]):t.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Q,de+1,ee,Y,B,Fe.image[Q])}}}g(D)&&h(i.TEXTURE_CUBE_MAP),J.__version=re.version,D.onUpdate&&D.onUpdate(D)}z.__version=D.version}function ae(z,D,ie,G,re,J){let Ae=s.convert(ie.format,ie.colorSpace),Me=s.convert(ie.type),Ee=w(ie.internalFormat,Ae,Me,ie.colorSpace),K=n.get(D),te=n.get(ie);if(te.__renderTarget=D,!K.__hasExternalTextures){let me=Math.max(1,D.width>>J),L=Math.max(1,D.height>>J);re===i.TEXTURE_3D||re===i.TEXTURE_2D_ARRAY?t.texImage3D(re,J,Ee,me,L,D.depth,0,Ae,Me,null):t.texImage2D(re,J,Ee,me,L,0,Ae,Me,null)}t.bindFramebuffer(i.FRAMEBUFFER,z),Le(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,G,re,te.__webglTexture,0,Pe(D)):(re===i.TEXTURE_2D||re>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&re<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,G,re,te.__webglTexture,J),t.bindFramebuffer(i.FRAMEBUFFER,null)}function ge(z,D,ie){if(i.bindRenderbuffer(i.RENDERBUFFER,z),D.depthBuffer){let G=D.depthTexture,re=G&&G.isDepthTexture?G.type:null,J=m(D.stencilBuffer,re),Ae=D.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Me=Pe(D);Le(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Me,J,D.width,D.height):ie?i.renderbufferStorageMultisample(i.RENDERBUFFER,Me,J,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,J,D.width,D.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Ae,i.RENDERBUFFER,z)}else{let G=D.textures;for(let re=0;re<G.length;re++){let J=G[re],Ae=s.convert(J.format,J.colorSpace),Me=s.convert(J.type),Ee=w(J.internalFormat,Ae,Me,J.colorSpace),K=Pe(D);ie&&Le(D)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,K,Ee,D.width,D.height):Le(D)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,K,Ee,D.width,D.height):i.renderbufferStorage(i.RENDERBUFFER,Ee,D.width,D.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function Se(z,D){if(D&&D.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(i.FRAMEBUFFER,z),!(D.depthTexture&&D.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let G=n.get(D.depthTexture);G.__renderTarget=D,(!G.__webglTexture||D.depthTexture.image.width!==D.width||D.depthTexture.image.height!==D.height)&&(D.depthTexture.image.width=D.width,D.depthTexture.image.height=D.height,D.depthTexture.needsUpdate=!0),F(D.depthTexture,0);let re=G.__webglTexture,J=Pe(D);if(D.depthTexture.format===po)Le(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,re,0);else if(D.depthTexture.format===Do)Le(D)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0,J):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,re,0);else throw new Error("Unknown depthTexture format")}function Te(z){let D=n.get(z),ie=z.isWebGLCubeRenderTarget===!0;if(D.__boundDepthTexture!==z.depthTexture){let G=z.depthTexture;if(D.__depthDisposeCallback&&D.__depthDisposeCallback(),G){let re=()=>{delete D.__boundDepthTexture,delete D.__depthDisposeCallback,G.removeEventListener("dispose",re)};G.addEventListener("dispose",re),D.__depthDisposeCallback=re}D.__boundDepthTexture=G}if(z.depthTexture&&!D.__autoAllocateDepthBuffer){if(ie)throw new Error("target.depthTexture not supported in Cube render targets");let G=z.texture.mipmaps;G&&G.length>0?Se(D.__webglFramebuffer[0],z):Se(D.__webglFramebuffer,z)}else if(ie){D.__webglDepthbuffer=[];for(let G=0;G<6;G++)if(t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[G]),D.__webglDepthbuffer[G]===void 0)D.__webglDepthbuffer[G]=i.createRenderbuffer(),ge(D.__webglDepthbuffer[G],z,!1);else{let re=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=D.__webglDepthbuffer[G];i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,J)}}else{let G=z.texture.mipmaps;if(G&&G.length>0?t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer[0]):t.bindFramebuffer(i.FRAMEBUFFER,D.__webglFramebuffer),D.__webglDepthbuffer===void 0)D.__webglDepthbuffer=i.createRenderbuffer(),ge(D.__webglDepthbuffer,z,!1);else{let re=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=D.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,re,i.RENDERBUFFER,J)}}t.bindFramebuffer(i.FRAMEBUFFER,null)}function pe(z,D,ie){let G=n.get(z);D!==void 0&&ae(G.__webglFramebuffer,z,z.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),ie!==void 0&&Te(z)}function P(z){let D=z.texture,ie=n.get(z),G=n.get(D);z.addEventListener("dispose",A);let re=z.textures,J=z.isWebGLCubeRenderTarget===!0,Ae=re.length>1;if(Ae||(G.__webglTexture===void 0&&(G.__webglTexture=i.createTexture()),G.__version=D.version,o.memory.textures++),J){ie.__webglFramebuffer=[];for(let Me=0;Me<6;Me++)if(D.mipmaps&&D.mipmaps.length>0){ie.__webglFramebuffer[Me]=[];for(let Ee=0;Ee<D.mipmaps.length;Ee++)ie.__webglFramebuffer[Me][Ee]=i.createFramebuffer()}else ie.__webglFramebuffer[Me]=i.createFramebuffer()}else{if(D.mipmaps&&D.mipmaps.length>0){ie.__webglFramebuffer=[];for(let Me=0;Me<D.mipmaps.length;Me++)ie.__webglFramebuffer[Me]=i.createFramebuffer()}else ie.__webglFramebuffer=i.createFramebuffer();if(Ae)for(let Me=0,Ee=re.length;Me<Ee;Me++){let K=n.get(re[Me]);K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture(),o.memory.textures++)}if(z.samples>0&&Le(z)===!1){ie.__webglMultisampledFramebuffer=i.createFramebuffer(),ie.__webglColorRenderbuffer=[],t.bindFramebuffer(i.FRAMEBUFFER,ie.__webglMultisampledFramebuffer);for(let Me=0;Me<re.length;Me++){let Ee=re[Me];ie.__webglColorRenderbuffer[Me]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,ie.__webglColorRenderbuffer[Me]);let K=s.convert(Ee.format,Ee.colorSpace),te=s.convert(Ee.type),me=w(Ee.internalFormat,K,te,Ee.colorSpace,z.isXRRenderTarget===!0),L=Pe(z);i.renderbufferStorageMultisample(i.RENDERBUFFER,L,me,z.width,z.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+Me,i.RENDERBUFFER,ie.__webglColorRenderbuffer[Me])}i.bindRenderbuffer(i.RENDERBUFFER,null),z.depthBuffer&&(ie.__webglDepthRenderbuffer=i.createRenderbuffer(),ge(ie.__webglDepthRenderbuffer,z,!0)),t.bindFramebuffer(i.FRAMEBUFFER,null)}}if(J){t.bindTexture(i.TEXTURE_CUBE_MAP,G.__webglTexture),le(i.TEXTURE_CUBE_MAP,D);for(let Me=0;Me<6;Me++)if(D.mipmaps&&D.mipmaps.length>0)for(let Ee=0;Ee<D.mipmaps.length;Ee++)ae(ie.__webglFramebuffer[Me][Ee],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,Ee);else ae(ie.__webglFramebuffer[Me],z,D,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+Me,0);g(D)&&h(i.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Ae){for(let Me=0,Ee=re.length;Me<Ee;Me++){let K=re[Me],te=n.get(K),me=i.TEXTURE_2D;(z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(me=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(me,te.__webglTexture),le(me,K),ae(ie.__webglFramebuffer,z,K,i.COLOR_ATTACHMENT0+Me,me,0),g(K)&&h(me)}t.unbindTexture()}else{let Me=i.TEXTURE_2D;if((z.isWebGL3DRenderTarget||z.isWebGLArrayRenderTarget)&&(Me=z.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),t.bindTexture(Me,G.__webglTexture),le(Me,D),D.mipmaps&&D.mipmaps.length>0)for(let Ee=0;Ee<D.mipmaps.length;Ee++)ae(ie.__webglFramebuffer[Ee],z,D,i.COLOR_ATTACHMENT0,Me,Ee);else ae(ie.__webglFramebuffer,z,D,i.COLOR_ATTACHMENT0,Me,0);g(D)&&h(Me),t.unbindTexture()}z.depthBuffer&&Te(z)}function ue(z){let D=z.textures;for(let ie=0,G=D.length;ie<G;ie++){let re=D[ie];if(g(re)){let J=b(z),Ae=n.get(re).__webglTexture;t.bindTexture(J,Ae),h(J),t.unbindTexture()}}}let xe=[],De=[];function we(z){if(z.samples>0){if(Le(z)===!1){let D=z.textures,ie=z.width,G=z.height,re=i.COLOR_BUFFER_BIT,J=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Ae=n.get(z),Me=D.length>1;if(Me)for(let K=0;K<D.length;K++)t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,null),t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,null,0);t.bindFramebuffer(i.READ_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer);let Ee=z.texture.mipmaps;Ee&&Ee.length>0?t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer[0]):t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglFramebuffer);for(let K=0;K<D.length;K++){if(z.resolveDepthBuffer&&(z.depthBuffer&&(re|=i.DEPTH_BUFFER_BIT),z.stencilBuffer&&z.resolveStencilBuffer&&(re|=i.STENCIL_BUFFER_BIT)),Me){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[K]);let te=n.get(D[K]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,te,0)}i.blitFramebuffer(0,0,ie,G,0,0,ie,G,re,i.NEAREST),l===!0&&(xe.length=0,De.length=0,xe.push(i.COLOR_ATTACHMENT0+K),z.depthBuffer&&z.resolveDepthBuffer===!1&&(xe.push(J),De.push(J),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,De)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,xe))}if(t.bindFramebuffer(i.READ_FRAMEBUFFER,null),t.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),Me)for(let K=0;K<D.length;K++){t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.RENDERBUFFER,Ae.__webglColorRenderbuffer[K]);let te=n.get(D[K]).__webglTexture;t.bindFramebuffer(i.FRAMEBUFFER,Ae.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+K,i.TEXTURE_2D,te,0)}t.bindFramebuffer(i.DRAW_FRAMEBUFFER,Ae.__webglMultisampledFramebuffer)}else if(z.depthBuffer&&z.resolveDepthBuffer===!1&&l){let D=z.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[D])}}}function Pe(z){return Math.min(r.maxSamples,z.samples)}function Le(z){let D=n.get(z);return z.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&D.__useRenderToTexture!==!1}function Ie(z){let D=o.render.frame;u.get(z)!==D&&(u.set(z,D),z.update())}function We(z,D){let ie=z.colorSpace,G=z.format,re=z.type;return z.isCompressedTexture===!0||z.isVideoTexture===!0||ie!==ms&&ie!==ki&&(vt.getTransfer(ie)===It?(G!==Wn||re!==Oi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",ie)),D}function Qe(z){return typeof HTMLImageElement<"u"&&z instanceof HTMLImageElement?(c.width=z.naturalWidth||z.width,c.height=z.naturalHeight||z.height):typeof VideoFrame<"u"&&z instanceof VideoFrame?(c.width=z.displayWidth,c.height=z.displayHeight):(c.width=z.width,c.height=z.height),c}this.allocateTextureUnit=E,this.resetTextureUnits=I,this.setTexture2D=F,this.setTexture2DArray=O,this.setTexture3D=H,this.setTextureCube=X,this.rebindTextures=pe,this.setupRenderTarget=P,this.updateRenderTargetMipmap=ue,this.updateMultisampleRenderTarget=we,this.setupDepthRenderbuffer=Te,this.setupFrameBufferTexture=ae,this.useMultisampledRTT=Le}function py(i,e){function t(n,r=ki){let s,o=vt.getTransfer(r);if(n===Oi)return i.UNSIGNED_BYTE;if(n===Jc)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Kc)return i.UNSIGNED_SHORT_5_5_5_1;if(n===uh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===fh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===lh)return i.BYTE;if(n===ch)return i.SHORT;if(n===Ro)return i.UNSIGNED_SHORT;if(n===Zc)return i.INT;if(n===tr)return i.UNSIGNED_INT;if(n===zi)return i.FLOAT;if(n===Io)return i.HALF_FLOAT;if(n===hh)return i.ALPHA;if(n===dh)return i.RGB;if(n===Wn)return i.RGBA;if(n===po)return i.DEPTH_COMPONENT;if(n===Do)return i.DEPTH_STENCIL;if(n===Lo)return i.RED;if(n===$c)return i.RED_INTEGER;if(n===ph)return i.RG;if(n===jc)return i.RG_INTEGER;if(n===Qc)return i.RGBA_INTEGER;if(n===Qa||n===el||n===tl||n===nl)if(o===It)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Qa)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===el)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===tl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===nl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Qa)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===el)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===tl)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===nl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===eu||n===tu||n===nu||n===iu)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===eu)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===tu)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===nu)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===iu)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===ru||n===su||n===ou)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(n===ru||n===su)return o===It?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===ou)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===au||n===lu||n===cu||n===uu||n===fu||n===hu||n===du||n===pu||n===mu||n===gu||n===xu||n===vu||n===yu||n===_u)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(n===au)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===lu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===cu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===uu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===fu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===hu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===du)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===pu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===mu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===gu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===xu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===vu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===yu)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===_u)return o===It?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===bu||n===Mu||n===Su)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(n===bu)return o===It?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Mu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Su)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wu||n===Tu||n===Au||n===Eu)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(n===wu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===Tu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Au)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Eu)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Po?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:t}}var my=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,gy=`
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

}`,Fh=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t){if(this.texture===null){let n=new Ha(e.texture);(e.depthNear!==t.depthNear||e.depthFar!==t.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=n}}getMesh(e){if(this.texture!==null&&this.mesh===null){let t=e.cameras[0].viewport,n=new Mt({vertexShader:my,fragmentShader:gy,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new tt(new Ot(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},Nh=class extends yr{constructor(e,t){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,d=null,p=null,x=null,y=typeof XRWebGLBinding<"u",g=new Fh,h={},b=t.getContextAttributes(),w=null,m=null,v=[],_=[],A=new ke,T=null,S=new wn;S.viewport=new Rt;let M=new wn;M.viewport=new Rt;let R=[S,M],I=new Bc,E=null,C=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let k=v[W];return k===void 0&&(k=new yo,v[W]=k),k.getTargetRaySpace()},this.getControllerGrip=function(W){let k=v[W];return k===void 0&&(k=new yo,v[W]=k),k.getGripSpace()},this.getHand=function(W){let k=v[W];return k===void 0&&(k=new yo,v[W]=k),k.getHandSpace()};function F(W){let k=_.indexOf(W.inputSource);if(k===-1)return;let ae=v[k];ae!==void 0&&(ae.update(W.inputSource,W.frame,c||o),ae.dispatchEvent({type:W.type,data:W.inputSource}))}function O(){r.removeEventListener("select",F),r.removeEventListener("selectstart",F),r.removeEventListener("selectend",F),r.removeEventListener("squeeze",F),r.removeEventListener("squeezestart",F),r.removeEventListener("squeezeend",F),r.removeEventListener("end",O),r.removeEventListener("inputsourceschange",H);for(let W=0;W<v.length;W++){let k=_[W];k!==null&&(_[W]=null,v[W].disconnect(k))}E=null,C=null,g.reset();for(let W in h)delete h[W];e.setRenderTarget(w),p=null,d=null,f=null,r=null,m=null,se.stop(),n.isPresenting=!1,e.setPixelRatio(T),e.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){s=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){a=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return d!==null?d:p},this.getBinding=function(){return f===null&&y&&(f=new XRWebGLBinding(r,t)),f},this.getFrame=function(){return x},this.getSession=function(){return r},this.setSession=async function(W){if(r=W,r!==null){if(w=e.getRenderTarget(),r.addEventListener("select",F),r.addEventListener("selectstart",F),r.addEventListener("selectend",F),r.addEventListener("squeeze",F),r.addEventListener("squeezestart",F),r.addEventListener("squeezeend",F),r.addEventListener("end",O),r.addEventListener("inputsourceschange",H),b.xrCompatible!==!0&&await t.makeXRCompatible(),T=e.getPixelRatio(),e.getSize(A),y&&"createProjectionLayer"in XRWebGLBinding.prototype){let ae=null,ge=null,Se=null;b.depth&&(Se=b.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ae=b.stencil?Do:po,ge=b.stencil?Po:tr);let Te={colorFormat:t.RGBA8,depthFormat:Se,scaleFactor:s};f=this.getBinding(),d=f.createProjectionLayer(Te),r.updateRenderState({layers:[d]}),e.setPixelRatio(1),e.setSize(d.textureWidth,d.textureHeight,!1),m=new _i(d.textureWidth,d.textureHeight,{format:Wn,type:Oi,depthTexture:new gs(d.textureWidth,d.textureHeight,ge,void 0,void 0,void 0,void 0,void 0,void 0,ae),stencilBuffer:b.stencil,colorSpace:e.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1,resolveStencilBuffer:d.ignoreDepthValues===!1})}else{let ae={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};p=new XRWebGLLayer(r,t,ae),r.updateRenderState({baseLayer:p}),e.setPixelRatio(1),e.setSize(p.framebufferWidth,p.framebufferHeight,!1),m=new _i(p.framebufferWidth,p.framebufferHeight,{format:Wn,type:Oi,colorSpace:e.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:p.ignoreDepthValues===!1,resolveStencilBuffer:p.ignoreDepthValues===!1})}m.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),se.setContext(r),se.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return g.getDepthTexture()};function H(W){for(let k=0;k<W.removed.length;k++){let ae=W.removed[k],ge=_.indexOf(ae);ge>=0&&(_[ge]=null,v[ge].disconnect(ae))}for(let k=0;k<W.added.length;k++){let ae=W.added[k],ge=_.indexOf(ae);if(ge===-1){for(let Te=0;Te<v.length;Te++)if(Te>=_.length){_.push(ae),ge=Te;break}else if(_[Te]===null){_[Te]=ae,ge=Te;break}if(ge===-1)break}let Se=v[ge];Se&&Se.connect(ae)}}let X=new V,ye=new V;function q(W,k,ae){X.setFromMatrixPosition(k.matrixWorld),ye.setFromMatrixPosition(ae.matrixWorld);let ge=X.distanceTo(ye),Se=k.projectionMatrix.elements,Te=ae.projectionMatrix.elements,pe=Se[14]/(Se[10]-1),P=Se[14]/(Se[10]+1),ue=(Se[9]+1)/Se[5],xe=(Se[9]-1)/Se[5],De=(Se[8]-1)/Se[0],we=(Te[8]+1)/Te[0],Pe=pe*De,Le=pe*we,Ie=ge/(-De+we),We=Ie*-De;if(k.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(We),W.translateZ(Ie),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),Se[10]===-1)W.projectionMatrix.copy(k.projectionMatrix),W.projectionMatrixInverse.copy(k.projectionMatrixInverse);else{let Qe=pe+Ie,z=P+Ie,D=Pe-We,ie=Le+(ge-We),G=ue*P/z*Qe,re=xe*P/z*Qe;W.projectionMatrix.makePerspective(D,ie,G,re,Qe,z),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function he(W,k){k===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(k.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(r===null)return;let k=W.near,ae=W.far;g.texture!==null&&(g.depthNear>0&&(k=g.depthNear),g.depthFar>0&&(ae=g.depthFar)),I.near=M.near=S.near=k,I.far=M.far=S.far=ae,(E!==I.near||C!==I.far)&&(r.updateRenderState({depthNear:I.near,depthFar:I.far}),E=I.near,C=I.far),I.layers.mask=W.layers.mask|6,S.layers.mask=I.layers.mask&3,M.layers.mask=I.layers.mask&5;let ge=W.parent,Se=I.cameras;he(I,ge);for(let Te=0;Te<Se.length;Te++)he(Se[Te],ge);Se.length===2?q(I,S,M):I.projectionMatrix.copy(S.projectionMatrix),le(W,I,ge)};function le(W,k,ae){ae===null?W.matrix.copy(k.matrixWorld):(W.matrix.copy(ae.matrixWorld),W.matrix.invert(),W.matrix.multiply(k.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(k.projectionMatrix),W.projectionMatrixInverse.copy(k.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=cc*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return I},this.getFoveation=function(){if(!(d===null&&p===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return g.texture!==null},this.getDepthSensingMesh=function(){return g.getMesh(I)},this.getCameraTexture=function(W){return h[W]};let ne=null;function _e(W,k){if(u=k.getViewerPose(c||o),x=k,u!==null){let ae=u.views;p!==null&&(e.setRenderTargetFramebuffer(m,p.framebuffer),e.setRenderTarget(m));let ge=!1;ae.length!==I.cameras.length&&(I.cameras.length=0,ge=!0);for(let P=0;P<ae.length;P++){let ue=ae[P],xe=null;if(p!==null)xe=p.getViewport(ue);else{let we=f.getViewSubImage(d,ue);xe=we.viewport,P===0&&(e.setRenderTargetTextures(m,we.colorTexture,we.depthStencilTexture),e.setRenderTarget(m))}let De=R[P];De===void 0&&(De=new wn,De.layers.enable(P),De.viewport=new Rt,R[P]=De),De.matrix.fromArray(ue.transform.matrix),De.matrix.decompose(De.position,De.quaternion,De.scale),De.projectionMatrix.fromArray(ue.projectionMatrix),De.projectionMatrixInverse.copy(De.projectionMatrix).invert(),De.viewport.set(xe.x,xe.y,xe.width,xe.height),P===0&&(I.matrix.copy(De.matrix),I.matrix.decompose(I.position,I.quaternion,I.scale)),ge===!0&&I.cameras.push(De)}let Se=r.enabledFeatures;if(Se&&Se.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&y){f=n.getBinding();let P=f.getDepthInformation(ae[0]);P&&P.isValid&&P.texture&&g.init(P,r.renderState)}if(Se&&Se.includes("camera-access")&&y){e.state.unbindTexture(),f=n.getBinding();for(let P=0;P<ae.length;P++){let ue=ae[P].camera;if(ue){let xe=h[ue];xe||(xe=new Ha,h[ue]=xe);let De=f.getCameraImage(ue);xe.sourceTexture=De}}}}for(let ae=0;ae<v.length;ae++){let ge=_[ae],Se=v[ae];ge!==null&&Se!==void 0&&Se.update(ge,k,c||o)}ne&&ne(W,k),k.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:k}),x=null}let se=new w0;se.setAnimationLoop(_e),this.setAnimationLoop=function(W){ne=W},this.dispose=function(){}}},As=new xn,xy=new mt;function vy(i,e){function t(g,h){g.matrixAutoUpdate===!0&&g.updateMatrix(),h.value.copy(g.matrix)}function n(g,h){h.color.getRGB(g.fogColor.value,vh(i)),h.isFog?(g.fogNear.value=h.near,g.fogFar.value=h.far):h.isFogExp2&&(g.fogDensity.value=h.density)}function r(g,h,b,w,m){h.isMeshBasicMaterial||h.isMeshLambertMaterial?s(g,h):h.isMeshToonMaterial?(s(g,h),f(g,h)):h.isMeshPhongMaterial?(s(g,h),u(g,h)):h.isMeshStandardMaterial?(s(g,h),d(g,h),h.isMeshPhysicalMaterial&&p(g,h,m)):h.isMeshMatcapMaterial?(s(g,h),x(g,h)):h.isMeshDepthMaterial?s(g,h):h.isMeshDistanceMaterial?(s(g,h),y(g,h)):h.isMeshNormalMaterial?s(g,h):h.isLineBasicMaterial?(o(g,h),h.isLineDashedMaterial&&a(g,h)):h.isPointsMaterial?l(g,h,b,w):h.isSpriteMaterial?c(g,h):h.isShadowMaterial?(g.color.value.copy(h.color),g.opacity.value=h.opacity):h.isShaderMaterial&&(h.uniformsNeedUpdate=!1)}function s(g,h){g.opacity.value=h.opacity,h.color&&g.diffuse.value.copy(h.color),h.emissive&&g.emissive.value.copy(h.emissive).multiplyScalar(h.emissiveIntensity),h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.bumpMap&&(g.bumpMap.value=h.bumpMap,t(h.bumpMap,g.bumpMapTransform),g.bumpScale.value=h.bumpScale,h.side===En&&(g.bumpScale.value*=-1)),h.normalMap&&(g.normalMap.value=h.normalMap,t(h.normalMap,g.normalMapTransform),g.normalScale.value.copy(h.normalScale),h.side===En&&g.normalScale.value.negate()),h.displacementMap&&(g.displacementMap.value=h.displacementMap,t(h.displacementMap,g.displacementMapTransform),g.displacementScale.value=h.displacementScale,g.displacementBias.value=h.displacementBias),h.emissiveMap&&(g.emissiveMap.value=h.emissiveMap,t(h.emissiveMap,g.emissiveMapTransform)),h.specularMap&&(g.specularMap.value=h.specularMap,t(h.specularMap,g.specularMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest);let b=e.get(h),w=b.envMap,m=b.envMapRotation;w&&(g.envMap.value=w,As.copy(m),As.x*=-1,As.y*=-1,As.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(As.y*=-1,As.z*=-1),g.envMapRotation.value.setFromMatrix4(xy.makeRotationFromEuler(As)),g.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=h.reflectivity,g.ior.value=h.ior,g.refractionRatio.value=h.refractionRatio),h.lightMap&&(g.lightMap.value=h.lightMap,g.lightMapIntensity.value=h.lightMapIntensity,t(h.lightMap,g.lightMapTransform)),h.aoMap&&(g.aoMap.value=h.aoMap,g.aoMapIntensity.value=h.aoMapIntensity,t(h.aoMap,g.aoMapTransform))}function o(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform))}function a(g,h){g.dashSize.value=h.dashSize,g.totalSize.value=h.dashSize+h.gapSize,g.scale.value=h.scale}function l(g,h,b,w){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.size.value=h.size*b,g.scale.value=w*.5,h.map&&(g.map.value=h.map,t(h.map,g.uvTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function c(g,h){g.diffuse.value.copy(h.color),g.opacity.value=h.opacity,g.rotation.value=h.rotation,h.map&&(g.map.value=h.map,t(h.map,g.mapTransform)),h.alphaMap&&(g.alphaMap.value=h.alphaMap,t(h.alphaMap,g.alphaMapTransform)),h.alphaTest>0&&(g.alphaTest.value=h.alphaTest)}function u(g,h){g.specular.value.copy(h.specular),g.shininess.value=Math.max(h.shininess,1e-4)}function f(g,h){h.gradientMap&&(g.gradientMap.value=h.gradientMap)}function d(g,h){g.metalness.value=h.metalness,h.metalnessMap&&(g.metalnessMap.value=h.metalnessMap,t(h.metalnessMap,g.metalnessMapTransform)),g.roughness.value=h.roughness,h.roughnessMap&&(g.roughnessMap.value=h.roughnessMap,t(h.roughnessMap,g.roughnessMapTransform)),h.envMap&&(g.envMapIntensity.value=h.envMapIntensity)}function p(g,h,b){g.ior.value=h.ior,h.sheen>0&&(g.sheenColor.value.copy(h.sheenColor).multiplyScalar(h.sheen),g.sheenRoughness.value=h.sheenRoughness,h.sheenColorMap&&(g.sheenColorMap.value=h.sheenColorMap,t(h.sheenColorMap,g.sheenColorMapTransform)),h.sheenRoughnessMap&&(g.sheenRoughnessMap.value=h.sheenRoughnessMap,t(h.sheenRoughnessMap,g.sheenRoughnessMapTransform))),h.clearcoat>0&&(g.clearcoat.value=h.clearcoat,g.clearcoatRoughness.value=h.clearcoatRoughness,h.clearcoatMap&&(g.clearcoatMap.value=h.clearcoatMap,t(h.clearcoatMap,g.clearcoatMapTransform)),h.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=h.clearcoatRoughnessMap,t(h.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),h.clearcoatNormalMap&&(g.clearcoatNormalMap.value=h.clearcoatNormalMap,t(h.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(h.clearcoatNormalScale),h.side===En&&g.clearcoatNormalScale.value.negate())),h.dispersion>0&&(g.dispersion.value=h.dispersion),h.iridescence>0&&(g.iridescence.value=h.iridescence,g.iridescenceIOR.value=h.iridescenceIOR,g.iridescenceThicknessMinimum.value=h.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=h.iridescenceThicknessRange[1],h.iridescenceMap&&(g.iridescenceMap.value=h.iridescenceMap,t(h.iridescenceMap,g.iridescenceMapTransform)),h.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=h.iridescenceThicknessMap,t(h.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),h.transmission>0&&(g.transmission.value=h.transmission,g.transmissionSamplerMap.value=b.texture,g.transmissionSamplerSize.value.set(b.width,b.height),h.transmissionMap&&(g.transmissionMap.value=h.transmissionMap,t(h.transmissionMap,g.transmissionMapTransform)),g.thickness.value=h.thickness,h.thicknessMap&&(g.thicknessMap.value=h.thicknessMap,t(h.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=h.attenuationDistance,g.attenuationColor.value.copy(h.attenuationColor)),h.anisotropy>0&&(g.anisotropyVector.value.set(h.anisotropy*Math.cos(h.anisotropyRotation),h.anisotropy*Math.sin(h.anisotropyRotation)),h.anisotropyMap&&(g.anisotropyMap.value=h.anisotropyMap,t(h.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=h.specularIntensity,g.specularColor.value.copy(h.specularColor),h.specularColorMap&&(g.specularColorMap.value=h.specularColorMap,t(h.specularColorMap,g.specularColorMapTransform)),h.specularIntensityMap&&(g.specularIntensityMap.value=h.specularIntensityMap,t(h.specularIntensityMap,g.specularIntensityMapTransform))}function x(g,h){h.matcap&&(g.matcap.value=h.matcap)}function y(g,h){let b=e.get(h).light;g.referencePosition.value.setFromMatrixPosition(b.matrixWorld),g.nearDistance.value=b.shadow.camera.near,g.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function yy(i,e,t,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let m=w.program;n.uniformBlockBinding(b,m)}function c(b,w){let m=r[b.id];m===void 0&&(x(b),m=u(b),r[b.id]=m,b.addEventListener("dispose",g));let v=w.program;n.updateUBOMapping(b,v);let _=e.render.frame;s[b.id]!==_&&(d(b),s[b.id]=_)}function u(b){let w=f();b.__bindingPointIndex=w;let m=i.createBuffer(),v=b.__size,_=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,m),i.bufferData(i.UNIFORM_BUFFER,v,_),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,m),m}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(b){let w=r[b.id],m=b.uniforms,v=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let _=0,A=m.length;_<A;_++){let T=Array.isArray(m[_])?m[_]:[m[_]];for(let S=0,M=T.length;S<M;S++){let R=T[S];if(p(R,_,S,v)===!0){let I=R.__offset,E=Array.isArray(R.value)?R.value:[R.value],C=0;for(let F=0;F<E.length;F++){let O=E[F],H=y(O);typeof O=="number"||typeof O=="boolean"?(R.__data[0]=O,i.bufferSubData(i.UNIFORM_BUFFER,I+C,R.__data)):O.isMatrix3?(R.__data[0]=O.elements[0],R.__data[1]=O.elements[1],R.__data[2]=O.elements[2],R.__data[3]=0,R.__data[4]=O.elements[3],R.__data[5]=O.elements[4],R.__data[6]=O.elements[5],R.__data[7]=0,R.__data[8]=O.elements[6],R.__data[9]=O.elements[7],R.__data[10]=O.elements[8],R.__data[11]=0):(O.toArray(R.__data,C),C+=H.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(b,w,m,v){let _=b.value,A=w+"_"+m;if(v[A]===void 0)return typeof _=="number"||typeof _=="boolean"?v[A]=_:v[A]=_.clone(),!0;{let T=v[A];if(typeof _=="number"||typeof _=="boolean"){if(T!==_)return v[A]=_,!0}else if(T.equals(_)===!1)return T.copy(_),!0}return!1}function x(b){let w=b.uniforms,m=0,v=16;for(let A=0,T=w.length;A<T;A++){let S=Array.isArray(w[A])?w[A]:[w[A]];for(let M=0,R=S.length;M<R;M++){let I=S[M],E=Array.isArray(I.value)?I.value:[I.value];for(let C=0,F=E.length;C<F;C++){let O=E[C],H=y(O),X=m%v,ye=X%H.boundary,q=X+ye;m+=ye,q!==0&&v-q<H.storage&&(m+=v-q),I.__data=new Float32Array(H.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=m,m+=H.storage}}}let _=m%v;return _>0&&(m+=v-_),b.__size=m,b.__cache={},this}function y(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function g(b){let w=b.target;w.removeEventListener("dispose",g);let m=o.indexOf(w.__bindingPointIndex);o.splice(m,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function h(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:h}}var rl=class{constructor(e={}){let{canvas:t=Jp(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:d=!1}=e;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=o;let x=new Uint32Array(4),y=new Int32Array(4),g=null,h=null,b=[],w=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Mr,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let m=this,v=!1;this._outputColorSpace=Et;let _=0,A=0,T=null,S=-1,M=null,R=new Rt,I=new Rt,E=null,C=new qe(0),F=0,O=t.width,H=t.height,X=1,ye=null,q=null,he=new Rt(0,0,O,H),le=new Rt(0,0,O,H),ne=!1,_e=new So,se=!1,W=!1,k=new mt,ae=new V,ge=new Rt,Se={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Te=!1;function pe(){return T===null?X:1}let P=n;function ue(N,oe){return t.getContext(N,oe)}try{let N={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${"180"}`),t.addEventListener("webglcontextlost",j,!1),t.addEventListener("webglcontextrestored",Z,!1),t.addEventListener("webglcontextcreationerror",ce,!1),P===null){let oe="webgl2";if(P=ue(oe,N),P===null)throw ue(oe)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(N){throw console.error("THREE.WebGLRenderer: "+N.message),N}let xe,De,we,Pe,Le,Ie,We,Qe,z,D,ie,G,re,J,Ae,Me,Ee,K,te,me,L,Y,B,ee;function U(){xe=new Bx(P),xe.init(),Y=new py(P,xe),De=new Ix(P,xe,e,Y),we=new hy(P,xe),De.reversedDepthBuffer&&d&&we.buffers.depth.setReversed(!0),Pe=new kx(P),Le=new Qv,Ie=new dy(P,xe,we,Le,De,Y,Pe),We=new Dx(m),Qe=new Nx(m),z=new qm(P),B=new Cx(P,z),D=new Ox(P,z,Pe,B),ie=new Gx(P,D,z,Pe),te=new Vx(P,De,Ie),Me=new Px(Le),G=new jv(m,We,Qe,xe,De,B,Me),re=new vy(m,Le),J=new ty,Ae=new ay(xe),K=new Ex(m,We,Qe,we,ie,p,l),Ee=new uy(m,ie,De),ee=new yy(P,Pe,De,we),me=new Rx(P,xe,Pe),L=new zx(P,xe,Pe),Pe.programs=G.programs,m.capabilities=De,m.extensions=xe,m.properties=Le,m.renderLists=J,m.shadowMap=Ee,m.state=we,m.info=Pe}U();let $=new Nh(m,P);this.xr=$,this.getContext=function(){return P},this.getContextAttributes=function(){return P.getContextAttributes()},this.forceContextLoss=function(){let N=xe.get("WEBGL_lose_context");N&&N.loseContext()},this.forceContextRestore=function(){let N=xe.get("WEBGL_lose_context");N&&N.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(N){N!==void 0&&(X=N,this.setSize(O,H,!1))},this.getSize=function(N){return N.set(O,H)},this.setSize=function(N,oe,ve=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}O=N,H=oe,t.width=Math.floor(N*X),t.height=Math.floor(oe*X),ve===!0&&(t.style.width=N+"px",t.style.height=oe+"px"),this.setViewport(0,0,N,oe)},this.getDrawingBufferSize=function(N){return N.set(O*X,H*X).floor()},this.setDrawingBufferSize=function(N,oe,ve){O=N,H=oe,X=ve,t.width=Math.floor(N*ve),t.height=Math.floor(oe*ve),this.setViewport(0,0,N,oe)},this.getCurrentViewport=function(N){return N.copy(R)},this.getViewport=function(N){return N.copy(he)},this.setViewport=function(N,oe,ve,be){N.isVector4?he.set(N.x,N.y,N.z,N.w):he.set(N,oe,ve,be),we.viewport(R.copy(he).multiplyScalar(X).round())},this.getScissor=function(N){return N.copy(le)},this.setScissor=function(N,oe,ve,be){N.isVector4?le.set(N.x,N.y,N.z,N.w):le.set(N,oe,ve,be),we.scissor(I.copy(le).multiplyScalar(X).round())},this.getScissorTest=function(){return ne},this.setScissorTest=function(N){we.setScissorTest(ne=N)},this.setOpaqueSort=function(N){ye=N},this.setTransparentSort=function(N){q=N},this.getClearColor=function(N){return N.copy(K.getClearColor())},this.setClearColor=function(){K.setClearColor(...arguments)},this.getClearAlpha=function(){return K.getClearAlpha()},this.setClearAlpha=function(){K.setClearAlpha(...arguments)},this.clear=function(N=!0,oe=!0,ve=!0){let be=0;if(N){let fe=!1;if(T!==null){let Oe=T.texture.format;fe=Oe===Qc||Oe===jc||Oe===$c}if(fe){let Oe=T.texture.type,Ge=Oe===Oi||Oe===tr||Oe===Ro||Oe===Po||Oe===Jc||Oe===Kc,Xe=K.getClearColor(),He=K.getClearAlpha(),rt=Xe.r,st=Xe.g,je=Xe.b;Ge?(x[0]=rt,x[1]=st,x[2]=je,x[3]=He,P.clearBufferuiv(P.COLOR,0,x)):(y[0]=rt,y[1]=st,y[2]=je,y[3]=He,P.clearBufferiv(P.COLOR,0,y))}else be|=P.COLOR_BUFFER_BIT}oe&&(be|=P.DEPTH_BUFFER_BIT),ve&&(be|=P.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),P.clear(be)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",j,!1),t.removeEventListener("webglcontextrestored",Z,!1),t.removeEventListener("webglcontextcreationerror",ce,!1),K.dispose(),J.dispose(),Ae.dispose(),Le.dispose(),We.dispose(),Qe.dispose(),ie.dispose(),B.dispose(),ee.dispose(),G.dispose(),$.dispose(),$.removeEventListener("sessionstart",Je),$.removeEventListener("sessionend",Ke),Ze.stop()};function j(N){N.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),v=!0}function Z(){console.log("THREE.WebGLRenderer: Context Restored."),v=!1;let N=Pe.autoReset,oe=Ee.enabled,ve=Ee.autoUpdate,be=Ee.needsUpdate,fe=Ee.type;U(),Pe.autoReset=N,Ee.enabled=oe,Ee.autoUpdate=ve,Ee.needsUpdate=be,Ee.type=fe}function ce(N){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",N.statusMessage)}function Q(N){let oe=N.target;oe.removeEventListener("dispose",Q),de(oe)}function de(N){Fe(N),Le.remove(N)}function Fe(N){let oe=Le.get(N).programs;oe!==void 0&&(oe.forEach(function(ve){G.releaseProgram(ve)}),N.isShaderMaterial&&G.releaseShaderCache(N))}this.renderBufferDirect=function(N,oe,ve,be,fe,Oe){oe===null&&(oe=Se);let Ge=fe.isMesh&&fe.matrixWorld.determinant()<0,Xe=ua(N,oe,ve,be,fe);we.setMaterial(be,Ge);let He=ve.index,rt=1;if(be.wireframe===!0){if(He=D.getWireframeAttribute(ve),He===void 0)return;rt=2}let st=ve.drawRange,je=ve.attributes.position,pt=st.start*rt,Dt=(st.start+st.count)*rt;Oe!==null&&(pt=Math.max(pt,Oe.start*rt),Dt=Math.min(Dt,(Oe.start+Oe.count)*rt)),He!==null?(pt=Math.max(pt,0),Dt=Math.min(Dt,He.count)):je!=null&&(pt=Math.max(pt,0),Dt=Math.min(Dt,je.count));let $t=Dt-pt;if($t<0||$t===1/0)return;B.setup(fe,be,Xe,ve,He);let Gt,Ft=me;if(He!==null&&(Gt=z.get(He),Ft=L,Ft.setIndex(Gt)),fe.isMesh)be.wireframe===!0?(we.setLineWidth(be.wireframeLinewidth*pe()),Ft.setMode(P.LINES)):Ft.setMode(P.TRIANGLES);else if(fe.isLine){let nt=be.linewidth;nt===void 0&&(nt=1),we.setLineWidth(nt*pe()),fe.isLineSegments?Ft.setMode(P.LINES):fe.isLineLoop?Ft.setMode(P.LINE_LOOP):Ft.setMode(P.LINE_STRIP)}else fe.isPoints?Ft.setMode(P.POINTS):fe.isSprite&&Ft.setMode(P.TRIANGLES);if(fe.isBatchedMesh)if(fe._multiDrawInstances!==null)go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Ft.renderMultiDrawInstances(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount,fe._multiDrawInstances);else if(xe.get("WEBGL_multi_draw"))Ft.renderMultiDraw(fe._multiDrawStarts,fe._multiDrawCounts,fe._multiDrawCount);else{let nt=fe._multiDrawStarts,Jt=fe._multiDrawCounts,yt=fe._multiDrawCount,ri=He?z.get(He).bytesPerElement:1,Ws=Le.get(be).currentProgram.getUniforms();for(let si=0;si<yt;si++)Ws.setValue(P,"_gl_DrawID",si),Ft.render(nt[si]/ri,Jt[si])}else if(fe.isInstancedMesh)Ft.renderInstances(pt,$t,fe.count);else if(ve.isInstancedBufferGeometry){let nt=ve._maxInstanceCount!==void 0?ve._maxInstanceCount:1/0,Jt=Math.min(ve.instanceCount,nt);Ft.renderInstances(pt,$t,Jt)}else Ft.render(pt,$t)};function Ne(N,oe,ve){N.transparent===!0&&N.side===wt&&N.forceSinglePass===!1?(N.side=En,N.needsUpdate=!0,Dn(N,oe,ve),N.side=Ni,N.needsUpdate=!0,Dn(N,oe,ve),N.side=wt):Dn(N,oe,ve)}this.compile=function(N,oe,ve=null){ve===null&&(ve=N),h=Ae.get(ve),h.init(oe),w.push(h),ve.traverseVisible(function(fe){fe.isLight&&fe.layers.test(oe.layers)&&(h.pushLight(fe),fe.castShadow&&h.pushShadow(fe))}),N!==ve&&N.traverseVisible(function(fe){fe.isLight&&fe.layers.test(oe.layers)&&(h.pushLight(fe),fe.castShadow&&h.pushShadow(fe))}),h.setupLights();let be=new Set;return N.traverse(function(fe){if(!(fe.isMesh||fe.isPoints||fe.isLine||fe.isSprite))return;let Oe=fe.material;if(Oe)if(Array.isArray(Oe))for(let Ge=0;Ge<Oe.length;Ge++){let Xe=Oe[Ge];Ne(Xe,ve,fe),be.add(Xe)}else Ne(Oe,ve,fe),be.add(Oe)}),h=w.pop(),be},this.compileAsync=function(N,oe,ve=null){let be=this.compile(N,oe,ve);return new Promise(fe=>{function Oe(){if(be.forEach(function(Ge){Le.get(Ge).currentProgram.isReady()&&be.delete(Ge)}),be.size===0){fe(N);return}setTimeout(Oe,10)}xe.get("KHR_parallel_shader_compile")!==null?Oe():setTimeout(Oe,10)})};let Re=null;function ze(N){Re&&Re(N)}function Je(){Ze.stop()}function Ke(){Ze.start()}let Ze=new w0;Ze.setAnimationLoop(ze),typeof self<"u"&&Ze.setContext(self),this.setAnimationLoop=function(N){Re=N,$.setAnimationLoop(N),N===null?Ze.stop():Ze.start()},$.addEventListener("sessionstart",Je),$.addEventListener("sessionend",Ke),this.render=function(N,oe){if(oe!==void 0&&oe.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(v===!0)return;if(N.matrixWorldAutoUpdate===!0&&N.updateMatrixWorld(),oe.parent===null&&oe.matrixWorldAutoUpdate===!0&&oe.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(oe),oe=$.getCamera()),N.isScene===!0&&N.onBeforeRender(m,N,oe,T),h=Ae.get(N,w.length),h.init(oe),w.push(h),k.multiplyMatrices(oe.projectionMatrix,oe.matrixWorldInverse),_e.setFromProjectionMatrix(k,Fi,oe.reversedDepth),W=this.localClippingEnabled,se=Me.init(this.clippingPlanes,W),g=J.get(N,b.length),g.init(),b.push(g),$.enabled===!0&&$.isPresenting===!0){let Oe=m.xr.getDepthSensingMesh();Oe!==null&&Xt(Oe,oe,-1/0,m.sortObjects)}Xt(N,oe,0,m.sortObjects),g.finish(),m.sortObjects===!0&&g.sort(ye,q),Te=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,Te&&K.addToRenderList(g,N),this.info.render.frame++,se===!0&&Me.beginShadows();let ve=h.state.shadowsArray;Ee.render(ve,N,oe),se===!0&&Me.endShadows(),this.info.autoReset===!0&&this.info.reset();let be=g.opaque,fe=g.transmissive;if(h.setupLights(),oe.isArrayCamera){let Oe=oe.cameras;if(fe.length>0)for(let Ge=0,Xe=Oe.length;Ge<Xe;Ge++){let He=Oe[Ge];Fr(be,fe,N,He)}Te&&K.render(N);for(let Ge=0,Xe=Oe.length;Ge<Xe;Ge++){let He=Oe[Ge];Ur(g,N,He,He.viewport)}}else fe.length>0&&Fr(be,fe,N,oe),Te&&K.render(N),Ur(g,N,oe);T!==null&&A===0&&(Ie.updateMultisampleRenderTarget(T),Ie.updateRenderTargetMipmap(T)),N.isScene===!0&&N.onAfterRender(m,N,oe),B.resetDefaultState(),S=-1,M=null,w.pop(),w.length>0?(h=w[w.length-1],se===!0&&Me.setGlobalState(m.clippingPlanes,h.state.camera)):h=null,b.pop(),b.length>0?g=b[b.length-1]:g=null};function Xt(N,oe,ve,be){if(N.visible===!1)return;if(N.layers.test(oe.layers)){if(N.isGroup)ve=N.renderOrder;else if(N.isLOD)N.autoUpdate===!0&&N.update(oe);else if(N.isLight)h.pushLight(N),N.castShadow&&h.pushShadow(N);else if(N.isSprite){if(!N.frustumCulled||_e.intersectsSprite(N)){be&&ge.setFromMatrixPosition(N.matrixWorld).applyMatrix4(k);let Ge=ie.update(N),Xe=N.material;Xe.visible&&g.push(N,Ge,Xe,ve,ge.z,null)}}else if((N.isMesh||N.isLine||N.isPoints)&&(!N.frustumCulled||_e.intersectsObject(N))){let Ge=ie.update(N),Xe=N.material;if(be&&(N.boundingSphere!==void 0?(N.boundingSphere===null&&N.computeBoundingSphere(),ge.copy(N.boundingSphere.center)):(Ge.boundingSphere===null&&Ge.computeBoundingSphere(),ge.copy(Ge.boundingSphere.center)),ge.applyMatrix4(N.matrixWorld).applyMatrix4(k)),Array.isArray(Xe)){let He=Ge.groups;for(let rt=0,st=He.length;rt<st;rt++){let je=He[rt],pt=Xe[je.materialIndex];pt&&pt.visible&&g.push(N,Ge,pt,ve,ge.z,je)}}else Xe.visible&&g.push(N,Ge,Xe,ve,ge.z,null)}}let Oe=N.children;for(let Ge=0,Xe=Oe.length;Ge<Xe;Ge++)Xt(Oe[Ge],oe,ve,be)}function Ur(N,oe,ve,be){let fe=N.opaque,Oe=N.transmissive,Ge=N.transparent;h.setupLightsView(ve),se===!0&&Me.setGlobalState(m.clippingPlanes,ve),be&&we.viewport(R.copy(be)),fe.length>0&&Yi(fe,oe,ve),Oe.length>0&&Yi(Oe,oe,ve),Ge.length>0&&Yi(Ge,oe,ve),we.buffers.depth.setTest(!0),we.buffers.depth.setMask(!0),we.buffers.color.setMask(!0),we.setPolygonOffset(!1)}function Fr(N,oe,ve,be){if((ve.isScene===!0?ve.overrideMaterial:null)!==null)return;h.state.transmissionRenderTarget[be.id]===void 0&&(h.state.transmissionRenderTarget[be.id]=new _i(1,1,{generateMipmaps:!0,type:xe.has("EXT_color_buffer_half_float")||xe.has("EXT_color_buffer_float")?Io:Oi,minFilter:Cn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:vt.workingColorSpace}));let Oe=h.state.transmissionRenderTarget[be.id],Ge=be.viewport||R;Oe.setSize(Ge.z*m.transmissionResolutionScale,Ge.w*m.transmissionResolutionScale);let Xe=m.getRenderTarget(),He=m.getActiveCubeFace(),rt=m.getActiveMipmapLevel();m.setRenderTarget(Oe),m.getClearColor(C),F=m.getClearAlpha(),F<1&&m.setClearColor(16777215,.5),m.clear(),Te&&K.render(ve);let st=m.toneMapping;m.toneMapping=Mr;let je=be.viewport;if(be.viewport!==void 0&&(be.viewport=void 0),h.setupLightsView(be),se===!0&&Me.setGlobalState(m.clippingPlanes,be),Yi(N,ve,be),Ie.updateMultisampleRenderTarget(Oe),Ie.updateRenderTargetMipmap(Oe),xe.has("WEBGL_multisampled_render_to_texture")===!1){let pt=!1;for(let Dt=0,$t=oe.length;Dt<$t;Dt++){let Gt=oe[Dt],Ft=Gt.object,nt=Gt.geometry,Jt=Gt.material,yt=Gt.group;if(Jt.side===wt&&Ft.layers.test(be.layers)){let ri=Jt.side;Jt.side=En,Jt.needsUpdate=!0,un(Ft,ve,be,nt,Jt,yt),Jt.side=ri,Jt.needsUpdate=!0,pt=!0}}pt===!0&&(Ie.updateMultisampleRenderTarget(Oe),Ie.updateRenderTargetMipmap(Oe))}m.setRenderTarget(Xe,He,rt),m.setClearColor(C,F),je!==void 0&&(be.viewport=je),m.toneMapping=st}function Yi(N,oe,ve){let be=oe.isScene===!0?oe.overrideMaterial:null;for(let fe=0,Oe=N.length;fe<Oe;fe++){let Ge=N[fe],Xe=Ge.object,He=Ge.geometry,rt=Ge.group,st=Ge.material;st.allowOverride===!0&&be!==null&&(st=be),Xe.layers.test(ve.layers)&&un(Xe,oe,ve,He,st,rt)}}function un(N,oe,ve,be,fe,Oe){N.onBeforeRender(m,oe,ve,be,fe,Oe),N.modelViewMatrix.multiplyMatrices(ve.matrixWorldInverse,N.matrixWorld),N.normalMatrix.getNormalMatrix(N.modelViewMatrix),fe.onBeforeRender(m,oe,ve,be,N,Oe),fe.transparent===!0&&fe.side===wt&&fe.forceSinglePass===!1?(fe.side=En,fe.needsUpdate=!0,m.renderBufferDirect(ve,oe,be,fe,N,Oe),fe.side=Ni,fe.needsUpdate=!0,m.renderBufferDirect(ve,oe,be,fe,N,Oe),fe.side=wt):m.renderBufferDirect(ve,oe,be,fe,N,Oe),N.onAfterRender(m,oe,ve,be,fe,Oe)}function Dn(N,oe,ve){oe.isScene!==!0&&(oe=Se);let be=Le.get(N),fe=h.state.lights,Oe=h.state.shadowsArray,Ge=fe.state.version,Xe=G.getParameters(N,fe.state,Oe,oe,ve),He=G.getProgramCacheKey(Xe),rt=be.programs;be.environment=N.isMeshStandardMaterial?oe.environment:null,be.fog=oe.fog,be.envMap=(N.isMeshStandardMaterial?Qe:We).get(N.envMap||be.environment),be.envMapRotation=be.environment!==null&&N.envMap===null?oe.environmentRotation:N.envMapRotation,rt===void 0&&(N.addEventListener("dispose",Q),rt=new Map,be.programs=rt);let st=rt.get(He);if(st!==void 0){if(be.currentProgram===st&&be.lightsStateVersion===Ge)return pi(N,Xe),st}else Xe.uniforms=G.getUniforms(N),N.onBeforeCompile(Xe,m),st=G.acquireProgram(Xe,He),rt.set(He,st),be.uniforms=Xe.uniforms;let je=be.uniforms;return(!N.isShaderMaterial&&!N.isRawShaderMaterial||N.clipping===!0)&&(je.clippingPlanes=Me.uniform),pi(N,Xe),be.needsLights=hf(N),be.lightsStateVersion=Ge,be.needsLights&&(je.ambientLightColor.value=fe.state.ambient,je.lightProbe.value=fe.state.probe,je.directionalLights.value=fe.state.directional,je.directionalLightShadows.value=fe.state.directionalShadow,je.spotLights.value=fe.state.spot,je.spotLightShadows.value=fe.state.spotShadow,je.rectAreaLights.value=fe.state.rectArea,je.ltc_1.value=fe.state.rectAreaLTC1,je.ltc_2.value=fe.state.rectAreaLTC2,je.pointLights.value=fe.state.point,je.pointLightShadows.value=fe.state.pointShadow,je.hemisphereLights.value=fe.state.hemi,je.directionalShadowMap.value=fe.state.directionalShadowMap,je.directionalShadowMatrix.value=fe.state.directionalShadowMatrix,je.spotShadowMap.value=fe.state.spotShadowMap,je.spotLightMatrix.value=fe.state.spotLightMatrix,je.spotLightMap.value=fe.state.spotLightMap,je.pointShadowMap.value=fe.state.pointShadowMap,je.pointShadowMatrix.value=fe.state.pointShadowMatrix),be.currentProgram=st,be.uniformsList=null,st}function Vn(N){if(N.uniformsList===null){let oe=N.currentProgram.getUniforms();N.uniformsList=No.seqWithValue(oe.seq,N.uniforms)}return N.uniformsList}function pi(N,oe){let ve=Le.get(N);ve.outputColorSpace=oe.outputColorSpace,ve.batching=oe.batching,ve.batchingColor=oe.batchingColor,ve.instancing=oe.instancing,ve.instancingColor=oe.instancingColor,ve.instancingMorph=oe.instancingMorph,ve.skinning=oe.skinning,ve.morphTargets=oe.morphTargets,ve.morphNormals=oe.morphNormals,ve.morphColors=oe.morphColors,ve.morphTargetsCount=oe.morphTargetsCount,ve.numClippingPlanes=oe.numClippingPlanes,ve.numIntersection=oe.numClipIntersection,ve.vertexAlphas=oe.vertexAlphas,ve.vertexTangents=oe.vertexTangents,ve.toneMapping=oe.toneMapping}function ua(N,oe,ve,be,fe){oe.isScene!==!0&&(oe=Se),Ie.resetTextureUnits();let Oe=oe.fog,Ge=be.isMeshStandardMaterial?oe.environment:null,Xe=T===null?m.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:ms,He=(be.isMeshStandardMaterial?Qe:We).get(be.envMap||Ge),rt=be.vertexColors===!0&&!!ve.attributes.color&&ve.attributes.color.itemSize===4,st=!!ve.attributes.tangent&&(!!be.normalMap||be.anisotropy>0),je=!!ve.morphAttributes.position,pt=!!ve.morphAttributes.normal,Dt=!!ve.morphAttributes.color,$t=Mr;be.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&($t=m.toneMapping);let Gt=ve.morphAttributes.position||ve.morphAttributes.normal||ve.morphAttributes.color,Ft=Gt!==void 0?Gt.length:0,nt=Le.get(be),Jt=h.state.lights;if(se===!0&&(W===!0||N!==M)){let Gn=N===M&&be.id===S;Me.setState(be,N,Gn)}let yt=!1;be.version===nt.__version?(nt.needsLights&&nt.lightsStateVersion!==Jt.state.version||nt.outputColorSpace!==Xe||fe.isBatchedMesh&&nt.batching===!1||!fe.isBatchedMesh&&nt.batching===!0||fe.isBatchedMesh&&nt.batchingColor===!0&&fe.colorTexture===null||fe.isBatchedMesh&&nt.batchingColor===!1&&fe.colorTexture!==null||fe.isInstancedMesh&&nt.instancing===!1||!fe.isInstancedMesh&&nt.instancing===!0||fe.isSkinnedMesh&&nt.skinning===!1||!fe.isSkinnedMesh&&nt.skinning===!0||fe.isInstancedMesh&&nt.instancingColor===!0&&fe.instanceColor===null||fe.isInstancedMesh&&nt.instancingColor===!1&&fe.instanceColor!==null||fe.isInstancedMesh&&nt.instancingMorph===!0&&fe.morphTexture===null||fe.isInstancedMesh&&nt.instancingMorph===!1&&fe.morphTexture!==null||nt.envMap!==He||be.fog===!0&&nt.fog!==Oe||nt.numClippingPlanes!==void 0&&(nt.numClippingPlanes!==Me.numPlanes||nt.numIntersection!==Me.numIntersection)||nt.vertexAlphas!==rt||nt.vertexTangents!==st||nt.morphTargets!==je||nt.morphNormals!==pt||nt.morphColors!==Dt||nt.toneMapping!==$t||nt.morphTargetsCount!==Ft)&&(yt=!0):(yt=!0,nt.__version=be.version);let ri=nt.currentProgram;yt===!0&&(ri=Dn(be,oe,fe));let Ws=!1,si=!1,ha=!1,Kt=ri.getUniforms(),mi=nt.uniforms;if(we.useProgram(ri.program)&&(Ws=!0,si=!0,ha=!0),be.id!==S&&(S=be.id,si=!0),Ws||M!==N){we.buffers.depth.getReversed()&&N.reversedDepth!==!0&&(N._reversedDepth=!0,N.updateProjectionMatrix()),Kt.setValue(P,"projectionMatrix",N.projectionMatrix),Kt.setValue(P,"viewMatrix",N.matrixWorldInverse);let $n=Kt.map.cameraPosition;$n!==void 0&&$n.setValue(P,ae.setFromMatrixPosition(N.matrixWorld)),De.logarithmicDepthBuffer&&Kt.setValue(P,"logDepthBufFC",2/(Math.log(N.far+1)/Math.LN2)),(be.isMeshPhongMaterial||be.isMeshToonMaterial||be.isMeshLambertMaterial||be.isMeshBasicMaterial||be.isMeshStandardMaterial||be.isShaderMaterial)&&Kt.setValue(P,"isOrthographic",N.isOrthographicCamera===!0),M!==N&&(M=N,si=!0,ha=!0)}if(fe.isSkinnedMesh){Kt.setOptional(P,fe,"bindMatrix"),Kt.setOptional(P,fe,"bindMatrixInverse");let Gn=fe.skeleton;Gn&&(Gn.boneTexture===null&&Gn.computeBoneTexture(),Kt.setValue(P,"boneTexture",Gn.boneTexture,Ie))}fe.isBatchedMesh&&(Kt.setOptional(P,fe,"batchingTexture"),Kt.setValue(P,"batchingTexture",fe._matricesTexture,Ie),Kt.setOptional(P,fe,"batchingIdTexture"),Kt.setValue(P,"batchingIdTexture",fe._indirectTexture,Ie),Kt.setOptional(P,fe,"batchingColorTexture"),fe._colorsTexture!==null&&Kt.setValue(P,"batchingColorTexture",fe._colorsTexture,Ie));let gi=ve.morphAttributes;if((gi.position!==void 0||gi.normal!==void 0||gi.color!==void 0)&&te.update(fe,ve,ri),(si||nt.receiveShadow!==fe.receiveShadow)&&(nt.receiveShadow=fe.receiveShadow,Kt.setValue(P,"receiveShadow",fe.receiveShadow)),be.isMeshGouraudMaterial&&be.envMap!==null&&(mi.envMap.value=He,mi.flipEnvMap.value=He.isCubeTexture&&He.isRenderTargetTexture===!1?-1:1),be.isMeshStandardMaterial&&be.envMap===null&&oe.environment!==null&&(mi.envMapIntensity.value=oe.environmentIntensity),si&&(Kt.setValue(P,"toneMappingExposure",m.toneMappingExposure),nt.needsLights&&Sl(mi,ha),Oe&&be.fog===!0&&re.refreshFogUniforms(mi,Oe),re.refreshMaterialUniforms(mi,be,X,H,h.state.transmissionRenderTarget[N.id]),No.upload(P,Vn(nt),mi,Ie)),be.isShaderMaterial&&be.uniformsNeedUpdate===!0&&(No.upload(P,Vn(nt),mi,Ie),be.uniformsNeedUpdate=!1),be.isSpriteMaterial&&Kt.setValue(P,"center",fe.center),Kt.setValue(P,"modelViewMatrix",fe.modelViewMatrix),Kt.setValue(P,"normalMatrix",fe.normalMatrix),Kt.setValue(P,"modelMatrix",fe.matrixWorld),be.isShaderMaterial||be.isRawShaderMaterial){let Gn=be.uniformsGroups;for(let $n=0,df=Gn.length;$n<df;$n++){let ss=Gn[$n];ee.update(ss,ri),ee.bind(ss,ri)}}return ri}function Sl(N,oe){N.ambientLightColor.needsUpdate=oe,N.lightProbe.needsUpdate=oe,N.directionalLights.needsUpdate=oe,N.directionalLightShadows.needsUpdate=oe,N.pointLights.needsUpdate=oe,N.pointLightShadows.needsUpdate=oe,N.spotLights.needsUpdate=oe,N.spotLightShadows.needsUpdate=oe,N.rectAreaLights.needsUpdate=oe,N.hemisphereLights.needsUpdate=oe}function hf(N){return N.isMeshLambertMaterial||N.isMeshToonMaterial||N.isMeshPhongMaterial||N.isMeshStandardMaterial||N.isShadowMaterial||N.isShaderMaterial&&N.lights===!0}this.getActiveCubeFace=function(){return _},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(N,oe,ve){let be=Le.get(N);be.__autoAllocateDepthBuffer=N.resolveDepthBuffer===!1,be.__autoAllocateDepthBuffer===!1&&(be.__useRenderToTexture=!1),Le.get(N.texture).__webglTexture=oe,Le.get(N.depthTexture).__webglTexture=be.__autoAllocateDepthBuffer?void 0:ve,be.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(N,oe){let ve=Le.get(N);ve.__webglFramebuffer=oe,ve.__useDefaultFramebuffer=oe===void 0};let fa=P.createFramebuffer();this.setRenderTarget=function(N,oe=0,ve=0){T=N,_=oe,A=ve;let be=!0,fe=null,Oe=!1,Ge=!1;if(N){let He=Le.get(N);if(He.__useDefaultFramebuffer!==void 0)we.bindFramebuffer(P.FRAMEBUFFER,null),be=!1;else if(He.__webglFramebuffer===void 0)Ie.setupRenderTarget(N);else if(He.__hasExternalTextures)Ie.rebindTextures(N,Le.get(N.texture).__webglTexture,Le.get(N.depthTexture).__webglTexture);else if(N.depthBuffer){let je=N.depthTexture;if(He.__boundDepthTexture!==je){if(je!==null&&Le.has(je)&&(N.width!==je.image.width||N.height!==je.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Ie.setupDepthRenderbuffer(N)}}let rt=N.texture;(rt.isData3DTexture||rt.isDataArrayTexture||rt.isCompressedArrayTexture)&&(Ge=!0);let st=Le.get(N).__webglFramebuffer;N.isWebGLCubeRenderTarget?(Array.isArray(st[oe])?fe=st[oe][ve]:fe=st[oe],Oe=!0):N.samples>0&&Ie.useMultisampledRTT(N)===!1?fe=Le.get(N).__webglMultisampledFramebuffer:Array.isArray(st)?fe=st[ve]:fe=st,R.copy(N.viewport),I.copy(N.scissor),E=N.scissorTest}else R.copy(he).multiplyScalar(X).floor(),I.copy(le).multiplyScalar(X).floor(),E=ne;if(ve!==0&&(fe=fa),we.bindFramebuffer(P.FRAMEBUFFER,fe)&&be&&we.drawBuffers(N,fe),we.viewport(R),we.scissor(I),we.setScissorTest(E),Oe){let He=Le.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_CUBE_MAP_POSITIVE_X+oe,He.__webglTexture,ve)}else if(Ge){let He=oe;for(let rt=0;rt<N.textures.length;rt++){let st=Le.get(N.textures[rt]);P.framebufferTextureLayer(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0+rt,st.__webglTexture,ve,He)}}else if(N!==null&&ve!==0){let He=Le.get(N.texture);P.framebufferTexture2D(P.FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,He.__webglTexture,ve)}S=-1},this.readRenderTargetPixels=function(N,oe,ve,be,fe,Oe,Ge,Xe=0){if(!(N&&N.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let He=Le.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ge!==void 0&&(He=He[Ge]),He){we.bindFramebuffer(P.FRAMEBUFFER,He);try{let rt=N.textures[Xe],st=rt.format,je=rt.type;if(!De.textureFormatReadable(st)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!De.textureTypeReadable(je)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}oe>=0&&oe<=N.width-be&&ve>=0&&ve<=N.height-fe&&(N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe),P.readPixels(oe,ve,be,fe,Y.convert(st),Y.convert(je),Oe))}finally{let rt=T!==null?Le.get(T).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,rt)}}},this.readRenderTargetPixelsAsync=async function(N,oe,ve,be,fe,Oe,Ge,Xe=0){if(!(N&&N.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let He=Le.get(N).__webglFramebuffer;if(N.isWebGLCubeRenderTarget&&Ge!==void 0&&(He=He[Ge]),He)if(oe>=0&&oe<=N.width-be&&ve>=0&&ve<=N.height-fe){we.bindFramebuffer(P.FRAMEBUFFER,He);let rt=N.textures[Xe],st=rt.format,je=rt.type;if(!De.textureFormatReadable(st))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!De.textureTypeReadable(je))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let pt=P.createBuffer();P.bindBuffer(P.PIXEL_PACK_BUFFER,pt),P.bufferData(P.PIXEL_PACK_BUFFER,Oe.byteLength,P.STREAM_READ),N.textures.length>1&&P.readBuffer(P.COLOR_ATTACHMENT0+Xe),P.readPixels(oe,ve,be,fe,Y.convert(st),Y.convert(je),0);let Dt=T!==null?Le.get(T).__webglFramebuffer:null;we.bindFramebuffer(P.FRAMEBUFFER,Dt);let $t=P.fenceSync(P.SYNC_GPU_COMMANDS_COMPLETE,0);return P.flush(),await Kp(P,$t,4),P.bindBuffer(P.PIXEL_PACK_BUFFER,pt),P.getBufferSubData(P.PIXEL_PACK_BUFFER,0,Oe),P.deleteBuffer(pt),P.deleteSync($t),Oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(N,oe=null,ve=0){let be=Math.pow(2,-ve),fe=Math.floor(N.image.width*be),Oe=Math.floor(N.image.height*be),Ge=oe!==null?oe.x:0,Xe=oe!==null?oe.y:0;Ie.setTexture2D(N,0),P.copyTexSubImage2D(P.TEXTURE_2D,ve,0,0,Ge,Xe,fe,Oe),we.unbindTexture()};let wl=P.createFramebuffer(),Hs=P.createFramebuffer();this.copyTextureToTexture=function(N,oe,ve=null,be=null,fe=0,Oe=null){Oe===null&&(fe!==0?(go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Oe=fe,fe=0):Oe=0);let Ge,Xe,He,rt,st,je,pt,Dt,$t,Gt=N.isCompressedTexture?N.mipmaps[Oe]:N.image;if(ve!==null)Ge=ve.max.x-ve.min.x,Xe=ve.max.y-ve.min.y,He=ve.isBox3?ve.max.z-ve.min.z:1,rt=ve.min.x,st=ve.min.y,je=ve.isBox3?ve.min.z:0;else{let gi=Math.pow(2,-fe);Ge=Math.floor(Gt.width*gi),Xe=Math.floor(Gt.height*gi),N.isDataArrayTexture?He=Gt.depth:N.isData3DTexture?He=Math.floor(Gt.depth*gi):He=1,rt=0,st=0,je=0}be!==null?(pt=be.x,Dt=be.y,$t=be.z):(pt=0,Dt=0,$t=0);let Ft=Y.convert(oe.format),nt=Y.convert(oe.type),Jt;oe.isData3DTexture?(Ie.setTexture3D(oe,0),Jt=P.TEXTURE_3D):oe.isDataArrayTexture||oe.isCompressedArrayTexture?(Ie.setTexture2DArray(oe,0),Jt=P.TEXTURE_2D_ARRAY):(Ie.setTexture2D(oe,0),Jt=P.TEXTURE_2D),P.pixelStorei(P.UNPACK_FLIP_Y_WEBGL,oe.flipY),P.pixelStorei(P.UNPACK_PREMULTIPLY_ALPHA_WEBGL,oe.premultiplyAlpha),P.pixelStorei(P.UNPACK_ALIGNMENT,oe.unpackAlignment);let yt=P.getParameter(P.UNPACK_ROW_LENGTH),ri=P.getParameter(P.UNPACK_IMAGE_HEIGHT),Ws=P.getParameter(P.UNPACK_SKIP_PIXELS),si=P.getParameter(P.UNPACK_SKIP_ROWS),ha=P.getParameter(P.UNPACK_SKIP_IMAGES);P.pixelStorei(P.UNPACK_ROW_LENGTH,Gt.width),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,Gt.height),P.pixelStorei(P.UNPACK_SKIP_PIXELS,rt),P.pixelStorei(P.UNPACK_SKIP_ROWS,st),P.pixelStorei(P.UNPACK_SKIP_IMAGES,je);let Kt=N.isDataArrayTexture||N.isData3DTexture,mi=oe.isDataArrayTexture||oe.isData3DTexture;if(N.isDepthTexture){let gi=Le.get(N),Gn=Le.get(oe),$n=Le.get(gi.__renderTarget),df=Le.get(Gn.__renderTarget);we.bindFramebuffer(P.READ_FRAMEBUFFER,$n.__webglFramebuffer),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,df.__webglFramebuffer);for(let ss=0;ss<He;ss++)Kt&&(P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(N).__webglTexture,fe,je+ss),P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Le.get(oe).__webglTexture,Oe,$t+ss)),P.blitFramebuffer(rt,st,Ge,Xe,pt,Dt,Ge,Xe,P.DEPTH_BUFFER_BIT,P.NEAREST);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else if(fe!==0||N.isRenderTargetTexture||Le.has(N)){let gi=Le.get(N),Gn=Le.get(oe);we.bindFramebuffer(P.READ_FRAMEBUFFER,wl),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,Hs);for(let $n=0;$n<He;$n++)Kt?P.framebufferTextureLayer(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,gi.__webglTexture,fe,je+$n):P.framebufferTexture2D(P.READ_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,gi.__webglTexture,fe),mi?P.framebufferTextureLayer(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,Gn.__webglTexture,Oe,$t+$n):P.framebufferTexture2D(P.DRAW_FRAMEBUFFER,P.COLOR_ATTACHMENT0,P.TEXTURE_2D,Gn.__webglTexture,Oe),fe!==0?P.blitFramebuffer(rt,st,Ge,Xe,pt,Dt,Ge,Xe,P.COLOR_BUFFER_BIT,P.NEAREST):mi?P.copyTexSubImage3D(Jt,Oe,pt,Dt,$t+$n,rt,st,Ge,Xe):P.copyTexSubImage2D(Jt,Oe,pt,Dt,rt,st,Ge,Xe);we.bindFramebuffer(P.READ_FRAMEBUFFER,null),we.bindFramebuffer(P.DRAW_FRAMEBUFFER,null)}else mi?N.isDataTexture||N.isData3DTexture?P.texSubImage3D(Jt,Oe,pt,Dt,$t,Ge,Xe,He,Ft,nt,Gt.data):oe.isCompressedArrayTexture?P.compressedTexSubImage3D(Jt,Oe,pt,Dt,$t,Ge,Xe,He,Ft,Gt.data):P.texSubImage3D(Jt,Oe,pt,Dt,$t,Ge,Xe,He,Ft,nt,Gt):N.isDataTexture?P.texSubImage2D(P.TEXTURE_2D,Oe,pt,Dt,Ge,Xe,Ft,nt,Gt.data):N.isCompressedTexture?P.compressedTexSubImage2D(P.TEXTURE_2D,Oe,pt,Dt,Gt.width,Gt.height,Ft,Gt.data):P.texSubImage2D(P.TEXTURE_2D,Oe,pt,Dt,Ge,Xe,Ft,nt,Gt);P.pixelStorei(P.UNPACK_ROW_LENGTH,yt),P.pixelStorei(P.UNPACK_IMAGE_HEIGHT,ri),P.pixelStorei(P.UNPACK_SKIP_PIXELS,Ws),P.pixelStorei(P.UNPACK_SKIP_ROWS,si),P.pixelStorei(P.UNPACK_SKIP_IMAGES,ha),Oe===0&&oe.generateMipmaps&&P.generateMipmap(Jt),we.unbindTexture()},this.initRenderTarget=function(N){Le.get(N).__webglFramebuffer===void 0&&Ie.setupRenderTarget(N)},this.initTexture=function(N){N.isCubeTexture?Ie.setTextureCube(N,0):N.isData3DTexture?Ie.setTexture3D(N,0):N.isDataArrayTexture||N.isCompressedArrayTexture?Ie.setTexture2DArray(N,0):Ie.setTexture2D(N,0),we.unbindTexture()},this.resetState=function(){_=0,A=0,T=null,we.reset(),B.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Fi}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;let t=this.getContext();t.drawingBufferColorSpace=vt._getDrawingBufferColorSpace(e),t.unpackColorSpace=vt._getUnpackColorSpace()}};var Oo;function _y(){if(Oo)return Oo;let i=document.createElement("canvas");i.width=i.height=1024;let e=i.getContext("2d"),t=794,n=()=>(t=t*16807%2147483647)/2147483647;e.fillStyle="#000",e.fillRect(0,0,1024,1024),e.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=e.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),e.fillStyle=f,e.fillRect(l-u*5,c-u*5,u*10,u*10),e.strokeStyle="#00c400",e.lineWidth=2,e.beginPath(),e.arc(l,c,u*1.15,1.13,2.97),e.stroke();for(let d=0;d<8;d++){e.strokeStyle="#00a300",e.lineWidth=n()*2+.8,e.beginPath();let p=n()*6.28,x=u+n()*8;e.moveTo(l+x*Math.cos(p),c+x*Math.sin(p)),e.lineTo(l+(x+5)*Math.cos(p),c+(x+3)*Math.sin(p)),e.stroke()}}if(r%2)for(let a=0;a<8;a++){e.strokeStyle="#005e00",e.lineWidth=n()*3+.65,e.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;e.moveTo(l,c),e.lineTo(l+u*.3,c-7),e.lineTo(l+u,c-u*.23-1),e.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;e.beginPath(),e.moveTo(o,a),e.strokeStyle="#0000a7",e.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,e.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));e.stroke()}for(let l=0;l<5;l++)e.beginPath(),e.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),e.stroke()}return Oo=new yn(i),Oo.wrapS=Oo.wrapT=Tn,Oo}var Oh=new WeakMap;function by(i,e,t){if(Oh.has(i))return Oh.get(i);let n=[i],r=_y();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+e+"-"+t,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Oh.set(i,n),n}var zo;function My(i){if(zo)return zo.clone();let e=i(),t=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new ot;f.setAttribute("position",new et([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),e.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:t);o<4&&e.bar(t,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&e.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return e.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),zo=e.finish(new ht({vertexColors:!0,side:wt,metalness:.51,roughness:.41})),zo.castShadow=!0,zo.name="Torn armor",zo.clone()}function R0(i,e,t,n,r,s){let o=[];for(let d of i.children)!d.isMesh||d.material.map||o.push({node:d,slots:by(d.material,d.material===r,d.material===s)});let a=My(n),[l,c,u]=e===1?[-.304,.776,1.927]:e===2?[-.31,.736,1.942]:e===3?[t===0?-.565:-.375,.83,t===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(p,x,y){let g=p<=26?3:p<=53?2:p<=80?1:0;if(g!==f){for(let h=0;h<o.length;h++)o[h].node.material=o[h].slots[g];a.visible=g>=2,f=g}if(a.visible){let h=.037*Math.sin(x*18)+.059*Math.min(1,y/37)*Math.sin(x*33);a.rotation.set(-.16+h,.24+h,g===3?.92+h:.26+h)}}}var sl=new V;function Si(i,e,t,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;sl.copy(e),sl[n]=0,sl.normalize();let c=.5*o/(o+a),u=1-sl.angleTo(i)/l;return Math.sign(sl[t])===1?u*c:a/(o+a)+c+c*(1-u)}var ir=class i extends Qt{constructor(e=1,t=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(e/2,t/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:e,height:t,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new V,c=new V,u=new V(e,t,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,d=this.attributes.normal.array,p=this.attributes.uv.array,x=f.length/6,y=new V,g=.5/o;for(let h=0,b=0;h<f.length;h+=3,b+=2)switch(l.fromArray(f,h),c.copy(l),c.x-=Math.sign(c.x)*g,c.y-=Math.sign(c.y)*g,c.z-=Math.sign(c.z)*g,c.normalize(),f[h+0]=u.x*Math.sign(l.x)+c.x*s,f[h+1]=u.y*Math.sign(l.y)+c.y*s,f[h+2]=u.z*Math.sign(l.z)+c.z*s,d[h+0]=c.x,d[h+1]=c.y,d[h+2]=c.z,Math.floor(h/x)){case 0:y.set(1,0,0),p[b+0]=Si(y,c,"z","y",s,n),p[b+1]=1-Si(y,c,"y","z",s,t);break;case 1:y.set(-1,0,0),p[b+0]=1-Si(y,c,"z","y",s,n),p[b+1]=1-Si(y,c,"y","z",s,t);break;case 2:y.set(0,1,0),p[b+0]=1-Si(y,c,"x","z",s,e),p[b+1]=Si(y,c,"z","x",s,n);break;case 3:y.set(0,-1,0),p[b+0]=1-Si(y,c,"x","z",s,e),p[b+1]=1-Si(y,c,"z","x",s,n);break;case 4:y.set(0,0,1),p[b+0]=1-Si(y,c,"x","y",s,e),p[b+1]=1-Si(y,c,"y","x",s,t);break;case 5:y.set(0,0,-1),p[b+0]=Si(y,c,"x","y",s,e),p[b+1]=1-Si(y,c,"y","x",s,t);break}}static fromJSON(e){return new i(e.width,e.height,e.depth,e.segments,e.radius)}};var Rn=9015448,Xn=4605511,Yn=1777704,qn=593168,Uu=14603185,I0=13997636,Rs=16752147,Go=14825238,{sin:Zr,cos:Is,PI:Ho}=Math,P0=Ho*2,Sy=new bt({vertexColors:!0,toneMapped:!1}),Fu=(i,e)=>(i.castShadow=!0,i.name=e,i),Vo=(i,e,t,n,r,s,o,a,l=.024)=>i.put(new ir(s,o,a,1,l),e,t,n,r),dt=(i,e,t,n,r,s=0,o=0,a=t,l=16)=>i.bar(e,t,[s,o,n],[s,o,r],l,a),zh=new Map;function ko(i,e){return zh.has(i)||zh.set(i,e()),zh.get(i).clone()}function wy(i,e,t,n,r){let s=i(),o=t-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(Yn,u,o-.141,c,.093,.242,.101),s.box(Rn,u,o-.051,c,.117,.044,.129),s.bar(Uu,.023,[u,o,c],[u,o+.027,c],6)}s.box(Xn,a*.251,o-.024,0,.112,.055,.64),s.bar(Xn,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Rn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}Vo(s,Yn,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Rn],[.19,.048,.085,qn],[.212,.023,.118,Xn]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*Zr(a*Ho/6),c=.181*Is(a*Ho/6);s.bar(Rn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(Yn,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(Xn,.056,[a*.147,o+.155,0],[l,t,0],8),s.bar(Yn,.086,[l*.96,t,0],[l+a*.045,t,0],12),s.bar(Rn,.05,[l+a*.046,t,0],[l+a*.066,t,0],8)}return Fu(s.finish(e),"Hood cradle")}function Ty(i,e){let t=i();Vo(t,Xn,0,0,.01,.34,.308,.656,.047),Vo(t,Yn,0,.013,.327,.299,.23,.074),t.box(qn,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)t.box(n===0?Go:Rn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){t.box(Rn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])t.bar(Uu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}t.box(qn,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)t.box(Xn,0,.195,n*.046,.208,.021,.024);Vo(t,Yn,0,.226,.131,.121,.114,.192),dt(t,qn,.047,.234,.241,0,.226),dt(t,Go,.028,.241,.244,0,.226),Vo(t,Yn,-.293,-.041,-.028,.224,.247,.445),t.box(Rn,-.407,-.026,-.028,.016,.189,.329),t.box(qn,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)t.box(Rs,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*Zr(Ho*r);dt(t,I0,.019,.105,-.072,s,o,.019,7),dt(t,Uu,.021,.103,.116,s,o,.021,7),dt(t,Go,.019,-.072,-.128,s,o,.002,7),t.box(Yn,s,o,.032,.034,.044,.029)}return t.box(qn,.169,.012,-.135,.028,.101,.174),t.box(I0,.186,.014,-.123,.009,.029,.118),dt(t,qn,.179,-.286,-.419),dt(t,Rn,.191,-.355,-.377),dt(t,Xn,.175,-.41,-.523),Fu(t.finish(e),"Heavy receiver")}function Ay(i,e){let t=i();dt(t,qn,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*Zr(n*P0/6),s=.098*Is(n*P0/6);dt(t,Rn,.035,-.494,-1.396,r,s,.035,10),dt(t,Yn,.039,-1.309,-1.442,r,s,.039,10),dt(t,Rn,.041,-1.428,-1.453,r,s,.041,10),dt(t,qn,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])dt(t,Yn,.164,n+.046,n-.036),dt(t,n<-1?Rs:Xn,.17,n+.012,n-.019),dt(t,Rn,.16,n-.036,n-.044);return Fu(t.finish(e),"Rotating barrels")}function Ey(i,e){let t=i();dt(t,Yn,.252,.324,-.932),dt(t,Xn,.26,.281,-.194),dt(t,qn,.223,.324,.339),dt(t,Rn,.189,.339,.348),dt(t,Yn,.166,.348,.355);for(let n=0;n<5;n++)t.box(Xn,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*Ho/4;t.box(n%2===0?7695191:Xn,-Zr(r)*.247,Is(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])t.bar(Rn,.014,[-Zr(r)*.261,Is(r)*.261,s],[-Zr(r)*.282,Is(r)*.282,s],6)}for(let[n,r]of[[.241,Rn],[.168,Rs],[-.212,qn],[-.83,qn],[-.866,Rs],[-.934,Xn]])dt(t,r,.279,n+.024,n-.024);dt(t,Rn,.258,-.955,-1.006),dt(t,qn,.224,-1.006,-1.009),dt(t,Xn,.193,-1.009,-1.011),dt(t,qn,.169,-1.011,-1.014);for(let n of[-1,1]){t.box(Yn,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)t.box(Rs,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);dt(t,Rn,.027,.257,-.926,n*.208,.203,.027,8)}return Vo(t,qn,0,.279,.024,.173,.146,.253),dt(t,Xn,.058,.151,.168,0,.282),dt(t,Go,.039,.168,.171,0,.282),t.box(Uu,0,.275,-.537,.057,.018,.279),Fu(t.finish(e),"Siege launcher")}function D0(i,e,t,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][t],o=r?.409:.348,a=s+o,l=-1.29,c=ko("base"+s+o,()=>wy(i,e,a,o,r));c.position.z=l;let u=r?ko("launcher",()=>Ey(i,e)):ko("receiver",()=>Ty(i,e)),f=r?ko("nose",()=>{let d=i();return dt(d,Go,.141,-1.014,-1.075,0,0,.108),dt(d,Rs,.108,-1.075,-1.095,0,0,.093),dt(d,Yn,.093,-1.095,-1.172,0,0,.026),d.finish(e)}):ko("rotor",()=>Ay(i,e));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var Cy=new V(0,0,-1);function L0(i,e,t,n){let r=ko("missile",()=>{let f=e();dt(f,Xn,.136,1.09,.246),dt(f,Rs,.141,.459,.366),dt(f,Go,.137,.248,0,0,0,.012);for(let y=0;y<4;y++){let g=y*Ho/2;f.box(Yn,-Zr(g)*.145,Is(g)*.145,.927,.037,.228,.281,0,0,g)}let d=f.finish(t),p=e();dt(p,16741152,.124,1.084,2.42,0,0,.012),dt(p,16773038,.144,1.09,1.83,0,0,.032),d.add(p.finish(Sy));let x=n.clone();return x.position.z=1.26,x.scale.setScalar(2.8),d.add(x),d});r.name="Rocket flight";let s=new ot,o=new Float32Array(114);s.setAttribute("position",new at(o,3).setUsage(Ut));let a=new _r(s,new To({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new V,c=new V,u=new V;return{dispose(){s.dispose(),a.material.dispose()},update(f,d,p){let x=(d-f.rocketT)/.32;if(a.visible=!!f.round&&x>=0&&x<2,r.visible=a.visible&&x<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,x).applyQuaternion(p),r.quaternion.setFromUnitVectors(Cy,u.copy(c).normalize().applyQuaternion(p)),r.rotateZ(x*10)),a.material.opacity=.64*Math.min(1,2-x),a.material.size=1.17+x*.99;let y=Math.floor(Math.min(1,x)*38);s.setDrawRange(0,y);for(let g=0;g<y;g++){let h=x-g/38;u.copy(l).addScaledVector(c,g/38),u.x+=h*.42*Zr(g*5),u.y+=h*(.43+.3*Is(g*41)),u.applyQuaternion(p).toArray(o,g*3)}s.attributes.position.needsUpdate=!0}}}var Sr=V,Vi=8947068,wi=1250583,Wo=3290426,Vh=13155755,ol=14062910,U0=16767614,F0=.866,Nu=-.756,N0=[1.66,1.74,1.58,1.66],kh=new Map,al,Gh,B0,Hh,O0;function Ry(i,e,t){if(!kh.has(t)){let n=i(),r=N0[t];for(let o of[-1,1]){let a=o*F0;n.box(Wo,a,r-.137,Nu,.224,.068,.489),n.box(Vi,a,r-.177,Nu,.209,.024,.472);for(let l of[-1,1]){let c=Nu+l*.16;n.bar(Wo,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(wi,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(Vi,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(wi,a,r-.093,c,.211,.045,.055),n.bar(Vh,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(e);s.castShadow=!0,kh.set(t,s)}return kh.get(t).clone()}function Iy(i,e){if(al)return;let t=i(),n=(f,d,p,x,y=12,g=d)=>t.bar(f,d,[0,0,p],[0,0,x],y,g);t.put(new ir(.193,.184,.623,1,.023),Wo,0,0,-.046),t.box(wi,0,.088,-.059,.118,.043,.532),t.box(Vi,0,.111,-.084,.07,.009,.452),t.box(wi,0,.112,.098,.111,.083,.138),t.box(12721162,0,.122,.169,.073,.021,.012),t.box(wi,0,.011,.268,.139,.12,.045),t.box(Vi,0,.015,.292,.11,.087,.012),t.box(wi,0,.013,.301,.073,.049,.008),t.box(ol,0,.009,.306,.05,.013,.005),t.box(Vi,.1,0,-.026,.019,.104,.238),t.box(wi,.112,.003,-.029,.01,.081,.19),t.box(ol,.117,-.024,-.026,.006,.013,.139),t.box(Wo,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let d=f*.051-.123;t.bar(ol,.018,[-.137,.093,d],[-.068,.093,d],6),t.box(wi,-.117,.099,d,.023,.028,.027)}for(let f of[-1,1]){for(let d of[.187,-.252])t.bar(Vh,.014,[f*.099,.025,d],[f*.108,.025,d],6);t.box(Vi,f*.098,.063,-.052,.01,.013,.52),t.box(wi,f*.084,-.064,-.099,.037,.051,.448)}n(Vi,.083,-.348,-.407),n(wi,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?Vi:Wo,.087,-.429-.054*f,-.46-.054*f,10);n(Vi,.087,-.866,-.93,10,.056),n(Wo,.044,-.928,-1.361),n(Vh,.049,-1.021,-1.059),n(wi,.066,-1.34,-1.539),n(Vi,.07,-1.337,-1.374),n(ol,.071,-1.38,-1.397),n(Vi,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)t.box(wi,0,0,-1.418-f*.033,.137,.045,.018);al=t.finish(e),al.castShadow=!0,al.name="Riot pod";let r=i();r.bar(ol,.024,[0,-.059,0],[0,.051,0],8),r.bar(U0,.026,[0,-.063,0],[0,-.055,0],8),r.bar(U0,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Gh=r.finish(new ht({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let d=2.4*f,p=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[p*Math.cos(d),p*Math.sin(d),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),B0=s.finish(new bt({vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,d]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,d);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new yn(o);c.colorSpace=Et,Hh=new Va(new Mo({map:c,blending:Bn,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),O0=u.finish(new bt({vertexColors:!0,transparent:!0,blending:Bn,depthWrite:!1,toneMapped:!1,side:wt}))}function z0(i,e,t,n,r,s){Iy(n,r);let o=fr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?D0(n,r,t,s,a):null,u=a?L0(i,n,r,Hh):null,f=c?.muzzle||1.566;e.add(c?.base||Ry(n,r,t));let d=(c?[1]:[-1,1]).map(C=>{let F=new _t,O=c?.gun||al.clone(),H=B0.clone(),X=Hh.clone();return c?F.position.set(0,c.y,c.z):F.position.set(C*F0,N0[t],Nu),F.rotation.order="YXZ",O.scale.x=C,F.add(O),e.add(F),O.add(H,X),H.position.z=-f,X.position.z=-f-.24,H.visible=X.visible=!1,{d:C,pivot:F,gun:O,spark:H,glow:X,age:5,gain:1}}),p=Array.from({length:14},()=>({life:0,p:new Sr,v:new Sr,spin:0})),x=new vn(Gh.geometry,Gh.material,p.length);x.name="Spent brass",x.frustumCulled=!1,x.instanceMatrix.setUsage(Ut);let y=O0.clone(),g=new Pt,h=new Sr(0,1,0);y.visible=x.visible=!1,i.add(x,y);let b=0,w=0,m=1,v=0,_=new Yt,A=new Sr,T=new Sr,S=new Sr,M=new Sr,R=new Sr,I=new Sr;function E(C,F,O){let H=C.round||0,X=H>b&&!C.out&&!C.reboot;if(H<b||C.reboot||C.out){m=1;for(let q of p)q.life=0;for(let q of d)q.age=1}b=H,m+=F,_.copy(i.quaternion).invert(),u&&(u.update(C,O,_),c.part.visible=!!C.ammo),X&&(m=0,a?S.set(C.ex,C.ey,-C.es):S.set(C.dx,1.91+C.dy,-C.beam).add(i.position),T.copy(S).sub(i.position).applyQuaternion(_).sub(e.position).applyQuaternion(g.quaternion.copy(e.quaternion).invert()));for(let q of d){let{pivot:he,gun:le,d:ne,glow:_e,spark:se}=q;if(q.age+=F,X){let k=R.copy(T).sub(he.position),ae=Math.max(3,-k.z);he.rotation.y=Be(-Math.atan2(k.x,ae),-.2,.2),he.rotation.x=Be(Math.atan2(k.y,ae),-.107,.158)}else if(m>.19){let k=Math.exp(-F*10);he.rotation.y*=k,he.rotation.x*=k}if(X&&(c||ne===(H%2?1:-1))&&(q.age=0,q.gain=.73+Math.random()*.59,se.rotation.z=Math.random()*6.28,!a)){let k=p[w++%p.length];k.life=1,k.spin=14+Math.random()*26,k.p.set(l?.192:.15*ne,.023,l?-.121:-.032).applyQuaternion(he.quaternion).add(he.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),k.v.set(ne*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),k.v.x+=C.vx,k.v.z-=C.v*Math.cos(C.yaw),k.v.y+=C.vy,M.set(0,0,-f).applyQuaternion(he.quaternion).add(he.position).applyQuaternion(e.quaternion).add(e.position).applyQuaternion(i.quaternion).add(i.position),A.copy(S).sub(M),v=A.length(),A.normalize()}l&&(c.part.rotation.z+=F*[0,23,40,57][da(C)]*Math.exp(-q.age*3.5)),le.position.z=(a?.16:l?.117:.081)*Math.exp(-q.age*(a?9:26));let W=Math.max(0,1-q.age*(a?8:16))*q.gain*(a?1.7:l?1.36:1);se.visible=_e.visible=W>0,W>0&&(se.scale.setScalar(W),_e.scale.setScalar(1.32*W))}let ye=Be(m/.078,0,1);if(y.visible=ye<1&&v>.3,y.visible){let q=Math.min(v,.5+ye*v),he=Math.max(0,q-Math.min(4.15,v*.32));y.position.copy(M).addScaledVector(A,(q+he)*.5).sub(i.position).applyQuaternion(_),y.scale.set(1,q-he,1),y.quaternion.setFromUnitVectors(h,I.copy(A).applyQuaternion(_))}x.count=0;for(let q of p)if(q.life>0){let he=X&&q===p[(w-1)%p.length]?0:F;if(q.life-=he,q.p.addScaledVector(q.v,he),q.v.multiplyScalar(Math.exp(-.44*he)),q.v.y-=9.81*he,q.p.y<=Ue(q.p.x,-q.p.z)){q.life=0;continue}g.position.copy(q.p).sub(i.position).applyQuaternion(_),g.rotation.set(q.life*q.spin,q.life*17,q.life*9),g.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*q.life))),g.updateMatrix(),x.setMatrixAt(x.count++,g.matrix)}x.visible=x.count>0,x.visible&&(x.instanceMatrix.needsUpdate=!0)}return{update:E,dispose(){x.dispose(),u?.dispose()}}}var{PI:Bu,sin:ll,cos:Zo,sqrt:V0,abs:Py,min:G0,max:Ou}=Math,Xo=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Jo(i,e){let t=0;for(;t<Xo.length-2&&Xo[t+1][0]<i;)t++;let n=Xo[t],r=Xo[t+1],s=Xo[t-1]||n,o=Xo[t+2]||r,a=r[0]-n[0],l=Ou(0,G0(1,(i-n[0])/a)),c=(r[e]-s[e])/(r[0]-s[0]),u=(o[e]-n[e])/(o[0]-n[0]);return n[e]+(r[e]-n[e])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function k0(i,e,t){let n=[],r=[],s=[];for(let a=0;a<=e;a++)for(let l=0;l<=i;l++){n.push(...t(l/i,a/e)),s.push(l/i,a/e);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new ot;return o.setAttribute("position",new et(n,3)),o.setAttribute("uv",new et(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function ei(i,e,t,n=0){let r=Jo(e,2),s=Jo(e,3),o=t>0?s*(1-.112*t)*V0(Ou(0,1-t**5)):s*(1+.13*t**3);return[i*(o+n),r+t*(t>0?Jo(e,1)-r:.746),e]}function cl(i,e,t=0){let n=Zo(e*Bu/2),r=Jo(i,2);return[Math.sign(e)*Jo(i,3)*(1-.112*n)*V0(Ou(0,1-n**5)),r+(Jo(i,1)-r)*n+t,i]}function ui(i,e){return Array.from({length:i+1},(t,n)=>e(n/i))}function cn(i,e,t,n,r=6){let s=new li(n.map(o=>new V(...o)));i.put(new Xr(s,r,t,6,!1),e,0,0,0)}function wr(i,e,t,n,r,s,o,a,l=0){i.put(new ln(1,18,10).scale(s,o,a),e,t,n,r,l)}function qo(i,e,t,n,r,s,o,a,l=0){let c=new Ct(s,a,6,32).scale(1,o/s,1);i.put(c,e,t,n,r,l)}var _n=12630706,Tr=14868958,Zn=921619,Yo=2303272,Gi=4802631,Dy=[13555164,1053466,10790828,14248740,1255760],Ly=[47103,16721184,16763648,16759884,16773071],Uy=["526","71","13","27","88"];function H0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new _t,c=e(),u=e(),f=e(),d=e(),p=e(),x=e(),y=Dy[i],g=Ly[i],h=i===1||i===4,b=i===1||i===3?1.37:1.327,w=(M,R,I,E,C)=>M.put(k0(I,E,C),R,0,0,0);w(c,y,32,54,(M,R)=>cl(-1.84+3.37*R,2*M-1));function m(M,R,I){w(p,1582127,R,I,M);for(let E of[C=>M(C,0),C=>M(C,1),C=>M(0,C),C=>M(1,C)]){let C=ui(12,E);cn(f,Zn,.016,C,12),cn(u,i===1?Gi:_n,.007,C.map(([F,O,H])=>[F*1.01,O+.011,H*1.007]),12)}}for(let M of[-1,1]){let R=M>0;m((I,E)=>{let C=2*I-1,F=2*E-1,O=R?1.164+.191*F*(1-.23*C**6)-.077*C*C:-.578+.171*F*(1-.14*C**8)+.108*C*C;return cl(O,C*(R?.367:.418)*(1-.068*F**6),.014)},24,10)}for(let M=-16;M<=16;M++){let R=M/16;cn(f,Zn,.009,ui(4,I=>cl(1.391-.063*R*R+.095*I,R*.37,.009)),4)}cn(u,_n,.009,ui(14,M=>cl(-1.836+1.03*M,0,.007)),18),f.box(Zn,0,.606,-.071,1.08,.347,2.95),f.box(Yo,0,.993,.012,1.02,.477,2.87),u.box(Gi,0,.419,-.12,.91,.053,2.86),w(c,y,20,6,(M,R)=>{let I=2*M-1;return[I*(.253+.112*R),.908-.068*R+.036*(1-I*I),-1.843+.048*I*I-.026*R]}),f.box(Zn,0,.869,-1.691,.73,.154,.281),u.bar(_n,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(Zn,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Tr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,y,18,5,(M,R)=>{let I=cl(1.53,2*M-1);return[I[0],I[1]*(1-R)+R*1.083,1.527]});let v=document.createElement("canvas");v.width=1024,v.height=512;let _=v.getContext("2d");_.fillStyle=h?"#f7ebd5":"#10151b",_.translate(519,256),_.transform(1,-.035,-.09,1,0,0),_.textAlign="center",_.textBaseline="middle",_.font="900 484px Title, sans-serif",_.fillText(Uy[i],0,13,972);let A=new yn(v);A.colorSpace=Et,A.anisotropy=8;let T=new ht({map:A,side:wt,alphaTest:.47,roughness:.41,metalness:.31});for(let M of[-1,1]){if(w(c,y,40,10,(C,F)=>{let O=-1.84+3.37*C,H=G0(1,Ou(0,(Py(O)-.61)/.48)),X=ei(M,O,-F*(1-.74*H));return X[0]-=M*H*F*.116,X}),f.box(Yo,M*.548,.773,-.126,.065,.504,2.456),cn(f,Yo,.022,ui(10,C=>ei(M,-.587+1.15*C,-.97,.003)),11),cn(u,_n,.009,ui(10,C=>ei(M,-.587+1.15*C,-.915,.003)),11),i===2||i===3||i===4)for(let C=0;C<4;C++){let F=.054*C;cn(f,Zn,.021,ui(5,O=>ei(M,.409+F+(.338-F)*O,-.083-1.66*F,.024)),7),cn(u,Gi,.008,ui(5,O=>ei(M,.409+F+(.338-F)*O,-.055-1.66*F,.025)),7)}m((C,F)=>{let O=.045*(2*F-1)**6,H=-.675+.882*C+(.319*F+O)*(1-C)-O*C;return ei(M,H,.064+.768*F-.025*(2*C-1)**8*(2*F-1),.013)},16,9),m((C,F)=>{let O=.067*(2*F-1)**6,H=.276+.698*C+(.048*F+O)*(1-C)-(.212*F*F+O)*C;return ei(M,H,.069+.734*F-.07*C*C*F,.013)},16,9);let R=(C,F,O,H,X,ye,q)=>w(d,C,24,2,(he,le)=>ei(M,F+O*he,H+(X-H)*he+ye*(le-.5)*(.2+.8*he),q));R(h?12501951:Zn,-.61,1.42,-.895,-.122,.29,.006),R(g,-.62,1.465,-.94,-.31,.067,.009),R(h?Gi:Yo,-.448,1.221,-.944,-.458,.086,.006);let I=new tt(k0(14,7,(C,F)=>ei(M,-.21-M*(C-.5)*.63,-.525+F*.453,.012)),T);I.receiveShadow=!0,l.add(I);for(let C of[-.66,.236])cn(f,1512730,.006,ui(9,F=>ei(M,C,-.964*F,.012)),9);cn(u,h?Gi:_n,.009,ui(22,C=>ei(M,-1.35+2.537*C,0,.005)),22),u.bar(Tr,.018,ei(M,.067,-.102,.034),ei(M,.19,-.102,.04)),u.bar(_n,.014,ei(M,-.51,.122),[.945*M,1.464,-.527]),wr(u,y,.971*M,1.48,-.527,.078,.061,.043),wr(p,7506578,.971*M,1.48,-.494,.066,.051,.012),u.bar(_n,.043,[M*.73,.512,-.757],[M*.73,.512,.757],12);for(let C of[-1,1]){let F=(O,H)=>{let X=(O-.5)*2.52,ye=.455+.523*H-.083*(2*O-1)**4;return[M*ye,.665+(.646-.082*H**4-.055*(1-H)**4)*Zo(X),C*(b+.628*ll(X))]};w(c,y,26,10,F),cn(u,h?Gi:_n,.012,ui(26,O=>F(O,1)),26),w(d,Zn,21,5,(O,H)=>{let X=F(O,H);return X[1]-=.021,X}),cn(u,Gi,.014,ui(18,O=>F(O,.993)).map(([O,H,X])=>[O,H-.017,X]),18),cn(f,Zn,.023,ui(26,O=>F(O,.02)),26);for(let O of[0,1])cn(u,Gi,.014,ui(10,H=>F(O,H)),10);u.bar(Gi,.032,[M*.5,.785,C*b],[M*.62,C<0?1.073:1.178,C*(b+.119)])}let E=.737*M;wr(f,Zn,E,1.015,-1.718,.14,.133,.158),wr(c,y,E,1.045,-1.802,.193,.193,.193),wr(u,Tr,E,1.05,-1.916,.181,.181,.094,.18),wr(p,1382174,E,1.057,-1.955,.153,.153,.071,.18),qo(u,_n,E,1.051,-1.98,.165,.165,.013,.18),qo(x,16775393,E,1.064,-2.001,.122,.122,.012,.18),x.bar(16775919,.009,[E-.096,1.07,-2.028],[E+.096,1.07,-2.028]),wr(f,Zn,E,1.017,1.722,.129,.126,.154,-.45),wr(c,y,E,1.037,1.806,.141,.182,.149,-.45),wr(f,3671045,E,1.059,1.948,.103,.166,.046,-.45),qo(x,16717576,E,1.077,1.987,.072,.117,.012,-.45),qo(x,16740676,E,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let M=-2;M<=2;M++)f.bar(Zn,.045,[M*.152,.727,-1.942],[M*.152,.762,-2.001],14),u.bar(_n,.012,[M*.152,.586,-1.837],[M*.152,.586,-1.886],6);cn(u,_n,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let M of[-1,1])cn(u,_n,.034,[[M*.413,.472,-1.314],[M*.448,.497,-1.759],[M*.474,.813,-2.01],[M*.46,1.005,-2.01]],13);f.box(Yo,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let M=-5;M<=5;M++)u.box(_n,M*.047,.632,1.751,.012,.305,.042);let S=(M,R,I,E,C,F=24)=>M.bar(R,I,[0,.99,E],[0,.99,E+C],F);S(u,Gi,.284,1.47,.236),S(f,Zn,.257,1.694,.018),qo(u,Tr,0,.99,1.71,.27,.27,.014);for(let M=0;M<13;M++){let R=2*Bu*M/13;u.box(M%3?10392969:_n,.157*Zo(R),.99+.157*ll(R),1.725,.19,.018,.055,.61,0,R+.165)}S(u,8749176,.094,1.705,.077),S(f,Yo,.068,1.776,.011),S(u,Tr,.041,1.78,.03,8);for(let M of[-1,1]){let R=M*.389;for(let I=0;I<4;I++){let E=Bu*(I+.5)/4;u.bar(Tr,.013,[M*.269*ll(E),.99+.269*Zo(E),1.707],[M*.269*ll(E),.99+.269*Zo(E),1.734],6)}for(let I=0;I<2;I++){let E=R+M*.038*I;cn(f,1315348,.013,[[E,.698,1.731],[M*.501,.812,1.668],[M*.509,1.036,1.535],[M*.291,1.091+.025*I,1.511]],10)}for(let I=0;I<5;I++)u.box(9997182,.077*M,.427+I*.037,1.748,.138,.012,.088);u.box(5854548,R,.731,1.595,.226,.245,.22);for(let I=0;I<6;I++)u.box(_n,R,.624+I*.041,1.606,.262,.013,.236);f.bar(Zn,.104,[R,1.034,1.564],[R,1.211,1.564],16);for(let I=0;I<16;I++){let E=I*Bu/8,C=R+.102*ll(E),F=1.564+.102*Zo(E);u.bar(7893092,.008,[C,1.039,F],[C,1.215,F],5)}for(let I of[1.038,1.215])u.bar(Tr,.115,[R,I,1.564],[R,I+.021,1.564],18);for(let I=0;I<2;I++){let E=M*(.427-.114*I);cn(u,I?10583896:9926753,.04,[[E,.661,1.523],[E,.48,1.715],[E*.39,.453+.083*I,1.85],[E*.37,.645+.081*I,1.861],[R,.79,1.702],[R,.917,1.65]],22)}u.bar(7563614,.098,[R,.938,1.532],[M*.377,.937,1.877],20),qo(u,Tr,M*.377,.937,1.877,.092,.092,.012),f.bar(Zn,.084,[M*.377,.937,1.86],[M*.377,.937,1.881],20),cn(u,_n,.034,[[M*.565,.795,1.345],[M*.531,.684,1.7],[M*.391,.463,1.941],[M*.27,.441,1.958],[0,.441,1.954]],13),u.bar(_n,.035,[M*.48,.503,1.341],[M*.34,.442,1.944]),cn(u,Tr,.028,[[M*.475,.588,1.822],[M*.362,.767,1.913],[M*.281,.79,1.925],[0,.79,1.932]],12),u.bar(Gi,.023,[M*.32,.791,1.925],[M*.359,.44,1.944]);for(let I=0;I<3;I++)u.bar(_n,.013,[M*.44,.505+I*.11,1.681],[M*.44,.515+I*.11,1.71],6)}for(let[M,R]of[[c,i===0?s:r],[u,t],[f,n],[d,r],[p,a],[x,o]]){let I=M.finish(R);I.castShadow=M!==x&&M!==d,l.add(I)}return l}function W0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new _t,u=e(),f=e(),d=e(),p=e(),x=e(),y=[12290396,3487805,15066335,12529691,15789798][i],g=[15255444,7567745,14276816,15556155,13750474][i],h=4472891,b=9733752,w=1053207,m=461068,v=1976886,_=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:S,abs:M}=Math,R=(se,W,k)=>se+(W-se)*k,I=(se,W,k)=>se.map((ae,ge)=>R(ae,W[ge],k));function E(se,W,k,ae,ge=7){for(let Se=1;Se<ae.length;Se++)se.bar(W,k,ae[Se-1],ae[Se],ge)}function C(se,W,k,ae=!1){let ge=k[0].length,Se=[];for(let pe=1;pe<k.length;pe++)for(let P=1;P<ge;P++){let ue=pe*ge+P,xe=ue-ge;Se.push(xe-1,ue-1,ue,xe-1,ue,xe)}let Te=new ot;Te.setAttribute("position",new et(k.flat(2),3)),Te.setIndex(ae?Se.reverse():Se),Te.computeVertexNormals(),se.put(Te,W,0,0,0)}function F(se,W,...k){let ae=new ot,ge=[];for(let Se=2;Se<k.length;Se++)ge.push(...k[0],...k[Se-1],...k[Se]);ae.setAttribute("position",new et(ge,3)),ae.computeVertexNormals(),se.put(ae,W,0,0,0)}function O(se,W,k,ae,ge=!1){let Se=k[0].map((pe,P)=>new li(k.map(ue=>new V(...ue[P])),!1,"catmullrom",.37)),Te=Array.from({length:ae+1},(pe,P)=>Se.map(ue=>ue.getPoint(P/ae).toArray()));return C(se,W,Te,ge),Te}function H(se,W,k,ae,ge,Se=14){se.bar(W,ge,k,ae,Se)}function X(se,W,k,ae,ge,Se,Te=8){H(se,W,[k,ae,ge],[k,ae,ge+Math.sign(ge)*.009],Se,Te)}d.box(w,0,.696,.048,1.31,.418,3.38),d.box(2500394,0,.47,.015,1.19,.079,3.16),d.box(m,0,.975,.08,1.45,.31,1.88);let ye=se=>1.984-.119*se*se,q=se=>se<.22?.931:se<.43?.931-(se-.22)*.46:.835+(se-.43)*.24,he=se=>1.218+.047*Math.exp(-110*(se-.71)**2)-.126*Math.max(0,se-.8)*3.8,le=e();for(let se=-15;se<=15;se++){let W=se*.059;for(let k=0;k<7;k++){let ae=.825+.051*k,ge=W+.0295*(k%2);if(M(ge)>.949||ae<q(M(ge))+.023||ae>he(M(ge))-.018)continue;let Se=Array.from({length:7},(Te,pe)=>{let P=(pe+.5)*S/3,ue=ge+.033*A(P);return[ue,ae+.032*T(P),ye(ue)-.008]});E(le,5460307,.0029,Se.slice(0,4),4)}}let ne=.133;for(let se of[-1,1]){let Te=function(K,te,me,L,Y,B){return O(K,te,Se.slice(me,L+1).map(ee=>ee.slice(Y,B+1)),(L-me)*5,se<0)},W=(K,te,me)=>[se*K,te,me],k=(K,te,...me)=>F(K,te,...me.map(([L,Y,B])=>W(L,Y,B))),ae=(K,te,me,L)=>O(K,te,me.map(Y=>Y.map(B=>W(...B))),L,se<0),ge=(K,te,me,...L)=>E(K,te,me,L.map(Y=>W(...Y))),Se=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([K,te,me,L,Y,B],ee)=>{let U=ee===0?.18:ee===14?-.06:0,$=W(0,te,K),j=W(me,L,K+U*.48),Z=W(Y,B,K+U),ce=I($,j,.61);ce[1]+=.008;let Q=I(j,Z,.43);return Q[1]+=ee>4&&ee<12?.038:.008,[$,ce,j,Q,Z]});Te(u,y,0,4,0,2),Te(u,y,0,4,2,4);let pe=Te(x,v,4,7,0,4);Te(u,y,7,10,0,2);let P=Te(x,v,7,10,2,4);Te(u,y,10,14,0,4),E(f,h,.011,[...pe,...P.slice(1)].map(K=>K.at(-1))),E(f,w,.018,Se[7].slice(2)),E(f,w,.025,Se.slice(7,11).map(K=>K[2])),E(f,g,.009,Se.slice(7,11).map(K=>K[2].map((te,me)=>me===1?te+.019:te)));for(let K=0;K<3;K++){let te=1.087+K*.026,me=-1.47+K*.111;ge(d,w,.014,[.111,te,me],[.288,te+.005,me])}k(x,m,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let K=0;K<8;K++){let te=.823+K*.101,me=1.506-(te-.823)*.259;ge(f,h,.014,[.126,me,te],[.343+K*.019,me-.01,te+.02])}let ue=ae(u,y,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-_],[.914,1.299,-_],[1.116,1.244,-_]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,_],[.957,1.354,_],[1.128,1.255,_]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);C(u,y,ue.map(([K])=>{let te=K[2],me=Se.findIndex(ee=>ee[4][2]>=te),L=me<0?Se.length-1:Math.max(1,me),Y=Se[L-1][4],B=Se[L][4];return[I(Y,B,(te-Y[2])/(B[2]-Y[2])),K]}),se>0);let xe=ue.map(K=>K[2]);E(f,g,.009,xe),C(u,2499361,xe.map(([K,te,me])=>[[K,te,me],[K-se*.032,te-.028,me],[K-se*.106,te-.036,me]]),se<0);for(let K of[-1,1]){d.box(w,se*.53,.748,K*_,.16,.363,.771),ge(f,h,.021,[.584,.87,K*_-.33],[.59,1.065,K*_],[.582,.87,K*_+.33]),ge(f,9010019,.021,[.597,.999,K*_],[.595,1.196,K*_]);for(let te=0;te<3;te++)ge(f,i===2?b:14127647,.013,[.527,1.036+te*.043,K*_],[.604,1.042+te*.043,K*_+.059],[.665,1.05+te*.043,K*_])}let De=[.953,1.078,-.643],we=[.964,1.144,.02],Pe=[.996,1.191,.677],Le=[.885,.626,-.713],Ie=[.929,.689,.526],We=[.891,.572,.726],Qe=[.938,1.068,.24],z=[.922,.728,-.21];k(u,y,De,we,Qe,z,Le),k(u,y,we,Pe,Qe),k(u,y,Pe,We,Ie),k(u,2434086,Le,z,Ie,We),k(u,y,De,Le,[.698,.615,-.729],[.679,1.101,-.714]),k(u,y,Pe,[.664,1.157,.745],[.644,.596,.698],We);let D=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],ie=[Qe,Pe,Ie,z];for(let K=0;K<4;K++)k(u,K===3?3749945:2368553,ie[K],ie[(K+1)%4],D[(K+1)%4],D[K]);k(x,m,...D);for(let K=0;K<4;K++)ge(f,h,.009,[.777,.819+K*.048,.23+K*.023],[.775,.819+K*.048,.495+K*.021]);k(u,w,Le,We,[.923,.45,.68],[.921,.458,-.692]),k(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ge(f,h,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,se*.876,.494,0,.114,.091,1.346);for(let K=0;K<8;K++)f.bar(h,.014,W(.932,.498,-.611+K*.17),W(.946,.498,-.611+K*.17),6);ge(f,h,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let G=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let K=0;K<2;K++){let te=K?i+1:0;for(let me of["012345","12","01643","01623","5612","05623"][te]){let[L,Y,B,ee]=G[me],U=($,j)=>[.941+j*.026,.833+.179*j,-.425-se*((K-.5)*.121+($-.5)*.078+.026*j)];ge(d,i===1?16770232:m,.018,U(L,Y),U(B,ee))}}let re=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let K=0;K<3;K++){let te=re[K],me=re[K+1];k(u,K===0?y:2368293,te,me,[me[0],.668,me[2]+.063],[te[0],.668,te[2]+.063]),ge(f,g,.008,te,me)}let J=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];k(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ge(d,w,.024,...J);for(let K=0;K<3;K++){let te=I(J[0],J[1],K/3+.025),me=I(J[0],J[1],(K+1)/3-.006);ge(p,16774623,.013,[te[0],te[1],te[2]-.032],[me[0],me[1],me[2]-.032])}ge(p,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),k(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),k(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ge(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let K=0;K<4;K++)ge(f,h,.012,[K*.081,.553,-1.953],[K*.081,.692,-2.046]);k(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),k(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let Ae=[];for(let K=0;K<=24;K++){let te=K*.04,me=ye(te);Ae.push([W(te,he(te),me-.021),W(te,q(te),me-.021)])}C(x,m,Ae,se<0),E(f,h,.022,Ae.map(K=>K[1])),E(f,g,.009,Ae.map(K=>K[0]));let Me=Array.from({length:17},(K,te)=>W(.052*te,1.154+.003*T(te*.18),ye(.052*te)+.016));E(d,4196359,.029,Me),E(p,16718603,.014,Me.map(([K,te,me])=>[K,te,me+.022])),E(p,16738387,.005,Me.map(([K,te,me])=>[K,te,me+.033]));let Ee=W(.851,1.063,1.942);H(f,w,W(.851,1.063,1.84),Ee,.105,28),p.put(new Ct(.073,.009,7,32),16717830,Ee[0],Ee[1],Ee[2]+.006),f.put(new Ct(.095,.009,7,32),h,...Ee),X(d,m,Ee[0],Ee[1],Ee[2],.063,28),k(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),k(u,h,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),k(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),H(f,h,W(ne,.805,1.813),W(ne,.805,2.088),.104,28),H(d,m,W(ne,.805,2.088),W(ne,.805,2.102),.091,28),f.put(new Ct(.097,.008,7,32),b,se*ne,.805,2.1),k(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ge(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),k(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let K of[.286,.476,.612]){let te=1.981-K*.081;k(u,h,[K,.682,te],[K,.417,te-.12],[K,.408,1.486],[K,.612,1.65]),ge(f,b,.011,[K,.674,te],[K,.412,te-.127])}for(let K=0;K<3;K++)X(f,w,se*(.079+K*.207),.687,1.999-.013*K,.012);k(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),X(f,h,se*.205,.594,1.98,.019)}let _e=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let se of[-1,1])O(u,y,_e.map(([W,k,ae,ge])=>[[0,ge,W],[se*(ae-.028),ge-.005,W],[se*ae,ge-.024,W],[se*(ae+.022),k,W]]),12,se<0),F(x,m,[0,1.581,0],[0,1.655,0],[se*.14,1.65,0],[se*.17,1.629,0],[se*.188,1.581,0]);for(let se=-4;se<=4;se++)f.box(h,se*.029,1.61,-.003,.006,.037,.018);for(let[se,W]of[[u,i===2?s:r],[f,t],[d,o],[le,n],[x,l],[p,a]]){let k=se.finish(W);k.castShadow=W!==a&&se!==le,c.add(k)}return c}var Wh=i=>[1.223,1.37,1.327,1.2295,1.327][i];function X0(i,{kit:e,metal:t,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new _t,u=i===1||i===4,f=i===0,d=i===2,p=e(),x=e(),y=e(),g=e(),h=e(),b=e(),w=[5464426,1063218,16119803,13963809,14937846][i],m=[13168636,8974380,411851,15856107,35583][i],v=u?15398126:1384497,_=1250841,A=4277066,T=395531,S=12105130,M=1253930,R=Wh(i),{sin:I,cos:E,PI:C}=Math,F=(le,ne,_e)=>le.map((se,W)=>se+(ne[W]-se)*_e);function O(le,ne,_e,...se){for(let W=1;W<se.length;W++)le.bar(ne,_e,se[W-1],se[W],7)}function H(le,ne,_e,se=!1){let W=[],k=_e[0].length;for(let ge=1;ge<_e.length;ge++)for(let Se=1;Se<k;Se++){let Te=ge*k+Se;W.push(Te-k-1,Te-1,Te,Te-k-1,Te,Te-k)}let ae=new ot;ae.setAttribute("position",new et(_e.flat(2),3)),ae.setIndex(se?W.reverse():W),ae.computeVertexNormals(),le.put(ae,ne,0,0,0)}function X(le,ne,_e,se=!1,W=4){let k=_e[0].map((Se,Te)=>new li(_e.map(pe=>new V(...pe[Te])),!1,"catmullrom",.42)),ae=W*(_e.length-1),ge=Array.from({length:ae+1},(Se,Te)=>k.map(pe=>pe.getPoint(Te/ae).toArray()));return H(le,ne,ge,se),ge}let ye=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];g.box(_,0,.762,0,1.27,.534,3.71),g.box(3093558,0,.479,0,1.2,.072,3.25),g.box(T,0,.937,.01,1.349,.344,1.676);let q=ye[0][0],he=ye[11][0];g.box(_,0,.851,q+.123,1.507,.45,.293),g.box(_,0,.91,he-.117,1.484,.572,.254),g.box(A,0,.582,q+.18,1.126,.088,.544,.18);for(let le of[-1,1]){let ne=(G,re,J)=>[G*le,re,J],_e=(G,re,J,...Ae)=>O(G,re,J,...Ae.map(Me=>ne(...Me))),se=(G,re,J,Ae,Me,Ee)=>H(G,re,[[ne(...J),ne(...Ae)],[ne(...Ee),ne(...Me)]],le<0),W=ye.map(([G,re,J,Ae,Me,Ee],K)=>{let te=K===0?.031:K===11?-.043:0;return[ne(0,re,G),ne(J*.59,re*.72+Ae*.28+.006,G),ne(J,Ae,G+te*.46),ne(J*.43+Me*.57,Ae*.51+Ee*.49+.015,G+te*.76),ne(Me,Ee,G+te)]}),k=(G,re,J,Ae,Me=0,Ee=4)=>X(G,re,W.slice(J,Ae+1).map(K=>K.slice(Me,Ee+1)),le<0),ae=k(p,w,0,3),ge=k(y,M,3,5),Se=k(p,u?_:w,5,8,0,2),Te=k(y,659737,5,8,2,4),pe=k(y,M,8,10,0,2);k(p,u?_:w,8,10,2,4),k(p,w,10,11),O(g,_,.013,...W[3]),O(g,_,.016,...W[5].slice(0,3)),O(g,_,.012,...W[8].slice(0,3)),O(g,_,.012,...pe.map(G=>G[2])),O(g,_,.02,...ge.map(G=>G[2])),O(g,_,.02,...Se.map(G=>G[2])),O(g,_,.021,...Te[Te.length-1]),O(g,_,.016,...Te[8]),O(g,_,.016,...Te.map(G=>G[2])),O(g,A,.007,...ae.map(G=>G[2]));let P=(G,re,J)=>H(p,w,[G,G.map(([Ae,Me,Ee])=>[Ae,J,re])]);if(P(W[0],q-.013,1.016),P(W[11],he+.012,u?1.12:1.057),u){let G=[...ge,...Se.slice(1),...pe.slice(1)].map(re=>re[2]);O(g,A,.025,...G),O(b,m,.008,...G.map(([re,J,Ae])=>[re+le*.012,J+.02,Ae])),_e(g,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),g.box(_,le*.933,1.517,-.482,.117,.062,.101)}else _e(g,_,.025,[.727,1.268,-.126],[.883,1.339,-.182]),p.put(new ln(1,12,7).scale(.1,.056,.057),d?_:w,le*.905,1.349,-.19),x.box(S,le*.91,1.35,-.143,.136,.066,.012,0,-le*.16);let ue=u?.931:.847,xe=u?1.32:1.17,we=W.map(G=>G[4]).map(([G,re,J])=>{let Ae=Math.abs(J)<.793?ue:.635;return[[G,re,J],ne(Ae,re-.06,J),ne(Ae,.675,J),ne(Ae-.054,.548,J)]});X(p,w,we,le<0,3);for(let G of[-1,1]){let re=[],J=[],Ae=[],Me=u?1.62:1.45;for(let Ee=0;Ee<=26;Ee++){let K=Me*(2*Ee/26-1),te=R*G+(.647+Math.max(0,1.327-R)*Math.max(0,G*I(K)))*I(K),me=.62+.657*E(K),L=1.116+.046*E(K),Y=.642+.179*E(K),B=.702+(u?.706:.604)*E(K);re.push([ne(Y-.043,B-.046,te),ne(Y+.015,B,te),ne(.946,me+.055,te),ne(L-.027,me+.007,te),ne(L,me-.024,te)]),J.push([ne(L,me-.023,te),ne(L-.007,me-.06,te),ne(L-.066,me-.065,te),ne(.694,me-.088,te)]),Ae.push(ne(L,me-.024,te))}if(H(p,d?G<0?w:m:u?w:2106408,re,le<0),d&&G<0){let Ee=re.slice(1,12).map((K,te)=>{let me=F(K[3],K[4],.11),L=F(K[2],K[3],.43+te*.048);return[me,L].map(([Y,B,ee])=>[Y+.005*le,B+.006,ee-.005])});H(b,m,Ee,le<0)}H(p,T,J,le<0),O(g,_,.011,...Ae);for(let Ee=3;Ee<25;Ee+=5){let[K,te,me]=Ae[Ee];x.bar(S,.009,[K-.01*le,te,me],[K+.005*le,te,me],6)}}let Pe=(G,re,J=0)=>[ue+J+.025*(re-.646),re,G];se(p,w,Pe(-.764,.645),Pe(.763,.645),Pe(.763,xe),Pe(-.764,xe));let Le=(G,re,J,Ae,Me,Ee)=>{se(b,G,Pe(re,J,.006),Pe(re+Ee,J,.006),Pe(Ae+Ee,Me,.006),Pe(Ae,Me,.006))};if(u){for(let G=0;G<3;G++){let re=-.353+.088*G;Le(G===2?v:m,re,.686,re+.192,1.244,.057),Le(G===0?v:m,re+.539,.774,re+.67,1.112,.054)}se(b,m,Pe(-.255,.757,.009),Pe(.217,.907,.009),Pe(.245,1.007,.009),Pe(-.214,.866,.009)),se(b,v,Pe(.218,1.013,.009),Pe(.742,1.187,.009),Pe(.742,1.234,.009),Pe(.216,1.068,.009)),_e(g,T,.013,Pe(-.524,1.304,.015),Pe(-.476,.671,.015),Pe(.614,.671,.015),Pe(.567,1.323,.015))}else if(d){se(b,m,Pe(-.71,.658,.01),Pe(.72,.658,.01),Pe(.72,.974,.01),Pe(-.71,.775,.01)),Le(m,.301,.793,.609,1.169,.149),Le(6471423,.236,.819,.526,1.169,.022),_e(g,T,.007,Pe(.59,1.17,.013),Pe(.58,.676,.013),Pe(-.517,.676,.013),Pe(-.52,1.163,.013));for(let G=0;G<2;G++){let re=(Ae,Me)=>Pe(-.23-le*(Ae+(G-.5)*.169+.024*Me),1.003+Me*.106,.018),J=(Ae,Me)=>[[-Ae,-Me*.67],[-Ae,Me*.67],[-Ae*.53,Me],[Ae*.53,Me],[Ae,Me*.67],[Ae,-Me*.67],[Ae*.53,-Me],[-Ae*.53,-Me],[-Ae,-Me*.67]].map(([Ee,K])=>re(Ee,G?.395+.606*K:K));H(b,T,[J(.071,1),J(.04,G?.55:.734)].map(Ae=>Ae.map(Me=>ne(...Me)))),G&&se(b,T,re(.035,.171),re(.071,.171),re(.017,-1),re(-.022,-1))}g.box(T,le*.486,1.715,.176,.044,.121,.16),se(b,m,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),se(b,m,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Le(m,-.394,.659,-.067,1.172,.198),Le(v,-.172,.659,.155,1.172,.039);for(let G=0;G<4;G++)Le(T,-.702+G*.056,.73,-.643+G*.056,1.071,.036);_e(g,T,.01,Pe(.616,1.2,.014),Pe(.615,.67,.014),Pe(-.504,.67,.014))}g.box(_,le*(ue+.018),xe-.063,.47,.026,.034,.153),_e(g,_,.049,[ue,.58,-.708],[ue,.58,.707]),_e(x,S,.014,[ue+.04,.574,-.695],[ue+.04,.574,.695]);let Ie=q-.047,We=u?1.102:1.056,Qe=u?.626:.884,z=u?.178:.135,ie=(u?[[.042,We-.055],[.124,We],[.323,We-.013],[.388,We-.096],[.319,Qe+.054],[.226,Qe],[.078,Qe+.036]]:[[.028,We-.023],[.088,We],[.281,We-.014],[.294,We-.06],[.266,Qe+.016],[.106,Qe],[.031,Qe+.037]]).map(([G,re])=>ne(G,re,Ie));ie.push(ie[0]),H(p,T,[ie,ie.map(()=>ne(z,(We+Qe)/2,Ie-.002))]),O(d?b:x,d?m:u?A:S,u||d?.02:.011,...ie);for(let G=0;G<7;G++){let re=.07+G*(u?.041:.032);_e(g,u?_:A,.007,[re,Qe+.036,Ie-.006],[re,We-.025,Ie-.006])}if(u){_e(h,12124159,.016,[.433,1.092,Ie],[.78,1.122,q-.017],[.88,1.165,-1.886]),_e(h,m,.008,[.462,1.063,Ie],[.781,1.09,q-.017]),_e(g,_,.027,[.39,.668,Ie],[.725,.737,Ie],[.864,1.044,-1.928]);for(let G=0;G<3;G++)_e(g,A,.013,[.473,.766+G*.052,Ie],[.689,.824+G*.052,Ie])}else if(d){se(b,T,[.313,.917,Ie-.012],[.715,.924,Ie+.006],[.796,1.084,Ie+.052],[.34,1.047,Ie-.01]),g.box(T,le*.529,.985,Ie,.378,.118,.036);for(let J of[.428,.588])x.bar(A,.043,ne(J,.997,Ie-.022),ne(J,.997,Ie-.027),20),g.bar(M,.032,ne(J,.997,Ie-.028),ne(J,.997,Ie-.031),16),h.bar(16773066,.012,ne(J,.997,Ie-.032),ne(J,.997,Ie-.033),12);for(let J of[.354,.515])_e(h,16755466,.014,[J,1.005,Ie-.036],[J+.04,.956,Ie-.036],[J+.112,.961,Ie-.036],[J+.166,1.024,Ie-.036]);_e(h,16759066,.009,[.34,1.017,Ie-.036],[.569,1.027,Ie-.036],[.732,1.041,Ie-.036]);let G=[[0,Ie-.056,.83,.584],[.46,Ie-.053,.849,.584],[.74,Ie-.029,.884,.598],[.87,Ie+.008,.922,.605],[1.013,Ie+.061,.979,.639],[1.12,Ie+.134,1.015,.703]],re=G.map(([J,Ae,Me,Ee])=>[ne(J,Me+.023,Ae+.084),ne(J,Me,Ae),ne(J,Me-.057,Ae-.016),ne(J,Me-.079,Ae+.014)]);X(p,w,re,le<0),X(p,w,G.slice(3).map(([J,Ae,Me,Ee])=>[ne(J,Me-.05,Ae-.006),ne(J,Ee+.041,Ae-.008),ne(J,Ee,Ae-.025)]),le<0),X(g,T,G.map(([J,Ae,Me,Ee])=>[ne(J,Ee+.035,Ae+.074),ne(J,Ee+.031,Ae-.056),ne(J,Ee,Ae-.055),ne(J,Ee,Ae+.13)]),le<0),se(b,T,[.514,.6,Ie-.021],[.873,.628,Ie+.001],[.867,.865,Ie+.015],[.548,.796,Ie-.02]);for(let J=0;J<8;J++)g.box(_,le*(.589+.027*J),.713,Ie-.022,.01,.15,.012);_e(b,m,.017,[0,1.085,q-.012],[.29,1.084,q-.012],[.714,1.102,q+.028],[.88,1.149,q+.147]);for(let J of[.278,.578])x.bar(S,.017,ne(J,1.161,-1.811),ne(J,1.177,-1.811),14);p.box(w,le*.516,.701,q-.057,.058,.23,.099,0,0,le*.126),p.box(w,le*.851,.718,q-.057,.065,.246,.108,0,-le*.22,-le*.09),g.box(T,le*.245,.712,q-.051,.489,.166,.02);for(let J=0;J<4;J++)g.box(A,le*.249,.65+.033*J,q-.067,.391,.01,.014);_e(b,m,.024,[.713,.868,Ie-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{X(p,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([G,re])=>{let J=q+.317-re;return[ne(G,.903,J+.031),ne(G,.88,J),ne(G,.853,J+.01),ne(G,.848,J+.067)]}),le<0),g.box(T,le*.525,.985,q-.036,.395,.157,.073);for(let G of[.444,.596])g.bar(A,.067,ne(G,.989,Ie),ne(G,.989,Ie-.034),18),h.put(new Ct(.048,.008,5,22),16773070,le*G,.989,Ie-.037),h.bar(16774374,.022,ne(G,.989,Ie-.034),ne(G,.989,Ie-.039),12);h.box(16756524,le*.697,.984,Ie-.027,.025,.082,.014),_e(g,_,.024,[.133,.675,Ie],[.733,.7,Ie]);for(let G=0;G<3;G++)_e(g,A,.008,[.13,.75+G*.036,Ie],[.666,.75+G*.036,Ie])}if(d||_e(x,S,.023,[.498,.533,q+.386],[.599,.634,q-.044],[.764,.684,q-.038]),u){g.box(T,le*.558,.704,2.006,.228,.109,.065);for(let G of[.684,.715])_e(x,S,.006,[.47,G,2.041],[.646,G,2.041]);h.box(11726591,le*.558,.739,2.041,.17,.008,.007)}else if(d)for(let G of[.487,.629])g.bar(T,.069,ne(G,.714,1.858),ne(G,.714,2.016),24),x.bar(S,.065,ne(G,.714,2.015),ne(G,.714,2.035),24),g.bar(T,.052,ne(G,.714,2.035),ne(G,.714,2.041),24);else _e(g,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),_e(x,S,.088,[.558,.714,1.931],[.558,.714,2.035]),_e(g,T,.07,[.558,.714,2.03],[.558,.714,2.041]);g.put(new Ct(.052,.014,6,14),16007439,le*.331,.55,1.974);for(let G of[.074,.224,.369])g.box(_,G*le,.528,1.819,.027,.133,.342,-.15);if(u){let G=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];_e(g,_,.066,...G),_e(h,16720392,.019,...G.map(([re,J,Ae])=>[re,J,Ae+.065])),_e(h,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let re=0;re<5;re++)_e(g,A,.015,[.084,.792+re*.063,2.014],[.603,.815+re*.063,2.014]);_e(x,m,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),_e(g,_,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(d)g.box(T,le*.566,1.081,1.93,.468,.159,.037),se(b,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),_e(h,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),_e(h,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),_e(h,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),_e(p,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),_e(h,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),g.box(_,le*.422,1.707,.107,.052,.112,.094);else if(g.bar(T,.121,ne(.63,1.075,1.83),ne(.63,1.075,1.934),24),h.put(new Ct(.088,.019,6,24),16718089,le*.63,1.075,1.943),h.box(16760183,le*.63,1.074,1.947,.104,.017,.013),!f){for(let re=0;re<4;re++)g.box(A,le*.214,.809+.046*re,1.924,.419,.012,.021);_e(p,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(_e(g,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),g.box(_,le*.913,1.554,1.881,.032,.145,.21,-.095),_e(g,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){_e(g,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),_e(g,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let re of[.189,.784])_e(g,A,.031,[.467,1.659,re],[.467,1.795,re]);for(let re of[1.79,1.931])_e(g,_,.02,[.642,re,.061],[.642,re,.944]);for(let re of[.061,.33,.65,.944])_e(g,_,.017,[.642,1.794,re],[.642,1.932,re]);g.box(6119492,.295*le,1.977,.521,.542,.342,.664),g.box(3159597,.295*le,2.086,.521,.558,.035,.688);for(let re of[.103,.263,.423])g.box(_,re*le,1.972,.521,.04,.367,.682);for(let re of[.241,.74])g.box(_,.298*le,1.974,re,.555,.37,.038);for(let re of[.324,.63])g.box(S,.581*le,2.078,re,.017,.074,.051)}}}if(d){g.box(T,0,1.79,.108,1.198,.114,.139);for(let le=-6;le<=6;le++)x.bar(S,.042,[le*.086,1.79,.03],[le*.086,1.79,.041],10),h.bar(14809087,.033,[le*.086,1.79,.021],[le*.086,1.79,.031],10);g.box(_,0,1.256,-.86,.667,.095,.611,.127),g.box(T,0,1.308,-1.168,.59,.065,.022),p.box(m,0,1.007,1.908,.683,.267,.058),g.box(T,0,.995,1.956,.598,.164,.034);for(let le=-1;le<=1;le++)x.box(A,0,.995+le*.041,1.978,.559,.009,.009)}if(u||(g.box(_,0,1.564,1.886,1.821,.045,.202,-.1),p.box(d?m:w,0,1.568,1.98,1.808,.042,.027),h.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let le=l(3355444,!1,1,0);le.rotation.y=-C/2,le.position.set(0,1.004,2.028),c.add(le);for(let ne of[1.79,1.931])for(let _e of[.061,.944])g.bar(_,.019,[-.649,ne,_e],[.649,ne,_e]);g.box(_,0,1.853,.027,1.236,.098,.059);for(let ne=-10;ne<=10;ne++)h.box(16772286,ne*.054,1.858,-.004,.041,.053,.014)}for(let[le,ne]of[[g,n],[p,r],[x,t],[y,a],[h,o],[b,r]]){let _e=le.finish(ne);_e.castShadow=ne!==o,_e.receiveShadow=ne!==o,d&&(_e.scale.y=.927),c.add(_e)}return c}var{sin:Ps,cos:zu,PI:q0,min:CS,max:rr}=Math,ku=V,Fy=new ku(0,1,0);function Ny(i,e,t,n,r=!1){i.position.copy(e),n.subVectors(t,e),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors(Fy,n.normalize())}var Y0=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function Z0(i,e,t){let n=new ku,r=new ku,s=new ku,o=0,a=0,l=0,c=0,u=0,f=0,d,p=0,x=0,y=0;return(g,h)=>{if(!h&&d!==void 0)return;let b=Y0[g.suspension]||Y0[0],w=d===void 0||g.s<d-4||g.s>d+22;w&&(o=a=l=c=u=f=y=0,p=g.v,x=g.vy);let m=Be(h,0,.075),v=Ps(g.yaw),_=zu(g.yaw),A=Ps(g.pitch),T=zu(g.pitch),S=Ps(g.roll),M=zu(g.roll),R=Be((g.v-p)/Math.max(.001,m),-29,23),I=Be((g.vy-x)/rr(.001,m),-10,24);p=g.v,x=g.vy,d=g.s;let E=M*_-S*A*v,C=-S*A*_-M*v,F=S*T,O=-S*_-M*A*v,H=-M*A*_+S*v,X=M*T,ye=0,q=0,he=0;for(let pe of e){let P=pe.d*.931,ue=pe.z;pe.baseX=g.x-ue*T*v,pe.baseS=g.s-ue*T*_;let xe=pe.baseX+P*E+t*O,De=pe.baseS+P*C+t*H,we=(Ue(xe+.22,De)-Ue(xe-.22,De))/.44,Pe=(Ue(xe,De+.22)-Ue(xe,De-.22))/.44;pe.radiusY=t/Math.sqrt(1+we*we+Pe*Pe),pe.baseX+=we*pe.radiusY,pe.baseS+=Pe*pe.radiusY;let Le=Ue(xe+we*pe.radiusY,De+Pe*pe.radiusY);pe.axisY=rr(.55,X-we*O-Pe*H),pe.axisX=F-we*E-Pe*C,pe.ground=(Le-g.y+pe.radiusY+ue*A-P*F-t*X)/pe.axisY,pe.bump=ue<0?b.front:b.rear,pe.contact??={x:0,s:0,y:0,gap:0,load:0};let Ie=Be(g.v/14,0,1)*(.019*Ps(De*.438+xe*.63)+.012*Ps(De*.882-xe*1.27)),We=pe.ground+Ie;ue<0?ye+=We*.5:q+=We*.5,he+=We*pe.d*.25}let le=Be(1-g.air*9,0,1),_e=Be((ye-q)*.32,-.155,.155)*le+R*.00164*le,se=Be(he*.8+g.steer*Be(g.v*.003,0,.103),-.16,.16)*le,W=Be((ye+q)*.47-I*.00275,-.071,.105)*le;!w&&g.land>y+.06&&(a-=g.land*(5.25+7*b.ride),c+=Be(ye-q,-.3,.3)*g.land*3),y=g.land;let k=Math.max(1,Math.ceil(m*180)),ae=m/k;for(let pe=0;pe<k;pe++)a+=((W-o)*b.rate-a*b.damping)*ae,o+=a*ae,c+=((_e-l)*205-c*(14+b.damping*.42))*ae,l+=c*ae,f+=((se-u)*146-f*(10+b.damping*.39))*ae,u+=f*ae;let ge=-.3,Se=-.3;for(let pe of e){pe.bias=pe.d*.93*Ps(u)*zu(l)-pe.z*Ps(l);let P=pe.ground-pe.bias-pe.bump;pe.z<0?ge=rr(ge,P):Se=rr(Se,P)}let Te=rr(ge,Se);if(o<Te&&(o=Math.min(.33,Te),a<0)){let pe=Be((Se-ge)/.14,-1,1);c+=a*pe*.56/Math.abs(e[0].z),a*=.62*Math.abs(pe)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let pe of e){let{w:P,d:ue,z:xe,lower:De,upper:we,spring:Pe,sleeve:Le,blade:Ie}=pe,We=o+pe.bias,Qe=Be(pe.ground-We,-b.drop,pe.bump)-b.ride,z=Math.sqrt(rr(.18,.682**2+.068**2-(Qe-.068)**2)),D=ue*(z-.682)*pe.axisX/pe.axisY,ie=Be(pe.ground-We-D,-b.drop,pe.bump);w&&(pe.stroke=ie,pe.rate=0,pe.spin=0);let G=pe.stroke;for(let Y=0;Y<k;Y++)if(pe.rate+=((-b.drop-pe.stroke)*404-pe.rate*b.shock)*ae,pe.stroke+=ae*pe.rate,pe.stroke<=ie){pe.stroke=ie,pe.rate=Be((ie-G)/rr(.001,m),-3,0);break}let re=pe.stroke-b.ride,J=ue*(.931+Math.sqrt(rr(.18,.682**2+.068**2-(re-.068)**2))-.682),Ae=t+We+pe.stroke,Me=pe.contact;Me.x=pe.baseX+J*E+Ae*O,Me.s=pe.baseS+J*C+Ae*H,Me.y=Ue(Me.x,Me.s),Me.gap=rr(0,g.y+J*F+Ae*X-xe*A-pe.radiusY-Me.y);let Ee=(pe.stroke-G)/rr(.001,m),K=1+pe.stroke*2.6+Ee*.124;Me.load=Be(K,.03,2.15)*Be(1-Me.gap/.018,0,1),pe.spin=(pe.spin-ue*g.v*m/t)%(2*q0),P.position.set(J,Ae,xe),P.rotation.set(pe.spin,(ue<0?q0:0)+(xe<0?-g.steer*.37:0),ue*re*.196,"ZYX");let te=(Y,B,ee,U,$,j,Z,ce=!1)=>{n.set(ue*B,ee,U).applyMatrix4(i.matrix),r.set(J-ue*$,Ae+j,xe+Z),Ny(Y,n,r,s,ce)};te(De,.159,.462,xe,.09,-.054,0),te(we,.291,.646,xe,.128,.083,0),Ie&&te(Ie,.555,.497,.417,.119,-.066,.048);let me=xe<0?-1:1,L=xe<0?1.043:1.167;te(Pe,.596,L,xe+me*.136,.194,-.036,me*.114),te(Le,.596,L,xe+me*.136,.194,-.036,me*.114,!0)}}}function Ko(i,e=!1){let t=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ot,c=0;for(let u=0;u<i.length;++u){let f=i[u],d=0;if(t!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let p in f.attributes){if(!n.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+p+'" attribute exists among all geometries, or in none of them.'),null;s[p]===void 0&&(s[p]=[]),s[p].push(f.attributes[p]),d++}if(d!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let p in f.morphAttributes){if(!r.has(p))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[p]===void 0&&(o[p]=[]),o[p].push(f.morphAttributes[p])}if(e){let p;if(t)p=f.index.count;else if(f.attributes.position!==void 0)p=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,p,u),c+=p}}if(t){let u=0,f=[];for(let d=0;d<i.length;++d){let p=i[d].index;for(let x=0;x<p.count;++x)f.push(p.getX(x)+u);u+=i[d].attributes.position.count}l.setIndex(f)}for(let u in s){let f=J0(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let d=0;d<f;++d){let p=[];for(let y=0;y<o[u].length;++y)p.push(o[u][y][d]);let x=J0(p);if(!x)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(x)}}return l}function J0(i){let e,t,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(e===void 0&&(e=u.array.constructor),e!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(t===void 0&&(t=u.itemSize),t!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*t}let o=new e(s),a=new at(o,t,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/t;for(let d=0,p=u.count;d<p;d++)for(let x=0;x<t;x++){let y=u.getComponent(d,x);a.setComponent(d+f,x,y)}}else o.set(u.array,l);l+=u.count*t}return r!==void 0&&(a.gpuType=r),a}var ut=2106155,zt=1053979,ul=10266030,Jr=16774607,Kr=V,fl=new ht({vertexColors:!0,roughness:.58,metalness:.13}),Vu=new bt({vertexColors:!0});function Nt(){let i=[];function e(s,o,a,l,c,u=0,f=0,d=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(d),s.translate(a,l,c);let p=new qe(o),x=new Float32Array(s.attributes.position.count*3);for(let y=0;y<x.length;y+=3)p.toArray(x,y);s.setAttribute("color",new at(x,3)),i.push(s)}function t(s,o,a,l,c,u,f,...d){e(new Qt(c,u,f),s,o,a,l,...d)}function n(s,o,a,l,c=7,u=o){let f=new Kr(...l).sub(new Kr(...a));e(new Qi(u,o,f.length(),c),s,...a.map((d,p)=>(d+l[p])/2),new Yt().setFromUnitVectors(new Kr(0,1,0),f.normalize()))}function r(s=fl){let o=new tt(Ko(i),s);return o.castShadow=s===fl,o.receiveShadow=!0,i=[],o}return{put:e,box:t,bar:n,finish:r}}var Xh=new Map,qh=new Map,j0=["07","21","46","13","88"],sr=new ht({vertexColors:!0,metalness:.72,roughness:.243}),Q0=new ht({vertexColors:!0,side:wt,roughness:.208,metalness:.28}),$h=new ht({vertexColors:!0,roughness:.94});var pn=2369322,$e=4933961,jo=1184535,kt=12105391,{PI:xt,sin:Vt,cos:bn}=Math,$o={value:null};function By(i){if($o.value&&(!i||$o.value.image.width===4096))return;let e=721,t=()=>(e=e*16807%2147483647)/2147483647,n=Gu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=t()*s,c=t()*o,u=(t()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=t()*s,c=t()*o,u=(.62+t()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=t()*s,c=t()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=t()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+t()**3*84+4,c+t()*13-6),r.stroke()}});n.wrapS=n.wrapT=Ki,n.colorSpace=ki,$o.value?.dispose(),$o.value=n}function Qo(i,e){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}sr.onBeforeCompile=i=>Qo(i,".95");function dl(i,e){let t=i.clone();return t.customProgramCacheKey=()=>"raid-v4-"+e,t.onBeforeCompile=n=>{n.uniforms.raidWearMap=$o,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===Q0||i===sr||i===fl)&&Qo(n,(i===fl?".39":i===sr?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},t}var jh=dl(fl,.76),e1=dl(sr,.58),t1=dl(Q0,.69),Oy=dl(sr,.93),hl=dl(new ht({vertexColors:!0,side:wt,metalness:.83,roughness:.187}),.24),zy=hl.onBeforeCompile;hl.onBeforeCompile=i=>{zy(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Kh=new ht({vertexColors:!0,metalness:.21,roughness:.24});Kh.onBeforeCompile=i=>{Qo(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function Ds(i,e,t){let n=e.finish(t);return n.castShadow=t!==Vu,i.add(n),n}function gt(i,e,...t){let n=[];for(let s=2;s<t.length;s++)n.push(...t[0],...t[s-1],...t[s]);let r=new ot;r.setAttribute("position",new et(n,3)),r.computeVertexNormals(),i.put(r,e,0,0,0)}function Gu(i,e,t){let n=document.createElement("canvas");n.width=i,n.height=e,t(n.getContext("2d"),i,e);let r=new yn(n);return r.colorSpace=Et,r.anisotropy=4,r}function K0(i,e,t,n,r,s,o,a=0,l=0){let c=new tt(new Ot(s,o),new ht({map:e,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Qo(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(t,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function ky(i,e){let t="#"+e.toString(16).padStart(6,"0");return Gu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,d,p,x,y,g=y)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,d),n.lineTo(f+p,d-x),n.lineTo(f+p+g,d-x),n.lineTo(f+y,d),n.fill()};n.fillStyle=t,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(j0[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(as[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*xt),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*xt),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,d=a()*s;n.beginPath(),n.moveTo(f,d),n.lineTo(f+a()**4*133,d-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Yh,n1=$h.clone();n1.onBeforeCompile=i=>{Yh||(Yh=Gu(1024,1024,(e,t)=>{e.fillStyle="#000",e.fillRect(0,0,t,t),e.translate(512,512),e.fillStyle="#e5dbbf",e.textAlign="center",e.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){e.save(),e.rotate(-.064*(n.length-1));for(let r of n)e.fillText(r,0,-335),e.rotate(.128);e.restore(),e.rotate(xt)}for(let n=0;n<72;n++)e.fillStyle=n%6===0?"#75604e":"#362f29",e.fillRect(-4,-458,8,36),e.rotate(xt/36)})),i.uniforms.tireArtwork={value:Yh},i.uniforms.raidWearMap=$o,i.vertexShader=`varying vec3 vTire;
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
 `)};function Vy(i,e,t,n){let r=e?.252:.21,s=e?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(y,g)=>i.put(new Bi(g.map(([h,b])=>new ke(b,h)),o),y,0,0,0,0,0,-xt/2),f=(y,g,h,b,w=0,m=0,v=8)=>{let _=m*bn(w),A=m*Vt(w);i.bar(y,g,[h,_,A],[b,_,A],v)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let d=e?5:t?12:8,p=e?12302512:t?11118498:1579292,x=e?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:t?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let y=0;y<d;y++){let g=y*xt*2/d,h=bn(g),b=Vt(g),w=(m,v,_)=>[v,m*h-_*b,m*b+_*h];for(let m=1;m<x.length;m++){let[v,_,A]=x[m-1],[T,S,M]=x[m];if(gt(i,p,w(v,_,-A),w(T,S,-M),w(T,S,M),w(v,_,A)),!!n)for(let R of[-1,1]){let I=[w(v,_,A*R),w(T,S,M*R),w(T,S-.008,(M+.006)*R),w(v,_-.008,(A+.006)*R)],E=[I[3],I[2],w(T,S-.039,M*R),w(v,_-.039,A*R)];gt(i,e?a:t?13420997:l,...R>0?I:I.reverse()),gt(i,l,...R>0?E:E.reverse())}}n&&e&&gt(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(p,e?.067:.085,.064,t?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(t?a:c,.031,.14,.148,0,0,n?20:10),n){let y=e?5:6;for(let g=0;g<y;g++){let h=(g+.5)*2*xt/y;f(c,.012,.108,.128,h,.053,8),f(a,.008,.128,.139,h,.053,6)}for(let g=0;g<24;g++){let h=g*xt/12;f(c,.005,.061,.062,h,s*.785,6)}}if(!e)for(let y=0;y<(n?24:12);y++){let g=y*2*xt/(n?24:12);f(l,.008,.151,.156,g,.19,6),n&&f(a,.0055,.156,.161,g,.19,6)}}function Qh(i,e=!0,t=0,n=0){let r=t===2,s=t===1&&n===2,o=t?"race-"+t+"-"+s+"-"+e:i+(e?16777216:0);if(Xh.has(o))return Xh.get(o).clone();let a=new _t,l=Nt(),c=Nt(),u=Nt(),f=r?.244:.196,d=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new Bi(d.map(v=>new ke(...v)),e?48:24),2697001,0,0,0,0,0,-xt/2);let p=(v,_,A)=>{let T=[],S=v.length;for(let E of[0,1])for(let[C,F]of v){let O=E?.87:1.04;C=_+(C-_)*O,F=A+(F-A)*O;let H=.448-.86*Math.max(0,Math.abs(C)-.027)**2-5*Math.max(0,C-.109)**2-.041*(1-E);T.push(C,H*bn(F/.44),H*Vt(F/.44))}let M=new ot,R=[];for(let E=0;E<S;E++){let C=(E+1)%S;R.push(E,C,S+C,E,S+C,S+E),E>1&&R.push(S,S+E-1,S+E)}M.setAttribute("position",new et(T,3)),M.setIndex(R);let I=M.toNonIndexed();return I.computeVertexNormals(),I},x=p(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),y=p(t===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),g=p([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),h=r?e?32:23:t===1?e?28:20:e?30:21;for(let v=0;v<h;v++){let _=v*2*xt/h;for(let A of[-1,1]){let T=_+(A===1?0:xt/h),S=(M,R,I)=>{let E=new Yt().setFromEuler(new xn(I,A<0?xt:0,0));u.put(M.clone(),R,0,0,0,E)};S(x,v%4===1?5260859:4340791,T),S(y,4209462,T+.058*A),e&&!(v%2)&&S(g,3617325,T-.035*A),(e||!(v%3))&&u.box(3552047,.153*A,.362*bn(T),.362*Vt(T),.018,t===1?.092:.068,t===1?.046:.032,T)}}if(t)Vy(c,r,s,e);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),e&&(c.put(new Ct(.161,.009,6,36),1578777,.122,0,0,0,xt/2),c.put(new Ct(.183,.013,6,36),3486258,.138,0,0,0,xt/2),c.put(new Ct(.202,.006,6,44),kt,.152,0,0,0,xt/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(jo,.094,[.096,0,0],[.125,0,0],16),c.bar(kt,.048,[.125,0,0],[.162,0,0],12);for(let v=0;v<10;v++){let _=v*xt/5;if(c.box(4472376,.124,.13*bn(_),.13*Vt(_),.043,.134,.033,_),!!e){c.box(10062969,.147,.12*bn(_),.12*Vt(_),.007,.111,.009,_),c.bar(jo,.01,[.097,.121*bn(_+.29),.121*Vt(_+.29)],[.102,.121*bn(_+.29),.121*Vt(_+.29)],7);for(let A of[0,.5]){let T=_+A*xt/5;c.bar(14931911,.007,[.151,.196*bn(T),.196*Vt(T)],[.164,.196*bn(T),.196*Vt(T)],5)}}}if(c.put(new Ct(.191,.02,e?6:4,e?36:20),i,.14,0,0,0,xt/2),e){l.put(new Ct(.26,.006,4,36),6641740,.149,0,0,0,xt/2),l.put(new Ct(.32,.005,4,36),5984840,.155,0,0,0,xt/2);for(let v=0;v<6;v++){let _=v*xt/3;c.bar(14538185,.011,[.126,.071*bn(_),.071*Vt(_)],[.151,.071*bn(_),.071*Vt(_)],6)}}}let b=Ds(a,l,n1),w=u.finish($h),m=b.geometry;return b.geometry=Ko([m,w.geometry]),m.dispose(),w.geometry.dispose(),Ds(a,c,sr),Xh.set(o,a),a.clone()}function $0(i,e,t,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[x,y,g,h,b,w]of u){let m=(M,R)=>[M*r,R,x],v=l?(x-.574)/1.153:-x-.753,_=(M,R)=>m(h+(y-h)*M,b+(g-b)*M+R),A=.27+.32*v,T=.11-.083*v,S=[m(h,b),_(A-T,.023),_(A,.028),_(A+.036,.033),_(.721,.033),m(y-.044,g+.008),m(y-.016,g-.006),m(y+.002,g-.033),m(y+.006,w+.036),m(y+.003,w),m(y-.036,w-.012),m(h-.015,w-.014)];if(f){let M=[s,ut,o===2?$e:16378313,s,s,s,s,pn,zt,ut,zt,ut];for(let R=0;R<S.length;R++){let I=(R+1)%S.length;gt(i,M[R],f[R],S[R],S[I],f[I])}e.bar($e,.011,f[9],S[9],6),e.bar(o===2?kt:16444624,.005,f[7],S[7],5),(l||v<.87)&&e.bar($e,.007,f[4],S[4],6)}else gt(i,pn,...S);if(e.bar(kt,.01,m(y-.006,w+.032),m(y+.012,w+.032),6),v>.16&&v<.94){let[M,R,I]=S[4];e.bar(jo,.016,[M,R-.004,I],[M,R+.003,I],9),e.bar(kt,.009,[M,R+.002,I],[M,R+.009,I],6)}f=S}if(gt(i,s,...f),!l){gt(i,zt,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let d=1.754;gt(i,ut,[r*.462,1.209,d],[r*.77,1.253,d],[r*.961,1.231,d],[r*.922,1.092,d],[r*.682,1.029,d],[r*.46,1.107,d]),t.box(zt,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let p=(x,y,g,h,b=.014,w=16720138)=>n.bar(w,b,[x*r,y,d+.01],[g*r,h,d+.01],7);if(p(.542,1.169,.898,1.202,.019),p(.898,1.202,.881,1.129,.018),a)p(.881,1.128,.716,1.077);else for(let x=0;x<4;x++)p(.65+.054*x,1.106+.005*x,.69+.054*x,1.11+.005*x,.011);for(let x=0;x<9;x++)n.box(16756096,r*(.566+.038*x),1.171+.00355*x,d+.03,.028,.009,.006,0,0,r*.096);p(.929,1.203,.912,1.149,.009,16747560),e.bar($e,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),e.bar($e,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function i1(i){if(qh.has(i))return qh.get(i).clone();let e=new _t,t=Nt(),n=Nt(),r=Nt(),s=Nt(),o=i===2?15857147:as[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,d=a?.774:.752,p=ky(i,o);t.box(zt,0,.56,-.127,1.13,.25,2.64),t.box($e,0,.424,-.12,.94,.04,2.74),t.box(pn,0,.823,.14,1.39,.446,1.53),t.box(ut,0,.965,-.713,1.32,.22,.39),t.box(jo,0,.837,.985,.891,.498,.83),t.bar($e,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar($e,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar($e,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box($e,0,.579,1.447,.53,.367,.43),t.box(jo,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let m of[-1,1]){let v=m*d,_=m*c;$0(r,n,t,s,m,o,i,a,!1),i!==2&&$0(r,n,t,s,m,o,i,a,!0),gt(r,9998985,[0,.391,-1.327],[m*.46,.409,-1.344],[m*.367,.619,-1.879],[0,.618,-1.901]),n.bar(kt,.014,[m*.371,.618,-1.882],[0,.618,-1.908],8);for(let E=0;E<3;E++){let C=m*(.056+.112*E);n.bar($e,.014,[C,.597,-1.85],[C,.59,-1.871],6),n.bar(ul,.01,[C,.59,-1.87],[C,.582,-1.879],6),t.bar(zt,.02,[C,.568,-1.785],[C,.506,-1.642],7)}for(let E=0;E<7;E++)n.box(7829881,m*(.021+E*.045),.798,-1.794,.008,.226,.008);gt(r,$e,[0,.384,1.351],[m*.384,.414,1.26],[m*.273,.521,1.796],[0,.508,1.808]),gt(r,pn,[0,.508,1.808],[m*.273,.521,1.796],[m*.406,.641,1.776],[0,.692,1.796]),gt(r,8682608,[0,.478,1.811],[m*.243,.497,1.81],[m*.34,.588,1.828],[0,.591,1.836]);for(let E=0;E<3;E++){let C=m*(.047+E*.081);n.bar(zt,.024,[C,.541,1.811],[C,.548,1.832],8),n.bar(14538690,.012,[C,.541,1.832],[C,.545,1.838],6)}n.bar($e,.033,[m*.396,.61,1.843],[m*.58,.785,1.716],10),n.bar($e,.033,[m*.578,.782,1.72],[m*.578,.877,1.407],10),t.box(jo,m*.217,.601,1.85,.089,.097,.072),n.bar(kt,.019,[m*.157,.604,1.895],[m*.281,.604,1.895],8),t.put(new Ct(.054,.013,6,16),i===2?15832074:14233612,m*.219,.551,1.892,.111);for(let E=0;E<3;E++)t.box(zt,.111*m,.677+.021*E,1.809,.195,.012,.023);n.bar($e,.034,[.799*m,.502,-.714],[.799*m,.502,.718],8);for(let E of[-.737,.737])n.bar($e,.031,[.802*m,.503,E],[.613*m,.527,E*1.103],8);t.bar(ut,.045,[v*.77,.52,-.882],[v,.53,.869]),t.bar(3618362,.036,[v,.537,-.96],[v,.538,.83]),t.bar(ut,.035,[v,1.09,-.957],[_,l,u]),t.bar(ut,.033,[_,l,u],[_,l,f]),t.bar(ut,.035,[_,l,f],[v,.78,.76]),t.bar(ut,.032,[_,l,f],[v*.84,1.11,1.415]),t.bar(ut,.026,[_,l,f],[-_,1.017,.582]),t.bar(ut,.021,[v,1.017,-.76],[v,1.15,.602]),t.bar(ut,.024,[v*.82,1.196,.66],[v*.68,1.13,1.542]),gt(r,o,[v,.583,-.711],[v,.58,.572],[v,1.204,.735],[v,1.051,-.843]),gt(r,2763564,[v,.58,-.72],[v,.58,.592],[v*.71,.43,.73],[v*.71,.43,-.53]),gt(r,ut,[v,1.06,-.83],[v,1.211,.742],[v*.82,1.113,.642],[v*.82,1.025,-.794]),gt(r,pn,[v,.59,.56],[v,1.206,.742],[v*.79,1.049,1.47]),K0(e,p,v+m*.004,.876,-.029,1.129,.469,m*xt/2);for(let E=0;E<4;E++)n.bar(ul,.012,[v,.623,E*.335-.58],[v+m*.018,.623,E*.335-.58],6);let A=(E,C)=>{let F=c+(d-c)*C,O=u+(f-u)*E;return[F*m,l-.006-(l-1.071-E*.123)*C,O+(E*.732+(1-E)*-.915-O)*C]};for(let E=1;E<8;E++)t.bar(2500136,.01,A(E/8,0),A(E/8,1),5);for(let E=1;E<5;E++)t.bar(2434087,.011,A(0,E/5),A(1,E/5),5);t.bar(ut,.025,[v,1.204,.713],[v*.896,l-.018,f]),t.bar(ut,.032,[v,1.07,-.92],[v,1.084,-.756]),t.bar(ut,.023,[v*.862,.869,1.152],[v,1.193,.591]),gt(r,pn,[v,.673,.561],[m*.795,1.22,.691],[m*.886,1.18,.928],[m*.807,.94,.861]);for(let E=0;E<4;E++)n.bar($e,.015,[m*(.776+E*.006),.919+E*.065,.638],[m*(.812+E*.021),.983+E*.065,.841],5);let T=a?.882:1.002;gt(r,o,[0,1.113,-.894],[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[0,T,-1.79]),gt(r,o,[v*.85,1.152,-.898],[v*.91,T+.036,-1.72],[.594*m,T+.055,-1.709],[.595*m,1.17,-.911]),gt(r,ut,[0,1.124,-.903],[m*.235,1.143,-.9],[m*.163,T+.033,-1.71],[0,T+.022,-1.8]),gt(r,ut,[v*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[v*.91,T-.121,-1.741]),t.bar(ut,.023,[0,1.103,-.909],[v,1.132,-.9]),gt(r,pn,[v*.845,1.152,-.898],[m,1.135,-1.084],[v,.599,-.691],[v,1.05,-.84]),gt(r,pn,[v*.92,T+.036,-1.72],[m*.36,T,-1.795],[m*.31,.658,-1.789],[m*.685,.867,-1.747]);let S=(E,C)=>[E*m,T+C,-1.855+.095*E];gt(r,zt,S(.368,-.046),S(.81,.069),S(.761,-.038),S(.484,-.154)),n.bar($e,.015,S(.368,-.046),S(.81,.069),7),t.box(zt,.591*m,T-.043,-1.729,.39,.124,.113,0,.109*m,.27*m),n.bar($e,.018,[.396*m,T-.139,-1.825],[.793*m,T-.037,-1.786],9);for(let E=0;E<3;E++){let C=.555+E*.084;t.bar(6314326,.03,[m*C,T-.073+E*.022,-1.764],[m*C,T-.073+E*.022,-1.803+.009*E],10),s.bar(16774874,.019,[m*C,T-.072+E*.022,-1.803+.009*E],[m*C,T-.072+E*.022,-1.812+.009*E],9)}let M=Math.atan((1.113-T)/.896),R=(E,C,F)=>[m*E,1.112-(1.113-T)*C+F,-.896-.894*C];t.bar($e,.014,R(.572,.03,.042),R(.591,.936,.037),7);for(let E of[.13,.802])n.bar(kt,.028,R(.498,E,.027),R(.498,E,.037),12),t.bar(zt,.017,R(.498,E,.036),R(.498,E,.042),10);t.box(ut,...R(.372,.456,.025),.184,.029,.319,-M);for(let E=0;E<5;E++)n.box($e,...R(.372,.323+.066*E,.048),.16,.012,.041,-M-.358);if(s.bar(Jr,.011,S(.41,-.05),S(.758,.04),7),s.bar(Jr,.009,S(.759,.04),S(.724,-.027),7),s.bar(Jr,.009,S(.424,-.056),S(.489,-.124),7),gt(r,ut,R(.537,.1,.057),R(.554,.83,.055),R(.272,.96,.045)),gt(r,Jr,R(.497,.742,.057),R(.527,.794,.058),R(.281,.96,.047)),t.bar($e,.037,[m*.529,.636,-1.816],[m*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?Jr:$e,.043,[m*.62,.59,-1.79],[m*.44,.93,-1.95],9),n.bar(i===2?Jr:$e,.043,[m*.44,.93,-1.95],[0,.93,-1.95],9),t.put(new Ct(.054,.014,6,13),15216141,m*.271,.59,-1.91,-.12)),i===1)for(let E=0;E<5;E++){let C=.425+.077*E;n.bar($e,.014,[m*C,T-.186+.027*E,-1.846],[m*(C+.05),T+.012+.026*E,-1.838],5)}i===3&&(gt(r,16775391,[m*.04,1.138,-.903],[m*.17,1.153,-.9],[m*.129,T+.049,-1.71],[m*.033,T+.034,-1.791]),n.bar(kt,.04,[v*1.11,.571,-.705],[v*1.11,.55,.753],8)),t.bar(zt,.021,[0,1.148,-.913],[d*m,1.148,-.913]),n.bar($e,.012,[m*.54,1.15,-.938],[m*.33,1.224,-.887]),t.bar(zt,.013,[m*.063,1.172,-.915],[m*.64,1.273,-.845],6),t.bar(ut,.017,[v,1.22,-.638],[v*1.22,1.29,-.71]),t.box(zt,v*1.226,1.292,-.71,.161,.106,.09,0,-m*.214),n.box(ul,v*1.226,1.292,-.661,.125,.08,.01,0,-m*.214),t.box(1448734,.361*m,1.12,.287,.46,.739,.163,-.15),t.box(o,.361*m,1.32,.384,.272,.456,.025,-.15),t.box(ut,.365*m,1.131,.047,.42,.423,.311),t.put(new ln(.166,16,12),m>0?$e:pn,.345*m,1.407,.031),t.put(new ln(.168,16,3,0,xt*2,.89,.184),o,.345*m,1.407,.031),n.put(new ln(.169,16,3,0,xt*2,1.87,.087),kt,.345*m,1.407,.031),t.box(pn,.345*m,1.329,-.088,.179,.067,.114,.14),n.put(new ln(.17,16,5,-.16,xt+.32,1.12,.67),2699835,.345*m,1.407,.031,0,xt,0);for(let E of[-1,1])t.bar(E===1?o:pn,.048,[m*.347+E*.16,1.274,.017],[m*.347+E*.137,1.141,-.382]);let I=new li([new Kr(m*.321,.773,1.633),new Kr(m*.539,.811,1.691),new Kr(m*.62,1.16,1.412),new Kr(m*.568,1.321,1.104)]);t.put(new Xr(I,14,.017,5,!1),2632493,0,0,0);for(let E=0;E<3;E++){let C=I.getPoint(E*.27+.24),F=I.getTangent(E*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,C.clone().sub(F).toArray(),C.clone().add(F).toArray(),6)}t.bar(921876,.019,[v,1.046,-.826],[v,1.202,.737],8);for(let E of[-.64,.59]){n.box($e,v+m*.008,.813,E,.032,.171,.073);for(let C of[.762,.867])n.bar(kt,.011,[v,C,E],[v+.029*m,C,E],6)}n.bar(9276035,.061,[v,1.121,.568],[v+.016*m,1.121,.568],14),t.bar(1645596,.043,[v+.016*m,1.121,.568],[v+.022*m,1.121,.568],12),n.box(8750212,v+.026*m,1.121,.568,.018,.013,.058);for(let E=0;E<6;E++){let C=E*.052;n.bar(E%2?11707281:7362629,.083,[m*(.336+C*.1),.87+C*.155,1.445+C],[m*(.338+C*.1),.873+C*.155,1.464+C],12)}for(let E=0;E<4;E++){let C=E*xt/2+.785;n.bar(15720647,.007,[m*.375+.078*bn(C),.931+.077*Vt(C),1.856],[m*.377+.078*bn(C),.934+.077*Vt(C),1.883],5)}n.bar($e,.061,[m*.414,.497,.417],[m*.62,.497,.417],10),n.bar(kt,.024,[m*.616,.497,.417],[m*.65,.497,.417],6);for(let E of[-1,1]){let C=E*(a?1.37:1.327),F=C+E*.136,O=E<0?1.043:1.167;t.bar(ut,.053,[m*.424,.666,C],[m*.538,O,F],8),n.bar($e,.036,[m*.53,O,F],[m*.675,O,F],9),n.bar(kt,.022,[m*.676,O,F],[m*.703,O,F],6);for(let H of[-1,1])n.bar($e,.041,[m*.177,.462,C+.173*H],[m*.378,.685,C+.174*H],7)}n.bar(12956826,.046,[m*.563,.907,1.146],[m*.555,1.403,1.083],10);for(let E of[.965,1.35])t.box(ut,.558*m,E,1.114,.122,.04,.13);t.bar(2697516,.03,[m*.53,.636,1.592],[m*.48,1.192,1.799]),t.bar(2697516,.03,[m*.421,1.162,1.807],[m*.413,1.36,1.04]),t.bar(ut,.026,[m*.45,1.156,1.397],[m*.48,1.155,1.79]),n.bar($e,.03,[m*.223,.587,1.708],[m*.46,1.18,1.831]),n.bar(10718064,.079,[m*.327,.855,1.358],[m*.377,.934,1.862],14),n.bar(ul,.084,[m*.372,.929,1.826],[m*.377,.935,1.874],14),n.put(new Ct(.078,.01,7,22),13351330,.377*m,.936,1.877,-.143,.077*m),t.bar(197638,.07,[m*.376,.935,1.871],[m*.378,.937,1.88],22)}let x=Nt();gt(x,7574687,[-d,1.135,-.928],[d,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let y=x.finish(new ht({vertexColors:!0,side:wt,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));y.material.forceSinglePass=!0,y.material.onBeforeCompile=m=>{Qo(m,"3.8"),m.fragmentShader=m.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},e.add(y),t.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),t.bar(zt,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),t.put(new Ct(.156,.017,7,24),$e,-.356,1.184,-.39,-.395),t.bar($e,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),t.box(pn,0,1.203,-.715,1.323,.127,.163,-.247);for(let m of[-1,1])t.bar(11352092,.026,[m*.327,1.338,.349],[m*.327,1.105,.577]),t.box(o,m*.259,.668,-1.877,.103,.037,.062),t.box(ut,m*.259,.661,-1.902,.047,.022,.031);t.box(zt,0,.796,-1.724,.756,.304,.126);for(let m=0;m<5;m++)n.box($e,0,.695+.052*m,-1.795,.671,.016,.022);t.bar(ut,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),t.bar(ut,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),t.bar(ut,.035,[-c,l,u],[c,l,u]),t.bar(ut,.032,[-c,l,f],[c,l,f]),t.bar(ut,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),t.bar(ut,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let m of[-1,1]){n.put(new Ct(.179,.012,5,22),8880765,m*.245,1.365,.812);for(let v=0;v<8;v++){let _=v*xt/4;t.box($e,m*.245+.105*bn(_),1.365+.105*Vt(_),.801,.131,.052,.023,0,0,_+.29)}n.bar(2960946,.05,[m*.245,1.365,.81],[m*.245,1.365,.837],9)}t.box(pn,0,1.362,.659,1.012,.556,.192,.104);for(let m=-8;m<=8;m++)n.box($e,m*.057,1.356,.77,.01,.478,.018,.104);for(let m=-4;m<=4;m++)t.box(zt,0,1.36+.051*m,.784+.005*m,.956,.018,.014);t.box(ut,0,l-.115,.701,1.285,.102,.061);for(let m of[-1,1])t.bar(ut,.026,[c*m,l,f],[.593*m,l-.106,.701]),n.bar($e,.016,[c*m,l,f],[.591*m,l-.233,.692]);t.box(pn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let m=-8;m<=8;m++)n.box($e,.065*m,l-.043,.715,.049,.014,.026);if(i===2&&t.box(ut,0,l-.209,.711,1.129,.128,.036),a)for(let m of[-1,1])s.box(16719893,.489*m,l-.11,.737,.214,.065,.021),s.box(16759393,.283*m,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let m=-9;m<=9;m++)s.box(16747888,m*.059,l-.121,.752,.042,.017,.009)}let g=Qh(o),h=a?.521:.239,b=a?1.51:1.659;g.rotation.set(h,0,xt/2),g.position.set(0,1.363,b),e.add(g);for(let m of[-1,1]){let v=i===0?14907172:i===2?15247927:o,_=(S,M,R)=>[S*m,1.363+M*bn(h)-R*Vt(h),b+M*Vt(h)+R*bn(h)],A=[m*.188,1.197,b-.464];for(let S of[_(.185,.118,-.422),_(.185,.168,-.352),_(.185,.168,.351),_(.185,.089,.414),_(.185,-.106,.415),[.185*m,.956,1.806]]){let[M,R,I]=A,[E,C,F]=S;n.box(v,M,(R+C)*.5,(I+F)*.5,.053,.012,Math.hypot(C-R,F-I)+.005,Math.atan2(R-C,F-I)),t.box(2631204,M+m*.013,(R+C)*.5,(I+F)*.5,.006,.014,Math.hypot(C-R,F-I)+.005,Math.atan2(R-C,F-I)),A=S}let T=_(.183,.183,.221);n.box($e,...T,.077,.028,.097,h);for(let S of[.179,.255])n.box(kt,..._(.183,.208,S),.087,.015,.019,h);n.box(14140075,..._(.183,.215,.217),.036,.015,.057,h),n.bar($e,.026,[.277*m,1.151,b-.217],[.277*m,1.171,b+.221],8),n.bar($e,.022,[.277*m,1.171,b+.221],[m*.144,.942,1.791],8)}let w=Gu(512,214,(m,v,_)=>{m.fillStyle="#191c1c",m.fillRect(0,0,v,_),m.fillStyle="#f7f1dc",m.font="italic 1000 195px sans-serif",m.textAlign="center",m.fillText("T"+j0[i],v/2,178,459);let A=m.createLinearGradient(0,37,0,_);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),m.fillStyle=A,m.fillRect(0,0,v,_),m.fillStyle="#dfab6c80";let T=191;for(let S=0;S<1985;S++)T=T*16807%2147483647,m.fillRect(T%v,_-(T%186)**2/187,1+S%4,2);for(let S of[17,v-17])for(let M of[17,_-17])m.fillStyle="#b8b1a7",m.beginPath(),m.arc(S,M,8,0,2*xt),m.fill()});t.box(ut,0,.853,1.787,.495,.223,.085),K0(e,w,0,.857,1.834,.472,.197),t.box(zt,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),t.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let m of[-1,1]){let v=[m*(c+.016),l+.049,u-.074],_=[m*(c+.016),l+.049,f+.074],A=[m*(c+.045),l+.011,u-.068],T=[m*(c+.045),l+.011,f+.068];gt(r,o,v,_,T,A),n.bar($e,.01,A,T,7);for(let S=0;S<4;S++){let M=u+S*(f-u)/3;n.bar(kt,.01,[m*(c-.014),l+.049,M],[m*(c-.014),l+.055,M],6)}}for(let m of[-1,1])t.box(pn,m*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),t.box(16181710,m*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),gt(r,ut,[m*.41,l+.053,.453],[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[m*.385,l+.054,-.341]),gt(r,$e,[m*.29,l+.154,.518],[m*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),t.box(zt,m*.49,l-.141,.71,.262,.153,.044);t.box(zt,0,l+.064,.161,.58,.083,.744),t.box(zt,0,l+.084,.557,.536,.098,.078);for(let m=0;m<4;m++)n.box($e,0,l+.061+m*.023,.598,.506,.011,.023,.412);t.box(ut,0,l+.104,-.285,.492,.07,.157);for(let m of[-1,1]){n.bar($e,.043,[m*.122,l+.124,.038],[m*.122,l+.124,-.637],10);for(let v of[-.573,-.479,-.39])n.bar(kt,.048,[m*.122,l+.124,v],[m*.122,l+.124,v+.031],8);t.bar(zt,.033,[m*.122,l+.124,-.635],[m*.122,l+.124,-.641],8)}t.box(zt,0,l-.042,u-.114,1.083,.123,.127),n.bar($e,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let m=0;m<6;m++){let v=(m-2.5)*.176;n.box($e,v,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,v,l-.042,u-.188,.14,.071,.012);for(let _=-1;_<=1;_++)s.box(i===0?16770197:Jr,v+_*.044,l-.042,u-.198,.033,.048,.011)}if(t.bar(zt,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let _=0;_<4;_++){let A=(_-1.5)*.268;t.bar(zt,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(Jr,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let m=Nt(),v=15199730;for(let _ of[-1,1]){gt(m,v,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.965,1.22,1.667],[_*.752,1.34,1.601],[_*.481,1.315,1.63]),gt(m,12306386,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.811,1.38,.796],[_*.693,1.43,1.01],[_*.752,1.34,1.601]),gt(m,v,[_*.965,1.22,1.667],[_*.988,1.258,1.095],[_*.823,1.147,.826],[_*.9,1.081,1.533],[_*.882,1.075,1.718]),gt(m,kt,[_*.477,1.165,1.761],[_*.882,1.075,1.718],[_*.763,1.022,1.65],[_*.524,1.047,1.691]),t.box(zt,_*.699,1.216,1.748,.353,.115,.053,0,0,-_*.103),s.box(12000013,_*.699,1.216,1.778,.32,.062,.025,0,0,-_*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,_*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-_*.103)}for(let A of[1.078,1.337,1.587])n.bar($e,.012,[_*.937,1.196,A],[_*.991,1.196,A],6);m.bar(v,.035,[_*.476,1.16,1.787],[_*.33,.641,1.798],10),m.bar(v,.037,[_*.332,.628,1.811],[_*.493,.717,1.794],10),m.bar(v,.033,[_*.49,.714,1.793],[_*.78,1.112,1.717],10),m.bar(v,.028,[_*.684,l-.083,.71],[_*.541,1.297,1.561],10),m.bar(v,.034,[_*.692,l+.024,u],[_*.66,l+.036,f+.11],10),t.box(16757248,_*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])m.bar(v,.021,[_*.809,.561,A*.698],[_*.798,1.071,A*.718],8)}m.bar(v,.054,[-.364,.63,1.832],[.364,.63,1.832],14),m.bar(v,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),m.box(v,0,l+.018,.649,1.379,.061,.161),Ds(e,m,hl)}if(i===4){for(let m of[-1,1])n.bar($e,.026,[m*.554,1.212,1.131],[m*.643,1.899,1.533],8),n.bar($e,.021,[m*.552,1.302,1.582],[m*.643,1.887,1.533],7),t.box(pn,m*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,m*.974,1.944,1.571,.031,.029,.298,-.176);t.box(pn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return Ds(e,t,jh),Ds(e,n,e1),Ds(e,r,i===2?hl:t1),Ds(e,s,Vu),qh.set(i,e),e.clone()}var Zh=new Map;function Gy(i,e){let t=i+(e?16777216:0);if(Zh.has(t))return Zh.get(t);let n=Nt(),r=Nt(),s=Nt(),o=Nt(),a=Nt(),l=[],c=e?144:72,u=9;for(let x=0;x<=c;x++){let y=x/c,g=y+.036*Vt(y*xt)-.012*Vt(2*xt*y),h=y*u*2*xt;l.push(new Kr(.069*bn(h),.117+.737*g,.069*Vt(h)))}let f=new qe(i).multiplyScalar(1.47);n.put(new Xr(new li(l),c,.0165,e?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let x of[.075,.846])n.bar(2631722,.088,[0,x,0],[0,x+.047,0],10),n.bar(16768170,.089,[0,x+.015,0],[0,x+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let x of[.059,.274,.321])a.bar(3882049,.055,[0,x,0],[0,x+.019,0],10);a.bar(kt,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let d=(x,y,g,h)=>a.bar(h,g,[.12,x,0],[.12,x+y,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),d(.038,.293,.038,f),d(.072,.036,.041,pn),d(.131,.124,.0395,15984335),d(.173,.019,.041,kt),d(.292,.034,.042,pn),d(.331,.014,.031,kt),d(.345,.021,.015,i),a.bar(kt,.014,[0,.033,0],[.12,.033,0],8);for(let x of[-1,1])r.bar(8618627,.036,[0,0,x*.184],[0,1,0],7),r.bar(kt,.039,[0,0,x*.184],[0,.135,x*.159],7),s.bar(10197134,.027,[0,0,x*.156],[0,1,0],7),s.bar(f,.034,[0,.72,x*.044],[0,.91,x*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let x=0;x<5;x++)r.bar(2630954,.069,[0,.515+x*.061,0],[0,.569+x*.061,0],8,.045);r.bar(kt,.021,[0,.934,-.108],[0,.934,.108],8),r.bar($e,.042,[0,.84,-.128],[0,.84,.128],8);for(let x of[-1,1])r.bar(kt,.026,[0,.84,.115*x],[0,.975,.012*x],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(kt,.019,[-.063,.023,0],[.063,.023,0],8),s.bar($e,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let x of[-1,1])o.box(f,.036*x,.59,0,.004,.46,.036);for(let x of[-1,1])o.box(8815225,0,.502,.052*x,.093,.876,.014);for(let x of[.045,.944])o.bar($e,.064,[-.056,x,0],[.056,x,0],8);let p=[r.finish(sr),s.finish(sr),n.finish(Kh),a.finish(Kh),o.finish(e1)];for(let x of p)x.castShadow=!0;return Zh.set(t,p),p}function Hy(i,e){let[t,n,r]=e===2?[.133,.805,2.105]:e===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new Qi(.282,.282,2.52,16).rotateX(xt/2).translate(c*t,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new at(f,1)),u}),o=Ko(s);for(let c of s)c.dispose();let a=new Mt({transparent:!0,side:Ni,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new tt(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function Wy(){let e=new Float32Array(57),t=new Float32Array(19),n=new ot;n.setAttribute("position",new at(e,3).setUsage(Ut)),n.setAttribute("phase",new at(t,1).setUsage(Ut));let r=new Mt({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new _r(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Be((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let d=t[f]=(o*1.12+f/19)%1,p=.39+Vt(12.39*f)*(.021+d*.35);e[f*3]=p+Vt(o*3)*d*.25,e[f*3+1]=1.08+d*(1.67+.48*Vt(f*35.81)),e[f*3+2]=1.85+d*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var ed=new ht({vertexColors:!0,metalness:.4,roughness:.136,side:wt});ed.onBeforeCompile=i=>Qo(i,".65");var Xy=[i1,H0,W0,X0],Jh=new Map;function qy(i,e){if(!i)return i1(e);let t=i*5+e;if(!Jh.has(t)){let n=Xy[i](e,{kit:Nt,metal:sr,paint:jh,lacquer:t1,nickel:hl,rubber:$h,bulb:Vu,glass:ed,tire:Qh});Jh.set(t,n)}return Jh.get(t).clone()}function r1(i,e=!1,t=null,n=0,r=!1){let s=Xs.includes(t)?t:Xs[Tl[n][i]];By(e);let o=new _t,a=qy(n,i),l=[],c=[],u=.448,f=i===2?15857147:as[i].color,d=n===3?Wh(i):i===1||i===3?1.37:1.327;o.add(a);let p=R0(a,n,i,Nt,ed,Vu);for(let S of[-1,1]){for(let C of[-d,d]){let F=Qh(f,e,n,i),O=Gy(s,e),[H,X,ye,q,he]=O.slice(0,C<0?4:5).map(le=>le.clone());q.scale.x=S,F.position.set(S*.93,u,C),F.rotation.y=S<0?xt:0,F.name=(C<0?"front":"rear")+(S<0?"-left":"-right"),ye.name=F.name+"-spring",l.push({w:F,d:S,z:C,lower:H,upper:X,spring:ye,sleeve:q,blade:he}),o.add(F,H,X,ye,q),he&&o.add(he)}let M=Nt();M.box(6579558,0,0,0,.082,.137,1.199),M.box(11247245,.046*S,-.066,0,.048,.033,1.187);for(let C of[-1,1])for(let F of[.16,.35,.547])M.bar(kt,.012,[.053*S,.048,C*F],[.071*S,.048,C*F],6);for(let C=-1;C<=1;C++)M.box($e,.035*S,0,C*.508,.054,.139,.086);M.box(n?s:f,.051*S,0,0,.027,.037,.85);let R=M.finish(Oy),I=Nt();R.castShadow=!0;for(let C of[-1,1])I.bar(ul,.027,[0,0,.38*C],[S,0,.38*C]);let E=I.finish(sr);R.position.set(S*.791,.633,0),E.position.set(S*.544,.635,0),E.scale.x=.25,c.push({head:R,shaft:E,d:S}),a.add(R,E)}let x=r?{update(){},dispose(){}}:z0(o,a,n,Nt,jh,i),y=Hy(e,n);n===3&&i===2&&(y.position.y=.714*(.927-1)),a.add(y),y.visible=!1;let g=Wy();o.add(g.points);let h=i===1||i===3?1.697:i===2?1.894:1.783,b=Nt();for(let S of[-1,1])b.bar(16777215,.014,[S*.719,.629,1.59],[S*.719,1.202,1.55]),b.bar(16777215,.018,[S*.738,1.245,.709],[S*.671,h-.038,.605]),b.box(16777215,.859*S,.62,0,.011,.025,1.002);b.box(16777215,0,h-.028,.728,1.305,.033,.016);let w=b.finish(new bt({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:Bn}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let m=Z0(a,l,u),v=0,_=!1,A=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:S,shaft:M}of c)S.geometry.dispose(),M.geometry.dispose();x.dispose();for(let S of[y,g.points,w])S.geometry.dispose(),S.material.dispose();o.clear()},update(S,M,R){o.position.set(S.x,S.y,-S.s),o.rotation.set(S.pitch,-S.yaw,S.roll,"YXZ"),v+=M,S.shield>1&&!S.out&&(_=!0),(!S.shield||S.out)&&(_=!1),S.ram>T+.01&&(A=S.fury?.72:1.8),T=S.ram,w.visible=!!(_||S.fury||S.hit>.28)&&!S.out,w.visible&&(w.material.color.setHex(S.hit>.28?16751927:S.fury&&(!_||Vt(v*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*Vt(v*9.5)),p(S.hp,v,S.v),g.update(S,M),m(S,M);for(let{head:I,shaft:E,d:C}of c){let F=S.dir===C&&S.ram>A-.46?2.6*Vt((A-S.ram)*6.82):0;I.position.x=C*(.791+F),E.scale.x=.251+F}if(y.visible=!!S.boost&&!S.out,y.visible){let I=y.material.uniforms;I.time.value=v,I.thrust.value=.86+.26*Be(S.v/78,0,1)+(S.nitro>0?.12:0)}x.update(S,M,R)}}}var{sin:$r,cos:Ls,PI:td,max:qS,min:Yy}=Math,Hu=2*td;function Zy(i){let e=Nt(),t=2499110,n=16747275,r=9865850;e.put(new ln(.249,16,12),t,0,0,0);for(let a of[-1,1]){e.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),e.bar(t,.103,[0,.223*a,0],[0,.26*a,0],10),e.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),e.put(new Ct(.198,.023,6,16),n,0,a*.155,0,td/2);for(let l=0;l<10;l++){let c=l*Hu/10;e.box(l%2?n:13127692,.235*$r(c),.069*a,.235*Ls(c),.126,.113,.039,0,c,0)}}e.put(new Ct(.248,.012,6,16),16771968,0,0,0,td/2);let s=new ht({vertexColors:!0,roughness:.36,metalness:.32}),o=new vn(e.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Ut),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function Jy(i){let e=new Qn().copy(new Ot(2,2)),t=2600,n=d=>{let p=new rn(new Float32Array(t*4),4);return p.setUsage(Ut),e.setAttribute(d,p),p},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new Mt({transparent:!0,depthWrite:!1,side:wt,vertexShader:`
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
   }`}),l=new tt(e,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(d,p,x,y,g,h,b,w,m){c>=t||w<.01||(r.setXYZW(c,d,p,x,b),s.setXYZW(c,y,g,h,w),o.setXYZW(c++,m.r,m.g,m.b,1))}function f(){if(l.visible=c>0,e.instanceCount=c,c)for(let d of[r,s,o])d.clearUpdateRanges(),d.addUpdateRange(0,c*4),d.needsUpdate=!0;c=0}return{segment:u,flush:f}}function s1(i){let e=Zy(i),t=new Pt,{segment:n,flush:r}=Jy(i),s=new qe(16738568),o=new qe(16760103),a=new qe(8659455),l=new qe(11953663);function c(x,y){let g=x.tx-x.ox,h=x.ty-x.oy,b=x.ts-x.os,w=x.ox+y*g,m=x.oy+y*h+20*y*(1-y),v=-x.os-y*b;t.position.set(w,m,v),t.rotation.set(13*y,7*y+x.i,9*y),t.updateMatrix(),e.setMatrixAt(e.count++,t.matrix);let _=w,A=m,T=v;for(let M=1;M<=15;M++){let R=y-M*.009;if(R<0)break;let I=x.ox+R*g,E=x.oy+R*h+20*R*(1-R),C=-x.os-R*b;if(n(_,A,T,I,E,C,.25-.009*M,1-M/16,M<5?o:s),M%2===0){let F=R*54+x.i;n(I,E,C,I+$r(F)*.2,E+.22*Ls(F),C+.27,.048,1-M/16,o)}_=I,A=E,T=C}let S=1.24+2*(1-y);for(let M=0;M<=36;M++){let R=Hu*(M/36+y*.19),I=x.tx+S*$r(R),E=-x.ts+S*Ls(R),C=Ue(I,-E)+.13;M%9>0&&n(_,A,T,I,C,E,.12,.66+.24*$r(y*35),s),_=I,A=C,T=E}}function u(x,y){let g=25*(1-(1-y)**2),h=1-y*y,b,w,m;for(let v=0;v<=88;v++){let _=Hu*v/88,A=x.ox+g*$r(_),T=-x.os+g*Ls(_),S=Ue(A,-T)+.43+.21*Ls(23*_+y*39)+.12*$r(33*_-y*27);v&&(n(b,w,m,A,S,T,.44,h,a),n(b,w+.18,m,A,S+.18,T,1.79,h*.21,l)),b=A,w=S,m=T}}function f(x,y,g){let h=Math.floor(y*21)+x.i*107;for(let b=0;b<3;b++){let w,m,v;for(let _=0;_<=10;_++){let A=h*19+_*9+b*8,T=1.37+.21*Ls(A*5.54),S=_/10*2.74+b*Hu/3+h,M=x.x+$r(S)*T,R=-x.s+Ls(S)*T*1.46,I=x.y+1.27+.69*$r(A*4.31);_&&n(w,m,v,M,I,R,.116,g,b===2?l:a),w=M,m=I,v=R}}}function d(){e.visible=!1,e.count=0,r()}function p(x,y,g){e.count=0;for(let h of x.list){if(h.jam>0&&!h.out&&!h.reboot&&f(h,x.t,Yy(1,h.jam*4)),!h.used)continue;let b=x.t-h.useT;b>=0&&b<.8&&(h.used===1&&e.count<10&&c(h,Be(b/.8,0,1)),h.used===2&&b<.6&&u(h,b/.6))}e.visible=e.count>0,e.visible&&(e.instanceMatrix.needsUpdate=!0),r()}return d(),{update:p,reset:d}}var{sin:pl,cos:nd,max:o1,min:Ky,exp:$y}=Math;function jy(i){let e=[],t=[];function n(s,o,a,l,c){e.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)t.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+o1(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*pl(c),.55*nd(c)-.36+l,a+(o===12?pl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*pl(a*.92);e.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)t.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new ot;return r.setAttribute("position",new et(e,3)),r.setAttribute("color",new et(t,3)),r.computeVertexNormals(),r}function a1(i){let e=new ht({vertexColors:!0,side:wt,metalness:.65,roughness:.38}),t=[1,2,10,14].map((d,p)=>{let x=new vn(jy(p),e,d*6);x.instanceMatrix.setUsage(Ut),x.frustumCulled=!1,x.visible=!1,x.castShadow=p<2,i.add(x);let y=Array.from({length:x.count},()=>({life:0,axis:new V,quat:new Yt,color:new qe}));return{mesh:x,pool:y,count:d,kind:p}}),n=new Yt,r=new V(0,1,0),s=new V,o=new V,a=new Pt,l=0;function c(){l=0;for(let{mesh:d,pool:p}of t){d.visible=!1,d.count=0;for(let x of p)x.life=0}}function u(d,p,x,y,g,h,b){let w=b|0,m=0,v=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,_=l++%6,A=v()*6.28;for(let{kind:T,count:S,pool:M}of t)for(let R=0;R<S;R++){let I=M[_*S+R],E=T<2,C=A+m++*2.4+v()*.35,F=(E?7+4*v():6+17*v())*g;I.x=d+nd(C)*.82*g,I.z=x+pl(C)*.82*g,I.y=p+v()*.57,I.dx=F*nd(C),I.dz=F*pl(C)-y*(E?.58:.2+.57*v()),I.dy=(E?7.5+v()*5:1.6+v()*17)*g,I.span=g*(T===0?1:T===1?.79+.38*v():T===2?.24+.28*v():.072+.17*v()),I.drag=E?.49:.87+v()*.68,I.spin=E?6+v()*6:10+24*v(),I.quat.setFromAxisAngle(r,C),I.axis.set(v()-.5,v()*.72-.36,v()-.5).normalize(),I.age=0,I.life=(E?5:3)+v()*1.2,I.rest=!1,I.color.setHex(T===0?6511958:m%3===0?h:[3552313,6445651,10065554,2498332][R%4])}}function f(d){for(let{kind:p,mesh:x,pool:y}of t){let g=0;for(let h of y){if(!h.life||(h.age+=d)>=h.life)continue;if(!h.rest&&d>0){let w=$y(-h.drag*d),m=(1-w)/h.drag;h.x+=h.dx*m,h.z+=h.dz*m,h.y+=h.dy*m-4.905*d*d,h.dx*=w,h.dz*=w,h.dy=h.dy*w-9.81*d,h.quat.premultiply(n.setFromAxisAngle(h.axis,h.spin*d));let v=Ue(h.x,-h.z);if(h.y<v+.61*h.span){s.set(Ue(h.x-.5,-h.z)-Ue(h.x+.5,-h.z),1,Ue(h.x,-h.z+.5)-Ue(h.x,-h.z-.5)).normalize(),o.copy(r).applyQuaternion(h.quat);let _=s.dot(o),A=p===1?.205:p===0?.049:.069,T=v+h.span*(A+.38*Math.sqrt(o1(0,1-_*_)));if(h.y<=T){h.y=T;let S=h.dx*s.x+h.dy*s.y+h.dz*s.z;S<0&&(h.dx=(h.dx-1.39*S*s.x)*.56,h.dz=(h.dz-1.39*S*s.z)*.56,h.dy=(h.dy-1.39*S*s.y)*.65,h.spin*=-.52,S>-1.55&&(_<0&&o.negate(),h.quat.premultiply(n.setFromUnitVectors(o,s)),h.y=v+h.span*A,h.rest=!0))}}}let b=h.span*Ky(1,3*(h.life-h.age));a.position.set(h.x,h.y,h.z),a.scale.setScalar(b),a.quaternion.copy(h.quat),a.updateMatrix(),x.setMatrixAt(g,a.matrix),x.setColorAt(g++,h.color)}x.count=g,x.visible=g>0,g&&(x.instanceMatrix.needsUpdate=x.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Ar,cos:Er,exp:id,min:jr,max:ml,PI:rd}=Math;function Qy(){let e=new Float32Array(262144),t=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,d=u|0,p=f|0,x=(d+1)%o,y=(p+1)%o;u-=d,f-=p,u=u*u*(3-2*u),f=f*f*(3-2*f),e[c]+=a*((1-f)*((1-u)*l[o*p+d]+u*l[o*p+x])+f*((1-u)*l[o*y+d]+u*l[o*y+x]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;t[4*o]=jr(255,e[o]*255),t[4*o+1]=jr(255,ml(0,128+1190*(e[l+(a+512-1)%512]-e[l+(a+1)%512]))),t[4*o+2]=jr(255,ml(0,128+1190*(e[o-512&c]-e[o+512&c]))),t[4*o+3]=jr(255,ml(0,128+430*(e[o-512*6&c]-e[o+512*6&c])))}let s=new An(t,512,512);return s.wrapS=s.wrapT=Tn,s.generateMipmaps=!0,s.magFilter=qt,s.minFilter=Cn,s.needsUpdate=!0,s}function e_(i){let t=new Qn().copy(new Ot(2,2)),n=new rn(new Float32Array(640*4),4).setUsage(Ut),r=new rn(new Float32Array(640*4),4).setUsage(Ut);t.setAttribute("place",n),t.setAttribute("state",r);let s=new Mt({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new tt(t,s),position:n,data:r,capacity:640}}function t_(){let e=new Qn().copy(new Ot(1,1)),t=new rn(new Float32Array(1500*4),4).setUsage(Ut),n=new rn(new Float32Array(1500*4),4).setUsage(Ut);e.setAttribute("start",t),e.setAttribute("velocity",n);let r={value:0},s=new Mt({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:Bn,vertexShader:`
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
   }`});return{mesh:new tt(e,s),capacity:1500,start:t,velocity:n,clock:r}}function l1(i){let e=Qy(),t=e_(e),n=t_(),r=t.mesh,s=n.mesh,o=a1(i),a=new vn(new Ot(1,1).rotateX(-rd/2),new Mt({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:e}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let S of l)S.frustumCulled=!1,i.add(S);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=S=>Array.from({length:S},()=>({life:0})),u=c(t.capacity),f=c(16),d=[],p=new qe,x=new mt,y=0,g=0,h=0,b=0,w=0,m=!1,v=0;function _(){o.reset(),y=g=h=b=w=v=0,m=!1;for(let S of[u,f])for(let M of S)M.life=0;for(let S of l)S.visible=!1}_();function A(S,M,R,I=0,E="wreck",C=1,F=6645609){let O=-R,H=E==="wreck",X=H||E==="drum",ye=E==="sand",q=E==="crash",he=H?1:X?.66:q?.51:.21,le=C*93211+S*91+R*357|0,ne=()=>((le=Math.imul(le,1664525)+1013904223|0)>>>0)/4294967296,_e=jr(72,ml(0,I));function se(W,k,ae,ge,Se,Te,pe,P,ue,xe=0,De=0){let we=u[ue===4?480+w++%160:g++%480];we.x=W,we.y=k,we.z=ae,we.dx=ge,we.dy=Se,we.dz=Te,we.r=pe,we.life=P,we.jet=De,we.heat=ue,we.t=y+xe,we.seed=ne()}if(E==="smoke"){for(let W=0;W<16;W++){let k=W*2.4,ae=W<5?.32:1.53,ge=W<8?0:(W-7)*.155;se(S+Er(k)*ae,M+ne()*1.52,O+Ar(k)*ae,Er(k)*5.3,.26+ne()*.44,Ar(k)*4,2.25+ne()*.83,4-ge,4,ge)}return}if(X){let W=Ue(S,R),k=f[b++%f.length];k.x=S,k.y=W+.047,k.z=O,k.t=y,k.life=10,k.size=he*13,k.dx=Ue(S+.5,R)-Ue(S-.5,R),k.dz=Ue(S,R-.5)-Ue(S,R+.5),o.burst(S,M,O,_e,he,F,C);for(let ae=0;ae<17;ae++){let ge=ae*2*rd/17,Se=he*(18+ne()*13);se(S,W+.3,O,Er(ge)*Se,ne()*1.69,Ar(ge)*Se,1.62+ne()*1.59,1.24+ne()*.74,-1)}for(let ae=0;ae<19;ae++){let ge=ae*2.4,Se=ae>6,Te=he*(Se?.68:.28),pe=2.2+ne()*5,P=(Se?6:2)+ne()*4;se(S+Er(ge)*Te,M+ne()*.37,O+Ar(ge)*Te,Er(ge)*P*he,pe,Ar(ge)*P*he-_e*.26,he*(1.83+1.36*ne()),3.2+ne()*1.84,(Se?.99:1.51)+ne()*.54-.084*pe,ne()*.131)}for(let ae=0;ae<(H?9:5);ae++){let ge=ae*2.4,Se=he*(13+ne()*16),Te=7+ne()*15;for(let pe=0;pe<9;pe++){let P=.5+pe*.069,ue=Se*P;se(S,M,O,Er(ge)*ue,Te*P,Ar(ge)*ue-_e*.32,he*(1.12-.085*pe+ne()*.19),.81+ne()*.96,.18+ne()*.63,.018+ne()*.016,1)}}for(let ae=0;ae<13;ae++){let ge=ae*2.4;se(S+Er(ge)*he,W+.27,O+Ar(ge)*he,Er(ge)*3,1.97+ne()*2,Ar(ge)*3-1,he*(.87+.77*ne()),2.2,.88+.49*ne(),.125*ae)}se(S,M,O,0,1,-_e*.28,8.9*he,.36,3)}else{for(let W=0;W<(q?4:2);W++)se(S,M,O,(ne()-.5)*6,1+ne()*2,(ne()-.5)*6-_e*.28,he*(1.9+ne()),.38+ne()*.34,ye?-.1:q?.43:.19);ye||se(S,M,O,0,0,-_e*.54,q?1.6:.77,.104,3)}for(let W=0;W<(X?176:q?40:ye?0:10);W++){let k=ne()*2*rd,ae=(X?9:3)+ne()*(X?29:13),ge=h++%n.capacity;n.start.setXYZW(ge,S,M,O,y);let Se=X&&W%4===0;n.velocity.setXYZW(ge,Er(k)*ae*(Se?.31:1),(ne()-.13)*(Se?10:X?24:10),(Ar(k)*ae-_e*.44)*(Se?.31:1),Se?1.5+ne()*1.4:(X?.37:.14)+ne()*(X?.93:.27)),m=!0,v=ml(v,y+(X?2.91:.42))}}function T(S,M){y+=S,n.clock.value=y;let R=M.position;d.length=0;for(let E of u){let C=y-E.t;if(!E.life||C<0||C>=E.life)continue;let F=(1-id(-3.6*C))*.278;E.px=E.x+E.dx*F+C*C*(E.heat===4?.047:.42),E.pz=E.z+E.dz*F,E.py=E.y+E.dy*(E.heat<0||E.jet?F:C*.71+.29*F),E.jet&&(E.py+=.51*C-.24*C*C),E.distance=(R.x-E.px)**2+(R.y-E.py)**2+(R.z-E.pz)**2,d.push(E)}d.sort((E,C)=>C.distance-E.distance);let I=0;for(let E of d){let C=y-E.t,F=C/E.life,O=E.heat===3,H=E.r*(O?.82+F:.21+.66*(1-id(-12*C))+.54*F),X=O?(1-F)**2:E.heat===4?.86*(1-F**6):.96*(1-F*F)*(E.heat<0?.79:1),ye=E.heat>=3||E.heat<0?E.heat:E.heat*(1-jr(1,C*(E.jet?1.71:.827)))**1.15;t.position.setXYZW(I,E.px,E.py,E.pz,H),t.data.setXYZW(I++,ye,C,E.seed,X)}r.geometry.instanceCount=I,r.visible=I>0,I&&(t.position.needsUpdate=t.data.needsUpdate=!0),m&&(s.geometry.instanceCount=jr(n.capacity,h),n.velocity.needsUpdate=n.start.needsUpdate=!0,m=!1),s.visible=y<v,I=0,o.update(S);for(let E of f){let C=y-E.t;if(!E.life||C>=E.life)continue;let F=E.size;x.set(F,0,0,E.x,F*E.dx,1,F*E.dz,E.y,0,0,F,E.z,0,0,0,1),a.setMatrixAt(I,x),a.setColorAt(I++,p.setRGB(id(-C*3.4),jr(1,E.life-C),0))}a.count=I,a.visible=I>0,I&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:_,burst:A,update:T}}var zn=V,xl=1/120,ea=2567477,Ti=1053206,ta=1841945,Wu=12039341,Us=5264481,or=16737552,sd=16772038,n_=332580,f1=[];function ld(i,e,t,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(t,n,r);let o=new qe(e),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new at(a,3)),f1.push(s)}function sn(i,e,t,n,r,s,o){ld(new ln(1,12,8).scale(r,s,o),i,e,t,n)}function ar(i,e,t,n,r,s,o,a=0){ld(new Qt(r,s,o).rotateZ(a),i,e,t,n)}function mn(i,e,t,n,r,s=1,o=1){ld(new Qi(t,n,r,12).scale(s,1,o),i,0,e,0)}function na(){return Ko(f1.splice(0))}function i_(){mn(ea,.05,.221,.162,.48,1,.755),sn(ea,0,.211,0,.223,.139,.158),sn(Ti,0,-.185,0,.192,.146,.139),mn(ta,-.11,.187,.194,.088,1,.78),mn(Us,.276,.186,.219,.083,1,.75),mn(Ti,.343,.116,.154,.105,1,.94),ar(ta,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)ar(Us,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])sn(or,.202*o,.256,.006,.114,.101,.127),sn(Ti,.208*o,.231,.012,.114,.085,.128),ar(or,o*.105,.1,-.147,.056,.41,.031,-o*.257),ar(or,o*.102,.117,.151,.053,.396,.036,-o*.275),ar(Wu,o*.106,.067,-.17,.072,.055,.014),ar(Wu,o*.145,.26,.168,.044,.038,.011),ar(Ti,o*.169,-.131,0,.065,.12,.158);ar(Wu,0,-.107,-.145,.083,.075,.025);let i=na();sn(sd,0,.005,0,.156,.173,.17),sn(Ti,0,-.112,0,.131,.056,.148),sn(or,0,-.081,-.046,.156,.07,.167),sn(n_,0,.012,-.066,.164,.088,.147),sn(4093333,0,.048,-.109,.138,.018,.101),sn(Ti,0,.064,-.056,.171,.028,.163),ar(Ti,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])sn(Ti,o*.151,.008,-.035,.025,.044,.041),sn(Wu,o*.164,.008,-.035,.018,.025,.023),sn(or,o*.069,.011,.071,.043,.16,.094);let e=na();mn(ea,0,.093,.074,.304),mn(or,.082,.099,.096,.095),mn(sd,.02,.089,.087,.021),sn(ta,0,-.15,0,.087,.086,.085);let t=na();mn(ea,0,.081,.058,.294),mn(Us,.038,.086,.076,.149),mn(or,-.063,.076,.073,.038),mn(Ti,-.105,.069,.071,.05),sn(Ti,0,-.196,0,.071,.096,.067),sn(or,0,-.178,.036,.063,.066,.036),sn(Ti,0,-.197,-.053,.05,.049,.039);let n=na();mn(ea,0,.119,.092,.43,1,1.055),mn(Us,.038,.12,.109,.143),mn(or,-.063,.108,.105,.031),sn(ta,0,-.206,0,.1,.108,.106),sn(Us,0,-.203,-.067,.096,.107,.065);let r=na();mn(ea,0,.093,.065,.42),mn(ta,-.061,.096,.071,.302),mn(sd,.081,.101,.099,.029),mn(or,.042,.099,.098,.035);for(let o of[-.02,-.092])mn(Us,o,.092,.088,.023);sn(ta,0,-.215,-.053,.087,.082,.155),ar(Ti,0,-.265,-.053,.157,.046,.284),sn(Us,0,-.211,-.152,.082,.054,.069);let s=na();return[i,e,t,n,r,s,t,n,r,s]}var Rr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],h1=[];function fi(i,e,t,n=t){h1.push([i,e,t,n])}for(let i=0;i<4;i++)for(let e=i+1;e<4;e++)fi(i,e,new zn(...Rr[i]).distanceTo(new zn(...Rr[e])));for(let i=0;i<2;i++){fi(i,4,.312,.325),fi(i+2,4,.681,.725);let e=2*i-1,t=5+i*4,n=(r,s,o,a,l)=>{let c=new zn(s,o,a).setLength(l).add(new zn(...Rr[r]));fi(r,Rr.length,l),Rr.push(c.toArray())};n(i,e*.89,i?.41:-.25,-.27,.309),n(t,e*.56,.73,-.55,.285),n(i+2,e*.41,-.69,-.84,.437),n(t+2,e*.18,-.94,.39,.421),fi(i,t+1,.235,.586),fi(i+2,t+3,.33,.849),fi(1-i,t,.398,.751),fi(i,t+2,.537,.918),fi(3-i,t+2,.36,.687),fi(4,t+1,.219,2),fi(4,t,.218,2)}fi(7,11,.211,1.19);fi(8,12,.196,1.91);var r_=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Xu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],In=new zn,ia=new zn,ra=new zn;function s_(i){let{p:e,old:t}=i;for(let n=0;n<e.length;n++){let r=e[n];In.subVectors(r,t[n]).multiplyScalar(n>=5?.9969:.9979),t[n].copy(r),r.add(In),r.y-=18.8*xl*xl}for(let n=0;n<6;n++){for(let[r,s,o,a]of h1){let l=e[r],c=e[s],u=In.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Be(u,o,a)/u-1)/(Xu[r]+Xu[s]);l.addScaledVector(In,f*Xu[r]),c.addScaledVector(In,-f*Xu[s])}if(n%2!==0)for(let r=0;r<e.length;r++){let s=e[r],o=s.x,a=-s.z,l=Ue(o,a),c=l+r_[r]-s.y;if(c<=0)continue;ra.set(l-Ue(o+.08,a),.08,l-Ue(o,a-.08)).normalize(),In.subVectors(s,t[r]);let u=Math.min(0,In.dot(ra));s.addScaledVector(ra,Math.min(c,.24)*ra.y),In.addScaledVector(ra,-u).multiplyScalar(Math.max(0,.986+u*6.1)),t[r].copy(s).sub(In).addScaledVector(ra,u*.24)}}}var gl=new zn,Cr=new zn,qu=new zn,od=new zn,ad=new zn,c1=new mt;function u1(i){let{p:e,group:t}=i,n=t.children;od.lerpVectors(e[0],e[1],.5),ad.lerpVectors(e[2],e[3],.5),gl.subVectors(e[1],e[0]).normalize(),Cr.subVectors(od,ad).normalize(),qu.crossVectors(gl,Cr).normalize(),gl.crossVectors(Cr,qu).normalize(),n[0].position.lerpVectors(od,ad,.542),n[0].quaternion.setFromRotationMatrix(c1.makeBasis(gl,Cr,qu)),n[1].position.copy(e[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){Cr.subVectors(e[o],e[a]).normalize(),ia.crossVectors(Cr,qu),ia.lengthSq()<.01&&ia.crossVectors(Cr,gl),ia.normalize(),In.crossVectors(ia,Cr),n[s].quaternion.setFromRotationMatrix(c1.makeBasis(ia,Cr,In)),n[s].position.lerpVectors(e[o],e[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function d1(i){let e,t=[];function n(){e??=i_();let a=new _t;a.name="Rally driver";let l=new ht({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of e){let u=new tt(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:Rr.map(()=>new zn),old:Rr.map(()=>new zn)}}function r(){for(let a of t)a.group.visible=!1}function s(a,l,c,u,f,d,p){let x=t.find(b=>!b.group.visible);x||(t.length<10?(x=n(),t.push(x)):x=t.reduce((b,w)=>b.age>w.age?b:w)),x.age=x.acc=0,x.group.visible=!0,x.material.opacity=1,x.material.color.setHex(p??16777215).lerp(new qe(16777215),.81);let y=d&1?1:-1,g=new zn((d&4?-1:1)*(5.8+d%11*.127),y*2.9,-y*4.71),h=new zn(y*9.4+Be(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<Rr.length;b++){let w=x.p[b].fromArray(Rr[b]);In.crossVectors(g,w).add(h),(b===6||b===10)&&(In.y+=3,In.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(In.y-=1.33,In.z+=b===8?-2:2),w.x+=a+y*.426,w.y+=l+1.65,w.z-=c,x.old[b].copy(w).addScaledVector(In,-xl)}u1(x)}function o(a){if(!(a<=0)){for(let l of t)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Be((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=xl;)s_(l),l.acc-=xl;u1(l)}}}return{launch:s,update:o,reset:r}}function p1(i){let e=l1(i),t=d1(i),n=s1(i),r=new _s(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new Yt,u=new V;function f(){o=[],a=0,l=0,r.intensity=0,e.reset(),t.reset(),n.reset()}function d(h,b,w,m,v){let _=v/(1+.05*m);_>r.intensity&&(r.position.set(h,b,-w),r.intensity=_),l=Math.max(l,Math.min(1,_/310)/(1+m*.06))}function p(h,b,w,m){for(s=h,r.intensity*=Math.exp(-m*6),l*=Math.exp(-m*6.5);a<h.spent.length;a++){let v=Ln[h.spent[a]],_=Math.hypot(v.x-b.x,v.s-b.s);if(_>112)continue;let A=Ue(v.x,v.s)+.74;e.burst(v.x,A,v.s,0,"drum",v.id+207,14498067),d(v.x,A+1.1,v.s,_,224)}for(let v of h.list){let _=o[v.i]??={round:0,wreck:0,hit:0},A=w[v.i],T=Math.hypot(v.x-b.x,v.s-b.s),S=Ed[h.series||0][v.model].color;if(v.det&&(_.det||0)<v.det&&Math.hypot(v.tx-b.x,v.ts-b.s)<115&&(e.burst(v.tx,v.ty,v.ts,0,"wreck",v.i*3041+v.det,15307558),d(v.tx,v.ty+1.56,v.ts,Math.hypot(v.tx-b.x,v.ts-b.s),346)),_.det=v.det,v.exploded>(_.exploded||0)){let M=Math.hypot(v.ex-b.x,v.es-b.s);M<120&&(e.burst(v.ex,v.ey,v.es,0,"wreck",v.i*137+v.exploded,16742935),d(v.ex,v.ey+1.4,v.es,M,330))}if(_.exploded=v.exploded,v.fogT>=0&&v.fogT!==_.fog&&T<110&&h.t-v.fogT<4&&e.burst(v.fx,Ue(v.fx,v.fs)+.75,v.fs,0,"smoke",v.i*471+v.use,3421751),_.fog=v.fogT,_.round<v.round&&T<100&&fr(v.model)==="rocket")d(v.rx,v.ry,v.rs,T,39);else if(_.round<v.round&&T<100){let M=v.target>=0?h.list[v.target]:null;if(M){let R=M.x+Math.sin(v.round*14)*.56,I=M.s-1.82;e.burst(R,M.y+1.07+.23*Math.sin(v.round*2),I,M.v,"hit",v.round,S)}else if(v.target===-1){let R=v.x+v.dx,I=v.s+v.beam,E=Ue(R,I);v.y+1.91+v.dy<E+.25&&e.burst(R,E+.08,I,0,"sand",v.round,S)}T<18&&d(v.x+(v.round%2?1:-1)*.86,v.y+1.73,v.s+2.3,T,7)}if(_.wreck<v.wreck&&T<160&&(v.reboot||v.out)){let M=113*v.i+244*v.wreck+Math.round(v.s*3);A.update(v,0,h.t);let R=M&1?1:-1;_.toss={x:v.x,y:v.y,s:v.s,age:0,v:v.launchV*Math.cos(v.yaw),vx:v.launchX,sign:R,base:A.group.quaternion.clone()},e.burst(v.x,v.y+1,v.s,v.launchV,"wreck",M,S),t.launch(v.x,v.y,v.s,v.launchV,v.launchX,M,S),d(v.x,v.y+1.85,v.s,T,462)}else v.hit>_.hit+.22&&T<80&&!v.out&&!v.reboot&&v.event!==3&&e.burst(v.x,v.y+.7,v.s+1.17,v.v,"crash",v.i+Math.floor(h.t*16),S);_.hit=v.hit,_.wreck=v.wreck,_.round=v.round,!v.out&&!v.reboot&&(_.toss=null)}}function x(h,b,w){let m=o[h.i].toss;if(!m||m.age>=3.5)return!1;let v=m.age=Math.min(3.5,m.age+w),_=(1-Math.exp(-v*1.78))*.39,A=m.x+_*(m.vx-9*m.sign),T=m.s+_*m.v,S=Ue(A,T),M=v<1.16?7.6*v*(1.16-v):v<1.66?5.7*(v-1.16)*(1.66-v):0,R=Math.PI*Math.min(1,v/.99)+.32*Math.sin((v-.99)*12)*Math.exp(-3*Math.abs(v-.99)),I=S+Math.max(0,m.y-S)*(1-Be(v*2,0,1))+M+.92+.27*Math.abs(Math.sin(R));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(v/1.45,1)*Math.PI),-m.sign*_*2,m.sign*R,"YXZ")),b.group.quaternion.copy(m.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(A,I,-T).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(A,S+.06,-T),b.shade.material.opacity=.63/(1+M),v>=1.16&&!m.contact&&(m.contact=!0,e.burst(A,S+.42,T,0,"crash",h.i,7957847)),m.cx=A,m.cy=I,m.cs=T,!0}function y(h,b,w){let m=o[h.i]?.toss;if(!m)return!1;let v=m.age,_=Be(v*1.6,0,1),A=m.cx+m.sign*(6.5+_*8.5),T=m.cs-12.8+_*17+Math.min(v,1.9)*2.6;return b.position.set(A,Math.max(Ue(A,T)+1.4,m.cy+3.4),-T),w.set(m.cx+m.sign*Math.min(v*5,3.5),m.cy+.94,-m.cs-1.4),!0}function g(h,b){n.update(s,h,b),e.update(h,b),t.update(h)}return{reset:f,step:p,tumble:x,follow:y,update:g,get shake(){return l}}}function o_(i){let e=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])e.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);e.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let t=new Bi(e.map(s=>new ke(...s)),32),n=new Mt({uniforms:i,vertexShader:`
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
   }`}),r=new vn(t,n,48);return r.castShadow=!0,r}function a_(i){let e=new Qn().copy(new Ot(1,1)),t=1392;e.setAttribute("source",new rn(new Float32Array(t*4),4)),e.setAttribute("kind",new rn(new Float32Array(t),1));let n=new Mt({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new tt(e,n);return r.renderOrder=3,r}function l_(){let i=2156,e=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,t=256,n=Float32Array.from({length:t*t},e),r=new Uint8Array(t*t*4);function s(a,l,c){a*=c/t,l*=c/t;let u=a|0,f=l|0,d=u+1&c-1,p=f+1&c-1,x=a-u,y=l-f;return x*=x*(3-2*x),y*=y*(3-2*y),(n[f*t+u]*(1-x)+n[f*t+d]*x)*(1-y)+(n[p*t+u]*(1-x)+n[p*t+d]*x)*y}for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=(a*t+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*e(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new An(r,t,t);return o.wrapS=o.wrapT=Tn,o.generateMipmaps=!0,o.magFilter=qt,o.minFilter=Cn,o.needsUpdate=!0,o}function c_(i){let e=new Mt({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new vn(new Ot(4,4).rotateX(-Math.PI/2),e,48)}function m1(i){let e={clock:{value:0},noiseMap:{value:l_()}},t=o_(e),n=a_(e),r=c_(e);for(let l of[t,n,r])l.frustumCulled=!1,i.add(l);let s=[];function o(l,c,u){for(let f=0;f<u;f++){let d=l+(f===2?-.82:f===1?.91:0),p=At(d)+c*(jt(d)+.5+(f===1?.37:f===2?.72:0)),x=Ue(p,d),y=3.85*Math.sin(p*17.3+d*.8),g=new mt().makeRotationY(y).setPosition(p,x,-d),h=Ue(p+.5,d)-Ue(p-.5,d),b=Ue(p,d-.5)-Ue(p,d+.5),w=new mt().set(1,0,0,p,h,1,b,x+.055,0,0,1,-d,0,0,0,1);s.push({x:p,y:x,s:d,seed:y,drum:g,spill:w})}}for(let l of[6,28,43,57.5,102,125,173])o(l,-1,l===6||l===102?3:2);for(let l of[14.25,32,42,80,124,185])o(l,1,l===14.25?3:2);for(let l=298;l<Sn;l+=Math.round(145+55*Math.sin(l*8)))Math.abs(l-Math.round(l/1e3)*1e3)>25&&o(l,l%2?1:-1,l%3===1?3:2);for(let l=1e3;l<=Sn;l+=1e3)for(let c of[-1,1])o(l-4,c,2);s.sort((l,c)=>l.s-c.s);let a=-1/0;return(l,c,u)=>{if(u>0&&(e.clock.value+=u),Math.abs(c.s-a)<8)return;a=c.s;let f=0,d=0,{source:p,kind:x}=n.geometry.attributes;for(let y of s){let{x:g,y:h,s:b,seed:w,drum:m,spill:v}=y;if(!(b<c.s-46)){if(b>c.s+168)break;t.setMatrixAt(f,m),r.setMatrixAt(f,v),f++;for(let _=-12;_<=16;_++)p.setXYZW(d,g,h+.99,-b,w),x.setX(d++,_)}}t.count=r.count=f,t.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=d,p.needsUpdate=x.needsUpdate=!0}}var{sin:Pr,cos:Qr,PI:Ei,abs:u_,max:h4,min:g1}=Math,Ai={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},f_={4:Ai.nitro,5:Ai.repair,6:Ai.shield,7:Ai.fury,11:Ai.bomb,12:Ai.emp,13:Ai.smoke},kn=1712163,h_=2301983,d_=3222569,Ir=9407875,Fs=4999235,vl=8799273,Yu=16759316;function Zu(i,e=256,t=e){let n=document.createElement("canvas");n.width=e,n.height=t,i(n.getContext("2d"),e,t);let r=new yn(n);return r.colorSpace=Et,r.anisotropy=4,r}function p_(){let i=Zu((e,t)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;e.fillStyle="#f4f1e8",e.fillRect(0,0,t,t);for(let s=0;s<1300;s++){let o=r()*t,a=r()*t;e.fillStyle=s%2?"#52332063":"#ffefc48c",e.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(e.fillStyle="#5a311825",e.beginPath(),e.arc(o,a,2+r()*15,0,Ei*2),e.fill())}});return i.wrapS=i.wrapT=Tn,new ht({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function m_(i,e){let t=Nt(),{box:n,bar:r,put:s}=t;function o(f,d,p,x){n(kn,f,d,p,x,.22,.046);for(let y=0;y<5;y++)n(Yu,f+x*(y-2)*.188,d,p+.027,x*.091,.236,.013,0,0,-.48)}function a(f,d,p,x,y,g,h=0,b=0){s(new Ct(x,y,6,24),g,f,d,p,h,b)}if(i==="tires"){for(let f=0;f<3;f++){let d=f===2?.07:f===0?-.52:.53,p=f===2?.83:.23,x=f===2?.04:-.11,y=f===2?.57:Ei*.5;a(d,p,x,.374,.156,h_,y);for(let g=0;g<20;g++){let h=2*Ei*g/20,b=Qr(h)*.52,w=Pr(h)*.52,m=new Yt().setFromEuler(new xn(y,0,h));s(new Qt(.057,.111,.225),d_,d+b,p+w*Qr(y),x+w*Pr(y),m)}a(d,p-.102*Pr(y),x+.102*Qr(y),.295,.019,Fs,y)}o(0,.29,.473,1.86);for(let f of[-1,1])n(vl,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let d=f===0?-.48:.46,p=f===0?-.17:.09,x=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[d,0,p],[d,x,p],24);for(let y of[.04,x*.31,x*.68,x-.02])a(d,y,p,.42,.023,Fs,Ei*.5);r(16768925,.422,[d,x*.38,p],[d,x*.61,p],24),r(kn,.083,[d+.21,x,p],[d+.21,x+.036,p],10),n(kn,d,.49*x,p+.428,.212,.212,.02,0,0,Ei*.25),n(Yu,d,.49*x,p+.442,.162,.162,.015,0,0,Ei*.25),n(kn,d,.51*x,p+.455,.042,.11,.012),n(kn,d,.423*x,p+.455,.04,.034,.012);for(let y=0;y<12;y++)n(y%2?vl:Fs,d+.36*Pr(y*.21),x*.21+.024*y,p+.415*Qr(y*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(vl,0,.46,0,1.48,.71,1.02,.04,0,.03),n(kn,0,.19,.04,1.78,.23,1.13),n(Fs,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(kn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let d=0;d<4;d++){let p=d*.25-.39;r(Ir,.074,[.57*f,1.03,p],[.96*f,.69,p],8),r(Fs,.077,[.96*f,.69,p],[.92*f,.41,p],8),r(kn,.053,[.34*f,.78,p],[.34*f,1.18,p],8),r(vl,.109,[.34*f,1.18,p],[.34*f,1.21,p],8)}for(let d=0;d<6;d++)n(d%2?Ir:kn,.52*f,.75+d*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,d,p]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,p,[f,d,.51],[f,d,.646],16),a(f,d,.655,p-.021,.018,Ir),r(Ir,p*.32,[f,d,.66],[f,d,.705],8);r(vl,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(Fs,0,2,0,.08,4.28,.083),n(kn,0,.27,0,.18,.61,.18),n(Yu,0,.55,0,.19,.102,.19),n(Ir,0,4.17,0,1.23,.045,.075);else{let f=Ai[i],d=i==="smoke"||i==="emp"||i==="bomb";if(n(kn,0,.54,0,1.48,.94,1.11),d){n(3490643,0,.574,0,1.46,.612,1.192);for(let p of[-1,1]){r(Ir,.027,[.352*p,1.09,0],[.352*p,1.24,0]);for(let x=0;x<3;x++)n(f,.66*p,.429+x*.093,.627,.134,.05,.025,0,0,p*.25);for(let x of[.253,.848])n(f,0,x,.614*p,1.068,.039,.026)}r(kn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(Fs,0,1.06,0,1.55,.124,1.14);for(let p of[-1,1]){n(kn,0,.55,.586*p,.94,.538,.042),n(kn,.767*p,.548,0,.09,.56,.68);for(let x of[-1,1])n(kn,.65*p,.556,.5*x,.242,1.11,.24),n(Ir,.65*p,.873,.607*x,.146,.21,.054),r(Ir,.039,[p*.637,.238,.6*x],[p*.637,.238,.646*x],6);for(let x=-2;x<=2;x++)n(Ir,.627*p,1.15,x*.17,.165,.068,.112);n(kn,0,.545+.484*p,0,1.625,.128,1.235)}}let l=t.finish(e).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new at(u,2)),l}function g_(i){let e="#"+(Ai[i]??Yu).toString(16).padStart(6,"0");return Zu(t=>{function n(s,o){t.fillStyle=o,t.beginPath(),s.forEach(([a,l],c)=>c?t.lineTo(a,l):t.moveTo(a,l)),t.closePath(),t.fill()}if(i==="jump"){t.fillStyle="#141b21",t.fillRect(1,1,254,510),t.fillStyle=e,t.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");t.fillStyle="#10191f",t.textAlign="center",t.font="94px Head, sans-serif",t.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],e),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),t.fillStyle="#181719",t.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,e],[98,"#071019"]])t.fillStyle=o,t.beginPath(),t.arc(128,128,s,0,2*Ei),t.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(t.fillStyle=r,t.fillRect(107,58,42,140),t.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],e)),i==="bomb"){let s=(o,a,l,c)=>{t.fillStyle=c,t.beginPath(),t.arc(o,a,l,0,2*Ei),t.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,e),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],e)}if(i==="emp"){t.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Ei:0;t.beginPath(),t.arc(128,128,o,a-.69,a+.69),t.strokeStyle=o===53?e:r,t.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){t.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])t.beginPath(),t.arc(s,o,a,0,2*Ei),t.fill();n([[57,163],[183,163],[167,176],[76,176]],e),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);t.fillStyle=e,t.fillRect(90,170,20,25),t.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function x_(i,e,t,n=!1){let r=new vn(e,t,64);return r.instanceMatrix.setUsage(Ut),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function v_(i){let t=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new ot;o.setAttribute("position",new at(t,3)),o.setAttribute("color",new at(n,3));let a=new Ga(o,new wo({vertexColors:!0,transparent:!0,depthWrite:!1,blending:Bn}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let p of c.list){let x=s.get(p.i)||[0,0],y=p.flash||0,g=p.hit||0;if(!c.test&&u_(p.s-u.s)<70&&(y>x[0]+.15||g>x[1]+.08)){let h=y>x[0]&&f_[p.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let w=b%2?1:-1,m=Math.random;r.push({x:p.x+w*.92,y:p.y+.47+m()*.8,z:-p.s-.53,dx:w*(1+m()*10)+p.vx,dy:1+m()*9,dz:-p.v*(.32+m()*.81)+m()*6,life:.2+m()*.4,c:new qe(b%4?h:16776416)})}}s.set(p.i,[y,g])}let d=0;for(let p=0;p<r.length;p++){let x=r[p];if(x.life-=f,x.dy-=f*20,x.life<=0)continue;r[d]=x;let y=.006+.009*g1(1,x.life*5);x.x+=x.dx*f,x.y+=x.dy*f,x.z+=x.dz*f;let g=g1(1,x.life*5);t.set([x.x,x.y,x.z,x.x-x.dx*y,x.y-x.dy*y,x.z-x.dz*y],d*6),n.set([x.c.r*g*3,x.c.g*g*3,x.c.b*g*3,x.c.r*g*.1,x.c.g*g*.1,x.c.b*g*.1],d*6),d++}r.length=d,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function x1(i){let e={},t={},n=[],r=p_(),s=new Ot(1,1),o=(h,b,w=!1)=>{let m=x_(i,h,b,w);return n.push(m),m};for(let h of["tires","barrel","wreck","jump",...Object.keys(Ai)])e[h]=o(m_(h,r),r,!0);for(let h of["jump","danger",...Object.keys(Ai)])t[h]=o(s,new bt({map:g_(h),alphaTest:.37,side:wt}));let a=Zu((h,b)=>{let w=h.createLinearGradient(0,0,b,0);for(let[v,_]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(v,"rgba(255,255,255,"+_+")");h.fillStyle=w,h.fillRect(0,0,b,b),h.globalCompositeOperation="destination-in";let m=h.createLinearGradient(0,0,0,b);m.addColorStop(0,"#fff0"),m.addColorStop(1,"#ffff"),h.fillStyle=m,h.fillRect(0,0,b,b)}),l=Zu((h,b)=>{let w=h.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),h.fillStyle=w,h.fillRect(0,0,b,b)});function c(h,b){return o(s,new bt({map:h,transparent:!0,opacity:b,blending:Bn,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),d=o(s,new bt({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),p=new Pt,x=new qe,y=v_(i);function g(h,b,w,m,v,_=1,A=1,T=0,S=0,M){p.position.set(b,w,m),p.rotation.set(T,v,S,"YXZ"),p.scale.set(_,A,1),p.updateMatrix(),M!==void 0&&h.setColorAt(h.count,x.setHex(M)),h.setMatrixAt(h.count++,p.matrix)}return(h,b,w)=>{for(let m of n)m.count=0;if(y(h,b,w),!h.test){for(let m=b.cursor||0;m<Ln.length;m++){let{x:v,s:_,kind:A}=Ln[m],T=_-b.s;if(T>196)break;if(T<0||A==="barrel"&&h.spent.includes(m))continue;let S=Ue(v,_),M=-Math.atan(Pi(_)),R=Ai[A],I=-_,E=Qr(M),C=Pr(M),F=Math.atan(Ue(v-C*.5,_+E*.5)-Ue(v+C*.5,_-E*.5)),O=Math.atan(Ue(v+E*.5,_+C*.5)-Ue(v-E*.5,_-C*.5));g(e[A],v,S,I,M,1,1,F,O),g(d,v,S+.048,I,M,3.65,2.72,-Ei*.5+F,O);let H=Math.atan2(b.x-v,T+9),X=Be((T-30)/95,0,1),ye=Be(T/9,.035,1);if(R){let q=1+.09*Pr(h.t*6.3+m),he=2.61+X*1.16,le=(1.44+X*1.5)*ye;g(f,v,S+1.05+3.6*ye,I,H,1.62*q*ye,7.2*ye,0,0,R),g(u,v,S+he,I,H,le*2.9*q,le*2.9*q,0,0,R),g(t[A],v+.15*Pr(H),S+he,I+.15*Qr(H),H,le,le),g(u,v,S+.075,I,M,4.5,4,-Ei*.5+F,O,R),g(t[A],v+.654*Pr(M),S+.547,I+.654*Qr(M),M,.522,.522)}else{let q=(.92+1.32*X)*ye;g(t.danger,v,S+1.98+X*.78,I,H,q,q)}}for(let[m,,v]of vi){let _=m-v*.57;if(!(_<b.s-12||_>b.s+212))for(let A of[-1,1]){let T=At(_)+A*(jt(_)+.38),S=Ue(T,_),M=-Math.atan(Pi(_-27))-.18*A;g(e.jump,T,S,-_,M),g(t.jump,T+.068*Pr(M),S+2.82,-_+.068*Qr(M),M,1.32,2.64)}}}for(let m of n)m.visible=m.count>0,m.visible&&(m.instanceMatrix.needsUpdate=!0,m.instanceColor&&(m.instanceColor.needsUpdate=!0))}}function y_(){let e=new Uint8Array(16384),t=2389,n=Float32Array.from(e,()=>(t=t*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<e.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,d=(a>>7)/u,p=f|0,x=d|0,y=128/u-1;l+=s(s(r(p,x,y),r(p+1,x,y),f-p),s(r(p,x+1,y),r(p+1,x+1,y),f-p),d-x)*(.51/2**c)}e[a]=255*l}let o=new An(e,128,128,Lo);return o.wrapS=o.wrapT=Tn,o.magFilter=o.minFilter=qt,o.needsUpdate=!0,o}function v1(){let t=new Qn().copy(new Ot(1,1)),n=new rn(new Float32Array(216),3),r=new rn(new Float32Array(288),4);t.setAttribute("centerPoint",n),t.setAttribute("info",r);let s=new Mt({uniforms:{mist:{value:y_()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),o=new tt(t,s);o.frustumCulled=!1,o.renderOrder=5,o.name="Atlas vent trails";let a=[0,0,0],l=null;function c(u,f,d){let p=l===null?1:Math.max(0,u.clock-l);l=u.clock,s.uniforms.hood.value=Number(d);let x=0;for(let y=0;y<3;y++){let[g,h]=on[y],b=y-1,w=Math.min(1,Math.max(0,(u.damage[y]-5)/19));a[y]+=(w-a[y])*(1-Math.exp(-p*8));let m=a[y];if(!(m<.015))for(let v=0;v<24;v++){let _=(u.clock*1.38+8+v/24+y*.34)%1,A=v*4.43+y*2.4,T=Math.sin(15*_+A)*.045+Math.cos(_*6+A)*.18*_,S=_*(.55+Math.min(5.8,f.v*.114))*(.33+.67*Math.min(1,_*2.5)),M=b*(.48*S+.29*_)-f.steer*_*.6+T,R=_*(1.21+m*1.72+.28*Math.sin(A))+.065*Math.sin(A+_*9)*_;n.setXYZ(x,g+M,1.18+R,h+.018+S),r.setXYZW(x,.14+.11*m+_*(.6+1.2*m),_,A,(.15+.56*m)*Math.sqrt(m)),x++}}o.visible=!!x&&!f.out,t.instanceCount=x,n.needsUpdate=r.needsUpdate=!0}return{attach(u){l=null,a.fill(0),u.children[0].add(o)},detach(){o.removeFromParent()},update:c}}var Ju=V,{sin:Mn,cos:es,PI:Ns}=Math,y1=new Ju(0,1,0),Hi=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function sa(i,e){let t=Math.abs(i),n=1.132+.049*(e+1.32)-.022*Hi((t-.25)/.31),r=Hi((.355-t)/.055)*Hi((e+1.2)/.062)*Hi((-.51-e)/.08);return n+(1.216-n)*r+.71*Math.max(0,e+.43)*Hi((.78-t)/.24)}function Ku(){let i=new _t;i.name="42";function e(P,ue=.55,xe=.34){return new ht({color:P,metalness:ue,roughness:xe})}let t=e(15332351,.31,.22),n=e(1066686,.47,.23),r=e(1317408,.54,.31),s=e(11648193,.77,.23),o=e(4476241,.64,.38),a=e(1578772,.12,.78),l=e(12611900,.63,.28),c=e(466741,.39,.12),u=new bt({color:5303551}),f=new bt({color:16121855}),d=new bt({color:16731672}),p=new Map;function x(P,ue=0,xe=0,De=0){let we=new _t;return we.position.set(ue,xe,De),P.add(we),we}function y(P,ue,xe,De,we,Pe){let Le=new tt(ue,xe);return Le.position.set(De,we,Pe),P.add(Le),Le.castShadow=!xe.isMeshBasicMaterial,Le.receiveShadow=!0,Le}function g(P,ue){return p.has(P)||p.set(P,ue()),p.get(P)}function h(P,ue,xe,De,we,Pe,Le,Ie,We=0){let Qe=We?g([Pe,Le,Ie,We].join(),()=>new ir(Pe,Le,Ie,2,We)):g("cube",()=>new Qt),z=y(P,Qe,ue,xe,De,we);return We||z.scale.set(Pe,Le,Ie),z}function b(P,ue,xe,De,we,Pe,Le,Ie="y",We=16){let Qe=y(P,g("tube"+We,()=>new Qi(1,1,1,We)),ue,xe,De,we);return Qe.scale.set(Pe,Le,Pe),Ie==="x"&&(Qe.rotation.z=Ns/2),Ie==="z"&&(Qe.rotation.x=Ns/2),Qe}function w(P,ue,xe,De,we,Pe){let Le=y(P,g("sphere",()=>new ln(1,18,12)),ue,xe,De,we);return Le.scale.setScalar(Pe),Le}function m(P,ue,xe){P.position.copy(ue),P.scale.y=P.position.distanceTo(xe),P.quaternion.setFromUnitVectors(y1,v.subVectors(xe,ue).normalize())}let v=new Ju;function _(P,ue,xe=t){let De=x(P);return b(De,s,0,.5,0,ue*.65,1),b(De,r,0,.42,0,ue,.67),b(De,xe,0,.36,0,ue*1.08,.42),b(De,l,0,.68,0,ue*1.09,.065),De}let A=x(i),T=x(A),S=x(T,0,.148,-.028);b(T,r,0,-.101,0,.077,.081),b(T,s,0,-.114,0,.083,.015),h(T,o,0,0,0,.202,.185,.161,.042),h(T,t,0,.009,-.027,.211,.153,.148,.035),h(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let P=0;P<4;P++)h(T,P===3?n:u,-.029+.019*P,-.061,-.109,.011,.015,.003);h(T,r,0,.015,.081,.16,.14,.056,.012);for(let P=-2;P<=2;P++)h(T,s,0,.019+P*.018,.109,.113,.007,.013);for(let P of[-1,1])b(T,l,P*.076,.01,.084,.019,.143),b(T,o,P*.076,.054,.084,.022,.019),b(T,s,P*.112,.025,0,.039,.048,"x"),b(T,r,P*.14,.025,0,.035,.012,"x");b(T,r,0,.102,-.025,.058,.071),b(T,l,0,.105,-.025,.062,.016),h(S,r,0,.035,0,.291,.145,.143,.036),h(S,t,0,.059,.013,.31,.141,.142,.038),h(S,n,0,.108,-.041,.311,.026,.114,.012),h(S,r,0,.074,.083,.195,.052,.012,.005);for(let P=-3;P<=3;P++)h(S,P===-3?d:P===3?u:o,P*.023,.073,.09,.012,.026,.004);let M=[];for(let P of[-1,1]){let ue=x(S,P*.073,.032,-.066);b(ue,r,0,0,0,.072,.065,"z",32),b(ue,s,0,0,-.028,.065,.018,"z",32),b(ue,o,0,0,-.039,.059,.009,"z",32),b(ue,c,0,0,-.044,.053,.009,"z",32);let xe=x(ue,0,0,-.049);M.push(xe),b(xe,u,0,0,0,.034,.006,"z",32),b(xe,r,0,0,-.004,.026,.005,"z",32),b(xe,c,0,0,-.007,.018,.005,"z"),w(xe,f,-.011,.014,-.011,.008),w(xe,f,.007,-.004,-.011,.003),h(ue,t,0,.063,-.025,.134,.018,.07,.008).rotation.z=P*.089,b(S,o,P*.155,.038,.009,.042,.025,"x"),b(S,s,P*.17,.038,.009,.028,.013,"x"),b(S,r,P*.18,.038,.009,.012,.013,"x",6)}let R=x(T,-.095,.069,.108);b(R,s,0,.034,0,.018,.042);for(let P=0;P<6;P++)b(R,r,0,.061+P*.009,0,.013,.006);b(R,s,0,.202,0,.004,.222),b(R,r,0,.313,0,.012,.031);let I=new bt({color:16729606}),E=w(R,I,0,.34,0,.019),C=w(R,new bt({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),F=["101101111001001","111001111100111"];function O(P,ue,xe,De,we){for(let Pe=0;Pe<2;Pe++)for(let Le=0;Le<15;Le++)F[Pe][Le]==="1"&&h(P,f,ue-(Pe*4+Le%3-3)*we,xe+(2-Math.floor(Le/3))*we,De,we*1.02,we*1.02,.002)}h(T,n,0,.021,-.102,.113,.091,.012,.004),O(T,0,.021,-.11,.012),h(S,n,0,.114,-.1,.081,.049,.009,.004),O(S,0,.114,-.106,.008);let H=[];for(let P of[-1,1])for(let ue of[-1,1]){let xe=x(A);xe.name="Grip "+P+" "+ue,xe.rotation.y=-P*(ue<0?.54:2.43),h(xe,a,0,.011,0,.083,.022,.103,.008),h(xe,t,0,.027,0,.08,.028,.091,.009);for(let we of[-1,1])h(xe,s,.023*we,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(xe,r,0,.049,0,.023);let De=x(A);b(De,o,0,0,0,.033,.054,"x"),b(De,s,P*.028,0,0,.022,.013,"x"),b(De,r,P*.037,0,0,.011,.006,"x",6),H.push({s:P,front:ue,foot:xe,knee:De,upper:_(A,.019,o),lower:_(A,.021)})}let X=.85;A.scale.setScalar(X);let ye=x(i),q=e(1645342,.025,.76),he=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];y(ye,new Bi(he.map(([P,ue])=>new ke(P,ue)),48),q,0,0,0);let le=e(16777215,.02,.53),ne=256,_e=512,se=new Uint8Array(ne*_e*4);for(let P=0;P<_e;P++)for(let ue=0;ue<ne;ue++){let xe=ue/ne*Ns*2,De=(P*ne+ue)*4,we=xe*17+.74*Mn(P*.021+2*xe)+.12*es(P*.013+6*xe),Pe=9*Mn(we)+5*Mn(we*3+.38)+2*Mn(we*6)+4*es(xe*32+P*.014)+5*es(xe*87+P*.07);se.set([196+Pe,135+Pe,72+Pe,255],De)}le.map=new An(se,ne,_e),le.map.colorSpace=Et,le.map.magFilter=qt,le.map.minFilter=ah,le.map.generateMipmaps=!0,le.map.needsUpdate=!0;let W=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];y(ye,new Bi(W.map(([P,ue])=>new ke(P,ue)),32),le,0,0,0).rotation.x=Ns/2;let k=[];for(let P of[-1,1]){let ue=x(i),xe=x(i);b(xe,o,0,0,0,.032,.054,"x"),b(xe,l,P*.03,0,0,.024,.012,"x"),h(ue,r,0,0,0,.069,.054,.061,.014);for(let De=-1;De<=1;De++)h(ue,s,-P*.014,.011,De*.023,.056,.031,.019,.005),h(ue,o,-P*.041,-.004,De*.023,.018,.027,.019,.005);h(ue,t,P*.029,0,0,.025,.05,.06,.009),h(ue,n,0,.034,0,.069,.02,.073,.009);for(let De=-1;De<=1;De++)h(ue,t,-P*.024,.03,De*.023,.033,.014,.019,.004),b(ue,r,P*.031,.016,.021*De,.006,.016,"x",8);h(ue,u,P*.018,.045,0,.006,.003,.05),b(xe,n,P*.025,0,0,.034,.013,"x"),b(xe,s,P*.036,0,0,.017,.008,"x",8),k.push({hand:ue,elbow:xe,s:P,upper:_(i,.022,o),fore:_(i,.024)})}let ae=[];for(let P=0;P<18;P++){let ue=h(i,P%3?n:f,0,0,0,.003,.025,.003);ue.material=P%3?d:f,ue.castShadow=!1,ae.push(ue)}let ge=new _s(16752949,0,.73,2);ge.position.set(.037,.075,-.36),i.add(ge);let Se=new Ju,Te=new Ju;function pe(P,ue,xe,De,we=0,Pe){let{progress:Le=1,dx:Ie=0,dz:We=0}=Pe||{},Qe=Math.hypot(Ie,We),z=Math.max(2,Math.round(Qe/.176)),D=Le*z,ie=De*Hi(Le*8)*Hi((1-Le)*8),G=xe?Mn(P*15)*De:Mn(D*2*Ns)*ie,re=Qe?ie*Ie/Qe:0;A.visible=!xe,xe?(T.position.set(.014*G,.342-.044*ue+.012*De*es(P*30)+.003*Mn(P*4),-.05*ue),T.rotation.set(-.13*ue-.08*De,.12*G,.058*G)):(T.position.set(.019*G+.022*re,.215-.034*ue-.018*ie+.006*ie*es(D*4*Ns)+.003*Mn(P*4),-.035*ue-.015*ie),T.rotation.set(-.36-.1*ue-.1*ie,.09*G-.24*re,.078*G-.055*re),S.position.set(0,.123,-.067),S.rotation.set(.25-.14*ue+.038*Mn(P*5),.12*Mn(P*3.4)-.26*re,-.06*G+.04*Mn(P*3)));let J=P%1.4,Ae=J<.14||J>.24&&J<.35||we>0;I.color.setHex(Ae?16736272:7673607),C.visible=Ae,E.scale.setScalar(Ae?.021:.017),we&&(T.position.y+=.016*we,T.rotation.z+=.115*Mn(P*13)*we,S.rotation.y+=.27*es(P*13)*we),R.rotation.set(.86+.31*ie+.12*Mn(P*17),0,.15*Mn(P*12));for(let Ee of M)Ee.position.x=.009*Mn(P*3.4),Ee.position.y=-.005-.006*ue,Ee.scale.y=1-.92*Math.pow(Math.max(0,es(P*2.6)),170);for(let{s:Ee,front:K,foot:te,knee:me,upper:L,lower:Y}of H){let B=(Ee*K>0?.5:0)+(K>0?.055:0),ee=Math.floor(D-B),U=(D-B-ee)/.415,$=ee<=0?0:ee>=z?1:Hi((ee+B-.29)/z),j=ee<0?0:ee>=z-1?1:Hi((ee+B+.71)/z),Z=($+(j-$)*Hi(U)-Hi(Le))*i.scale.x,ce=ee>=0&&ee<z&&U<1?.081*Mn(Ns*U)**2:0,Q=.264*Ee+Z*Ie,de=.169*K+Z*We,Fe=i.position,Ne=sa(Fe.x+Q,Fe.z+de)-Fe.y;te.position.set(Q/X,Ne/X+ce,de/X),te.rotation.x=K*(.052+ce*3),Se.set(.072*Ee,-.076,.05*K).applyQuaternion(T.quaternion).add(T.position),me.position.lerpVectors(Se,te.position,.53),me.position.x+=.132*Ee,me.position.z+=.085*K,me.position.y+=.175+.42*ce-.022*ue-.014*ie,m(L,Se,me.position),Te.copy(te.position),Te.y+=.049,m(Y,me.position,Te)}if(xe)ye.position.set(.038+.087*(1-ue),.109+.286*(1-ue)+.008*G+.17*we,-.364+.089*(1-ue)),ye.rotation.set(.96-1.04*ue+.59*we,.41,0,"YXZ");else{let Ee=1-ue;ye.position.set(.038+.135*Ee,.109+(.201-.073*ie)*Ee+.008*G+.117*we,-.364+.048*Ee),ye.rotation.set((.77-.28*ie)*Ee-.08+.54*we,.41,0,"YXZ")}for(let{s:Ee,elbow:K,hand:te,upper:me,fore:L}of k){if(Se.set(Ee*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),xe||Se.multiplyScalar(X),Ee===1)te.position.set(.013,0,.215).applyQuaternion(ye.quaternion).add(ye.position),te.quaternion.copy(ye.quaternion),xe?K.position.set(.231,.239-.091*ue,-.039+.024*G):K.position.set(.215,.18-.039*ue-.045*ie,-.051+.02*G);else if(xe)te.position.set(-.148,.058+.054*(1-ue)+.023*G,-.241+.048*G),te.rotation.set(-.24+.09*G,.4,.76),K.position.set(-.235,.216-.057*ue,-.071+.025*G);else{let B=-.226+.076*ie,ee=i.position;te.position.set(-.12,.036+sa(ee.x+-.12,ee.z+B)-ee.y+.072*ie,B),te.rotation.set(-.08,.28,.15+.27*ie),K.position.set(-.192,.149-.044*ue,-.067+.018*G)}m(me,Se,K.position),m(L,K.position,te.position)}let Me=Math.max(0,ue*10-9);ge.intensity=.19*Me;for(let Ee=0;Ee<ae.length;Ee++){let K=ae[Ee],te=(P*7+.378*Ee)%1,me=Ee*2.4;K.visible=Me>.005,K.visible&&(v.set(es(me),.5+Mn(Ee*21)*.4,Mn(me)),K.position.copy(v).multiplyScalar(te*.19).add(Se.set(.038,.018-.049*te*te,-.365)),K.quaternion.setFromUnitVectors(y1,v.normalize()),K.scale.set(.003,.028,.003).multiplyScalar(Me*(1-te)))}}return pe(0,0,!1,0),{group:i,update:pe}}var{sin:cd,cos:_1,PI:b1}=Math,$u=12764614,__=7767960,ud=1053978,M1=2632238,b_=1394846,S1=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function M_(){let i=new ht({vertexColors:!0,metalness:.56,roughness:.33}),e=Nt(),t=Nt();e.box(ud,0,.003,0,.314,.015,.235);for(let o of[-1,1]){e.box(__,o*.15,.014,0,.016,.014,.233),e.box(M1,0,.014,o*.111,.292,.014,.016),e.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)e.box($u,o*.087,.018,a*.07,.025,.014,.01),e.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)e.box(5985360,0,.014,o*.021,.134,.01,.009);e.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),e.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=e.finish(i);t.put(new ir(.304,.016,.225,1,.007),10794178,0,.031,0),t.box(ud,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)t.box(4016470,0,.046,o*.032,.174,.006,.027,.33),t.box($u,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){t.box(b_,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;t.bar(M1,.014,[l,.04,a],[l,.043,a],12),t.bar($u,.009,[l,.043,a],[l,.05,a],6),t.bar(ud,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)t.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=t.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),d=l.getZ(u),p=Be((f-d*.63-.015)/.19,0,1),x=Be((-.04-f-d*.37)/.12,0,1),y=1-o*(.22+.47*p+.2*x);l.setXYZ(u,f-o*.045*p,l.getY(u)+o*(.132*p-.016*x),d+.014*o*p),c.setXYZ(u,c.getX(u)*y,c.getY(u)*y*y,c.getZ(u)*y*y)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}function w1(i){let{skins:e,coreMesh:t}=M_(),n=[],r=new Yt,s=new Yt,o=new V,a=new V,l=new Qt(.116,.006,.011),c=new xs(.193,.199,40).rotateX(-b1/2),u=new Qt(.026,.011,.187),f=new Qt(.056,.023,.103),d=new ht({color:$u,metalness:.65,roughness:.31});for(let h=0;h<3;h++)for(let b of[!1,!0]){let[w,m]=on[h],v=h===0?-1:h===2?1:0,_=new _t,A=e[0].clone();_.name=(b?"Tail guard ":"Hood armor ")+h,b?(_.position.set(v*.57,v?.816:.665,v?1.963:1.982),_.rotation.set(b1/2,v*.085,0,"YXZ"),_.scale.set(v?1.61:1.8,1.3,v?.79:.94)):(_.position.set(w,v?1.123:1.102,m),_.rotation.x=v?-.088:-.173);let T=new bt({color:5701083}),S=new tt(l,T);S.position.set(0,.025,.111);let M=b?null:new tt(c,T);M&&(M.position.y=.088,_.add(M)),_.add(t.clone(),A,S);let R=[-1,1].map(E=>{let C=new tt(u,d);return C.position.set(.11*E,.032,0),C.rotation.y=.22*E,_.add(C),C});i.add(_);let I=[];for(let E=0;E<4;E++){let C=E?new tt(f,d):e[3].clone();C.visible=!1,C.scale.copy(_.scale),i.add(C),I.push({mesh:C,velocity:new V,origin:new V,born:-10})}n.push({i:h,rear:b,anchor:_,lid:A,led:S,halo:M,clamps:R,signal:T,debris:I,side:v||(b?1:-1),prior:null,change:-10,repair:!1})}function p(h,b,w,m){let{anchor:v,side:_,rear:A,debris:T}=h;for(let S=m?0:1;S<T.length;S++){let M=T[S];M.born=w,M.origin.copy(v.position).applyQuaternion(r).add(o),M.velocity.set(_*(A?1.74:3.14)*(1+.53*S),A?5.2+S*.84:8.5+S*.76,(A?5:3)+S*.7),M.velocity.applyQuaternion(r),M.velocity.x+=b.vx+cd(b.yaw)*b.v*.69,M.velocity.y+=b.vy,M.velocity.z-=_1(b.yaw)*b.v*.69}}function x(h,b){let w=h.clock;o.set(b.x,b.y,-b.s),r.setFromEuler(y.set(b.pitch,-b.yaw,b.roll,"YXZ")),s.copy(r).invert();for(let m of n){let{i:v,side:_,rear:A,anchor:T,lid:S,led:M,halo:R,signal:I,prior:E}=m,C=h.damage[v],F=S1(C);E!==null&&C!==E&&(m.change=w,m.repair=C<E,C>E&&S1(E)<F&&F>=2&&p(m,b,w,F===4)),m.prior=C;let O=w-m.change,H=Be(1-O/.21,0,1),X=F===3;if(S.visible=F!==4,S.visible){S.geometry=e[F].geometry;let he=X?(.064+.044*Math.min(1,b.v/40))*cd(w*32+v):0;S.rotation.z=_*(he+F*.014+H*.081*_1(O*52)),S.rotation.x=X?-.101+he:0,S.position.y=(X?.025:F*.003)+H*.018,S.scale.x=_}let ye=Be(1-(C-24)/(v===1?12:8),0,1);for(let he of m.clamps)he.visible=F===4&&ye>0,he.visible&&(he.scale.z=ye,he.position.z=.093*(1-ye),he.position.y=.032+H*.016);let q=h.active&&h.panel===v;R&&(R.visible=q,R.scale.setScalar(1+H*.075)),M.position.y=F===4?.025:.054,I.color.setHex(H>.4?m.repair?9109423:16775340:q?16755481:F>1?16728085:F?16757832:5629183),F>1&&!q&&I.color.multiplyScalar(.66+.34*cd(14*w));for(let he=0;he<m.debris.length;he++){let{mesh:le,origin:ne,velocity:_e,born:se}=m.debris[he],W=w-se;if(le.visible=W>=0&&W<1.72,!!le.visible){if(a.copy(ne).addScaledVector(_e,W),a.y-=7.2*W*W,a.y<Ue(a.x,-a.z)){le.visible=!1;continue}le.position.copy(a).sub(o).applyQuaternion(s),le.rotation.set(T.rotation.x+W*(10+3*he),_*W*5,W*_*(8+he))}}}}let y=new xn;function g(){for(let h of n){h.prior=null,h.change=-10;for(let b of h.debris)b.mesh.visible=!1,b.born=-10}}return{reset:g,update:x}}function T1(){let i=new _t,e=Ku(),t=w1(i);i.name="Atlas repair deck",i.add(e.group);let n=[[-.13,-.34],...on.map(([l,c])=>[l-.038,c+.36])],r=[];function s(l){let c=l.children[0],u=c.getObjectByName("Hood cradle"),f=c.getObjectByName("Siege launcher"),d=f?.parent;r=f?.children.filter(p=>p.material?.blending===Bn)||[],u&&d&&(u.position.set(0,.434,.62),d.position.set(0,2.1,.62)),t.reset(),c.add(i),i.visible=!1}function o(l,c){if(i.visible=!c.out&&!c.reboot,e.group.visible=l.active&&!c.done,!i.visible||(t.update(l,c),!e.group.visible))return;let{panel:u,elapsed:f,travel:d,hit:p,from:x}=l,[y,g]=n[x+1],[h,b]=n[u+1],w=h-y,m=b-g,v=d*d*(3-2*d),_=y+w*v,A=g+m*v;e.group.position.set(_,sa(_,A),A),e.update(f,p,!1,d<1?1:0,0,{progress:d,dx:w,dz:m})}function a(l,c,u,f){for(let y of r)y.visible=!1;let d=Be((1.32-u)/.9,0,1),p=1-Be(f/.72,0,1),x=e.group.position.x*(.06+.94*d)+.1*(1-d);l.position.set(x,1.78+.04*p,-.25-.18*p),c.set(x,l.position.y-2.74+.64*p,l.position.z-10),i.localToWorld(l.position),i.localToWorld(c),l.fov=69+20*d+5*p}return{attach:s,detach(){i.removeFromParent(),r=[]},update:o,view:a}}var{min:S_,max:la,abs:hi,sin:en,cos:Xi,PI:Qu}=Math,Ci=i=>(i=Be(i,0,1),i*i*(3-2*i)),oa=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function w_(){let e=oa(45),t=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},e);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=Ci(o-c),d=Ci(a-u),p=l-1,x=c&p,y=c+1&p,g=(u&p)*32,h=(u+1&p)*32;return(n[g+x]*(1-f)+n[g+y]*f)*(1-d)+(n[h+x]*(1-f)+n[h+y]*f)*d}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),d=(o*22+a*4)*Qu*2/512+c*14+u*1.3+f*.62,p=(o*19+a*7)*Qu*2/512+c*11+u*2.2,x=d+.31*Xi(d)+.33*en(p-d);t[l]=e()*255,t[l+1]=Be(125+en(x)*83+Xi(2*x+.7)*25+en(p)*27,0,255),t[l+2]=(c*.57+u*.31+f*.12)*255,t[l+3]=183}for(let o=0;o<3100;o++){let a=e()*512|0,l=e()*512|0,c=.7+3.4*e()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(t[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*e())}let s=new An(t,512,512,Wn);return s.wrapT=s.wrapS=Tn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=qt,s.minFilter=Cn,s.needsUpdate=!0,s}var T_=[.963,.963,1.036,.906,.897];function A_(i){let e=1.42*en(.039*i)+.47*en(.102*i);return[-2.65+e+.84*en(.061*i),2.65+e-.76*en(.084*i),-6.02+1.82*en(.026*i+.9)+.63*en(.124*i+.21),6.13+1.78*en(.043*i+2.45)+.74*Xi(.112*i),3.6*en(.031*i+.17)+.56*Xi(.106*i)]}function E_(i){let{width:e,data:t}=i.image,n=new Uint8Array(e*e*4),r=e-1,s=(a,l,c,u)=>Be(128+(t[a+c]-t[l+c])*u,0,255);for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=4*(a*e+l),u=4*(a*e+(l-1&r)),f=4*(a*e+(l+1&r)),d=4*((a-1&r)*e+l),p=4*((a+1&r)*e+l);n[c]=s(f,u,1,1.43),n[c+1]=s(p,d,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(p,d,3,.72)}let o=new An(n,e,e,Wn);return o.wrapS=o.wrapT=Tn,o.anisotropy=4,o.minFilter=Cn,o.magFilter=qt,o.generateMipmaps=!0,o.needsUpdate=!0,o}function C_(i){let e=new ht({roughness:.97,vertexColors:!0}),t={value:0},n=E_(i),r=new ys().load("sand.webp",()=>{t.value=1});return r.wrapT=r.wrapS=Ki,r.anisotropy=8,e.onBeforeCompile=s=>{s.uniforms.driftAtlas={value:i},s.uniforms.sandPhoto={value:r},s.uniforms.driftSlopes={value:n},s.uniforms.photoReady=t,s.vertexShader=`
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
  `)},e}function A1(){let i=[],e=[],t=[],n=new Map;function r(c,u,f,d,p=1){let x=i.length/3,y=n.get(d);return y||(y=new qe(d),n.set(d,y)),i.push(c,u,f),e.push(y.r*p,y.g*p,y.b*p),x}function s(c,u,f,d){t.push(c,u,f,c,f,d)}function o(c,u,f,d,p,x=1,y=1){s(r(...c,p,x),r(...u,p,x),r(...f,p,y),r(...d,p,y))}function a(c,u,f,d,p,x,y){let g=c-d/2,h=c+d/2,b=f-x/2,w=f+x/2,m=u+p;o([g,u,w],[h,u,w],[h,m,w],[g,m,w],y,.77),o([h,u,w],[h,u,b],[h,m,b],[h,m,w],y,.77),o([h,u,b],[g,u,b],[g,m,b],[h,m,b],y,.77),o([g,u,b],[g,u,w],[g,m,w],[g,m,b],y,.77),o([g,m,w],[h,m,w],[h,m,b],[g,m,b],y)}function l(c){let u=new ot;u.setAttribute("position",new et(i,3)),u.setAttribute("color",new et(e,3)),u.setIndex(t),u.computeVertexNormals();let f=new tt(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>t.push(c,u,f)}}var cr=[0];for(let i=1;i<=40;i++)cr.push(i*.3);for(let i=1;i<=7;i++)cr.push(12+i*6/7);for(let i=1;i<=72;i++)cr.push(18+i*1.75);for(let i=1;i<=31;i++)cr.push(144+i*2.4);for(let i=1;i<=6;i++)cr.push(218.4+i*3.6);for(let i=1;i<=12;i++)cr.push(240+8*2**i);cr.unshift(...cr.slice(1).reverse().map(i=>-i));function*R_(i,e,t){let n=cr.length,r=e/2,s=new ot,o=n*(r+1),a=new Float32Array(o*3),l=new Float32Array(o*2),c=new Float32Array(o*4),u=new Float32Array(o),f=new Float32Array(o*3),d=new Uint16Array(r*(n-1)*6),p=0;for(let g=0;g<=r;g++){g%10===0&&(yield);let h=i+g*2,b=At(h),w=jt(h),m=Ii(h),v=A_(h),_=h<500?46:1e3*Math.round(h/1e3),A=hi(h-_)<2.5&&_<=Sn;for(let T=0;T<n;T++){let S=cr[T],M=hi(S),R=b+S,I=Ue(R,h);if(M<w){let F=0;for(let O=0;O<5;O++){let H=hi(hi(S-v[O])-T_[O]);F=la(F,Ci(1-H/.48)*(O<2?1:.66))}I-=.019*F*Ci(w-M)}let E=g*n+T;for(let F=0;F<4;F++)c[E*4+F]=v[F];u[E]=v[4],a[3*E]=R,a[3*E+1]=I,a[3*E+2]=-h,l[2*E]=S,l[2*E+1]=w;let C=.962+(1-Ci((M-156)/84))*(.052*Xi(R*.19+h*.1)+.079*en(I*.32+R*.04));if(M>16&&M<178&&m<.95){let F=0;for(let O of[7,17,29]){let H=R+O*.786,X=h+O*.618,ye=Ue(H,X)-I;F=la(F,Ci((ye/O-.411)/.215))}C*=1-.44*F*Ci((M-16)/12)*Ci((178-M)/60)}if(A){let F=hi(R-At(_))-jt(_)-1.38;C*=1-.64*Ci(1-Math.hypot(F*.57,(h-_)*.48))}if(f[3*E]=(.887-.076*m)*C,f[3*E+1]=(.484+.226*m)*C,f[3*E+2]=(.219+.328*m)*C,g&&T){let F=E-n-1,O=E-n,H=E-1,X=!1;if(M>13&&M<240){let ye=a[F*3+1]+I,q=a[O*3+1]+a[H*3+1];if(hi(ye-q)>.01){let he=2*Ue((R+a[F*3])*.5,h-1);X=hi(ye-he)>hi(q-he)}}X?(d[p++]=F,d[p++]=O,d[p++]=H,d[p++]=O,d[p++]=E,d[p++]=H):(d[p++]=F,d[p++]=O,d[p++]=E,d[p++]=F,d[p++]=E,d[p++]=H)}}}yield,s.setAttribute("position",new at(a,3)),s.setAttribute("uv",new at(l,2)),s.setAttribute("color",new at(f,3)),s.setAttribute("grooves",new at(c,4)),s.setAttribute("skid",new at(u,1)),s.setIndex(new at(d,1)),s.computeVertexNormals();for(let g of[0,r]){let h=i+g*2;for(let b=0;b<n;b++){let w=g*n+b,m=a[w*3],v=Ue(m-.65,h)-Ue(m+.65,h),_=Ue(m,h+.65)-Ue(m,h-.65),A=1/Math.hypot(v,1.3,_);s.attributes.normal.setXYZ(w,A*v,A*1.3,A*_)}}let x=s.attributes.normal.array;for(let g=0;g<x.length;g+=3){let h=.69*x[g]+.48*x[g+1]-.54*x[g+2],b=Ci((.43-h)/.48);f[g]*=1-.42*b,f[g+1]*=1-.43*b,f[g+2]*=1-.21*b}let y=new tt(s,t);return y.receiveShadow=!0,y}function I_(i){let e=new qa({vertexColors:!0});return e.onBeforeCompile=t=>{t.uniforms.scree={value:i},t.vertexShader=`varying vec3 vButte;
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
  `)},e}function P_(i,e,t,n,r,s){let a=e()*6,l=[],c=.32+.54*e(),u=.83+.68*e(),f=e()*.42;for(let h=0;h<34;h++){let b=a+2*Qu*(h+.34*e())/34,w=e()**4,m=.93+.078*en(5*b)+.058*Xi(7*b)+e()*.1-.17*w,v=.012*en(b*3)+.03*e()-.08*w-f*Ci((.46+en(b))*.9);l.push([Xi(b)*m,en(b)*m*u,v,.91+.15*e()-.51*w])}let d=.43+.19*e(),p=oa(t*713+n*831|0),x=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[d-.11,.9,10703669],[d-.05,.8,8404528],[d,.81,11757121],[d+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],y;for(let h=0;h<x.length;h++){let[b,w,m]=x[h],v=[],_=h>=2&&h<=6?p:e;for(let A=0;A<34;A++){let[T,S,M,R]=l[A],I=w*(1+la(0,b)*(c-.66))*(.96+.08*_())*s,E=r*(b+la(0,b)**2*M)+.34*(p()-.5);v.push(i.pt(t+T*I,E,n+S*I,m,R*(.84+p()*.32)))}if(h)for(let A=0;A<34;A++){let T=(A+1)%34;i.quad(y[T],y[A],v[A],v[T])}y=v}let g=i.pt(t,r*(.998-f*.2),n,13074515);for(let h=0;h<34;h++)i.tri(y[h],g,y[(h+1)%34])}function E1(i,e,t,n,r,s,o){let l=e()*6,c=s*(.5+e()*.78),u=i.pt(t,n+c,r,o),f;for(let d=0;d<5;d++){let p=l+d*2*Qu/5,x=s*(.69+e()*.52),y=Xi(p)*x,g=en(p)*x,h=i.pt(t+y,n-.31*s,r+g,o,.39);d||(f=h),i.pt(t+.61*y,n+c*(.56+.43*e()),r+.61*g,o,.97+e()*.23)}for(let d=0;d<5;d++){let p=f+d*2,x=f+(d+1)%5*2;i.quad(x,p,p+1,x+1),i.tri(x+1,p+1,u)}}function D_(i,e,t,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*e()),c=s*(.05+.84*e()),u=s*(.035+e()*.07),f=Xi(a)*c,d=en(a)*c,p=o%3?12162891:8943681;i.tri(i.pt(t+f*.16-u,n-.09,r+d*.16,p,.3),i.pt(t+f*.16+u,n-.09,r+d*.16+u,p,.42),i.pt(t+f+.18*l,n+l,r+d,p,1.55))}}var Wi=1384744,aa=16774104,lr=16733964,ju=6709849;function L_(i,e,t){let n=At(e)+t*(jt(e)+.3),r=Ue(n,e),s=-e,o=(Pi(e+16)-Pi(e-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,aa),i.post(n,r+.79,s,.118,.31,.103,lr),i.post(n,r+.68,s,.111,.11,.105,Wi),hi(o)>.0052&&Math.sign(o)===-t){i.post(n,r+.82,s,.084,1.14,.08,ju);let a=Math.atan(Pi(e-16))+.22*t,l=(c,u,f=0)=>[n+c*Xi(a)-f*en(a),r+u,s+c*en(a)+f*Xi(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),aa),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),Wi);for(let c of[-.52,.52]){let u=c+t*.49,f=c+t*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-t*.57,1.71,.023),l(u-t*.57,1.71,.023),16763941),i.panel(l(u-t*.57,1.71,.023),l(f-t*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(e%60===0){i.post(n,r+.75,s,.056,3.52,.056,Wi);let a=(u,f)=>{let d=Be((u-3.52)*1.42,0,1),p=Be((u-1.21)/3,0,1);return[n+t*(f?.85-d*d*.8:.018),r+u,s+.11*en(4*p+e)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[Wi,aa,Wi,lr,aa,lr,lr,lr,lr,lr];for(let u=1;u<l.length;u++){let f=l[u-1],d=l[u];i.panel(a(f,0),a(f,1),a(d,1),a(d,0),c[u-1])}}}function U_(i,e,t){let n=At(e),r=Ue(n,e),s=jt(e)+1.38,o=la(r,Ue(n-s,e),Ue(n+s,e))+7.35,a=-e;for(let c of[-1,1]){let u=n+c*s,f=Ue(u,e)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,Wi),i.post(u,f-.94,a,1.39,1.19,1.19,Wi),i.post(u,f-.94,a,1.13,1.38,.86,ju),i.post(u,f+.44,a,1.11,.84,.85,lr);for(let d=0;d<3;d++){let p=f+1.54+d*.66;i.panel([u-.51,p,a+.41],[u+.51,p+.41,a+.41],[u+.51,p+.72,a+.41],[u-.51,p+.31,a+.41],aa)}for(let d of[-1,1])i.post(u+d*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let d of[-1,1]){let p=u+c*d*1.39;i.post(p,Ue(p,e)-.7,a,.056,o-Ue(p,e)+3.4,.056,ju),i.post(p,Ue(p,e)-.7,a,.161,.884,.161,Wi),i.panel([p,o+1.41,a],[p+c*1.53,o+1.16,a-.43],[p+c*1.53,o+2.11,a-.43],[p,o+2.7,a],d>0?lr:Wi)}}i.post(n,o,a,2*s+1.05,1.91,1.04,Wi),i.post(n,o-.11,a,2*s+1.05,.12,1.04,lr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,ju),i.post(n,o-.17,a,2*s+.25,.07,.77,Wi);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,aa);if(!t.has(e)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(e===46?"DUST RIOT   /   START":e===Sn?"FINISH":e/1e3+" KM    /    DUST RIOT",512,62,950);let f=new yn(c);f.colorSpace=Et,f.anisotropy=4,t.set(e,new bt({map:f}))}let l=new tt(new Ot(S_(13.5,2*s-5.3),1.69),t.get(e));return l.position.set(n,o+.945,a+.556),l}function fd(i,e,t,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],d;for(let p=0;p<=o;p++){let x=e+p*s,y=jt(x)+r+.48*en(p*.87),g=At(x)+t*y,h=-x,b=Ue(g,x),w=p===u||p===o,m=.92-.36*n()-(w?.83:0),v=t*(.21*n()+(w?.57:0)),_=f.map(([A,T])=>[g+v*T-t*(A+.08),b+m+T,h+.18*T]);if(w||(i.post(g,b-.81,h,.143,m+1.23,.171,a),i.post(g,b+m+.306,h,.167,.095,.197,c),i.post(g-t*.134,b+m-.034,h,.142,.068,.072,2696997)),p&&p!==u+1){let A=n()>.5;for(let T=1;T<_.length;T++){let S=T===9||T===4?a:A&&T>5?c:l;i.panel(d[T-1],_[T-1],_[T],d[T],S,.64+.31*n(),.75+.33*n())}}d=_}}function F_(i){let e=new ht({vertexColors:!0,roughness:.92,side:wt});return e.onBeforeCompile=t=>{t.uniforms.wearAtlas={value:i},t.vertexShader=`varying vec3 vSurface;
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
  `)},e}function*N_(i,e,t,n,r){let s=A1(),o=oa(38708+i),a=!1,l=A1(),c=oa(i+9476),u=oa(8517+i),f=[],d=Ii(i),p=i<2e3||i>5900&&i<8100,x=oa(11689+i*23);i>=0&&i<Sn&&d<.65&&(i===0?(fd(l,19,1,x),fd(l,74,-1,x)):x()<(p?.67:.32)&&fd(l,i+7+x()*67,x()>.5?1:-1,x));for(let y of[-1,1]){for(let g=0;g<e;g+=12){let h=i+g;h>=0&&h<=Sn&&hi(h-46)>4&&hi(h-1e3*Math.round(h/1e3))>3&&L_(l,h,y)}if(yield,d<.5&&o()<(p?.81:.24)){let g=i+o()*e,h=At(g)+y*(p?164+o()*51:184+o()*65),b=p?41+o()*44:22+o()*26,w=p?2+Math.floor(o()*3):2;for(let m=0;m<w;m++){let v=h+y*o()*25,_=-g+o()*90-45,A=m===0?34+o()*19:14+o()*19;P_(s,o,v,_,b*(1-m*.17)+o()*3,A),a=!0}}for(let g=0;g<48;g++){g%16===0&&(yield);let h=i+c()*e,b=jt(h)+.78+c()**2*19,w=At(h)+b*y,m=.11+c()**2*(b<jt(h)+4?.29:.76);if(g%3===0&&d<.8){let v=2+c()*3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;D_(l,c,A,Ue(A,T)-.045,-T,.15+c()*.77)}}else if(d<.5||c()>.57){let v=1+c()*2.3;for(let _=0;_<v;_++){let A=w+c()-.5,T=h+c()-.5;E1(l,c,A,Ue(A,T)-m*.21,-T,m,c()>.42?10049332:12748883),m*=.47}}}}if(d<.7)for(let y=0;y<28;y++){y===14&&(yield);let g=i+u()*e,h=(u()>.5?-1:1)*(jt(g)-1.73+u()*5.26),b=.047+u()**2*.102,w=5+u()*12;for(let m=0;m<w;m++){let v=g+(u()-.5)*4.3,_=At(v)+h+u()+u()-1,A=b*(.21+.81*u()**2);E1(l,u,_,Ue(_,v)-A*.34,-v,A,u()>.41?9133888:11501914)}}for(let y=Math.ceil(i/1e3)*1e3;y<i+e;y+=1e3)y>=0&&y<=Sn&&f.push(U_(l,y===0?46:y,n));if(yield,a){let y=s.finish(r);y.castShadow=y.receiveShadow=!1,f.push(y),yield}return f.push(l.finish(t)),f}function C1(i){let e=w_(),t=C_(e),n=I_(e),r=F_(e),s=120,o=new Map,a=new Map,l=new Map;function*c(u){let f=u*s,d=yield*R_(f,s,t),p=yield*N_(f,s,r,a,n);return[d,...p]}return(u,f=At(u))=>{let d=Math.floor(u/s);for(let[y,g]of o)if(y<d-1||y>d+5){for(let h of g)i.remove(h),h.geometry.dispose();o.delete(y)}for(let y of l.keys())(y<d-1||y>d+5)&&l.delete(y);for(let y=d-1;y<=d+5;y++)if(!o.has(y)){l.has(y)||l.set(y,c(y));let g=l.get(y),h=g.next();if(y<=d+2)for(;!h.done;)h=g.next();if(h.done&&(o.set(y,h.value),i.add(...h.value),l.delete(y)),y>d+2)break}let p=f-At(u),x=Math.sign(p)*la(0,hi(p)-20)*Ci((hi(p)-20)/20);for(let y of o.values())for(let g of y)g.material===n&&(g.position.x=x)}}var{min:yl,max:B_,abs:hd,sin:ef,cos:O_,hypot:z_,random:ti}=Math;function k_(){let e=new Uint8Array(262144),t=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),d=l-u,p=c-f;d=d*d*(3-2*d),p=p*p*(3-2*p);let x=u&255,y=u+1&255,g=(f&255)*256,h=(f+1&255)*256;return(s[g+x]*(1-d)+s[g+y]*d)*(1-p)+(s[h+x]*(1-d)+s[h+y]*d)*p}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,d=0,p=.77,x=2*u+o(u*3,f*3)*.62,y=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){d+=p*(o(x+23,y+16)-.5),p*=.57;let w=x;x=x*1.61-y*1.23,y=w*1.23+y*1.61}let g=u*u+f*f,h=B_(0,1-g);t[l*256+c]=Be((h+d*.92-.19)*h*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;e[f]=Be(128+(t[u-1]-t[u+1])*860,0,255),e[f+1]=Be(128+(t[u-256]-t[u+256])*860,0,255),e[f+2]=r()*255,e[f+3]=t[u]*255}let a=new An(e,256,256);return a.magFilter=qt,a.minFilter=Cn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function R1(i,e,t){let n=t?9e3:1900,r=t?new ot:new Qn,s=t?at:rn,o=new s(new Float32Array(n*4),4).setUsage(Ut),a=new s(new Float32Array(n*4),4).setUsage(Ut),l=new s(new Float32Array(n*4),4).setUsage(Ut);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),t?(r.setAttribute("position",new at(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new et([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new Mt({transparent:!0,depthWrite:!1,uniforms:e,vertexShader:`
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
   }`}),u=t?new _r(r,c):new tt(r,c);u.frustumCulled=!1,u.renderOrder=t?5:4,i.add(u);let f=0,d=0;return{add(p,x,y,g,h,b,w,m,v,_,A){let T=f++%n;o.setXYZW(T,p,x,-y,e.clock.value-A),a.setXYZW(T,g,h,b,w),l.setXYZW(T,t?ti()**.68:ti(),m,v,_),d++},update(){if(!d)return;let p=yl(n,f);t?r.setDrawRange(0,p):r.instanceCount=p;for(let x of[o,a,l])x.needsUpdate=!0;d=0},clear(){f=d=0,t?r.setDrawRange(0,0):r.instanceCount=0}}}function V_(i,e){let n=new ot,r=new Uint16Array(2200*6),s=new at(new Float32Array(2200*12),3).setUsage(Ut),o=new at(new Float32Array(2200*16),4).setUsage(Ut);for(let d=0;d<2200;d++){let p=d*4;r.set([p,p+1,p+2,p+2,p+1,p+3],d*6)}n.setIndex(new at(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new Mt({transparent:!0,uniforms:e,depthWrite:!1,side:wt,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new tt(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(d,p,x,y){let g=p.x+x*.302*p.cy,h=p.s-x*.302*p.sy;s.setXYZ(d,g,Ue(g,h)+.023,-h),o.setXYZW(d,x,p.travel,e.clock.value,y)}return{add(d,p,x){let y=c++%2200*4;f(y,d,-1,x),f(y+1,d,1,x),f(y+2,p,-1,x),f(y+3,p,1,x),u=!0},update(){u&&(n.setDrawRange(0,yl(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function I1(i){let e={cloud:{value:k_()},clock:{value:0},px:{value:720},pace:{value:new V},sun:{value:new V(42,29,-33).normalize()}},t=R1(i,e,!1),n=R1(i,e,!0),r=V_(i,e),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,e.clock.value=0,t.clear(),n.clear(),r.clear()}function u(f,d,p,x,y=f.i===0){if(d<=0)return;let g=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let h=ef(f.yaw),b=O_(f.yaw),w=f.model===1||f.model===3?1.37:1.327;y&&e.pace.value.set(f.vx,f.vy,-f.v*b);let m=Be((hd(f.x-At(f.s))-jt(f.s)+2)/4,0,1),v=Be((f.vx-f.v*h)/6,-1,1),_=Be(hd(v)+hd(f.steer)*.42,0,1.35),T=Be(f.v/46,0,1.19)*(.86+m*.64+f.boost*.33+_*.44)*(1-Ii(f.s)*.66);for(let S=0;S<4;S++){let M=x?.[S],R=f.i*4+S,I=M?.d??(S<2?-1:1),E=M?.z??(S%2?w:-w),C=E>0,F=M?.contact,O=F?.x??f.x+I*.93*b-E*h,H=F?.s??f.s-E*b-I*.93*h,X=F?.y??Ue(O,H),ye=F?.load??1;if((F?F.gap>.052||ye<=0:f.y-E*ef(f.pitch)+I*.93*ef(f.roll)-X>.237)||f.v<1.6&&!g){s[R]=null;continue}let he=s[R],le=he?z_(H-he.s,O-he.x):0;(le>9||he&&H<he.s)&&(he=null);let ne=he?he.travel+le:0,_e=(g||!he&&(f.land>.135||ye>1.48))&&e.clock.value-(a[R]??-1)>.16;_e&&(a[R]=e.clock.value);let se=s[R]={x:O,s:H,sy:h,cy:b,travel:ne,y:X},W=Be(.42+.58*ye+.21*I*v,.33,1.38);he&&le>.002&&r.add(he,se,(C?.84:.34)*(.78+m*.29+_*.21)*W);let k=(he?le:yl(f.v*d,.6))*W,ae=yl(1.65,(C?1:.56)*T*W),ge=Math.floor(ti()+k*(y?7.6:p?2.9:1.17)*(C?1:.42)+(_e?y?18:p?9:4:0)),Se=p?Math.floor(ti()+k*(y?68:7)*(C?1:.24)*(1+_*.33)+(_e?y?138:39:0)):0;for(let Te=0;Te<ge+Se;Te++){let pe=Te>=ge,P=pe||ti()<(y?.71:C?.52:.37),ue=he&&!_e?ti():0,xe=(ti()-.5)*.36,De=O+(he?(he.x-O)*ue:0)+xe*b,we=H+(he?(he.s-H)*ue:0)-xe*h,Pe=X+(he?(he.y-X)*ue:0),Le=ti(),Ie=(_e?1.85:.5+ae)*(.32+.68*Le),We=P?(.17+.38*Le)*f.v:0,Qe=(I*(C?3.2:3.85)+(ti()-.5)*4.2+v*2.9)*Ie,z=(C?ti()*6:ti()*4-6)*Ie-We,D=Qe*b-z*h,ie=Qe*h+z*b,G=(pe?5.14:P?4.2:3.25)*Ie+We*ef(f.pitch),re=pe?.23+.39*Le:P?.29+.31*Le:1.28+ti()*.84,J=pe?.007+.025*ti()**3:(P?.62:1.27)*(.64+ti()*.66)*(_e?1.38:1),Ae=pe?.91:(P?.81:y?.263:.323)*yl(1.2,ae+.14)*(p?1:1.18);(pe?n:t).add(De,Pe+.095,we,D,G,ie,re,J,Ae,+P,(_e?0:ue-1)*d)}}}return{emit:u,clear:c,update(f,d){l||(l=i.children.find(p=>p.isDirectionalLight)),l&&e.sun.value.subVectors(l.position,l.target.position).normalize(),e.clock.value+=f,e.px.value=d,t.update(),n.update(),r.update()}}}var{PI:dd,sin:ts,cos:_l,abs:ca,random:G_,max:ur,min:Bs}=Math,P1=V;function H_(i,e){let t=document.createElement("canvas");t.width=t.height=i,e(t.getContext("2d"),i);let n=new yn(t);return n.colorSpace=Et,n}function W_(i){let e=new ys().load("sky.webp",r=>{let s=document.createElement("canvas");s.width=1024,s.height=512;let o=s.getContext("2d");o.drawImage(r.image,0,0,1024,301);let a=o.createRadialGradient(660,176,1,660,176,58);a.addColorStop(0,"#fffdea"),a.addColorStop(.17,"#fff4d6cd"),a.addColorStop(1,"#fff4d600"),o.fillStyle=a,o.fillRect(600,116,120,120);let l=o.createLinearGradient(0,251,0,407);l.addColorStop(0,"#e2b184"),l.addColorStop(1,"#ae7855"),o.fillStyle=l,o.fillRect(0,252,1024,260);let c=new yn(s);c.mapping=Co,c.colorSpace=Et,i.environmentIntensity=.24,i.environment=c});e.colorSpace=Et,e.wrapS=Ki;let t=new Mt({side:En,depthWrite:!1,uniforms:{photo:{value:e}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;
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
 }`}),n=new tt(new ln(1120,44,28),t);return n.renderOrder=-10,n.frustumCulled=!1,i.add(n),n}function X_(i){let e=new gs(1,1,tr),t=new _i(1,1,{depthTexture:e,samples:0,colorSpace:Et}),n=new _o,r=new bs(-1,1,1,-1,0,1),s={frame:{value:t.texture},depthMap:{value:e},px:{value:new ke},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Mt({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new tt(new Ot(2,2),o)),(a,l,c,u)=>{let{width:f,height:d}=i.domElement,p=f*d>36e5?0:Bs(2,i.capabilities?.maxSamples||0);t.samples!==p&&(t.dispose(),t.samples=p),t.setSize(f,d),s.px.value.set(1/f,1/d),s.focal.value=.5*d*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(t),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function D1(i,e,t=null){let n=new _o,r=new wn(63,1,.14,1500),s=W_(n),o=C1(n),a=x1(n),l=I1(n),c=m1(n);n.fog=new za(16766629,.00345);let u=new Ja(16771271,3.2);n.add(u,u.target,new Za(15201279,14788728,1.25)),e.shadowMap.enabled=!0,e.shadowMap.type=Ka,u.castShadow=!0,u.shadow.mapSize.set(2048,2048),Object.assign(u.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),u.shadow.normalBias=.014,u.shadow.bias=-11e-5,i.replaceChildren(e.domElement);let f=H_(64,C=>{let F=C.createRadialGradient(32,32,1,32,32,32);F.addColorStop(0,"#fff"),F.addColorStop(.55,"#ffffffb0"),F.addColorStop(1,"#ffffff00"),C.fillStyle=F,C.fillRect(0,0,64,64)}),d=new vn(new Ot(1,1).rotateX(-dd/2),new bt({map:f,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),p=new Pt;d.frustumCulled=!1,d.instanceMatrix.setUsage(Ut),d.renderOrder=-1,n.add(d);let x=X_(e),y=p1(n),g=[],h=0,b=0,w=0,m=0,v=1,_=!1,A=0,T,S;function M(C,F=0,O=!1){v=1,m=0,A=0,O!==_&&(_=O,u.shadow.mapSize.setScalar(Bs(e.capabilities.maxTextureSize,O?4096:2048)),u.shadow.map?.dispose(),u.shadow.map=null),T?.detach(),S?.detach();for(let H of g)n.remove(H.group,H.shade),H.shade.geometry.dispose(),H.shade.material.dispose(),H.dispose?.();y.reset(),l.clear(),w=b=h=0,g=C.list.map(H=>{let X=r1(H.model,H.i===F,H.i===F?H.shockColor:null,C.series||0,!!t&&H.i===F);return X.shade=new tt(new Ot(3.8,5.85,5,8).rotateX(-dd/2),new bt({color:4661526,map:f,depthWrite:!1,transparent:!0})),n.add(X.group,X.shade),X}),C.service&&(T??=T1(),T.attach(g[F].group),S??=v1(),S.attach(g[F].group))}let R=new P1,I=new P1;function E(C,F,O,H,X=null){let ye=innerWidth,q=innerHeight,he=Bs(3840/ye,2160/q,(e.capabilities.maxTextureSize||4096)/ur(ye,q)),le=_||X?.capture?he:Bs(ur(1,devicePixelRatio),he)*v;(e.domElement.width!==Math.floor(ye*le)||e.domElement.height!==Math.floor(q*le))&&e.setDrawingBufferSize(ye,q,le),o(F.s,F.x),t||a(C,F,O),c(C,F,O);let ne=F.y,_e=F.s,se=F.x;u.position.set(se+42,ne+29,-_e-33),u.target.position.set(se,ne,-_e),C.service&&(T.update(C.service,F),S.update(C.service,F,!X&&H===0&&C.service.active)),y.step(C,F,g,O),d.count=0;for(let Te of C.list){let pe=g[Te.i];if(pe.group.visible=pe.shade.visible=!Te.out&&ca(Te.s-_e)<290&&ca(Te.x-se)<290&&(!Te.done||Te===F),Te.reboot||Te.out){pe.group.visible=pe.shade.visible=!1,y.tumble(Te,pe,O);continue}if(!pe.group.visible)continue;pe.update(Te,O,C.t);let P=Ue(Te.x,Te.s),ue=pe.shade.geometry.attributes.position,xe=ts(Te.yaw),De=_l(Te.yaw);for(let we=0;we<ue.count;we++){let Pe=ue.getX(we),Le=ue.getZ(we);ue.setY(we,Ue(Te.x+Pe*De-Le*xe,Te.s-Pe*xe-Le*De)-P)}if(ue.needsUpdate=!0,pe.shade.position.set(Te.x,P+.048,-Te.s),pe.shade.rotation.y=-Te.yaw,pe.shade.material.opacity=.73/(1+ur(0,Te.y-P)*2.5),ca(Te.s-_e)<50)for(let we of pe.tires){let Pe=we.contact;if(!Pe||Pe.gap>.22)continue;let Le=Math.sqrt(1-Pe.gap/.22)*(.86+.14*Bs(Pe.load,1.6));p.position.set(Pe.x,Pe.y+.035,-Pe.s);let Ie=Math.atan2(Ue(Pe.x,Pe.s+.38)-Ue(Pe.x,Pe.s-.38),.76),We=Math.atan2(Ue(Pe.x+.27,Pe.s)-Ue(Pe.x-.27,Pe.s),.54);p.rotation.set(Ie,-Te.yaw-(we.z<0?Te.steer*.37:0),We,"XZY"),p.scale.set(.69*Le,1,.91*Le),p.updateMatrix(),d.setMatrixAt(d.count++,p.matrix)}ca(Te.s-_e)<130&&ca(Te.x-se)<130&&l.emit(Te,O,ca(Te.s-_e)<24,pe.tires,Te===F)}d.instanceMatrix.needsUpdate=!0,l.update(O,q*le*.89);let W=1-Math.exp(-O*7);w+=(F.yaw*.78+Math.atan2(F.vx,Math.max(F.v,4))*.13-w)*W;let k=Be((F.v-10)/55,0,1);h+=(F.boost-h)*W;let ae=H===1?13.1:H===4?7.35+.49*k+.4*h:10.36+.48*k+.29*h,ge=H===1?6.07:H===4?2.83+.25*k:3.98+.32*k,Se=.091*y.shake+.049*F.hit+.034*F.land;if(X){let Te=X.angle-F.yaw,pe=X.dist*Math.cos(X.elev),P=se+pe*ts(Te),ue=_e-pe*_l(Te);r.position.set(P,ur(ne+1.05+X.dist*ts(X.elev),Ue(P,ue)+.22),-ue),R.set(se,ne+1.03,-_e)}else if(H===2)r.position.set(se+8.93,ne+1.33,-_e+3.2+2.8*ts(C.t*1.12)),r.position.y=ur(r.position.y,Ue(r.position.x,-r.position.z)+.32),R.set(se,ne+1.03,-_e+.55);else if(H===3){let Te=Be(C.t/5.8,0,1),pe=12+ts(dd*Te)*4;r.position.set(se-pe,ur(Ue(se-pe,_e+18-35*Te)+1.5,ne+1.45),-_e-18+35*Te),R.set(se,ne+1.02,-_e-.47)}else{let Te=se-ae*ts(w),pe=_e-ae*_l(w),P=ur(ne+ge+.16*h,Ue(Te,pe)+1.34);for(let xe=2;xe<6;xe++){let De=xe/6,we=Ue(se+De*(Te-se),_e+De*(pe-_e));P=ur(P,ne+1+(we+.48-ne-1)/De)}r.position.set(Te,P,-pe);let ue=Ue(se+ts(w)*14,_e+14*_l(w))-Ue(se,_e);b+=(Be(ue*.52,-1.12,1.07)-b)*W,R.set(se+ts(w)*11,ne+1.28+b-ur(0,P-ne-ge-.16*h)*11/ae,-_e-11*_l(w))}X||y.follow(F,r,R),X||(r.position.y+=Se*(G_()-.5)*4),r.fov=X?34:H===3?23:H===2?40:(H===1?64:H===4?54:58)+k*8.5+h*5.5,!X&&H===0&&C.service?.active&&!F.out&&!F.done&&!F.reboot&&T.view(r,R,ye/q,C.service.elapsed),t&&(r.aspect=ye/q,t.view(r,R,g[0].group,O)),r.aspect=ye/q,r.updateProjectionMatrix(),r.lookAt(R),!X&&!t&&r.rotateZ(-F.steer*.022),s.position.copy(r.position),y.update(O,r),X||v>.72?x(n,r,X||H===2||H===3?0:k*k*.009+h*.024,C.t):e.render(n,r),!_&&!X&&O>.001&&(m=m*.95+Bs(.08,O)*.05,A++,A>42&&m>.031&&v>.53&&(v=ur(.53,v*.84),A=0,m=.019),A>220&&m<.018&&v<1&&(v=Bs(1,v/.84),A=0,m=.021))}return{quality:!0,reset:M,replay(){w=b=h=0,y.reset(),l.clear()},draw:E,project(C){return I.set(C.x,C.y+3,-C.s).project(r),I.z<1&&I.z>0?[(I.x+1)*innerWidth/2,(1-I.y)*innerHeight/2]:null}}}function L1(i,e){let t=document.createElement("div"),n=document.createElement("div");t.id="deck",n.id="hands",i.append(t,n);let r=on.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",t.append(a),a});return()=>{let s=e.pilot&&e.mode==="eyes";if(t.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(e.yaw),u=Math.cos(e.yaw),f=Math.cos(e.pitch),d=Math.sin(e.pitch);function p(b,w){b-=e.x,w-=e.z;let m=u*b+c*w,v=c*b-u*w+.065,_=.51+e.bob,A=v*f+_*d;return[o*.5*A+l*m,a*.5*A+l*(_*f-v*d),0,A]}let x=p(-1.215,-2.16),y=(b,w)=>p(b-1.215,w-2.16).map((m,v)=>m-x[v]),g=[...y(.0025,0),...y(0,.0025),0,0,1,0,...x];t.style.transform="matrix3d("+g.join(",")+")",e.marks=on.map(([b,w],m)=>{r[m].className=e.fix[m]===3?"fixed":m===e.target?"hot":"";let[v,_,,A]=p(b,w);return[100*v/A/o,100*_/A/a,A<.01?2:.5]});let h=Math.round(e.hit*11);return n.style.backgroundPosition=h%3*50+"% "+Math.floor(h/3)*100/3+"%",n.style.transform="translateY("+((.724-e.pitch)*l+e.bob*a)+"px)",!0}}var{abs:Os,cos:tf,sin:Zt,min:ni,max:Jn,PI:Dr,random:Ri,floor:Pn}=Math,Ye="#10171d",tn="#37404a",St="#a6b0ac",Kn="#fff4d4",ns="#ff4917",U1=as.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ii=i=>{let e=Zt(i*834.127)*6173.54;return e-Pn(e)},F1=["07","21","46","13","88"];function N1(i,e=!0){let t=new Image,n=0,r=!1;t.onload=()=>{r=!0},t.src="rigs.webp";let s=L=>"#"+(L.shockColor??Xs[Tl[n][L.model]]).toString(16).padStart(6,"0");function o(L,Y){let B=Y?1.06:1.23;l.drawImage(t,480*(n-1),280*(L.model+(Y?5:0)),480,280,-2.4*B,-2.65*B,4.8*B,2.8*B)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1});i.replaceChildren(a);let c,u,f,d,p,x,y,g=0,h=!1,b,w,m,v=(L,Y,B,ee,U)=>{l.fillStyle=L,l.fillRect(Y,B,ee,U)};function _(L,...Y){l.beginPath(),l.moveTo(Y[0],Y[1]);for(let B=2;B<Y.length;B+=2)l.lineTo(Y[B],Y[B+1]);l.closePath(),l.fillStyle=L,l.fill()}function A(L,Y,...B){l.beginPath(),l.moveTo(B[0],B[1]);for(let ee=2;ee<B.length;ee+=2)l.lineTo(B[ee],B[ee+1]);l.lineWidth=Y,l.strokeStyle=L,l.stroke()}function T(L,Y,B,ee,U=ee){l.fillStyle=L,l.beginPath(),l.ellipse(Y,B,ee,U,0,0,2*Dr),l.fill()}function S(L,Y,B,ee,U){l.save(),l.translate(Y,B),l.scale(ee/64,ee/64),l.fillStyle=U,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(L,0,0),l.restore()}function M(L,Y,...B){let ee=l.createLinearGradient(0,L,0,Y);return B.forEach((U,$)=>ee.addColorStop($/(B.length-1),U)),ee}function R(){let L=document.createElement("canvas");L.width=L.height=96;let Y=L.getContext("2d");for(let B=0;B<44;B++){let ee=27+Ri()*42,U=27+Ri()*42,$=6+Ri()*21,j=Y.createRadialGradient(ee,U,0,ee,U,$);j.addColorStop(0,"#ffedc048"),j.addColorStop(.6,"#ffcf8a20"),j.addColorStop(1,"#ee994400"),Y.fillStyle=j,Y.fillRect(ee-$,U-$,$*2,$*2)}return L}let I=R(),E=new Image;E.src="sky.webp";let C=new Image,F;C.onload=()=>{let L=document.createElement("canvas");L.width=L.height=512;let Y=L.getContext("2d");Y.drawImage(C,0,0,512,512);let B=Y.getImageData(0,0,512,512);for(let ee=0;ee<B.data.length;ee+=4){let U=127+(B.data[ee+1]-174)*2;B.data[ee]=B.data[ee+1]=B.data[ee+2]=U}Y.putImageData(B,0,0),F=l.createPattern(L,"repeat")},C.src="sand.webp";function O(){if(v(M(-u*.07,y+u*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,c,u),E.naturalWidth){let L=Jn(c*1.62,u*2.9),Y=L*E.naturalHeight/E.naturalWidth,B=h?.1+.04*Zt(b.s*.007):Be(.08+g*.32,-.46,.46);l.drawImage(E,(c-L)*(.5+B),y-.844*Y,L,Y)}for(let L=0;L<3;L++){l.beginPath(),l.moveTo(0,u);for(let Y=0;Y<c+32;Y+=32){let B=Y/u+g*.83+(h?b.s*.007:b.x*.003);l.lineTo(Y,y+u*(.024*L+.023+.023*Zt(B*6+L*5)+.013*Zt(B*17+1.3*L)))}l.lineTo(c,u),l.fillStyle=["#da985e","#c18149","#e6a35c"][L],l.fill()}v(M(y-.13*u,y+.1*u,"#ffcc8c00","#ffd19a38","#ffc67500"),0,y-.13*u,c,.23*u)}function H(L,Y,B){if(h)return[c*.51+(B-b.s)*w,m+(b.y-Y)*w,w];let ee=B-p;if(ee<=.28)return null;let U=f/ee;return[c*.5+(L-d)*U-f*g,y+(x-Y)*U,U]}function X(L){return!b||L.s<b.s-2||L.s>b.s+240?null:H(L.x,L.y+2.91,L.s)?.slice(0,2)||null}function ye(L){let Y=At(L),B=jt(L);for(let ee of[-1,1]){let U=Y+ee*B,[$,j,Z]=H(U,Ue(U,L),L);$<-Z||$>c+Z||(v(Ye,$-.072*Z,j-1.8*Z,.144*Z,1.8*Z),v(Kn,$-.085*Z,j-1.56*Z,.17*Z,.38*Z),v(ns,$-.085*Z,j-1.84*Z,.17*Z,.31*Z),L%48===0&&(v(Ye,$-.04*Z,j-4.9*Z,.08*Z,3.46*Z),_(ns,$,j-4.9*Z,$+ee*Z,j-4.75*Z,$+ee*Z,j-2.5*Z,$,j-2.72*Z),_(Kn,$,j-4.26*Z,$+ee*Z,j-4.11*Z,$+ee*Z,j-3.46*Z,$,j-3.61*Z)))}}function q(L){let Y=At(L),B=jt(L)+1,[ee,U,$]=H(Y,Ue(Y,L),L);l.save(),l.translate(ee,U),l.scale($,$),v(Ye,-B-.48,-9.8,B*2+.96,2.19),v(ns,-B-.48,-7.76,B*2+.96,.18);for(let j of[-1,1]){v(Ye,j*B-.48,-9.8,.96,11);for(let Z=0;Z<5;Z++)v(ns,j*B-.48,-7+Z*1.54,.96,.66);for(let Z=0;Z<7;Z++)for(let ce=0;ce<4;ce++)(Z+ce)%2&&v(Kn,j*(B-.5*Z)-.25,-9.8+ce*.51,.51,.51)}S(L===46?"DUST  RIOT":L===Sn?"FINISH":L/1e3+" KM",0,-8.12,1.71,Kn),l.restore()}let he=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],le=!1;function ne(L){let Y=At(L),B=jt(L),ee=[],U=Os(b.x-Y);for(let $ of he){let j=Os($)<=16?$*B/16:$+Math.sign($)*(B-16),Z=Y+(Os($)===450?Math.sign($)*Jn(450,U+460):j);ee.push(H(Z,Ue(Z,L),L))}if(le){let $=ee[22],j=ee[0],Z=[];for(let ce of[-1,1]){let Q=[ee[11+ce*5]];for(let de=14;de<=246;de+=8){let Fe=Y+ce*de;Q.push(H(Fe,Ue(Fe,L),L))}Q.push(ce<0?j:$),Z.push(Q)}ee.bands=Z}return ee}function _e(L,Y,B,ee,U,$){let[j,Z,ce]=L[B],[Q,de,Fe]=Y[B];_($,j+ce*ee,Z,j+ce*(ee+U),Z,Q+Fe*(ee+U),de+.65,Q+Fe*ee,de+.65)}function se(L,Y,B){let ee=Ii(L),U=At(L),$=Ue(U,L+1)-Ue(U,L),j=Be((L-b.s)/270,0,.79);for(let Z of Y.bands?[-1,0,1]:[-1]){let ce=Z<0?Y:Y.bands[Z],Q=Z<0?B:B.bands[Z];for(let de=Z<0&&Y.bands?6:0;de<(Z<0&&Y.bands?16:ce.length-1);de++){let[Fe,Ne]=ce[de],[Re,ze]=ce[de+1],[Je,Ke]=Q[de],[Ze,Xt]=Q[de+1];if(Jn(Fe,Re,Je,Ze)<0||ni(Fe,Re,Je,Ze)>c||ni(Ne,ze,Ke,Xt)>u)continue;let Ur=Z<0&&de>=6&&de<16,Fr=Re===Fe?0:(ze-Ne)/(Re-Fe),Yi=Be($*-.54+Fr*.31+(Ur?-.135:.003)+.032*Zt(de*.83+L*.034)+.03*ii(L),-.3,.17),un="rgb("+Pn(236+Yi*121+ee*3)+","+Pn(166+Yi*144+ee*51+j*24)+","+Pn(93+Yi*106+ee*84+j*40)+")";_(un,Fe-.75,Ne-.35,Re+.75,ze-.35,Ze+.75,Xt+1,Je-.75,Ke+1)}}if(F&&L-b.s<28&&Y[11][1]<u&&B[11][1]>0){let Z=(Y[11][2]+B[11][2])*.5,ce=Jn(.2,B[11][1]-Y[11][1]);l.save(),l.beginPath();for(let[Re,ze]of Y)l.lineTo(Re,ze);for(let Re=B.length-1;Re>=0;Re--)l.lineTo(B[Re][0],B[Re][1]);l.clip(),l.globalCompositeOperation="overlay",l.globalAlpha=.52*(1-Be((L-b.s)/28,0,1));let Q=c*.5-f*g-d%7*Z,de=B[11][1]+L%7*ce,Fe=Z*7/512,Ne=ce*7/512;l.translate(Q,de),l.scale(Fe,Ne),v(F,-Q/Fe,-de/Ne,c/Fe,u/Ne),l.restore()}if(L-b.s<95){for(let Z of[8,11,14])for(let ce of[-1,1]){let Q=1.02*ce+Zt(L*.023+Z*.61)*.54;_e(Y,B,Z,Q,.42,"#64371f37"),_e(Y,B,Z,Q+.42,.081,"#ffe4a33f")}for(let Z=0;Z<(L-b.s<25?18:2);Z++){let ce=7+Pn(ii(L*3+Z)*9),[Q,de,Fe]=Y[ce],Ne=ii(L+11*Z)*3-.6;v(Z%2?"#793c2833":"#ffe1a659",Q+Ne*Fe,de,.11*Fe+.1,.022*Fe+.35)}}if(L%5===0){let Z=ii(L+3)>.5?1:-1,ce=U+Z*(jt(L)+1+ii(L+2)*18),[Q,de,Fe]=H(ce,Ue(ce,L),L),Ne=Fe*(.22+ii(L)*1.25);Q>-Ne&&Q<c+Ne&&(T("#9f542a8c",Q-Ne*.5,de,Ne*1.29,Ne*.18),_("#794736",Q-Ne,de,Q-.5*Ne,de-Ne*.71,Q+Ne*.4,de-Ne*.82,Q+Ne,de-.11*Ne,Q+.47*Ne,de+Ne*.09),_("#c77d4f",Q-.5*Ne,de-Ne*.71,Q+.41*Ne,de-Ne*.83,Q+Ne,de-.1*Ne,Q-.03*Ne,de-.29*Ne))}L%16===0&&ye(L),(L===46||L>0&&L<=Sn&&L%1e3===0)&&q(L)}let W=[],k=[],ae=0;function ge(L){for(let Y of L.list){let B=W[Y.i]??={};Y.round>0&&B.round!==Y.round&&(B.fired=L.t),B.round=Y.round,B.age=Y.round&&!Y.reboot&&!Y.out?Jn(0,L.t-B.fired):1/0}}function Se(L,Y,B,ee){if(!e||Y<8)return;let U=fr(L.model),$=U==="rocket",j=U==="twin",Z=W[L.i].age,ce=da(L),Q=L.ammo?ce===3?"#ffe955":ce===2?"#ff9222":"#a2edff":ns,de=!$&&Z<.068?H(L.x+L.dx,L.y+1.91+L.dy,L.s+L.beam):null;for(let Fe of j&&!h?[-1,1]:[0]){let Ne=!Fe||Fe===(L.round%2?1:-1),Re=Ne?Jn(0,1-Z/.103):0,ze=h?1.04:B*.76+Fe*.99,Je=h?[-1.68,-1.56,-1.47,-1.48][n]:ee+(j?.1:0);if(l.save(),l.translate(ze,Je),h){if(A(Ye,.09,-.19,.32,.03,-.06,.49,.22),A(St,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Re*.12,0),$){v(Ye,-.21,-.227,1.4,.455),v(M(-.21,.2,St,tn,Ye),-.18,-.21,1.42,.42);for(let Ke of[-.19,.16,.83,1.16])v(Ye,Ke,-.25,.11,.5);for(let Ke=0;Ke<3;Ke++)A("#ff9c22",.05,.39+Ke*.14,.081,.5+Ke*.14,-.081);v(St,1.2,-.24,.09,.48)}else{let Ke=j?.12:.19;v(Ye,-.22,-Ke,.71,Ke*2),v(St,-.19,-Ke,.67,.036),v(Ye,.46,-Ke*.42,.94,Ke*.84),v(St,.59,-Ke*.36,.8,.025);for(let Ze=0;Ze<5;Ze++)v(tn,.52+.086*Ze,-Ke*.65,.05,Ke*1.3);v(tn,1.29,-Ke*.6,.19,Ke*1.2);for(let Ze=0;Ze<4;Ze++)v("#c7934e",-.15+Ze*.069,-Ke*.6,.042,Ke)}v(Q,.19,-.054,.057,.07),l.translate($?1.31:1.49,0)}else{let Ke=j?-.57*Fe:0;for(let Ze of[-1,1])A(Ye,.074,Ze*.063,0,Ke+Ze*.086,.68),A(St,.021,Ze*.063,0,Ke+Ze*.086,.68);if(l.translate(0,Re*.082),$){v(Ye,-.32,-.28,.64,.42),T(Ye,0,-.31,.24,.2),T(St,0,-.31,.203,.17),T(Ye,0,-.31,.165,.136),T(tn,0,-.11,.35,.31),T(St,0,-.11,.29,.265),T(Ye,0,-.11,.26,.233),T("#452621",0,-.11,.21,.179);for(let Ze=0;Ze<8;Ze++)T("#f6bd60",tf(Ze*Dr/4)*.309,-.11+Zt(Ze*Dr/4)*.273,.02);v(Q,-.1,.071,.2,.039)}else{let Ze=j?.124:.22;if(v(Ye,-.084,-.38,.168,.39),v(tn,-.11,-.43,.22,.118),v(St,-.108,-.43,.216,.025),v(Ye,-Ze,-.24,2*Ze,.41),v(tn,-Ze+.02,-.215,2*Ze-.04,.33),v(St,-Ze+.03,-.195,2*Ze-.06,.03),v(Q,-Ze*.54,-.098,Ze*1.08,.046),!j)for(let Xt=0;Xt<4;Xt++)v("#ddb45d",Ze+.01,-.15+Xt*.065,.101,.046)}l.translate(0,$?-.51:-.435)}if(Ne&&Z<.068){if(de){let Ze=l.getTransform(),Xt=a.width/c;l.save(),l.setTransform(Xt,0,0,Xt,0,0),A("#ff7829c2",j?3:5,Ze.e/Xt,Ze.f/Xt,de[0],de[1]),A("#fff9be",j?1:2,Ze.e/Xt,Ze.f/Xt,de[0],de[1]),l.restore()}let Ke=($?.44:j?.19:.28)*(.66+Re*.42);T("#ff862886",0,0,Ke*1.32),T("#ffe05a",0,0,Ke*.75),T(Kn,0,0,Ke*.46)}if(!$&&Ne&&Z<.28){let Ke=Z,Ze=Fe||1;l.translate(Ze*(.22+3*Ke)*(h?-1:1),.4-3*Ke+9*Ke*Ke),l.rotate(Ke*29),v("#f1b954",-.069,-.027,.138,.054),v(Kn,-.06,-.021,.1,.012)}l.restore()}}function Te(L,Y){let B=Q=>H(L.rx+(L.ex-L.rx)*Q,L.ry+(L.ey-L.ry)*Q,L.rs+(L.es-L.rs)*Q),ee=B(Y),U=B(Jn(0,Y-.07));if(!ee||!U)return;let[$,j,Z]=ee;if($<-3*Z||$>c+3*Z||j<-3*Z||j>u+3*Z)return;l.save();for(let Q=10;Q>0;Q--){if(Y<Q*.025)continue;let de=B(Y-Q*.025);if(!de||de[2]>u*.32)continue;let Fe=de[2]*(.21+Q*.065);l.globalAlpha=(11-Q)*.066,l.drawImage(I,de[0]-Fe,de[1]-Fe,2*Fe,2*Fe)}l.globalAlpha=1,A("#ff622baf",Jn(2,Z*.18),U[0],U[1],$,j),A("#fff496",Jn(1,Z*.077),U[0],U[1],$,j),l.translate($,j),l.rotate(Math.atan2(j-U[1],$-U[0]));let ce=Jn(Z,10);l.scale(ce,ce),_(Ye,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),v(St,-.21,-.08,.33,.057),T("#ff782195",-.2,0,.25),T(Kn,-.2,0,.105),l.restore()}function pe(L,Y){for(;ae<L.spent.length;){let B=Ln[L.spent[ae++]];k.push({x:B.x,s:B.s,y:Ue(B.x,B.s),t:0})}for(let B of L.list){let ee=W[B.i]??={};if(B.round&&B.rocketT>=0&&B.exploded!==B.round){let U=(L.t-B.rocketT)/.32;U>=0&&U<=1&&Te(B,U)}if(B.exploded&&B.exploded!==ee.exploded&&k.push({x:B.ex,y:B.ey,s:B.es,t:0}),ee.exploded=B.exploded,B.wreck&&ee.wreck!==B.wreck&&k.push({x:B.x,s:B.s,y:B.y,t:0,driver:!0}),B.det&&ee.det!==B.det&&k.push({x:B.tx,s:B.ts,y:B.ty,t:0}),B.use&&ee.use!==B.use&&B.used!==1&&k.push({x:B.ox,s:B.os,y:B.oy,t:0,kind:B.used}),B.used===1&&L.t-B.useT<.8){let U=Be((L.t-B.useT)/.8,0,1),$=H(B.ox+U*(B.tx-B.ox),B.oy+U*(B.ty-B.oy)+20*U*(1-U),B.os+U*(B.ts-B.os));$&&(T(Ye,$[0],$[1],$[2]*.24),T("#ff7821",$[0],$[1],$[2]*.17))}ee.wreck=B.wreck,ee.det=B.det,ee.use=B.use}for(let B=k.length-1;B>=0;B--){let ee=k[B],U=ee.t+=Y,$=ee.kind===3?4:ee.kind===2?.65:2.2;if(U>$){k.splice(B,1);continue}let j=H(ee.x,ee.y,ee.s);if(!j)continue;let[Z,ce,Q]=j;if(!(Z<-6*Q||Z>c+6*Q||Q>u*.5)){if(l.save(),l.translate(Z,ce),l.scale(Q,Q),l.globalAlpha=Be(($-U)*1.7,0,1),ee.kind===2)l.beginPath(),l.ellipse(0,0,22*U,4*U,0,0,Dr*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let de=0;de<16;de++){let Fe=(1+ii(23*de))*ni(1,.2+4*U),Ne=tf(de*2.4)*Fe*1.2,Re=-Fe*(1+.6*Zt(de))-U*2,ze=l.createRadialGradient(Ne,Re,0,Ne,Re,Fe*1.8);!ee.kind&&U<.5+.18*ii(de)?(ze.addColorStop(0,"#fffadc"),ze.addColorStop(.38,"#ffb911"),ze.addColorStop(.72,"#fc4300bd")):(ze.addColorStop(0,"#26242bd9"),ze.addColorStop(.51,"#504b49b3")),ze.addColorStop(1,"#52453700"),T(ze,Ne,Re,Fe*1.8)}if(ee.driver){l.translate(6*U,-1.3-Jn(0,U*(10-6*U))),l.rotate(U*6),A(Ye,.36,0,-.3,0,.37),T(St,0,-.57,.22);for(let de of[-1,1])A(Ye,.145,0,-.21,de*.52,-.36,de*.73,.06),A(tn,.18,0,.27,de*.32,.61,de*.46,1.02)}}l.restore()}}}let P=[[-.66,-1.045],[0,-.962],[.66,-1.045]],ue=[[0,-1.77],...P.map(([L,Y])=>[L+.42,Y-.101])],xe=L=>L<=0?0:L>=1?1:L*L*(3-2*L),De;function we(){let L=document.createElement("canvas");L.width=L.height=80;let Y=L.getContext("2d");for(let B=0;B<23;B++){let ee=19+ii(B+631)*42,U=19+ii(B+622)*42,$=9+ii(B+618)*10,j=Y.createRadialGradient(ee,U,0,ee,U,$);j.addColorStop(0,U<35?"#534e47ae":"#151418d4"),j.addColorStop(.58,"#27242675"),j.addColorStop(1,"#211d1f00"),Y.fillStyle=j,Y.fillRect(ee-$,U-$,$*2,$*2)}return L}function Pe(L){let Y=L>1?.065:0,B=M(-.14,.145,...L>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);_(B,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-Y,-.16,.126,-.237,.126,-.29,.067),A("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let ee=-1;ee<=1;ee++){let U=.066*ee;A(Ye,.043,-.159,U-.014,.141,U-.014),A(St,.011,-.135,U+.01,.153,U+.01)}for(let ee of[-1,1]){v(L>1?"#71351a":"#0a3583",.206*ee-.024,-.101,.048,.202);for(let U of[-.075,.075])T(Kn,.206*ee,U,.015)}L&&(T("#20141180",-.127,.007,.074,.063),A("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),A(Kn,.012,-.2,-.13,-.098,-.03,-.138,.025))}let Le=P.map(()=>({previous:0,lost:-10,fixed:-10})),Ie;function We(L,Y){let{clock:B,damage:ee}=L;for(let U=0;U<3;U++){let[$,j]=P[U],Z=ee[U],ce=Le[U],Q=U===0?-1:1,de=Z>=24?4:Z>=16?3:Z>=8?2:Z?1:0;L!==Ie?ce.lost=ce.fixed=-10:(Z>=24&&ce.previous<24&&(ce.lost=B),Z<ce.previous&&(ce.fixed=B)),ce.previous=Z;let Fe=B-ce.fixed,Ne=B-ce.lost;l.save(),l.translate($,j),l.lineJoin="round";let Re=L.active&&L.panel===U;if(v("#07101b",-.311,-.153,.622,.306),Re||Fe<.29){let ze=Fe<.29?"#78ffbf":"#ffbd40";for(let Je of[-1,1])A(ze,.034,Je*.2,-.16,Je*.315,-.16,Je*.315,.16,Je*.2,.16)}if(de>=2){for(let ze=-2;ze<=2;ze++)v(tn,.084*ze-.024,-.126,.048,.248);A("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),A("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),T("#ff5c1488",0,0,.126+.03*Zt(B*19),.084)}if(de<4){l.save();let ze=de===3;l.translate(0,(ze?-.144:de===2?-.042:0)-.09*Jn(0,1-Fe/.18)**2),l.rotate(Q*(ze?.46+.082*Zt(B*27):de===2?.108:0)),Pe(de),l.restore()}if(de>=2){De??=we();let ze=.64+ni(1,Y.v/67)*.52;for(let Je=0;Je<9;Je++){let Ke=(B*ze+Je/9+U*.31)%1,Ze=.26+Ke*(.46+.16*de),Xt=(U===1?-.33:Q*.5)*Ke;l.save(),l.globalAlpha=(.135*(de-1)+.07)*(1-Ke)**1.3,l.translate(Q*.196+Xt+Ke*.13*Zt(Je*32+B*6),-.055-Ke*(.79+de*.25)),l.rotate(Je*5.1+Ke*.8),l.drawImage(De,-Ze/2,-Ze/2,Ze,Ze),l.restore()}}if(Ne>=0&&Ne<.84){l.save(),l.globalAlpha=ni(1,(.84-Ne)*6),l.translate(Q*Ne*(U===1?1.75:2.7),Ne*(6.3*Ne-3.8)),l.rotate(Ne*12*Q);let ze=1+Ne*1.6;l.scale(ze,ze*tf(Ne*16)),Pe(3),l.restore();for(let Je=0;Je<4;Je++){let Ke=Ne*(Je+1)*1.65;T(St,Q*Ke*.8,Ne*Ne*7-Ke,.028)}}l.restore()}Ie=L,L.active&&Qe(L)}function Qe({elapsed:L,travel:Y,panel:B,hit:ee,from:U}){let[$,j]=ue[U+1],[Z,ce]=ue[B+1],Q=xe(Y),de=Z-$,Fe=ce-j,Ne=U===-1?5:3,Re=Y*Ne,ze=Zt(Re*2*Dr)*.024,Je="#144dcc",Ke="#eff7ff";l.save(),l.translate($+de*Q,j+Fe*Q),l.scale(.85,1),l.lineJoin=l.lineCap="round",T("#07102488",0,0,.44,.105);for(let un of[-1,1])for(let Dn of[-1,1]){let Vn=un*Dn>0?.5:0,pi=Pn(Re-Vn),ua=(Re-Vn-pi)/.43,Sl=pi<=0?0:pi===Ne?1:xe((pi+Vn-.29)/Ne),hf=pi<0?0:pi>=Ne-1?1:xe((pi+Vn+.71)/Ne),fa=Sl+(hf-Sl)*xe(ua)-Q,wl=pi>=0&&pi<Ne&&ua<1?.085*Zt(Dr*ua)**2:0,Hs=ni(Dn*(.36+.061*un)+fa*de,(1.31-$-de*Q)/.85),N=.096*un+fa*Fe-wl,oe=Dn*.386+fa*de*.4,ve=-.21+un*.069-wl*.55+ee*.029,be=[ze,-.136,oe,ve,Hs,N];A(Ye,.085,...be),A(un<0?tn:St,.044,...be),A(un<0?St:Ke,.042,oe,ve,oe*.5+Hs*.5,(ve+N)*.5),T(tn,oe,ve,.052),T(Ke,oe,ve,.027),T(Ye,Hs,N,.068,.033),T(St,Hs,N-.018,.053,.02)}let Ze=.048*ee+.008*Zt(L*12),Xt=.268+.042*Zt(L*16),Ur=L%1.4;A(Ye,.022,.117,-.2,Xt,-.63+Ze);let Fr=Ur<.14||Ur>.24&&Ur<.35;Fr&&T("#ff520063",Xt,-.63+Ze,.094),T(Fr?"#ff4d08":"#611d11",Xt,-.63+Ze,.041),Fr&&T("#fff6ad",Xt,-.64+Ze,.022),l.save(),l.translate(ze,Ze),l.rotate(ze*3),v(Ye,-.142,-.27,.284,.208),v(Je,-.116,-.246,.232,.153),S("42",0,-.112,.142,Ke);let Yi=M(-.467,-.23,Ke,"#b9d3ec","#44546b");A(Ye,.25,-.114,-.341,.114,-.341),A(Yi,.21,-.114,-.35,.114,-.35),A(Je,.053,-.163,-.433,.163,-.433);for(let un of[-1,1]){let Dn=un*.098,Vn=-.323;T(Ye,Dn,Vn,.099),T("#56f1ff",Dn,Vn,.066),T("#041023",Dn,Vn,.042),T(Ke,Dn-.022,Vn-.019,.017)}if(l.restore(),A(Ye,.077,.13,-.18,.26,-.13,.172,.082),A(Ke,.041,.13,-.18,.26,-.13,.172,.082),T(Je,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*ee),l.rotate(.97-1.24*ee),A("#663712",.06,.05,0,-.307,0),A("#ecbe7e",.038,.05,0,-.307,0),A("#10121a",.175,-.307,-.05,-.307,.05),A("#363b48",.139,-.307,-.051,-.307,.051),T("#171822",-.307,-.091,.082,.041),T(Je,0,0,.065),T(Ke,0,-.023,.039,.023),l.restore(),ee>.88){for(let un=0;un<7;un++){let Dn=un*.94,Vn=.11+.11*ii(un+Pn(L*24));A(un%2?Kn:"#ff9c19",.025,-.5,.1,-.5+Vn*tf(Dn),.1+Vn*Zt(Dn))}T("#fff6c0",-.5,.1,.066)}l.restore()}function z(L,Y){let[B,ee,U]=H(L.x,L.y,L.s),$=U1[L.model],j=Ue(L.x,L.s),Z=H(L.x,j,L.s);if(B<-4*U||B>c+4*U||ee<0||ee>u+4*U)return;l.save(),l.translate(...Z.slice(0,2)),l.scale(U,U),l.globalAlpha=Be(.71-(L.y-j)*.11,.1,.7),T("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(B,ee),l.scale(U,U);let ce=Be(L.roll,-.28,.28),Q=L.model===2?.21:L.model===1||L.model===3?-.12:0,de=Be((L.vx/Jn(8,L.v)-g)*.58,-.33,.33),Fe=.27*L.land*Zt(L.land*14)+.025*Zt(L.s*1.9)-ni(.13,L.air*.7);for(let Re of[-1,1]){l.save(),l.translate(Re*1.24,-.53-ce*Re),l.rotate(-ce*.55),v(Ye,-.34,-.45,.68,.96),v(tn,-.24,-.47,.49,.95);for(let ze=0;ze<10;ze++){let Je=-.46+(L.s*.78+ze*.1)%.98;_("#1a1a1e",-.35,Je,0,Je+.06,.35,Je,.35,Je+.064,0,Je+.117,-.35,Je+.064),A("#5f554a",.012,-.3,Je,0,Je+.06,.3,Je)}v("#c8995d6b",.26,-.41,.035,.82),l.restore(),A(Ye,.083,Re*.35,-.45,Re*1.29,-.51-ce*Re,Re*.67,-1.05),A(St,.033,Re*.35,-.47,Re*1.29,-.53-ce*Re),A(Ye,.118,Re*1.2,-.58-ce*Re,Re*.76,-1.25+Fe);for(let ze=0;ze<7;ze++){let Je=ze/7;A(ze%3?s(L):St,.044,Re*(1.14-.44*Je),-.58-ce*Re*(1-Je)-Je*(.65-Fe),Re*(1.25-.44*Je),-.65-ce*Re*(1-Je)-Je*(.65-Fe))}}if(l.translate(0,Fe),l.rotate(-ce),n&&r){Se(L,U,de,n===1?-2.49:n===2?-2.02:L.model===0?-2.67:-2.31),o(L,!1),Y&&We(Y,L);for(let Re of[-1,1]){let ze=Re*(n===1?.46:n===2?.164:.68);if(L.boost&&(_("#51e9ff",ze-.09,-.81,ze,.04+Zt(L.s)*.08,ze+.09,-.81),_(Kn,ze-.05,-.81,ze,-.32,ze+.05,-.81)),L.ram>1.34&&L.dir===Re){let Je=Re*(1+2.6*Zt((1.8-L.ram)*6.82));v(tn,0,-.89,Je,.16),v($,Je-.19,-1.1,.38,.62)}}l.restore();return}let Ne=-1.88-Q;Se(L,U,de,Ne-.07),v(Ye,-.88,-1.17,1.76,.74),_($,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),_("#112934",-.83,-1.27,de-.69,Ne,de+.69,Ne,.83,-1.27),_("#275063",de-.67,Ne,de+.4,Ne,-.78,-1.28);for(let Re of[-1,1])if(A(Ye,.1,.86*Re,-1.13,de+Re*.68,Ne),A(Ye,.065,-.66*Re,-1.25,de+Re*.62,Ne),A(St,.019,.89*Re,-1.21,de+.71*Re,Ne),v(Ye,Re*.83-.2,-1.15,.4,.22),v("#ff2312",Re*.83-.16,-1.11,.32,.105),v("#ffc477",Re*.83-.14,-1.1,.25,.026),T(St,Re*.6,-.71,.133),T(Ye,Re*.6,-.71,.097),L.boost&&(_("#51e9ff",Re*.69,-.7,Re*.6,-.12+Zt(L.s)*.08,Re*.49,-.7),_(Kn,Re*.65,-.7,Re*.6,-.32,Re*.55,-.7)),L.ram>1.34&&L.dir===Re){let ze=Re*(1+2.6*Zt((1.8-L.ram)*6.82));v(tn,0,-.89,ze,.16),v($,ze-.19,-1.1,.38,.62)}v(Ye,-.54,-1.23,1.08,.39);for(let Re=-4;Re<=4;Re++)v(St,Re*.107-.014,-1.17,.029,.27);if(v(tn,-.84,-.61,1.68,.102),v(St,-.84,-.62,1.68,.028),v(Ye,de-.82,Ne-.12,1.64,.17),v($,de-.8,Ne-.099,1.6,.084),[1,3,4].includes(L.model)){for(let Re of[-1,1])v(Re===1?tn:Ye,Re*.72,-1.64,.084,.33);v(Ye,-1.18,-1.76,2.36,.17),v($,-1.16,-1.75,2.32,.064)}v("#142535",-.28,-1.62,.56,.34),S(F1[L.model],0,-1.33,.33,Kn),A(St,.018,-.86,-1.37,-.22,-1.37),A("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Re of[-1,1]){A(Ye,.032,Re*.49,-.48,Re*.79,-.78,Re*1.11,-.78),A(St,.025,Re*.53,-.48,Re*.83,-.78),v("#e13a09",Re*.84-.15,-1.04,.29,.032),v(tn,de+Re*.72-.06,Ne-.17,.12,.088);for(let ze=0;ze<4;ze++)T(St,Re*(.31+.08*ze),-.53,.017)}if(A(Ye,.022,.82,-1.29,.97,-2.72),_(ns,.97,-2.72,1.51+Zt(L.s*.54)*.07,-2.49,.94,-2.38),L.model===0||L.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Re=M(-.5,.46,"#4f4842","#18181c","#352f2b");T(Re,0,0,.49);for(let ze=0;ze<24;ze++)l.rotate(Dr/12),v(ze%2?"#242429":"#393736",-.047,-.507,.093,.075);T(tn,0,0,.31),T(Ye,0,0,.253);for(let ze=0;ze<8;ze++)l.rotate(Dr/4),A(St,.023,0,0,0,.227);T("#676157",0,0,.112),T(Ye,0,0,.059);for(let ze of[-1,1])A("#a0804e",.04,-.42,ze*.41,.42,-ze*.41);l.restore()}L.hit>.29&&(l.globalAlpha=.3,v("#ff5d0a",-.91,-1.26,1.82,.61)),Y&&(l.globalAlpha=1,We(Y,L)),l.restore()}function D(L){let[Y,B,ee]=H(L.x,L.y,L.s),U=U1[L.model];l.save(),l.translate(Y,B),l.scale(ee,ee),l.rotate(-L.pitch);let $=.42*L.land*Zt(L.land*14);for(let j of[-1,1]){let Z=1.45*j;A(Ye,.12,Z,-.58,j*.62,-1.29+$);for(let ce=0;ce<7;ce++)A(ce%3?s(L):St,.06,Z-j*(ce*.11),-.66-ce*(.1-$/7),Z-j*(ce*.11+.11),-.51-ce*(.1-$/7))}l.save(),l.translate(0,$),n&&r?o(L,!0):(_(Ye,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),_("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),A(Ye,.07,-.59,-1.96,.24,-1.34),_(U,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),_(Ye,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),A(St,.06,-.91,-.69,.83,-.69),v(U,-.86,-2.09,1.38,.092),v(Kn,1.93,-1.2,.209,.122),v(ns,-1.91,-1.28,.14,.12),A(Ye,.026,-1.41,-1.14,-1.55,-2.93),_(ns,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),S(F1[L.model],-.21,-.94,.41,Kn)),Se(L,ee,0,0),l.restore();for(let j of[-1,1]){l.save(),l.translate(j*1.45,-.56+ni(.1,L.air)),l.rotate(L.s*1.7),T(Ye,0,0,.58),T(tn,0,0,.47),T(Ye,0,0,.41),T(U,0,0,.32),T(Ye,0,0,.27);for(let Z=0;Z<18;Z++)l.rotate(Dr/9),v("#363338",-.079,-.61,.164,.08),Z%2===0&&A(St,.028,0,0,0,.26);T(U,0,0,.088),l.restore()}l.restore()}let ie=[],G=[];function re(L,Y){let B=L.land>.19&&L.land>(G[L.i]||0)+.035;if(G[L.i]=L.land,!Y||L.v<2||L.air>.06)return;let ee=Os(L.s-b.s)<16,U=(1-Ii(L.s)*.52)*(.23+L.v/43+Os(L.steer)*.6),$=B?ee?95:13:Pn(Ri()+Y*(ee?122:25)*U);for(let j=0;j<$;j++){let Z=Ri()>.5?1:-1,ce=ee&&Ri()<.69,Q=(B?8.8:4.2*U)*Ri(),de=L.x+Z*1.23,Fe=L.s-1.38+Ri()*.39;ie.push({x:de,s:Fe,y:Ue(de,Fe)+.15,vx:L.vx*.37+Z*(1+Q),vy:Q*(ce?1:.38),vs:h?L.v*(B?.54:.34)-Ri()*5:-Ri()*3,t:0,r:ce?.014+Ri()*.045:.72+Ri()*.66,grit:ce})}}function J(L){let Y=[];for(let B of ie){if(B.t+=L,B.t>1.24||B.s<b.s-36||B.grit&&B.y<Ue(B.x,B.s))continue;B.x+=B.vx*L,B.y+=B.vy*L,B.s+=B.vs*L,B.vy-=L*(B.grit?9.81:1.25);let ee=H(B.x,B.y,B.s);if(!ee||B.s>b.s+164)continue;Y.push(B);let[U,$,j]=ee,Z=j*(B.r+(B.grit?0:B.t*2.51));$-Z>u||U+Z<0||U-Z>c||(B.grit?(l.globalAlpha=.8*(1-B.t/1.24),T("#8a441e",U,$,ni(2.2,Z*.47),ni(1.5,Z*.3))):(l.globalAlpha=(1-B.t/1.24)**2*(h?.57:.42),l.drawImage(I,U-Z,$-Z,2*Z,2*Z)))}ie=Y,l.globalAlpha=1}function Ae(L){let Y=Jn(0,L.y-Ue(L.x,L.s));w=ni(c/10.6,u/(7.25+.8*Y)),m=u*(.68-.36*Be(Y/8,0,1)),y=u*.49-Y*w*.29,O();let B=c/w;for(let ee=Pn(L.s-B);ee<=L.s+B;ee++){let U=H(L.x,Ue(L.x,ee),ee),$=H(L.x,Ue(L.x,ee+1),ee+1),j=(U[1]-$[1])/w,Z=Be(j*1.9,-.75,.75);_("rgb("+Pn(232+22*Z)+","+Pn(156+38*Z)+","+Pn(75+31*Z)+")",U[0]-.6,U[1],$[0]+.6,$[1],$[0]+.6,u,U[0]-.6,u),A("#ffdb8d",2,U[0],U[1],$[0],$[1]);for(let ce=1;ce<16;ce++){let Q=ii(ee+ce*2.16);v(ce%2?"#893d272c":"#ffcd7888",U[0]+Q*w,U[1]+($[1]-U[1])*Q+ii(ee*ce*.06)*u*.44,w*.062,1.6)}}if(F){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let ee=w*8/512,U=L.s%8*w;l.translate(-U,m),l.scale(ee,ee*.43),v(F,U/ee,0,c/ee,(u-m)/(ee*.43)),l.restore()}T("#59311d6e",c*.51,m+Y*w,w*2.4,w*.092),D(L)}function Me(L){let Y=H(L.x,Ue(L.x,L.s),L.s);if(!Y)return;let[B,ee,U]=Y;if(B<-U*3||B>c+U*3||ee<-U*4)return;let $={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[L.kind],j=Be((L.s-b.s)*.014,1,2.5);if(l.save(),l.translate(B,ee),l.scale(U,U),T("#491c1088",0,.04,1.45,.22),$){v($+"33",-.49,-6,.98,5),v(Ye,-.8,-1.35,1.6,1.35);for(let Z of[-1,1])v(tn,Z*.66-.07,-1.33,.14,1.28),v($,Z*.49-.035,-1.27,.07,1.16);v($,-.81,-1.3,1.62,.14),T(Ye,0,-2.4*j,.75*j),T($,0,-2.4*j,.68*j),S({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[L.kind],0,-2.09*j,.87*j,Ye)}else{if(L.kind==="tires")for(let Z=0;Z<3;Z++)v(Z===1?"#38373a":Ye,-.85,-.36*(Z+1),1.7,.33),T(tn,0,-.36*(Z+1),.85,.079);else if(L.kind==="barrel"){v("#a44129",-.56,-1.24,1.12,1.24),T(tn,0,-1.24,.56,.1);for(let Z of[.3,.93])v(St,-.58,-Z,1.16,.09)}else{v("#42342f",-1,-.94,2,.94),v(tn,-.66,-1.22,1,.42);for(let Z=-3;Z<=3;Z++)v(St,Z*.19,-.87,.06,.74)}_("#ffc756",0,-2.83*j,.73*j,-1.53*j,-.73*j,-1.53*j),S("!",0,-1.71*j,.91*j,Ye)}l.restore()}function Ee(L){for(let Y of[-1,1]){let B=At(L.s)+Y*jt(L.s),ee=H(B,Ue(B,L.s),L.s);if(!ee)continue;let[U,$,j]=ee;v(Ye,U-.12*j,$-4*j,.24*j,4*j),v("#ffbb26",U-.65*j,$-4*j,1.3*j,2.3*j);for(let Z of[3.8,3])A(Ye,j*.24,U-.54*j,$-(Z-.52)*j,U,$-Z*j),A(Ye,j*.24,U,$-Z*j,U+.54*j,$-(Z-.52)*j)}}function K(L,Y,B){let ee=B===3?18:B===1?13.8:B===4?7.8:10.25,U=B===3?2.68:B===1?6.18:B===4?3.13:4.15;f=B===3?ni(c*1.66,u*2.18):ni(c*.89,u*.93)*(1-Y.v*.00155-Y.boost*.041),d=Y.x-ee*g,p=Y.s-ee;let $=Be(Y.pitch,-.25,.24)*.56;x=Jn(Y.y+U-$*ee,Ue(d,p)+1.6),y=u*(B===3?.75:.787)-(x-Y.y)*f/ee,O();let j=L.list.filter(Q=>!Q.out&&!Q.reboot&&Q.s>p+2.4&&Q.s<b.s+278&&(!Q.done||Q===Y)).sort((Q,de)=>Q.s-de.s);if(!L.test){for(let Q=Y.cursor;Q<Ln.length&&Ln[Q].s-Y.s<210;Q++)L.spent.includes(Q)||j.push(Ln[Q]);for(let[Q,,de]of vi){let Fe=Q-de*.57;Fe>Y.s-5&&Fe<Y.s+212&&j.push({kind:"jump",s:Fe})}j.sort((Q,de)=>Q.s-de.s)}le=Os(Y.x-At(Y.s))>12;let Z=Pn(Y.s+280),ce=ne(Z);for(let Q=Z-1;Q>p+.29;Q--){let de=Q-Y.s,Fe=de>130?8:de>60?4:de>24?2:1;if(Q%Fe&&Q!==46)continue;let Ne=ne(Q);for(se(Q,ce,Ne),ce=Ne;j.length&&j[j.length-1].s>=Q;){let Re=j.pop();Re.kind==="jump"?Ee(Re):Re.kind?Me(Re):z(Re,Re===Y?L.service:null)}}}function te(L,Y,B,ee){n=L.series||0,c=innerWidth,u=innerHeight;let U=ni(devicePixelRatio,1.6,2048/c);(a.width!==Pn(c*U)||a.height!==Pn(u*U))&&(a.width=Pn(c*U),a.height=Pn(u*U)),l.setTransform(U,0,0,U,0,0),b=Y,h=ee===2,g+=(Math.tan(Y.yaw*.89)-g)*(1-Math.exp(-B*7.2)),f=u*.91,l.save(),e&&ge(L),h?Ae(Y):K(L,Y,ee);for(let j of L.list)!j.out&&!j.reboot&&(!h||j===Y)&&Os(j.s-Y.s)<125&&re(j,B);J(B),e&&pe(L,B);let $=l.createRadialGradient(c*.5,u*.48,u*.25,c*.5,u*.48,Math.hypot(c,u)*.55);$.addColorStop(0,"#06101d00"),$.addColorStop(1,"#07101c55"),v($,0,0,c,u),l.restore()}function me(){Ie=null,W.length=k.length=ae=0,g=0,ie=[],G=[],b=null}return{draw:te,project:X,reset:me}}var pd={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function B1(i,e){let t=N1(i,!1),n=i.firstElementChild.getContext("2d"),r=e.state,s={};for(let g of Object.keys(pd)){let h=s[g]=new Image;h.src=g+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(g){if(!l.length)for(let I=0;I<8;I++){let E=new Image;E.src="crawl-"+I+".webp?v=17",l.push(E)}let h=r.idx,b=r.time%1.4,w=b<.14||b>.24&&b<.35,m=0;r.deployed&&(r.done&&r.cheer>.05?m=89+Math.floor(r.time*11)%7:r.done?m=95:r.moving?m=o[h]+Math.floor(r.travel*(a[h]-o[h])):m=a[h]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(m/12)]?.naturalWidth||(m=c);let v=l[Math.floor(m/12)];if(!v?.naturalWidth)return;c=m;let _=innerWidth,A=innerHeight,T=Math.min(Math.max(A,_*9/16),_*1.22),S=T*16/9,M=(_-S)*.5,R=A-T+Math.sin(g.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/_,0,0,n.canvas.height/A,0,0),n.drawImage(v,m%3*864,Math.floor(m%12/3)*486,864,486,M,R,S,T),n.restore()}let f=L1(i,r),d=e.sim.list.slice(1),p=null,x=1;function y(g,h,b){let w=r.mode==="eyes",m=r.mode==="drive";if(t.draw({...g,test:!0,list:m?g.list:d},h,b,m?0:4),f()){p=null;return}if(r.crew){r.marks=[],p=null,u(h);return}if(m){r.marks=[],p=null;return}let v=(w?"visor":"unit")+r.idx,_=s[v],A=innerWidth,T=innerHeight,S=Math.max(T,A*9/16),M=S*16/9,R=(A-M)*.5-(w?r.turn*A*.1:0),I=(T-S)*.5+Math.sin(h.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=pd[v].map(([C,F,O])=>[(R+M*C*.01)*100/A,(I+S*F*.01)*100/T,O]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!_.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let E=Math.round(r.hit*5);p!==v&&(x=0,p=v),x=Math.min(1,x+b*9),n.drawImage(_,E%2*800,Math.floor(E/2)*450,800,450,R,I+T*(1-x)*.028,M,S);for(let[C,[F,O]]of r.marks.entries())r.fix[C]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(F*A/100,O*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",F*A/100,O*T/100+6));n.restore()}return{draw:y,replay:t.reset,reset:t.reset}}function O1(i){let e,t,n,r,s,o=!1,a=0,l=1;function c(w){o=!!w,t&&!i&&t.gain.setTargetAtTime(o?0:.69,e.currentTime,.012)}function u(){!i||!i.bus||(e=i.ctx,t=i.bus,s=i.noise)}function f(){if(i){u();return}let w=globalThis.AudioContext||globalThis.webkitAudioContext;if(w){if(!e)try{e=new w({latencyHint:"interactive"});let m=e.createDynamicsCompressor();m.threshold.value=-13,m.knee.value=7,m.ratio.value=7,m.attack.value=.002,m.release.value=.095,t=e.createGain(),t.gain.value=0,t.connect(m).connect(e.destination);let v=(A,T)=>{let S=e.createBuffer(1,Math.round(A*e.sampleRate),e.sampleRate),M=S.getChannelData(0);for(let R=0;R<M.length;R++)M[R]=T(R/M.length);return S};s=v(2,()=>2*Math.random()-1);let _=(A,T)=>{let S=e.createBufferSource(),M=e.createBiquadFilter(),R=e.createGain();return R.gain.value=0,M.frequency.value=T,S.buffer=A,S.loop=!0,S.connect(M).connect(R).connect(t),S.start(),{gain:R.gain,rate:S.playbackRate,cut:M.frequency}};n=_(v(.32,A=>{let T=2*Math.PI*32*A+.105*Math.sin(A*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=_(s,830),c(o)}catch{e?.close().catch(()=>{}),e=t=null;return}e.state!=="running"&&e.resume().catch(()=>{})}}function d(w,m,v,_,A,T=0,S=0){if(!e||o||e.state!=="running")return;let M=e.currentTime+S,R=w==="bandpass",I=R?e.createBufferSource():e.createOscillator(),E=R?e.createBiquadFilter():I;R&&(I.buffer=s,I.connect(E)),E.type=w,E.frequency.setValueAtTime(m,M),E.frequency.exponentialRampToValueAtTime(v,M+A);let C=e.createGain(),F=e.createStereoPanner();F.pan.value=T,C.gain.setValueAtTime(0,M),C.gain.linearRampToValueAtTime(_,M+.002),C.gain.exponentialRampToValueAtTime(1e-4,M+A),E.connect(C).connect(F).connect(t),R?I.start(M,Math.random()):I.start(M),I.stop(M+A+.005)}function p(w,m,v,_,A=0,T=0,S=.084){if(!e||o||e.state!=="running")return;let M=e.currentTime+T,R=.965+Math.random()*.07,I=e.createGain(),E=e.createStereoPanner();I.connect(E).connect(t),E.pan.value=A,I.gain.setValueAtTime(1e-4,M),I.gain.linearRampToValueAtTime(S,M+.014),I.gain.exponentialRampToValueAtTime(S*.44,M+_*.68),I.gain.exponentialRampToValueAtTime(1e-4,M+_);for(let C of[1,2.06]){let F=e.createOscillator(),O=e.createGain();O.gain.value=C===1?1:.19,F.type=C===1?"sine":"triangle";let H=F.frequency;H.setValueAtTime(w*C*R,M),H.exponentialRampToValueAtTime(m*C*R,M+.38*_),H.exponentialRampToValueAtTime(v*C*R,M+_),F.connect(O).connect(I),F.start(M),F.stop(M+_+.01)}}function x(w){w==="out"?(d("bandpass",2200,420,.45,.13),p(490,1520,1190,.19,-.14,.042),p(1270,813,1880,.24,.15,.23)):w==="home"?p(1520,760,280,.35,.2):p(570,1040,640,.12,-.22,0,.054)}function y(w=0,m=0){if(!e||e.state!=="running")return;let v=e.currentTime,_=Math.min(1,Math.abs(w)/54);if(!i){let A=.54+1.29*_+.014*Math.sin(21*v)+.009*Math.sin(13*v);n.rate.setTargetAtTime(A,v,.06),n.cut.setTargetAtTime(205+_*610,v,.08),n.gain.setTargetAtTime(.069+.066*_,v,.05),r.cut.setTargetAtTime(460+_*1250,v,.12),r.gain.setTargetAtTime(.019+.245*_,v,.1)}if(m>.025&&v>=a){a=v+.28-.12*m,l*=-1;let A=.32*l,T=.38+.62*m;l>0&&p(620,920+Math.random()*440,490,.142,A,.014,.031*T),d("triangle",380+42*l,1130,.034*T,.175,A),d("bandpass",1220,3300,.094*T,.136,A),d("sine",413,191,.078*T,.088,A,.098),d("bandpass",3800,1840,.17*T,.074,A,.098)}}function g(){let w=.95+.1*Math.random();d("sine",157*w,47,.56,.174),d("bandpass",954,260,.48,.135),d("bandpass",2580,1080,.18,.068,.15);for(let[m,v,_,A]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])d("sine",m*w,m*w*.987,v,_,A);d("bandpass",3900,1560,.094,.079,-.22,.045),p(340,665,420,.1,.16,.073,.037)}function h(w){u();let m=(w-1)*.54;d("bandpass",4600,420,.51,.29,m),d("sawtooth",166,48,.078,.19,m,.024);for(let[v,_]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])d("sine",v,v*.82,.063,.23,m,_),d("bandpass",v*2,v,.21,.09,m,_)}function b(){p(890,1320,880,.112,-.17,.08),p(1080,1980,1680,.218,.15,.19)}return{start:f,update:y,hammer:g,success:b,mute:c,call:x,shear:h}}var{sin:z1,cos:Y_}=Math;function k1(i){let e=new _t,[t,n]=on[i];e.position.set(t,i===1?1.113:1.138,n),e.rotation.x=i===1?-.173:-.088;function r(u,f,d,p,x,y,g){let h=new tt(new Qt(f,d,p),new ht({color:u,metalness:.62,roughness:.38}));return h.position.set(x,y,g),h.castShadow=h.receiveShadow=!0,e.add(h),h}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new bt({color:16740373,transparent:!0,depthWrite:!1}),l=new tt(new xs(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,e.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:e,update(u,f,d){l.visible=d&&f<3,l.scale.setScalar(1+.056*z1(u*7)),a.color.setHex(f===3?5701083:d?16757270:16726018),a.opacity=d?.88+.12*Y_(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((p,x)=>{p.rotation.y=z1(x*4)*(3-f)*.067,p.position.y=.047+.007*(3-f)})}}}var{sin:Lr,cos:V1,atan:md,hypot:Z_,exp:nf,max:gd,min:xd}=Math,di=i=>i<=0?0:i>=1?1:i*i*(3-2*i),vd=V;function G1(i){let e=Cd([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);e.series=3;let t=e.list[0],n=Ku(),r=on.map((q,he)=>k1(he)),s=new _t;s.add(n.group,...r.map(q=>q.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,d=0,p=0,x=0,y=-1,g=0,h=0,b=0,w=!1,m=-1,v=0,_=0,A=0,T=0,S=0,M=Id(o,t,i),R=[0,2,1];function I(q=!0){_=0,a=e.t=0,l=c=-10,y=-1,u=f=h=g=S=b=0,w=!1,M.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:q,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,t.s=38,t.hp=19,t.v=25,E(0)}function E(q){q<0||q>2||(_=0,y=-1,o.idx=q,p=A,x=T,d=a,f=.32+Z_(on[q][0]-.11-A,on[q][1]+.36-T)*.71,g=a+f,o.turn=o.look=0)}function C(q){if(q==="demo"){I(!0);return}if(q==="restart"){I(!1);return}if(q==="standby"){I(!1),o.crew=!0,o.loop=1,u=0;return}if(q==="deploy"){if((o.demo||o.done)&&C("standby"),o.crew&&o.deployed){o.deployed=!1,_=0,y=-1,u=0,i.call?.("home");return}o.pilot&&(M.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,m=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,E(o.fix.findIndex(le=>le<3)),f=1.52,g=a+f,v=a,i.call?.("out");return}if(o.crew&&q!=="pilot"&&q!=="drive")return;if(q==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,M.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&I(!1),o.pilot||M.init(),_=0,y=-1,u=1,M.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){q==="drive"?(M.stop(),o.mode="drive",n.group.visible=!1):q==="camera"?o.mode="eyes":q==="center"?M.center():q==="strike"&&o.mode==="eyes"&&M.strike();return}if(q==="strike"||q==="repair"){if(o.demo&&o.done&&I(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let le=o.fix.findIndex(ne=>ne<3);if(le<0)return;E(le)}_=xd(3-o.fix[o.idx],q==="repair"?3:_+1);return}if(q==="drive"){o.crew&&(o.pilot=!0,M.init(),M.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,_=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let he=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}he&&q!=="camera"&&(o.mode="eyes"),q==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(q==="left"||q==="right")&&E((o.idx+(q==="left"?2:1))%3),typeof q=="number"&&o.idx!==q&&E(q)}I();function F(q,he={}){a+=q,e.t=a,t.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?I(o.demo):(t.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=di((a-4.15)/.6)*(1-di((a-5.25)/.6)),(S===0&&a>5.72||S===1&&a>8.64)&&(S++,E(R[S]))):b=0;let le=o.mode==="drive",ne=0;if(o.pilot)le||(ne=M.walk(q,he,a,n));else{let k=o.crew&&o.deployed;k&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(E(o.fix.findIndex(Le=>Le<3)),f=1.06,g=a+f,i.call?.("move")),o.look+=((o.crew?0:he.look||b||0)-o.look)*(1-nf(-q*9)),o.turn+=((o.crew?0:he.turn||0)-o.turn)*(1-nf(-q*8)),u=Be(u+(le?-q:q)*1.38,0,1);let ae=on[o.idx],ge=Be((a-d)/f,0,1),Se=di(ge);A=p+(ae[0]-.038-p)*Se,T=x+(ae[1]+.36-x)*Se;let Te=(!o.crew||k)&&!le&&Se===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,pe=k?a>g+.24:o.demo?a>1.79&&a>g+.24:he.hit||_>0;Te||(y=-1),Te&&pe&&a-l>(k?.62:.354)&&o.fix[o.idx]<3&&y<0&&(y=a),y>=0&&a-y>=.127&&(y=-1,c=l=a,i.hammer(),_=gd(0,_-1),o.fix[o.idx]++,t.hp=xd(100,t.hp+9),o.fix[o.idx]===3&&i.success(),t.hp===100&&(w=!0,m=a));let P=y>=0?.88*di((a-y)/.127):1-di((a-c)/.276);o.busy=_>0||y>=0,o.hit=P,o.done=w,o.moving=Se<1||u<1,o.label=ae[2],ne=o.moving?1:0;let ue=di(u),xe=-.31+(T+.31)*ue,De=o.mode==="eyes"&&u>.8,we=.102*(1-di((Math.abs(A)-.26)/.13))*(1-di((-xe-1.03)/.22)),Pe=De?1.133+.063*(xe+1.5)+we+.012*ne*Lr(24*a):sa(A*ue,xe);n.group.position.set(A*ue,Pe,xe),o.travel=ge,o.cheer=k&&o.done?di((a-m-.28)*3)*(1-di((a-m-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!k&&(ne=0),n.group.visible=u>.015&&(!o.crew||k),n.group.scale.setScalar(gd(.01,ue)),n.update(a,P,De,ne,o.cheer,{progress:ge,dx:ae[0]-.038-p,dz:ae[1]+.36-x})}r.forEach((k,ae)=>k.update(a,o.fix[ae],ae===(o.pilot?o.target:o.idx))),o.speed=t.v,o.time=a,le&&!o.demo?(h=Be(h+(he.steer||0)*q*7,-6.3,6.3),t.v=Be(t.v+(he.gas?10:he.brake?-14:0)*q,12,39)):(h*=nf(-q*1.5),t.v+=(25+2*Lr(a*.85)-t.v)*(1-nf(-q*1.5))),t.s+=q*t.v,o.distance=xd(900,t.s-38);let _e=a%36,se=[h,-4.8,4.8,-4.4],W=[0,-35+_e*6,46-_e*4,28+_e*2];for(let k of e.list){let ae=k.i;k.s=t.s+W[ae],ae&&(k.v=t.v+[0,6,-4,2][ae]),k.x=At(k.s)+se[ae]+(ae?.36*Lr(a+ae):0),k.y=Ue(k.x,k.s),k.yaw=md(Pi(k.s))+(ae||!le?0:(he.steer||0)*.113),k.pitch=md((Ue(k.x,k.s+1)-Ue(k.x,k.s-1))*.5),k.roll=md((Ue(k.x+.9,k.s)-Ue(k.x-.9,k.s))*.556),k.vx=k.v*Lr(k.yaw),k.steer=Be(Pi(k.s+6)-Pi(k.s-6),-.5,.5)}i.update(t.v,ne*(le?0:1))}let O=new vd,H=new vd,X=new vd;function ye(q,he,le){let ne=le.children[0];if(s.parent!==ne&&ne.add(s),ne.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let se=n.group.position;if(o.pilot){let W=Lr(o.yaw),k=V1(o.yaw),ae=V1(o.pitch);O.set(se.x-.065*W,se.y+.51,se.z+.065*k),H.set(O.x+W*ae,O.y-Lr(o.pitch),O.z-k*ae)}else O.set(se.x,se.y+.51+.004*Lr(a*19),se.z+.065),H.set(se.x+.032+.6*o.turn,se.y+.113+.455*o.look,se.z-.382);q.fov=70,q.near=.026}else if(o.crew){let se=o.deployed?di((a-v)/1.37):0,W=n.group.position,k=gd(0,.94-q.aspect)*1.85,ae=W.x*se,ge=-1.06+(W.z+1.1)*se;O.set(ae-1.43+.38*se+.15*Lr(a*.71),2.39-.37*se+k*.39,ge-3.18+1.4*se-k),H.set(ae*.89,1.43+se*.023,ge-.062),q.fov=35+k*7,q.near=.056}else if(o.mode==="drive")O.set(0,3.54,7.4),H.set(0,1.16,-7.8),q.fov=57,q.near=.14;else{let se=o.demo?1-di((a-.22)/2.04)+di((a-12.1)/2.6):.105,W=Lr(a*.43)*.27;O.set(-1.71-1.7*se+W,2.03+.58*se,-3.33-2.72*se),H.set(-.075,1.395-.32*se,-1.03+.96*se),q.fov=37,q.near=.074}q.position.copy(ne.localToWorld(O)),he.copy(ne.localToWorld(H)),q.lookAt(he),q.updateProjectionMatrix(),q.updateMatrixWorld(),o.marks=r.map(({part:se})=>(X.set(0,.104,0),se.localToWorld(X).project(q),[(1+X.x)*50,(1-X.y)*50,X.z]))}return{sim:e,p:t,state:o,view:ye,update:F,act:C,bot:n}}var it=i=>document.getElementById(i),cf=[...document.querySelectorAll(".mark")],H1=[...document.querySelectorAll(".panelButton")],bl=new Set,zs=i=>bl.has(i),ff=O1(),Bt=G1(ff),Ce=Bt.state,sf=["Left intake","Nose plate","Right intake"],is=!1,_d=!1,bd=!1,Vs=!1,rs=!1,of=new URLSearchParams(location.search),J_=Md(),qi=Sd(it,Ce,Ml,of),Gs,af,uf=!1,yd=0,lf=0,Tt=(i,e)=>{it(i).textContent!==String(e)&&(it(i).textContent=e)};function Ml(){if(!_d){_d=!0,is=!0;try{ff.start()}catch{is=!1}Tt("sound",is?"Sound on":"Sound off")}}function ks(){uf||(uf=!0,Gs=B1(it("road"),Bt),Gs.reset(),af?.dispose(),it("quality").hidden=!0,Tt("renderer","Lite"))}function K_(){if(new URLSearchParams(location.search).has("lite"))return ks();try{let i=document.createElement("canvas"),e=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!e)return ks();let t=e.getExtension("WEBGL_debug_renderer_info");if(t&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(e.getParameter(t.UNMASKED_RENDERER_WEBGL)))return ks();i.addEventListener("webglcontextlost",ks),af=new rl({canvas:i,context:e,antialias:!1,alpha:!1}),af.setSize(innerWidth,innerHeight,!1),Gs=D1(it("road"),af,Bt),Gs.reset(Bt.sim)}catch{ks()}}function nn(i){Ml(),rs=!1,Ce.crew&&i==="reset"?Bt.act("standby"):Ce.crew&&i==="cycle"?Bt.act("drive"):Ce.pilot&&i==="reset"?(Bt.act("restart"),Bt.act("pilot")):Ce.pilot&&typeof i=="number"?Bt.act("strike"):i==="try"||i==="reset"?(Bt.act("restart"),Bt.act("camera"),i==="try"&&Bt.act("repair")):i==="cycle"?Bt.act(Ce.mode==="drive"?"camera":"drive"):typeof i=="number"?(Ce.mode==="drive"&&Bt.act("camera"),Bt.act(i),Bt.act("repair")):Bt.act(i),Tt("status",i==="demo"?"Replaying demo":i==="cycle"&&Ce.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+sf[Ce.idx]:"Switching view")}it("sound").onclick=()=>{if(!_d){Ml();return}is=!is,ff.mute(!is),Tt("sound",is?"Sound on":"Sound off")};it("deploy").onclick=()=>nn("deploy");it("pilot").onclick=()=>nn("pilot");it("replay").onclick=()=>nn("demo");it("reset").onclick=()=>nn("reset");it("eye").onclick=()=>nn("camera");it("exit").onclick=()=>nn("cycle");it("look").onclick=()=>{if(Ce.pilot)return nn("center");Ml(),rs=!rs};var W1=-1/0;it("primary").onpointerdown=i=>{i.pointerType!=="touch"||!Ce.pilot||Ce.mode!=="eyes"||Ce.done||(i.preventDefault(),W1=performance.now(),nn("strike"))};it("primary").onclick=i=>{i.detail&&performance.now()-W1<650||(Ce.crew?nn(Ce.done?"standby":"deploy"):Ce.pilot?nn(Ce.mode==="drive"?"pilot":Ce.done?"drive":"strike"):Ce.demo||Ce.mode==="drive"&&Ce.done?nn("try"):Ce.mode==="drive"?nn("camera"):Ce.done?nn("drive"):nn("repair"))};for(let i of[cf,H1])i.forEach((e,t)=>e.onclick=()=>nn(t));it("road").onclick=i=>{if(Ce.pilot||Ce.crew)return;if(Ce.demo){nn("try");return}if(Ce.mode==="drive"||Ce.done)return;if(rs){rs=!1;return}let e=i.clientX/innerWidth*100,t=i.clientY/innerHeight*100,n=1/0,r=Ce.idx;for(let[s,[o,a,l]]of(Ce.marks||[]).entries()){let c=Math.hypot((e-o)*innerWidth/innerHeight,t-a);l<1&&c<n&&(n=c,r=s)}n<21?nn(r):nn("strike")};var rf={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let e=i.code;if(!(!rf[e]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(e))&&!(e==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(bl.add(e),Ml(),Ce.crew){let t={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[e];t&&nn(t);return}if(Ce.pilot){let t={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[e];t&&nn(t);return}Ce.mode==="drive"&&["left","right"].includes(rf[e])||rf[e]&&nn(rf[e])}});addEventListener("keyup",i=>bl.delete(i.code));addEventListener("blur",()=>{bl.clear(),qi.reset()});document.addEventListener("visibilitychange",()=>{bd=document.hidden,ff.mute(bd||!is),bl.clear(),qi.reset(),lf=0});function $_(){let i;try{i=navigator.getGamepads?.()}catch{}let e=J_(i,Ce,nn),t=qi.axes;Vs=e.connected;let n=(l,c)=>Number(zs(l))-Number(zs(c)),r=n("KeyD","KeyA")||t.dx||e.dx,s=n("KeyS","KeyW")||t.dy||e.dy,o=n("ArrowRight","ArrowLeft")||t.pan||e.pan,a=n("ArrowDown","ArrowUp")||t.tilt||e.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:zs("Space")||e.hit,look:zs("KeyW")||zs("ArrowUp")||e.up||rs?1:Math.max(0,-e.tilt),turn:e.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||zs("ArrowUp")||e.gas,brake:s>.23||zs("ArrowDown")||e.brake}}function j_(i){let e=qi.enabled;Tt("mode",i?"Manual drive":"Autodrive  /  "+(Vs?"Pad online":e?"Touch":"Manual bot")),Tt("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let t=Ce.target>=0,n=i?"You have the wheel":Ce.done?"Armor restored":Ce.notice>0?Ce.feedback:Ce.label+"  \xB7  "+(t?Ce.fix[Ce.idx]+"/3  \xB7  In reach":Ce.pitch<=.32?"Look down":Ce.range<.45?"Step closer":"Follow the orange dots");Tt("status",n),Tt("help",i?e?"Move stick up for gas, down to brake":Vs?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":Ce.done?"Take the wheel or reset to practice again":e?(qi.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":Vs?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),Tt("primary",i?"Pilot 42":Ce.done?"Drive":"Hammer"),it("primary").disabled=!1,it("primary").classList.toggle("armed",t&&!Ce.done&&!i),it("primary").classList.toggle("swing",Ce.hit>.48),it("eye").hidden=it("stations").hidden=!0,it("look").hidden=i,it("exit").hidden=i||Ce.done,Tt("look","Center");let r=it("pointer").style;r.left=50+Ce.x*53+"%",r.top=50+Ce.z*23+"%",r.transform="translate(-50%,-50%) rotate("+Ce.yaw+"rad)",on.forEach(([s,o],a)=>{let l=it("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=Ce.fix[a]===3?"fixed":a===Ce.target?"hot":""}),it("scope").hidden=i}function Q_(){it("scope").hidden=it("stations").hidden=it("eye").hidden=it("look").hidden=!0,it("exit").hidden=it("reset").hidden=!1,it("primary").disabled=!1;for(let i of cf)i.hidden=!0;Tt("primary",Ce.done?"Reset track":Ce.deployed?"Recall 42":"Deploy 42"),Tt("exit","Drive"),Tt("view","42   /   Exterior"),Tt("mode","Autodrive  /  "+(Ce.deployed?Ce.done?"All clear":"Repairing":"Standby")),Tt("status",Ce.done?"42  /  Armor restored":Ce.deployed?Ce.label+"  \xB7  "+(Ce.moving?"Crawling":Ce.fix[Ce.idx]===3?"Repaired":Ce.fix[Ce.idx]+" / 3 hits"):"42 ready  /  "+(3-Ce.fix.filter(i=>i===3).length)+" panels left"),Tt("help",Ce.done?"Drive or reset the repair loop":Vs?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function e3(){let i=Ce.mode==="drive",e=Ce.mode==="eyes",t=Ce.fix.filter(r=>r===3).length;if(qi.refresh(),document.body.classList.toggle("crew",Ce.crew),it("deploy").hidden=Ce.crew||Ce.done&&Ce.pilot,Tt("pilot","Pilot 42"),Tt("reset","Reset"),it("pilot").hidden=Ce.pilot,it("layout").hidden=!(Ce.pilot&&qi.enabled),it("quality").href=Ce.pilot?"?lite=1&pilot=1"+(qi.enabled?"&layout="+qi.layout:""):Ce.crew?"?lite=1&crew=1":"?lite=1",Tt("hp",Bt.p.hp),Tt("repaired",t+" / 3 repaired"),it("bar").firstElementChild.style.cssText="width:"+Bt.p.hp+"%;background:"+(Ce.done?"var(--mint)":"var(--orange)"),Tt("mph",Math.round(Bt.p.v*2.237)),Tt("lap","Loop "+String(Ce.loop).padStart(2,"0")+"  \xB7  "+Math.floor(Ce.distance)+" / 900 m"),Ce.crew){Q_();return}if(Ce.pilot){it("reset").hidden=!1,Tt("exit","Drive");for(let r of cf)r.hidden=!0;j_(i);return}it("scope").hidden=!0;let n=Ce.fix[Ce.idx]<3?Ce.idx:Ce.fix.findIndex(r=>r<3);Tt("mode",Ce.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),Tt("view",e?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),Tt("status",Ce.done?"Armor restored":i?"You have the wheel":Ce.look>.55?"Road ahead":Ce.label+"   /   "+(Ce.moving?"Moving":Ce.fix[Ce.idx]===3?"Repaired":Ce.fix[Ce.idx]+" of 3 strikes")),Tt("help",Ce.demo?"Click Start repair to fix the first panel.":i?Vs?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":Ce.done?"All panels repaired. Take the wheel or reset.":Vs?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),Tt("primary",Ce.demo||i&&Ce.done?"Start repair":i?"Pilot 42":Ce.done?"Drive":Ce.busy?"Repairing\u2026":"Repair "+sf[n]),it("primary").disabled=!!(Ce.busy&&!Ce.demo&&!i&&!Ce.done),it("eye").hidden=i||Ce.demo,it("look").hidden=!e||Ce.demo,it("exit").hidden=i||Ce.done||Ce.demo,it("reset").hidden=Ce.demo,it("stations").hidden=Ce.demo||i||Ce.done,Tt("look",rs?"Look down":"Look up"),Tt("eye",e?"Exterior":"Bot view"),Tt("exit","Drive"),it("primary").classList.remove("armed","swing"),H1.forEach((r,s)=>{r.textContent=sf[s]+"  "+(Ce.fix[s]===3?"\u2713":Ce.fix[s]+"/3"),r.className="panelButton "+(Ce.fix[s]===3?"fixed":s===Ce.idx?"active":""),r.disabled=Ce.fix[s]===3}),cf.forEach((r,s)=>{let[o,a,l]=Ce.marks?.[s]||[0,0,2];r.hidden=i||Ce.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||Ce.fix[s]===3||Ce.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===Ce.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+Ce.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+sf[s]))})}function X1(i){let e=lf?(i-lf)*.001:.016;if(lf=i,!bd){uf||(yd=e>.18?yd+1:0,(yd>=3||e>1.5)&&ks());let t=$_(),n=Math.min(.24,Math.max(.001,e));do{let r=Math.min(.05,n);Bt.update(r,t),n-=r,(Ce.wrapped||Ce.time<.07)&&(rs=!1,Gs.replay())}while(n>1e-5);try{Gs.draw(Bt.sim,Bt.p,Math.min(e,.064),0)}catch(r){if(uf)throw r;ks(),Gs.draw(Bt.sim,Bt.p,.016,0)}e3(),it("load").hidden=!0}requestAnimationFrame(X1)}of.has("pilot")||of.has("layout")?Bt.act("pilot"):of.has("crew")&&Bt.act("standby");it("load").querySelector("a").href=Ce.pilot?"?lite=1&pilot=1"+(qi.enabled?"&layout="+qi.layout:""):Ce.crew?"?lite=1&crew=1":"?lite=1";K_();requestAnimationFrame(X1);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
