(()=>{function cp(){let i=[],t,e=n=>Math.sign(n||0)*Math.min(1,Math.max(0,(Math.abs(n||0)-.15)/.85));return(n,r,s)=>{let o=Array.from(n||[]).filter(p=>p?.connected),a=o.find(p=>/8bitdo|pro 2/i.test(p.id))||o[0],l=a&&a.index+" "+a.id;t!==l&&(i=[]),t=l;let c=Array.from(a?.buttons||[],p=>p.pressed||p.value>.52),u=p=>c[p]&&!i[p],f=e(a?.axes[0]),m=e(a?.axes[1]),h=e(a?.axes[2]),d=e(a?.axes[3]),v=c[14]?-1:c[15]?1:f,x=c[12]?-1:c[13]?1:m;return u(4)?s("deploy"):u(9)?s("pilot"):r.crew?(u(0)&&s(r.done?"standby":"deploy"),u(1)&&s("cycle")):u(1)?s("cycle"):r.pilot?((u(11)||u(3))&&s("center"),r.mode==="eyes"&&(u(0)||u(7))&&s("strike")):(u(3)&&s("camera"),u(0)&&s("strike"),r.mode!=="drive"&&(c[17]=v<-.65,c[18]=v>.65,u(17)&&s("left"),u(18)&&s("right"))),i=c,{connected:!!a,dx:v,dy:x,pan:h,tilt:d,gas:c[7],brake:c[6],hit:c[0],up:c[12]}}}function fp(i,t,e,n){let r=["swipe","twin","lefty"],s=document.body,o=n.get("layout"),a,l=n.has("layout")||navigator.maxTouchPoints>0||globalThis.matchMedia?.("(pointer:coarse)").matches;if(!o)try{o=localStorage.getItem("dust.repair.layout")}catch{}r.includes(o)||(o="swipe");let c={dx:0,dy:0,pan:0,tilt:0},u=[];function f(){for(let x of u)x();a=null}for(let[x,p,b]of[["walk","dx","dy"],["aim","pan","tilt"]]){let M=function(){y=null,c[p]=c[b]=0,g.style.transform=""},A=function(T){if(y!==T.pointerId)return;let _=w.getBoundingClientRect(),S=_.width*.36,E=T.clientX-_.left-_.width/2,R=T.clientY-_.top-_.height/2,C=S/Math.max(S,Math.hypot(E,R));c[p]=E*C/S,c[b]=R*C/S,g.style.transform="translate("+E*C+"px,"+R*C+"px)"},w=i(x),g=w.firstElementChild,y;u.push(M),w.onpointerdown=T=>{y==null&&(T.preventDefault(),e(),y=T.pointerId,w.setPointerCapture?.(y),A(T))},w.onpointermove=A,w.onpointerup=w.onpointercancel=w.onlostpointercapture=T=>{T.pointerId===y&&M()}}let m=i("road");m.onpointerdown=x=>{!t.pilot||t.mode==="drive"||a||o==="twin"&&l||(e(),a={id:x.pointerId,x:x.clientX,y:x.clientY},m.setPointerCapture?.(x.pointerId))},m.onpointermove=x=>{if(a?.id!==x.pointerId)return;let p=2.65/Math.min(innerWidth,innerHeight);t.yaw+=(x.clientX-a.x)*p,t.pitch=Math.min(1.36,Math.max(-.26,t.pitch+(x.clientY-a.y)*p)),a.x=x.clientX,a.y=x.clientY},m.onpointerup=m.onpointercancel=m.onlostpointercapture=x=>{a?.id===x.pointerId&&(a=null)};function h(){f(),s.dataset.layout=o,i("layout").textContent="Layout \xB7 "+{swipe:"Swipe",twin:"Twin",lefty:"Lefty"}[o]}i("layout").onclick=()=>{o=r[(r.indexOf(o)+1)%3],h();try{localStorage.setItem("dust.repair.layout",o)}catch{}},h();let d="";function v(){let x=t.pilot?t.mode:"guided";d!==x&&(f(),d=x,s.classList.toggle("manual",t.pilot),s.classList.toggle("driving",x==="drive"),s.classList.toggle("phone",!!(l&&t.pilot)),i("walk").lastElementChild.textContent=x==="drive"?"Steer / gas":"Move")}return{axes:c,refresh:v,reset:f,enabled:l,get layout(){return o}}}function Xi(i,t){return 7+3.55*Math.sin(i*.013-t*.74+.6*Math.sin(i*.021+t*.22))+1.36*Math.sin(i*.047+t*1.09+1.1)+.64*Math.cos(i*.103-t*1.63)+.37*Math.sin(i*.28+t*1.52)}var Es=(i,t)=>-.055*Xi(i,t),nc=`
 float swash(float s,float t){
  return 7.+3.55*sin(s*.013-t*.74+.6*sin(s*.021+t*.22))+
   1.36*sin(s*.047+t*1.09+1.1)+.64*cos(s*.103-t*1.63)+.37*sin(s*.28+t*1.52);
 }
 float waterY(float s,float t){return -.055*swash(s,t);}
`;function ng(i){let t=[347,1644,2303,3444,4754,5328,6388,7691,8526,9422,10770,11431],e=[];function n(r,s,o,a=!1){e.push({s:r,d:i?-1:s,n:o,hostile:a,seed:r*13+(s>0?1:0)})}n(22,-1,5),i||n(35,1,5),n(78,1,4),n(185,-1,5);for(let r=0;r<12;r++){let s=r*1e3,o=r%2?-1:1;r&&n(s+112,o,4);let a=r%3!==1;n(a?t[r]-3:s+321+r*79%127,-o,4+r%3,a),n(a?s+630+r*47%125:t[r]-3,o,3+r%4,!a),n(s+978,-o,6),i||n(s+965,o,4)}return e.sort((r,s)=>r.s-s.s)}var Cs=[!1,!0].map(i=>{let t=ng(i),e=[];for(let n of t){let{s:r,d:s,n:o,seed:a}=n;for(let l=0;l<o;l++)e.push({type:0,s:r+l*1.65,d:s,q:1.95+.45*Math.sin(l*17+a),seed:a+l,hostile:n.hostile&&!l});e.push({type:1,s:r-2.6,d:s,q:2.9,seed:a}),o>4&&e.push({type:1,s:r+o*1.65+1,d:s,q:2.75,seed:a+3}),e.push({type:3,s:r-.97,d:s,q:1.21,seed:a,hostile:n.hostile})}for(let n=0;n<147;n++){let r=62+n*81+n*17%31;t.some(s=>r>=s.s-8&&r<=s.s+16)||Math.abs(r-1e3*Math.round(r/1e3))<9||e.push({type:2,s:r,d:i||n%2?-1:1,q:1.72+n*23%14*.37,seed:n})}return{camps:t,pieces:e.sort((n,r)=>n.s-r.s),ambushes:t.filter(n=>n.hostile)}});var ig=["twin","heavy","rocket","twin","heavy"],wr=i=>ig[i]||"twin";var up=i=>wr(i.model)==="rocket"?1:36;function Ba(i){return wr(i.model)==="rocket"?1:i.mgLevel>=3&&i.fury>0?3:i.mgLevel>=2?2:1}var rg=.127;var p4=.62+rg;var dp=[.521,.772,1.877,.688,1.892,1.33,.68],sg=[.353,.624,1.952,.63,1.963,1.01,.79],og=[.545,1.012,1.95,.842,1.952,1.4,.65],ag=[.521,.958,2.062,.937,2.065,1.39,.91],pp=[.57,.816,1.963,.665,1.982,1.61,.79];function ts(i,t,e,n,r,s){let o=Math.cos(n),a=Math.sin(n),l=t-i*(o*1.123-a*1.48),c=e+i*(a*1.123+o*1.48),u=[0,t-i*(.021*o+.279*a),e+i*(.021*a-.279*o)],f=[[-.448*i,t,e],u,[.448*i,t,e]];return{size:i,offset:[0,l,c],angle:n,points:f,roof:r,tail:s}}var lg=ts(.78,1.109,-1.421,.061,2.36,dp),cg=ts(.78,1.041,-1.421,.199,2.21,dp),fg=ts(.69,1.354,-1.423,.222,2.48,sg),ug=ts(.815,1.115,-1.501,.143,2.1,og),hp=ts(.86,1.326,-1.506,.088,2.273,ag),hg=ts(.93,1.217,-1.48,.021,2.168,pp),dg=ts(.93,1.217,-1.48,.021,2.168,[.595,.88,2.28,.683,2.322,1.12,.695]),pg=ts(1,1.123,-1.48,0,2.1,pp);function Tr(i=3,t=2){return i===0?t===1||t===3?cg:lg:i===1?fg:i===2?ug:[dg,hp,pg,hg,hp][t]}var ic=[[0,1,2,3,4],[1,3,2,0,5],[2,1,3,2,4],[0,5,3,2,1]];var mg=[[["Quicksilver","Obsidian","Striker","Copperhead","Nightfall"],[13622760,2435124,11974844,13989947,3889288],-2,1,.5],[["Aurum","Carbon","Mercury","Scarlet","Pearl"],[13407579,3027509,13291224,14033689,15592677],3,-.5,-.3],[["Ranger","Circuit","Atlas","Sprint","Glacier"],[6709081,3328084,15987967,14754844,14612223],1,.4,.1]];function mp(i){return[i,...mg.map(([t,e,n,r,s])=>i.map((o,a)=>({...o,name:t[a],color:e[a],top:o.top+n,acc:o.acc+r,grip:o.grip+s})))]}var yo=[16735235,40959,16759809,16716581,13511935,63642];var Ps=[{name:"Outlaw",role:"All-rounder",color:16738066,top:60,acc:15.4,grip:6.1,mass:1},{name:"Viper",role:"Agility",color:251626,top:58.5,acc:16.5,grip:8,mass:.84},{name:"Brute",role:"Heavy armor",color:12831697,top:56.5,acc:14.5,grip:6.7,mass:1.6},{name:"Blaze",role:"Top speed",color:16261671,top:65,acc:14.1,grip:5.2,mass:.94},{name:"Specter",role:"Acceleration",color:11944946,top:59,acc:18.5,grip:5.7,mass:.88}],xp=mp(Ps),Vn=12e3;var{sin:mn,cos:Rs,abs:za,atan:O4,exp:z4,max:gg,min:ka}=Math,Ot=(i,t,e)=>gg(t,ka(i,e));function es(i){return i=Ot(i,0,1),i*i*(3-2*i)}var Di=i=>es(ka((i-3920)/260,(6110-i)/260)),en=i=>9.64+.55*mn(i/131)+.32*mn(i/64)+Di(i)*1.2-.79*es(ka((i-6e3)/250,(8050-i)/240)),Is=[[0,0],[205,0],[420,65],[600,23],[820,-65],[1090,-13],[1210,32],[1380,-29],[1530,-20],[1820,65],[2e3,25],[2190,-51],[2310,-12],[2450,-61],[2620,4],[2840,64],[3060,-25],[3200,17],[3390,-48],[3520,-21],[3700,56],[3980,0],[4400,-41],[4740,32],[4860,66],[4980,38],[5170,-51],[5490,-18],[5720,70],[5900,3],[6060,-56],[6190,-10],[6330,-51],[6520,31],[6650,-18],[6780,23],[6910,-27],[7150,41],[7290,0],[7400,28],[7560,-40],[7690,9],[7830,-28],[8050,65],[8300,-32],[8490,28],[8720,-57],[8920,14],[9070,-28],[9300,44],[9460,-12],[9710,71],[9900,-6],[10120,-63],[10300,-6],[10470,-63],[10630,3],[10800,70],[11050,-28],[11180,19],[11310,-25],[11490,48],[11770,-39],[11910,0],[12e3,0]],sc=new Float32Array(Vn+1);function gp(i){if(!i||i===Is.length-1)return 0;let[t,e]=Is[i],[n,r]=Is[i-1],[s,o]=Is[i+1],a=(e-r)/(t-n),l=(o-e)/(s-t);return a*l<=0?0:2*a*l/(a+l)}for(let i=1;i<Is.length;i++){let[t,e]=Is[i-1],[n,r]=Is[i],s=n-t,o=gp(i-1)*s,a=gp(i)*s;for(let l=t;l<=n;l++){let c=(l-t)/s;sc[l]=e+(r-e)*es(c)+c*(1-c)*(o*(1-c)-a*c)}}function ve(i){if(i<=0||i>=Vn)return 0;let t=Math.floor(i);return sc[t]+(i-t)*(sc[t+1]-sc[t])}var qi=i=>(ve(i+2)-ve(i-2))*.25,Pi=[[130,1.95,25],[495,1.92,29],[760,1.92,29],[1035,2.25,29],[1320,1.92,29],[1730,2.6,36],[2090,2.25,29],[2395,2.25,29],[2640,1.92,29],[2920,2.4,33],[3330,1.67,34],[3650,1.8,32],[4020,1.52,33],[4430,1.97,32],[4680,1.6,34],[5095,1.92,29],[5420,2.2,36],[5800,1.92,29],[6090,1.55,34],[6480,1.92,29],[6800,2.25,29],[7070,1.92,29],[7520,1.53,34],[7770,1.92,29],[8e3,1.85,33],[8170,2.55,36],[8410,2.25,29],[8840,2.4,38],[9170,2,35],[9570,2.3,38],[10010,2.25,29],[10360,1.92,29],[10700,2.1,38],[11030,1.56,32],[11580,1.74,32],[11870,1.92,29]],rc=["tires","wreck","barrel","nitro","repair","shield","fury","bomb","emp","smoke"],qn=[];function Ii(i,t,e){qn.push({s:i,x:ve(i)+t,kind:e})}Ii(65,-2.65,"nitro");Ii(65,2.65,"shield");for(let i=0;i<Pi.length;i++){let[t]=Pi[i],e=i%2?1:-1,n=Pi[i+1]?.[0]??Vn,r=n-t,s=i===0?-2.65:i%4===2?0:e*2.45;if(Ii(t+25,s,rc[i%3]),i%4===2&&Ii(t+25,-4.3*e,"tires"),r>235){let o=t+Math.floor(r*.52),a=e*(i%3===0?3.1:1.8);Ii(o,-a,rc[(i+1)%3]),Ii(o,a,rc[3+[2,3,1,0,1,3][i%6]])}i+1<Pi.length&&r>270&&Ii(n-76,-e*(i%4===1?.25:2.8),rc[3+[0,2,1,3,2,0][i%6]])}for(let i=0;i<62;i++){let t=94+191*i;qn.every(e=>za(e.s-t)>14)&&Pi.every(e=>za(e[0]-t)>22)&&Ii(t,(i%2?1:-1)*(i?5.65:4.8),"barrel")}for(let i=0;i<70;i++){let t=42+i*171;for(let e of[0,23,-23,45,-45]){let n=t+e;if(!(qn.some(r=>za(r.s-n)<14)||Pi.some(r=>n>=r[0]-13&&n<r[0]+48))){Ii(n,i?(i%2?-1:1)*[2.65,1.5,3.3,0][i%4]:-2.65,["bomb","emp","smoke"][i%3]);break}}}Ii(87,-1.2,"fury");Ii(245,0,"fury");var Oa=qn.filter(i=>i.kind==="fury").map(i=>i.s).sort((i,t)=>i-t);for(let i=1;i<Oa.length;i++){let t=Math.round((Oa[i]+Oa[i-1])/2);if(!(Oa[i]-Oa[i-1]<500))for(let e of[0,-40,40,-80,80,-120,120]){let n=t+e;if(!(qn.some(r=>za(r.s-n)<18)||Pi.some(r=>n>=r[0]-15&&n<r[0]+70))){Ii(n,0,"fury");break}}}qn.sort((i,t)=>i.s-t.s).forEach((i,t)=>{i.id=t});var oc=new Float32Array(Vn+1);for(let[i,t,e]of Pi)for(let n=-e;n<=e;n++)oc[i+n]=t*.5*(1+Rs(n*Math.PI/e));function xg(i){let t=Math.floor(i);return(i>0&&i<Vn?oc[t]+(i-t)*(oc[t+1]-oc[t]):0)+(1-Di(i))*(3.5*mn(i*.011)+1.3*mn(i*.023)+.28*mn(i*.047))+.19*mn(i*.031)}var Ju=!1;function vg(i,t){Ju=i.beach=!!t,i.throws=[],i.launched=0;for(let e of i.list)e.y=Dt(e.x,e.s);return i}function Dt(i,t){let e=i-ve(t),n=za(e);if(Ju){if(e>=0)return-ka(.99,e*.055);let d=es((n-18)/66);return ka(42,n)*.055+es(n/12)*(.07*mn(t*.29+i*.43)+.05*mn(t*.087-i*.63))+d*(14+5*mn(i*.103+t*.037)+7*Rs(t*.057-i*.046)+1.8*mn(i*.53+t*.07))}if(n>=240)return 0;let r=1-Di(t),s=0;if(n<84){s=xg(t)+r*(e*.019*mn(t*.026)+.067*mn(t*.095+i*.22)+.028*Rs(t*.159-i*.16));let d=es((n-en(t)+1.1)/51);if(d&&(s+=d*(13+8*mn(t/48+i/26)+3*mn(i/11+t/17)+6*Rs(t/77-i/25))*(.4+.6*r)),n<=20)return s}let o=.019*i+.012*t+.44*mn(.024*t-.013*i)+.15*mn(.038*i+.017*t)-1.22,a=.021*i-.028*t+.29*Rs(t*.052+i*.017),l=.058*i-.019*t+.81*mn(.018*i+.027*t),c=mn(o+.24*Rs(2*o)+.065*mn(l)),u=1.17-1.155*Math.sqrt(c*c+.025),f=mn(l*.73+mn(o)*1.23),m=1.1-1.09*Math.sqrt(f*f+.018),h=1.7+(.09+.91*r)*(u*(16.8+6.5*Rs(a))+5.2*mn(a*.73)+2.3*mn(.041*i+.023*t)+m*(2.3+2.8*u));return n<84?s+es((n-20)/64)*(h-s):h*(1-es((n-120)/120))}var yg=["Rook","Indigo","Knox","Jett","Mako","Ember","Ash","Cruz","Echo","Rex"];function _g(i,t={},e=!1){let n=t.model??i%5,r=e?48:Math.floor(i/2)*7,s=e?0:i%2?2.65:-2.65;return{i,name:t.name||yg[i],model:n,bot:!t.name,x:s,s:r,y:Dt(s,r),v:e?40:0,vx:0,vy:0,yaw:0,steer:0,pitch:0,roll:0,air:0,land:0,charge:100,boost:0,cursor:0,lives:3,out:0,nitro:0,fury:0,event:0,flash:0,hp:100,hit:0,shield:0,gunLock:0,slot:0,ttl:0,jam:0,use:0,used:0,useT:-20,det:0,ox:0,oy:0,os:0,tx:0,ty:0,ts:0,fogT:-20,fx:0,fs:0,round:0,ammo:up({model:n}),mgLevel:1,rocketT:-20,rx:0,ry:0,rs:0,ex:0,ey:0,es:0,exploded:0,target:-1,wreck:0,launchV:0,launchX:0,shot:0,ram:0,dir:0,beam:0,dx:0,dy:0,kos:0,done:0,reboot:0,reset:0}}function vp(i=[],t=!1){Ju=!1;let e=t?1:Ot(i.length,2,10),n=Array.from({length:e},(r,s)=>_g(s,i[s],t));return e===2&&n[1].bot&&n[0].model===1&&(n[1].model=0),vg({t:t?0:-3.2,test:t,list:n,spent:[]},!1)}var{sin:$u,cos:bg,hypot:Ku,abs:yp,min:Va,max:Qu}=Math,Yn=[[-.448,-1.48,"Left intake"],[0,-1.759,"Nose plate"],[.448,-1.48,"Right intake"]],ju=[[-1.8,1.1],[-1.32,1.15],[-.43,1.18],[-.16,1.39],[.108,1.64],[.38,1.64],[.77,1.63],[1,1.56],[1.29,1.39],[1.57,1.26],[1.89,1.2]];function Mg(i,t){let e=ju.findIndex(l=>l[0]>=t),[n,r]=ju[e-1],[s,o]=ju[e],a=Ot((.39-yp(i))*10,0,1)*Ot(Va(-.42-t,t+1.24)*6,0,1);return r+(t-n)/(s-n)*(o-r)+.102*a+.1*Qu(0,1-yp(t-.11)*6)}function _p(i,t,e){let n=1,r=0;function s(){i.yaw=0,i.pitch=.724}function o(){s(),Object.assign(i,{x:-.486,z:-1.12,feedback:"",notice:0,target:0})}function a(){n=1,r=0,i.hit=0,i.busy=!1}function l(){i.done||(r=Va(2,r+1))}function c(u,f,m,h){i.yaw+=(f.pan||0)*u*2.55,i.pitch=Ot(i.pitch+(f.tilt||0)*u*1.76,-.26,1.36);let d=$u(i.yaw),v=bg(i.yaw),x=f.dx||0,p=f.dy||0,b=.78*u/Qu(1,Ku(x,p)),w=Ot(i.z+b*(d*x+v*p),-1.66,1.52),g=.58-.16*Ot(Va(w+.44,1.53-w)*3,0,1),y=Ot(i.x+b*(v*x-d*p),-g,g),M=Va(1,Ku(y-i.x,w-i.z)/b);i.x=y,i.z=w,i.moving=M>.03,i.notice-=u;let A=y+d*.364+v*.038,T=w-v*.364+d*.038,_=1/0;for(let[S,[E,R]]of Yn.entries()){let C=Ku(E-A,R-T);i.fix[S]<3&&C<_&&(_=C,i.idx=S)}return i.target=_<=.198&&i.pitch>.32?i.idx:-1,i.label=Yn[i.idx][2],i.range=_,n>=.33&&r&&(n=0,r--),n<.12&&n+u>=.12&&(e.hammer(),i.notice=.48,i.target>=0?(t.hp=Va(100,t.hp+9),i.fix[i.idx]++,i.done=t.hp===100,i.feedback="+9 armor",i.fix[i.idx]===3&&(e.success(),i.feedback=i.label+" repaired"),i.done&&(r=0)):i.feedback=i.pitch<=.32?"Look down":"Miss \u2022 move closer"),n+=u,i.hit=n<.12?n/.12:Qu(0,1-(n-.12)/.21),i.busy=n<.33||r>0,i.bob=.011*M*$u(24*m)+.003*$u(m*19),h.group.position.set(y,Mg(y,w)+i.bob,w),h.group.rotation.y=-i.yaw,h.group.scale.setScalar(1),h.group.visible=!0,h.update(m,i.hit,!0,M),M}return{init:o,stop:a,center:s,strike:l,walk:c}}var Qp=0,Nh=1,t0=2;var Ml=1,e0=2,pr=3,ji=0,Hn=1,Re=2,Nr=0,Bs=1,hi=2,Bh=3,Oh=4,n0=5,cs=100,i0=101,r0=102,s0=103,o0=104,a0=200,l0=201,c0=202,f0=203,Bc=204,Oc=205,u0=206,h0=207,d0=208,p0=209,m0=210,g0=211,x0=212,v0=213,y0=214,gf=0,xf=1,vf=2,Os=3,yf=4,_f=5,bf=6,Mf=7,Sf=0,_0=1,b0=2,Br=0,M0=1,S0=2,w0=3,T0=4,A0=5,E0=6,C0=7;var zh=300,Ys=301,Zs=302,ta=303,wf=304,Sl=306,gn=1e3,ls=1001,fr=1002,ui=1003,R0=1004;var wl=1005;var Ye=1006,Tf=1007;var vn=1008,kh=1008,Qi=1009,Vh=1010,Gh=1011,ea=1012,Af=1013,mr=1014,tr=1015,na=1016,Ef=1017,Cf=1018,ia=1020,Hh=35902,Wh=35899,Xh=1021,qh=1022,ri=1023,zo=1026,ra=1027,gr=1028,Rf=1029,Yh=1030,If=1031;var Pf=1033,Tl=33776,Al=33777,El=33778,Cl=33779,Df=35840,Lf=35841,Uf=35842,Ff=35843,Nf=36196,Bf=37492,Of=37496,zf=37808,kf=37809,Vf=37810,Gf=37811,Hf=37812,Wf=37813,Xf=37814,qf=37815,Yf=37816,Zf=37817,Jf=37818,$f=37819,Kf=37820,jf=37821,Qf=36492,tu=36494,eu=36495,nu=36283,iu=36284,ru=36285,su=36286;var il=2300,zc=2301,Fc=2302,Ch=2400,Rh=2401,Ih=2402;var I0=3200,P0=3201;var ou=0,D0=1,er="",qe="srgb",zs="srgb-linear",rl="linear",je="srgb";var Ns=7680;var Ph=519,L0=512,U0=513,F0=514,Zh=515,N0=516,B0=517,O0=518,z0=519,kc=35044,Ue=35048;var Jh="300 es",Ki=2e3,sl=2001;var Ur=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){let n=this._listeners;return n===void 0?!1:n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){let n=this._listeners;if(n===void 0)return;let r=n[t];if(r!==void 0){let s=r.indexOf(e);s!==-1&&r.splice(s,1)}}dispatchEvent(t){let e=this._listeners;if(e===void 0)return;let n=e[t.type];if(n!==void 0){t.target=this;let r=n.slice(0);for(let s=0,o=r.length;s<o;s++)r[s].call(this,t);t.target=null}}},Zn=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"],bp=1234567,Qa=Math.PI/180,ko=180/Math.PI;function Dr(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Zn[i&255]+Zn[i>>8&255]+Zn[i>>16&255]+Zn[i>>24&255]+"-"+Zn[t&255]+Zn[t>>8&255]+"-"+Zn[t>>16&15|64]+Zn[t>>24&255]+"-"+Zn[e&63|128]+Zn[e>>8&255]+"-"+Zn[e>>16&255]+Zn[e>>24&255]+Zn[n&255]+Zn[n>>8&255]+Zn[n>>16&255]+Zn[n>>24&255]).toLowerCase()}function Ae(i,t,e){return Math.max(t,Math.min(e,i))}function $h(i,t){return(i%t+t)%t}function Sg(i,t,e,n,r){return n+(i-t)*(r-n)/(e-t)}function wg(i,t,e){return i!==t?(e-i)/(t-i):0}function tl(i,t,e){return(1-e)*i+e*t}function Tg(i,t,e,n){return tl(i,t,1-Math.exp(-e*n))}function Ag(i,t=1){return t-Math.abs($h(i,t*2)-t)}function Eg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*(3-2*i))}function Cg(i,t,e){return i<=t?0:i>=e?1:(i=(i-t)/(e-t),i*i*i*(i*(i*6-15)+10))}function Rg(i,t){return i+Math.floor(Math.random()*(t-i+1))}function Ig(i,t){return i+Math.random()*(t-i)}function Pg(i){return i*(.5-Math.random())}function Dg(i){i!==void 0&&(bp=i);let t=bp+=1831565813;return t=Math.imul(t^t>>>15,t|1),t^=t+Math.imul(t^t>>>7,t|61),((t^t>>>14)>>>0)/4294967296}function Lg(i){return i*Qa}function Ug(i){return i*ko}function Fg(i){return(i&i-1)===0&&i!==0}function Ng(i){return Math.pow(2,Math.ceil(Math.log(i)/Math.LN2))}function Bg(i){return Math.pow(2,Math.floor(Math.log(i)/Math.LN2))}function Og(i,t,e,n,r){let s=Math.cos,o=Math.sin,a=s(e/2),l=o(e/2),c=s((t+n)/2),u=o((t+n)/2),f=s((t-n)/2),m=o((t-n)/2),h=s((n-t)/2),d=o((n-t)/2);switch(r){case"XYX":i.set(a*u,l*f,l*m,a*c);break;case"YZY":i.set(l*m,a*u,l*f,a*c);break;case"ZXZ":i.set(l*f,l*m,a*u,a*c);break;case"XZX":i.set(a*u,l*d,l*h,a*c);break;case"YXY":i.set(l*h,a*u,l*d,a*c);break;case"ZYZ":i.set(l*d,l*h,a*u,a*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function $i(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function $e(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var au={DEG2RAD:Qa,RAD2DEG:ko,generateUUID:Dr,clamp:Ae,euclideanModulo:$h,mapLinear:Sg,inverseLerp:wg,lerp:tl,damp:Tg,pingpong:Ag,smoothstep:Eg,smootherstep:Cg,randInt:Rg,randFloat:Ig,randFloatSpread:Pg,seededRandom:Dg,degToRad:Lg,radToDeg:Ug,isPowerOfTwo:Fg,ceilPowerOfTwo:Ng,floorPowerOfTwo:Bg,setQuaternionFromProperEuler:Og,normalize:$e,denormalize:$i},Yt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6],this.y=r[1]*e+r[4]*n+r[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),r=Math.sin(e),s=this.x-t.x,o=this.y-t.y;return this.x=s*n-o*r+t.x,this.y=s*r+o*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},hn=class{constructor(t=0,e=0,n=0,r=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=r}static slerpFlat(t,e,n,r,s,o,a){let l=n[r+0],c=n[r+1],u=n[r+2],f=n[r+3],m=s[o+0],h=s[o+1],d=s[o+2],v=s[o+3];if(a===0){t[e+0]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f;return}if(a===1){t[e+0]=m,t[e+1]=h,t[e+2]=d,t[e+3]=v;return}if(f!==v||l!==m||c!==h||u!==d){let x=1-a,p=l*m+c*h+u*d+f*v,b=p>=0?1:-1,w=1-p*p;if(w>Number.EPSILON){let y=Math.sqrt(w),M=Math.atan2(y,p*b);x=Math.sin(x*M)/y,a=Math.sin(a*M)/y}let g=a*b;if(l=l*x+m*g,c=c*x+h*g,u=u*x+d*g,f=f*x+v*g,x===1-a){let y=1/Math.sqrt(l*l+c*c+u*u+f*f);l*=y,c*=y,u*=y,f*=y}}t[e]=l,t[e+1]=c,t[e+2]=u,t[e+3]=f}static multiplyQuaternionsFlat(t,e,n,r,s,o){let a=n[r],l=n[r+1],c=n[r+2],u=n[r+3],f=s[o],m=s[o+1],h=s[o+2],d=s[o+3];return t[e]=a*d+u*f+l*h-c*m,t[e+1]=l*d+u*m+c*f-a*h,t[e+2]=c*d+u*h+a*m-l*f,t[e+3]=u*d-a*f-l*m-c*h,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,r){return this._x=t,this._y=e,this._z=n,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,r=t._y,s=t._z,o=t._order,a=Math.cos,l=Math.sin,c=a(n/2),u=a(r/2),f=a(s/2),m=l(n/2),h=l(r/2),d=l(s/2);switch(o){case"XYZ":this._x=m*u*f+c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f-m*h*d;break;case"YXZ":this._x=m*u*f+c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f+m*h*d;break;case"ZXY":this._x=m*u*f-c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f-m*h*d;break;case"ZYX":this._x=m*u*f-c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f+m*h*d;break;case"YZX":this._x=m*u*f+c*h*d,this._y=c*h*f+m*u*d,this._z=c*u*d-m*h*f,this._w=c*u*f-m*h*d;break;case"XZY":this._x=m*u*f-c*h*d,this._y=c*h*f-m*u*d,this._z=c*u*d+m*h*f,this._w=c*u*f+m*h*d;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+o)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,r=Math.sin(n);return this._x=t.x*r,this._y=t.y*r,this._z=t.z*r,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],r=e[4],s=e[8],o=e[1],a=e[5],l=e[9],c=e[2],u=e[6],f=e[10],m=n+a+f;if(m>0){let h=.5/Math.sqrt(m+1);this._w=.25/h,this._x=(u-l)*h,this._y=(s-c)*h,this._z=(o-r)*h}else if(n>a&&n>f){let h=2*Math.sqrt(1+n-a-f);this._w=(u-l)/h,this._x=.25*h,this._y=(r+o)/h,this._z=(s+c)/h}else if(a>f){let h=2*Math.sqrt(1+a-n-f);this._w=(s-c)/h,this._x=(r+o)/h,this._y=.25*h,this._z=(l+u)/h}else{let h=2*Math.sqrt(1+f-n-a);this._w=(o-r)/h,this._x=(s+c)/h,this._y=(l+u)/h,this._z=.25*h}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<1e-8?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ae(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let r=Math.min(1,e/n);return this.slerp(t,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,r=t._y,s=t._z,o=t._w,a=e._x,l=e._y,c=e._z,u=e._w;return this._x=n*u+o*a+r*c-s*l,this._y=r*u+o*l+s*a-n*c,this._z=s*u+o*c+n*l-r*a,this._w=o*u-n*a-r*l-s*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,r=this._y,s=this._z,o=this._w,a=o*t._w+n*t._x+r*t._y+s*t._z;if(a<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,a=-a):this.copy(t),a>=1)return this._w=o,this._x=n,this._y=r,this._z=s,this;let l=1-a*a;if(l<=Number.EPSILON){let h=1-e;return this._w=h*o+e*this._w,this._x=h*n+e*this._x,this._y=h*r+e*this._y,this._z=h*s+e*this._z,this.normalize(),this}let c=Math.sqrt(l),u=Math.atan2(c,a),f=Math.sin((1-e)*u)/c,m=Math.sin(e*u)/c;return this._w=o*f+this._w*m,this._x=n*f+this._x*m,this._y=r*f+this._y*m,this._z=s*f+this._z*m,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),r=Math.sqrt(1-n),s=Math.sqrt(n);return this.set(r*Math.sin(t),r*Math.cos(t),s*Math.sin(e),s*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},G=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Mp.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Mp.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6]*r,this.y=s[1]*e+s[4]*n+s[7]*r,this.z=s[2]*e+s[5]*n+s[8]*r,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=t.elements,o=1/(s[3]*e+s[7]*n+s[11]*r+s[15]);return this.x=(s[0]*e+s[4]*n+s[8]*r+s[12])*o,this.y=(s[1]*e+s[5]*n+s[9]*r+s[13])*o,this.z=(s[2]*e+s[6]*n+s[10]*r+s[14])*o,this}applyQuaternion(t){let e=this.x,n=this.y,r=this.z,s=t.x,o=t.y,a=t.z,l=t.w,c=2*(o*r-a*n),u=2*(a*e-s*r),f=2*(s*n-o*e);return this.x=e+l*c+o*f-a*u,this.y=n+l*u+a*c-s*f,this.z=r+l*f+s*u-o*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,r=this.z,s=t.elements;return this.x=s[0]*e+s[4]*n+s[8]*r,this.y=s[1]*e+s[5]*n+s[9]*r,this.z=s[2]*e+s[6]*n+s[10]*r,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,r=t.y,s=t.z,o=e.x,a=e.y,l=e.z;return this.x=r*l-s*a,this.y=s*o-n*l,this.z=n*a-r*o,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return th.copy(this).projectOnVector(t),this.sub(th)}reflect(t){return this.sub(th.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ae(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,r=this.z-t.z;return e*e+n*n+r*r}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let r=Math.sin(e)*t;return this.x=r*Math.sin(n),this.y=Math.cos(e)*t,this.z=r*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),r=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=r,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},th=new G,Mp=new hn,be=class i{constructor(t,e,n,r,s,o,a,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c)}set(t,e,n,r,s,o,a,l,c){let u=this.elements;return u[0]=t,u[1]=r,u[2]=a,u[3]=e,u[4]=s,u[5]=l,u[6]=n,u[7]=o,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[3],l=n[6],c=n[1],u=n[4],f=n[7],m=n[2],h=n[5],d=n[8],v=r[0],x=r[3],p=r[6],b=r[1],w=r[4],g=r[7],y=r[2],M=r[5],A=r[8];return s[0]=o*v+a*b+l*y,s[3]=o*x+a*w+l*M,s[6]=o*p+a*g+l*A,s[1]=c*v+u*b+f*y,s[4]=c*x+u*w+f*M,s[7]=c*p+u*g+f*A,s[2]=m*v+h*b+d*y,s[5]=m*x+h*w+d*M,s[8]=m*p+h*g+d*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8];return e*o*u-e*a*c-n*s*u+n*a*l+r*s*c-r*o*l}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=u*o-a*c,m=a*l-u*s,h=c*s-o*l,d=e*f+n*m+r*h;if(d===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/d;return t[0]=f*v,t[1]=(r*c-u*n)*v,t[2]=(a*n-r*o)*v,t[3]=m*v,t[4]=(u*e-r*l)*v,t[5]=(r*s-a*e)*v,t[6]=h*v,t[7]=(n*l-c*e)*v,t[8]=(o*e-n*s)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,r,s,o,a){let l=Math.cos(s),c=Math.sin(s);return this.set(n*l,n*c,-n*(l*o+c*a)+o+t,-r*c,r*l,-r*(-c*o+l*a)+a+e,0,0,1),this}scale(t,e){return this.premultiply(eh.makeScale(t,e)),this}rotate(t){return this.premultiply(eh.makeRotation(-t)),this}translate(t,e){return this.premultiply(eh.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<9;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},eh=new be;function Kh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vo(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function k0(){let i=Vo("canvas");return i.style.display="block",i}var Sp={};function Go(i){i in Sp||(Sp[i]=!0,console.warn(i))}function V0(i,t,e){return new Promise(function(n,r){function s(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:r();break;case i.TIMEOUT_EXPIRED:setTimeout(s,e);break;default:n()}}setTimeout(s,e)})}var wp=new be().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Tp=new be().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);function zg(){let i={enabled:!0,workingColorSpace:zs,spaces:{},convert:function(r,s,o){return this.enabled===!1||s===o||!s||!o||(this.spaces[s].transfer===je&&(r.r=Lr(r.r),r.g=Lr(r.g),r.b=Lr(r.b)),this.spaces[s].primaries!==this.spaces[o].primaries&&(r.applyMatrix3(this.spaces[s].toXYZ),r.applyMatrix3(this.spaces[o].fromXYZ)),this.spaces[o].transfer===je&&(r.r=Oo(r.r),r.g=Oo(r.g),r.b=Oo(r.b))),r},workingToColorSpace:function(r,s){return this.convert(r,this.workingColorSpace,s)},colorSpaceToWorking:function(r,s){return this.convert(r,s,this.workingColorSpace)},getPrimaries:function(r){return this.spaces[r].primaries},getTransfer:function(r){return r===er?rl:this.spaces[r].transfer},getToneMappingMode:function(r){return this.spaces[r].outputColorSpaceConfig.toneMappingMode||"standard"},getLuminanceCoefficients:function(r,s=this.workingColorSpace){return r.fromArray(this.spaces[s].luminanceCoefficients)},define:function(r){Object.assign(this.spaces,r)},_getMatrix:function(r,s,o){return r.copy(this.spaces[s].toXYZ).multiply(this.spaces[o].fromXYZ)},_getDrawingBufferColorSpace:function(r){return this.spaces[r].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(r=this.workingColorSpace){return this.spaces[r].workingColorSpaceConfig.unpackColorSpace},fromWorkingColorSpace:function(r,s){return Go("THREE.ColorManagement: .fromWorkingColorSpace() has been renamed to .workingToColorSpace()."),i.workingToColorSpace(r,s)},toWorkingColorSpace:function(r,s){return Go("THREE.ColorManagement: .toWorkingColorSpace() has been renamed to .colorSpaceToWorking()."),i.colorSpaceToWorking(r,s)}},t=[.64,.33,.3,.6,.15,.06],e=[.2126,.7152,.0722],n=[.3127,.329];return i.define({[zs]:{primaries:t,whitePoint:n,transfer:rl,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:e,workingColorSpaceConfig:{unpackColorSpace:qe},outputColorSpaceConfig:{drawingBufferColorSpace:qe}},[qe]:{primaries:t,whitePoint:n,transfer:je,toXYZ:wp,fromXYZ:Tp,luminanceCoefficients:e,outputColorSpaceConfig:{drawingBufferColorSpace:qe}}}),i}var Ne=zg();function Lr(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Oo(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var _o,Vc=class{static getDataURL(t,e="image/png"){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let n;if(t instanceof HTMLCanvasElement)n=t;else{_o===void 0&&(_o=Vo("canvas")),_o.width=t.width,_o.height=t.height;let r=_o.getContext("2d");t instanceof ImageData?r.putImageData(t,0,0):r.drawImage(t,0,0,t.width,t.height),n=_o}return n.toDataURL(e)}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vo("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let r=n.getImageData(0,0,t.width,t.height),s=r.data;for(let o=0;o<s.length;o++)s[o]=Lr(s[o]/255)*255;return n.putImageData(r,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Lr(e[n]/255)*255):e[n]=Lr(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},kg=0,Ho=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:kg++}),this.uuid=Dr(),this.data=t,this.dataReady=!0,this.version=0}getSize(t){let e=this.data;return typeof HTMLVideoElement<"u"&&e instanceof HTMLVideoElement?t.set(e.videoWidth,e.videoHeight,0):e instanceof VideoFrame?t.set(e.displayHeight,e.displayWidth,0):e!==null?t.set(e.width,e.height,e.depth||0):t.set(0,0,0),t}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let o=0,a=r.length;o<a;o++)r[o].isDataTexture?s.push(nh(r[o].image)):s.push(nh(r[o]))}else s=nh(r);n.url=s}return e||(t.images[this.uuid]=n),n}};function nh(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Vc.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Vg=0,ih=new G,$n=class i extends Ur{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=ls,r=ls,s=Ye,o=vn,a=ri,l=Qi,c=i.DEFAULT_ANISOTROPY,u=er){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Vg++}),this.uuid=Dr(),this.name="",this.source=new Ho(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=r,this.magFilter=s,this.minFilter=o,this.anisotropy=c,this.format=a,this.internalFormat=null,this.type=l,this.offset=new Yt(0,0),this.repeat=new Yt(1,1),this.center=new Yt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new be,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.updateRanges=[],this.version=0,this.onUpdate=null,this.renderTarget=null,this.isRenderTargetTexture=!1,this.isArrayTexture=!!(t&&t.depth&&t.depth>1),this.pmremVersion=0}get width(){return this.source.getSize(ih).x}get height(){return this.source.getSize(ih).y}get depth(){return this.source.getSize(ih).z}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.renderTarget=t.renderTarget,this.isRenderTargetTexture=t.isRenderTargetTexture,this.isArrayTexture=t.isArrayTexture,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}setValues(t){for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Texture.setValues(): parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Texture.setValues(): property '${e}' does not exist.`);continue}r&&n&&r.isVector2&&n.isVector2||r&&n&&r.isVector3&&n.isVector3||r&&n&&r.isMatrix3&&n.isMatrix3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.7,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case gn:t.x=t.x-Math.floor(t.x);break;case ls:t.x=t.x<0?0:1;break;case fr:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case gn:t.y=t.y-Math.floor(t.y);break;case ls:t.y=t.y<0?0:1;break;case fr:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$n.DEFAULT_IMAGE=null;$n.DEFAULT_MAPPING=zh;$n.DEFAULT_ANISOTROPY=1;var Ke=class i{constructor(t=0,e=0,n=0,r=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=r}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,r){return this.x=t,this.y=e,this.z=n,this.w=r,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,r=this.z,s=this.w,o=t.elements;return this.x=o[0]*e+o[4]*n+o[8]*r+o[12]*s,this.y=o[1]*e+o[5]*n+o[9]*r+o[13]*s,this.z=o[2]*e+o[6]*n+o[10]*r+o[14]*s,this.w=o[3]*e+o[7]*n+o[11]*r+o[15]*s,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,r,s,l=t.elements,c=l[0],u=l[4],f=l[8],m=l[1],h=l[5],d=l[9],v=l[2],x=l[6],p=l[10];if(Math.abs(u-m)<.01&&Math.abs(f-v)<.01&&Math.abs(d-x)<.01){if(Math.abs(u+m)<.1&&Math.abs(f+v)<.1&&Math.abs(d+x)<.1&&Math.abs(c+h+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let w=(c+1)/2,g=(h+1)/2,y=(p+1)/2,M=(u+m)/4,A=(f+v)/4,T=(d+x)/4;return w>g&&w>y?w<.01?(n=0,r=.707106781,s=.707106781):(n=Math.sqrt(w),r=M/n,s=A/n):g>y?g<.01?(n=.707106781,r=0,s=.707106781):(r=Math.sqrt(g),n=M/r,s=T/r):y<.01?(n=.707106781,r=.707106781,s=0):(s=Math.sqrt(y),n=A/s,r=T/s),this.set(n,r,s,e),this}let b=Math.sqrt((x-d)*(x-d)+(f-v)*(f-v)+(m-u)*(m-u));return Math.abs(b)<.001&&(b=1),this.x=(x-d)/b,this.y=(f-v)/b,this.z=(m-u)/b,this.w=Math.acos((c+h+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Ae(this.x,t.x,e.x),this.y=Ae(this.y,t.y,e.y),this.z=Ae(this.z,t.z,e.z),this.w=Ae(this.w,t.w,e.w),this}clampScalar(t,e){return this.x=Ae(this.x,t,e),this.y=Ae(this.y,t,e),this.z=Ae(this.z,t,e),this.w=Ae(this.w,t,e),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Ae(n,t,e))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Gc=class extends Ur{constructor(t=1,e=1,n={}){super(),n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1,depth:1,multiview:!1},n),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=n.depth,this.scissor=new Ke(0,0,t,e),this.scissorTest=!1,this.viewport=new Ke(0,0,t,e);let r={width:t,height:e,depth:n.depth},s=new $n(r);this.textures=[];let o=n.count;for(let a=0;a<o;a++)this.textures[a]=s.clone(),this.textures[a].isRenderTargetTexture=!0,this.textures[a].renderTarget=this;this._setTextureOptions(n),this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this._depthTexture=null,this.depthTexture=n.depthTexture,this.samples=n.samples,this.multiview=n.multiview}_setTextureOptions(t={}){let e={minFilter:Ye,generateMipmaps:!1,flipY:!1,internalFormat:null};t.mapping!==void 0&&(e.mapping=t.mapping),t.wrapS!==void 0&&(e.wrapS=t.wrapS),t.wrapT!==void 0&&(e.wrapT=t.wrapT),t.wrapR!==void 0&&(e.wrapR=t.wrapR),t.magFilter!==void 0&&(e.magFilter=t.magFilter),t.minFilter!==void 0&&(e.minFilter=t.minFilter),t.format!==void 0&&(e.format=t.format),t.type!==void 0&&(e.type=t.type),t.anisotropy!==void 0&&(e.anisotropy=t.anisotropy),t.colorSpace!==void 0&&(e.colorSpace=t.colorSpace),t.flipY!==void 0&&(e.flipY=t.flipY),t.generateMipmaps!==void 0&&(e.generateMipmaps=t.generateMipmaps),t.internalFormat!==void 0&&(e.internalFormat=t.internalFormat);for(let n=0;n<this.textures.length;n++)this.textures[n].setValues(e)}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}set depthTexture(t){this._depthTexture!==null&&(this._depthTexture.renderTarget=null),t!==null&&(t.renderTarget=this),this._depthTexture=t}get depthTexture(){return this._depthTexture}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=t,this.textures[r].image.height=e,this.textures[r].image.depth=n,this.textures[r].isArrayTexture=this.textures[r].image.depth>1;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let e=0,n=t.textures.length;e<n;e++){this.textures[e]=t.textures[e].clone(),this.textures[e].isRenderTargetTexture=!0,this.textures[e].renderTarget=this;let r=Object.assign({},t.textures[e].image);this.textures[e].source=new Ho(r)}return this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ui=class extends Gc{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},ol=class extends $n{constructor(t=null,e=1,n=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ui,this.minFilter=ui,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var Hc=class extends $n{constructor(t=null,e=1,n=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:r},this.magFilter=ui,this.minFilter=ui,this.wrapR=ls,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ur=class{constructor(t=new G(1/0,1/0,1/0),e=new G(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(Yi.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(Yi.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=Yi.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let s=n.getAttribute("position");if(e===!0&&s!==void 0&&t.isInstancedMesh!==!0)for(let o=0,a=s.count;o<a;o++)t.isMesh===!0?t.getVertexPosition(o,Yi):Yi.fromBufferAttribute(s,o),Yi.applyMatrix4(t.matrixWorld),this.expandByPoint(Yi);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),lc.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),lc.copy(n.boundingBox)),lc.applyMatrix4(t.matrixWorld),this.union(lc)}let r=t.children;for(let s=0,o=r.length;s<o;s++)this.expandByObject(r[s],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,Yi),Yi.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Ga),cc.subVectors(this.max,Ga),bo.subVectors(t.a,Ga),Mo.subVectors(t.b,Ga),So.subVectors(t.c,Ga),ns.subVectors(Mo,bo),is.subVectors(So,Mo),Ds.subVectors(bo,So);let e=[0,-ns.z,ns.y,0,-is.z,is.y,0,-Ds.z,Ds.y,ns.z,0,-ns.x,is.z,0,-is.x,Ds.z,0,-Ds.x,-ns.y,ns.x,0,-is.y,is.x,0,-Ds.y,Ds.x,0];return!rh(e,bo,Mo,So,cc)||(e=[1,0,0,0,1,0,0,0,1],!rh(e,bo,Mo,So,cc))?!1:(fc.crossVectors(ns,is),e=[fc.x,fc.y,fc.z],rh(e,bo,Mo,So,cc))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,Yi).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(Yi).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Ar[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Ar[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Ar[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Ar[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Ar[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Ar[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Ar[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Ar[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Ar),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}toJSON(){return{min:this.min.toArray(),max:this.max.toArray()}}fromJSON(t){return this.min.fromArray(t.min),this.max.fromArray(t.max),this}},Ar=[new G,new G,new G,new G,new G,new G,new G,new G],Yi=new G,lc=new ur,bo=new G,Mo=new G,So=new G,ns=new G,is=new G,Ds=new G,Ga=new G,cc=new G,fc=new G,Ls=new G;function rh(i,t,e,n,r){for(let s=0,o=i.length-3;s<=o;s+=3){Ls.fromArray(i,s);let a=r.x*Math.abs(Ls.x)+r.y*Math.abs(Ls.y)+r.z*Math.abs(Ls.z),l=t.dot(Ls),c=e.dot(Ls),u=n.dot(Ls);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>a)return!1}return!0}var Gg=new ur,Ha=new G,sh=new G,hr=class{constructor(t=new G,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Gg.setFromPoints(t).getCenter(n);let r=0;for(let s=0,o=t.length;s<o;s++)r=Math.max(r,n.distanceToSquared(t[s]));return this.radius=Math.sqrt(r),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ha.subVectors(t,this.center);let e=Ha.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),r=(n-this.radius)*.5;this.center.addScaledVector(Ha,r/n),this.radius+=r}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(sh.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ha.copy(t.center).add(sh)),this.expandByPoint(Ha.copy(t.center).sub(sh))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}toJSON(){return{radius:this.radius,center:this.center.toArray()}}fromJSON(t){return this.radius=t.radius,this.center.fromArray(t.center),this}},Er=new G,oh=new G,uc=new G,rs=new G,ah=new G,hc=new G,lh=new G,Wo=class{constructor(t=new G,e=new G(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Er)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Er.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Er.copy(this.origin).addScaledVector(this.direction,e),Er.distanceToSquared(t))}distanceSqToSegment(t,e,n,r){oh.copy(t).add(e).multiplyScalar(.5),uc.copy(e).sub(t).normalize(),rs.copy(this.origin).sub(oh);let s=t.distanceTo(e)*.5,o=-this.direction.dot(uc),a=rs.dot(this.direction),l=-rs.dot(uc),c=rs.lengthSq(),u=Math.abs(1-o*o),f,m,h,d;if(u>0)if(f=o*l-a,m=o*a-l,d=s*u,f>=0)if(m>=-d)if(m<=d){let v=1/u;f*=v,m*=v,h=f*(f+o*m+2*a)+m*(o*f+m+2*l)+c}else m=s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m=-s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;else m<=-d?(f=Math.max(0,-(-o*s+a)),m=f>0?-s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c):m<=d?(f=0,m=Math.min(Math.max(-s,-l),s),h=m*(m+2*l)+c):(f=Math.max(0,-(o*s+a)),m=f>0?s:Math.min(Math.max(-s,-l),s),h=-f*f+m*(m+2*l)+c);else m=o>0?-s:s,f=Math.max(0,-(o*m+a)),h=-f*f+m*(m+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,f),r&&r.copy(oh).addScaledVector(uc,m),h}intersectSphere(t,e){Er.subVectors(t.center,this.origin);let n=Er.dot(this.direction),r=Er.dot(Er)-n*n,s=t.radius*t.radius;if(r>s)return null;let o=Math.sqrt(s-r),a=n-o,l=n+o;return l<0?null:a<0?this.at(l,e):this.at(a,e)}intersectsSphere(t){return t.radius<0?!1:this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,r,s,o,a,l,c=1/this.direction.x,u=1/this.direction.y,f=1/this.direction.z,m=this.origin;return c>=0?(n=(t.min.x-m.x)*c,r=(t.max.x-m.x)*c):(n=(t.max.x-m.x)*c,r=(t.min.x-m.x)*c),u>=0?(s=(t.min.y-m.y)*u,o=(t.max.y-m.y)*u):(s=(t.max.y-m.y)*u,o=(t.min.y-m.y)*u),n>o||s>r||((s>n||isNaN(n))&&(n=s),(o<r||isNaN(r))&&(r=o),f>=0?(a=(t.min.z-m.z)*f,l=(t.max.z-m.z)*f):(a=(t.max.z-m.z)*f,l=(t.min.z-m.z)*f),n>l||a>r)||((a>n||n!==n)&&(n=a),(l<r||r!==r)&&(r=l),r<0)?null:this.at(n>=0?n:r,e)}intersectsBox(t){return this.intersectBox(t,Er)!==null}intersectTriangle(t,e,n,r,s){ah.subVectors(e,t),hc.subVectors(n,t),lh.crossVectors(ah,hc);let o=this.direction.dot(lh),a;if(o>0){if(r)return null;a=1}else if(o<0)a=-1,o=-o;else return null;rs.subVectors(this.origin,t);let l=a*this.direction.dot(hc.crossVectors(rs,hc));if(l<0)return null;let c=a*this.direction.dot(ah.cross(rs));if(c<0||l+c>o)return null;let u=-a*rs.dot(lh);return u<0?null:this.at(u/o,s)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},Pe=class i{constructor(t,e,n,r,s,o,a,l,c,u,f,m,h,d,v,x){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,r,s,o,a,l,c,u,f,m,h,d,v,x)}set(t,e,n,r,s,o,a,l,c,u,f,m,h,d,v,x){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=r,p[1]=s,p[5]=o,p[9]=a,p[13]=l,p[2]=c,p[6]=u,p[10]=f,p[14]=m,p[3]=h,p[7]=d,p[11]=v,p[15]=x,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,r=1/wo.setFromMatrixColumn(t,0).length(),s=1/wo.setFromMatrixColumn(t,1).length(),o=1/wo.setFromMatrixColumn(t,2).length();return e[0]=n[0]*r,e[1]=n[1]*r,e[2]=n[2]*r,e[3]=0,e[4]=n[4]*s,e[5]=n[5]*s,e[6]=n[6]*s,e[7]=0,e[8]=n[8]*o,e[9]=n[9]*o,e[10]=n[10]*o,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,r=t.y,s=t.z,o=Math.cos(n),a=Math.sin(n),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),f=Math.sin(s);if(t.order==="XYZ"){let m=o*u,h=o*f,d=a*u,v=a*f;e[0]=l*u,e[4]=-l*f,e[8]=c,e[1]=h+d*c,e[5]=m-v*c,e[9]=-a*l,e[2]=v-m*c,e[6]=d+h*c,e[10]=o*l}else if(t.order==="YXZ"){let m=l*u,h=l*f,d=c*u,v=c*f;e[0]=m+v*a,e[4]=d*a-h,e[8]=o*c,e[1]=o*f,e[5]=o*u,e[9]=-a,e[2]=h*a-d,e[6]=v+m*a,e[10]=o*l}else if(t.order==="ZXY"){let m=l*u,h=l*f,d=c*u,v=c*f;e[0]=m-v*a,e[4]=-o*f,e[8]=d+h*a,e[1]=h+d*a,e[5]=o*u,e[9]=v-m*a,e[2]=-o*c,e[6]=a,e[10]=o*l}else if(t.order==="ZYX"){let m=o*u,h=o*f,d=a*u,v=a*f;e[0]=l*u,e[4]=d*c-h,e[8]=m*c+v,e[1]=l*f,e[5]=v*c+m,e[9]=h*c-d,e[2]=-c,e[6]=a*l,e[10]=o*l}else if(t.order==="YZX"){let m=o*l,h=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=v-m*f,e[8]=d*f+h,e[1]=f,e[5]=o*u,e[9]=-a*u,e[2]=-c*u,e[6]=h*f+d,e[10]=m-v*f}else if(t.order==="XZY"){let m=o*l,h=o*c,d=a*l,v=a*c;e[0]=l*u,e[4]=-f,e[8]=c*u,e[1]=m*f+v,e[5]=o*u,e[9]=h*f-d,e[2]=d*f-h,e[6]=a*u,e[10]=v*f+m}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hg,t,Wg)}lookAt(t,e,n){let r=this.elements;return vi.subVectors(t,e),vi.lengthSq()===0&&(vi.z=1),vi.normalize(),ss.crossVectors(n,vi),ss.lengthSq()===0&&(Math.abs(n.z)===1?vi.x+=1e-4:vi.z+=1e-4,vi.normalize(),ss.crossVectors(n,vi)),ss.normalize(),dc.crossVectors(vi,ss),r[0]=ss.x,r[4]=dc.x,r[8]=vi.x,r[1]=ss.y,r[5]=dc.y,r[9]=vi.y,r[2]=ss.z,r[6]=dc.z,r[10]=vi.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,r=e.elements,s=this.elements,o=n[0],a=n[4],l=n[8],c=n[12],u=n[1],f=n[5],m=n[9],h=n[13],d=n[2],v=n[6],x=n[10],p=n[14],b=n[3],w=n[7],g=n[11],y=n[15],M=r[0],A=r[4],T=r[8],_=r[12],S=r[1],E=r[5],R=r[9],C=r[13],I=r[2],B=r[6],U=r[10],k=r[14],z=r[3],Z=r[7],N=r[11],J=r[15];return s[0]=o*M+a*S+l*I+c*z,s[4]=o*A+a*E+l*B+c*Z,s[8]=o*T+a*R+l*U+c*N,s[12]=o*_+a*C+l*k+c*J,s[1]=u*M+f*S+m*I+h*z,s[5]=u*A+f*E+m*B+h*Z,s[9]=u*T+f*R+m*U+h*N,s[13]=u*_+f*C+m*k+h*J,s[2]=d*M+v*S+x*I+p*z,s[6]=d*A+v*E+x*B+p*Z,s[10]=d*T+v*R+x*U+p*N,s[14]=d*_+v*C+x*k+p*J,s[3]=b*M+w*S+g*I+y*z,s[7]=b*A+w*E+g*B+y*Z,s[11]=b*T+w*R+g*U+y*N,s[15]=b*_+w*C+g*k+y*J,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],r=t[8],s=t[12],o=t[1],a=t[5],l=t[9],c=t[13],u=t[2],f=t[6],m=t[10],h=t[14],d=t[3],v=t[7],x=t[11],p=t[15];return d*(+s*l*f-r*c*f-s*a*m+n*c*m+r*a*h-n*l*h)+v*(+e*l*h-e*c*m+s*o*m-r*o*h+r*c*u-s*l*u)+x*(+e*c*f-e*a*h-s*o*f+n*o*h+s*a*u-n*c*u)+p*(-r*a*u-e*l*f+e*a*m+r*o*f-n*o*m+n*l*u)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let r=this.elements;return t.isVector3?(r[12]=t.x,r[13]=t.y,r[14]=t.z):(r[12]=t,r[13]=e,r[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],r=t[2],s=t[3],o=t[4],a=t[5],l=t[6],c=t[7],u=t[8],f=t[9],m=t[10],h=t[11],d=t[12],v=t[13],x=t[14],p=t[15],b=f*x*c-v*m*c+v*l*h-a*x*h-f*l*p+a*m*p,w=d*m*c-u*x*c-d*l*h+o*x*h+u*l*p-o*m*p,g=u*v*c-d*f*c+d*a*h-o*v*h-u*a*p+o*f*p,y=d*f*l-u*v*l-d*a*m+o*v*m+u*a*x-o*f*x,M=e*b+n*w+r*g+s*y;if(M===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/M;return t[0]=b*A,t[1]=(v*m*s-f*x*s-v*r*h+n*x*h+f*r*p-n*m*p)*A,t[2]=(a*x*s-v*l*s+v*r*c-n*x*c-a*r*p+n*l*p)*A,t[3]=(f*l*s-a*m*s-f*r*c+n*m*c+a*r*h-n*l*h)*A,t[4]=w*A,t[5]=(u*x*s-d*m*s+d*r*h-e*x*h-u*r*p+e*m*p)*A,t[6]=(d*l*s-o*x*s-d*r*c+e*x*c+o*r*p-e*l*p)*A,t[7]=(o*m*s-u*l*s+u*r*c-e*m*c-o*r*h+e*l*h)*A,t[8]=g*A,t[9]=(d*f*s-u*v*s-d*n*h+e*v*h+u*n*p-e*f*p)*A,t[10]=(o*v*s-d*a*s+d*n*c-e*v*c-o*n*p+e*a*p)*A,t[11]=(u*a*s-o*f*s-u*n*c+e*f*c+o*n*h-e*a*h)*A,t[12]=y*A,t[13]=(u*v*r-d*f*r+d*n*m-e*v*m-u*n*x+e*f*x)*A,t[14]=(d*a*r-o*v*r-d*n*l+e*v*l+o*n*x-e*a*x)*A,t[15]=(o*f*r-u*a*r+u*n*l-e*f*l-o*n*m+e*a*m)*A,this}scale(t){let e=this.elements,n=t.x,r=t.y,s=t.z;return e[0]*=n,e[4]*=r,e[8]*=s,e[1]*=n,e[5]*=r,e[9]*=s,e[2]*=n,e[6]*=r,e[10]*=s,e[3]*=n,e[7]*=r,e[11]*=s,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],r=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,r))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),r=Math.sin(e),s=1-n,o=t.x,a=t.y,l=t.z,c=s*o,u=s*a;return this.set(c*o+n,c*a-r*l,c*l+r*a,0,c*a+r*l,u*a+n,u*l-r*o,0,c*l-r*a,u*l+r*o,s*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,r,s,o){return this.set(1,n,s,0,t,1,o,0,e,r,1,0,0,0,0,1),this}compose(t,e,n){let r=this.elements,s=e._x,o=e._y,a=e._z,l=e._w,c=s+s,u=o+o,f=a+a,m=s*c,h=s*u,d=s*f,v=o*u,x=o*f,p=a*f,b=l*c,w=l*u,g=l*f,y=n.x,M=n.y,A=n.z;return r[0]=(1-(v+p))*y,r[1]=(h+g)*y,r[2]=(d-w)*y,r[3]=0,r[4]=(h-g)*M,r[5]=(1-(m+p))*M,r[6]=(x+b)*M,r[7]=0,r[8]=(d+w)*A,r[9]=(x-b)*A,r[10]=(1-(m+v))*A,r[11]=0,r[12]=t.x,r[13]=t.y,r[14]=t.z,r[15]=1,this}decompose(t,e,n){let r=this.elements,s=wo.set(r[0],r[1],r[2]).length(),o=wo.set(r[4],r[5],r[6]).length(),a=wo.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),t.x=r[12],t.y=r[13],t.z=r[14],Zi.copy(this);let c=1/s,u=1/o,f=1/a;return Zi.elements[0]*=c,Zi.elements[1]*=c,Zi.elements[2]*=c,Zi.elements[4]*=u,Zi.elements[5]*=u,Zi.elements[6]*=u,Zi.elements[8]*=f,Zi.elements[9]*=f,Zi.elements[10]*=f,e.setFromRotationMatrix(Zi),n.x=s,n.y=o,n.z=a,this}makePerspective(t,e,n,r,s,o,a=Ki,l=!1){let c=this.elements,u=2*s/(e-t),f=2*s/(n-r),m=(e+t)/(e-t),h=(n+r)/(n-r),d,v;if(l)d=s/(o-s),v=o*s/(o-s);else if(a===Ki)d=-(o+s)/(o-s),v=-2*o*s/(o-s);else if(a===sl)d=-o/(o-s),v=-o*s/(o-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=m,c[12]=0,c[1]=0,c[5]=f,c[9]=h,c[13]=0,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=-1,c[15]=0,this}makeOrthographic(t,e,n,r,s,o,a=Ki,l=!1){let c=this.elements,u=2/(e-t),f=2/(n-r),m=-(e+t)/(e-t),h=-(n+r)/(n-r),d,v;if(l)d=1/(o-s),v=o/(o-s);else if(a===Ki)d=-2/(o-s),v=-(o+s)/(o-s);else if(a===sl)d=-1/(o-s),v=-s/(o-s);else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+a);return c[0]=u,c[4]=0,c[8]=0,c[12]=m,c[1]=0,c[5]=f,c[9]=0,c[13]=h,c[2]=0,c[6]=0,c[10]=d,c[14]=v,c[3]=0,c[7]=0,c[11]=0,c[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let r=0;r<16;r++)if(e[r]!==n[r])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},wo=new G,Zi=new Pe,Hg=new G(0,0,0),Wg=new G(1,1,1),ss=new G,dc=new G,vi=new G,Ap=new Pe,Ep=new hn,Fn=class i{constructor(t=0,e=0,n=0,r=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=r}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,r=this._order){return this._x=t,this._y=e,this._z=n,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let r=t.elements,s=r[0],o=r[4],a=r[8],l=r[1],c=r[5],u=r[9],f=r[2],m=r[6],h=r[10];switch(e){case"XYZ":this._y=Math.asin(Ae(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(-u,h),this._z=Math.atan2(-o,s)):(this._x=Math.atan2(m,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ae(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(a,h),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-f,s),this._z=0);break;case"ZXY":this._x=Math.asin(Ae(m,-1,1)),Math.abs(m)<.9999999?(this._y=Math.atan2(-f,h),this._z=Math.atan2(-o,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-Ae(f,-1,1)),Math.abs(f)<.9999999?(this._x=Math.atan2(m,h),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-o,c));break;case"YZX":this._z=Math.asin(Ae(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-f,s)):(this._x=0,this._y=Math.atan2(a,h));break;case"XZY":this._z=Math.asin(-Ae(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(m,c),this._y=Math.atan2(a,s)):(this._x=Math.atan2(-u,h),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ap.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ap,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Ep.setFromEuler(this),this.setFromQuaternion(Ep,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Fn.DEFAULT_ORDER="XYZ";var al=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Xg=0,Cp=new G,To=new hn,Cr=new Pe,pc=new G,Wa=new G,qg=new G,Yg=new hn,Rp=new G(1,0,0),Ip=new G(0,1,0),Pp=new G(0,0,1),Dp={type:"added"},Zg={type:"removed"},Ao={type:"childadded",child:null},ch={type:"childremoved",child:null},Ge=class i extends Ur{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xg++}),this.uuid=Dr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new G,e=new Fn,n=new hn,r=new G(1,1,1);function s(){n.setFromEuler(e,!1)}function o(){e.setFromQuaternion(n,void 0,!1)}e._onChange(s),n._onChange(o),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new Pe},normalMatrix:{value:new be}}),this.matrix=new Pe,this.matrixWorld=new Pe,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new al,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.customDepthMaterial=void 0,this.customDistanceMaterial=void 0,this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.multiply(To),this}rotateOnWorldAxis(t,e){return To.setFromAxisAngle(t,e),this.quaternion.premultiply(To),this}rotateX(t){return this.rotateOnAxis(Rp,t)}rotateY(t){return this.rotateOnAxis(Ip,t)}rotateZ(t){return this.rotateOnAxis(Pp,t)}translateOnAxis(t,e){return Cp.copy(t).applyQuaternion(this.quaternion),this.position.add(Cp.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Rp,t)}translateY(t){return this.translateOnAxis(Ip,t)}translateZ(t){return this.translateOnAxis(Pp,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(Cr.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?pc.copy(t):pc.set(t,e,n);let r=this.parent;this.updateWorldMatrix(!0,!1),Wa.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Cr.lookAt(Wa,pc,this.up):Cr.lookAt(pc,Wa,this.up),this.quaternion.setFromRotationMatrix(Cr),r&&(Cr.extractRotation(r.matrixWorld),To.setFromRotationMatrix(Cr),this.quaternion.premultiply(To.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dp),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(Zg),ch.child=t,this.dispatchEvent(ch),ch.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),Cr.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),Cr.multiply(t.parent.matrixWorld)),t.applyMatrix4(Cr),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dp),Ao.child=t,this.dispatchEvent(Ao),Ao.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,r=this.children.length;n<r;n++){let o=this.children[n].getObjectByProperty(t,e);if(o!==void 0)return o}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,t,qg),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Wa,Yg,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,r=e.length;n<r;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let r=this.children;for(let s=0,o=r.length;s<o;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.7,type:"Object",generator:"Object3D.toJSON"});let r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.geometryInfo=this._geometryInfo.map(a=>({...a,boundingBox:a.boundingBox?a.boundingBox.toJSON():void 0,boundingSphere:a.boundingSphere?a.boundingSphere.toJSON():void 0})),r.instanceInfo=this._instanceInfo.map(a=>({...a})),r.availableInstanceIds=this._availableInstanceIds.slice(),r.availableGeometryIds=this._availableGeometryIds.slice(),r.nextIndexStart=this._nextIndexStart,r.nextVertexStart=this._nextVertexStart,r.geometryCount=this._geometryCount,r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.matricesTexture=this._matricesTexture.toJSON(t),r.indirectTexture=this._indirectTexture.toJSON(t),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(r.boundingSphere=this.boundingSphere.toJSON()),this.boundingBox!==null&&(r.boundingBox=this.boundingBox.toJSON()));function s(a,l){return a[l.uuid]===void 0&&(a[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(t.geometries,this.geometry);let a=this.geometry.parameters;if(a!==void 0&&a.shapes!==void 0){let l=a.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){let f=l[c];s(t.shapes,f)}else s(t.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(t.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let a=[];for(let l=0,c=this.material.length;l<c;l++)a.push(s(t.materials,this.material[l]));r.material=a}else r.material=s(t.materials,this.material);if(this.children.length>0){r.children=[];for(let a=0;a<this.children.length;a++)r.children.push(this.children[a].toJSON(t).object)}if(this.animations.length>0){r.animations=[];for(let a=0;a<this.animations.length;a++){let l=this.animations[a];r.animations.push(s(t.animations,l))}}if(e){let a=o(t.geometries),l=o(t.materials),c=o(t.textures),u=o(t.images),f=o(t.shapes),m=o(t.skeletons),h=o(t.animations),d=o(t.nodes);a.length>0&&(n.geometries=a),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),u.length>0&&(n.images=u),f.length>0&&(n.shapes=f),m.length>0&&(n.skeletons=m),h.length>0&&(n.animations=h),d.length>0&&(n.nodes=d)}return n.object=r,n;function o(a){let l=[];for(let c in a){let u=a[c];delete u.metadata,l.push(u)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let r=t.children[n];this.add(r.clone())}return this}};Ge.DEFAULT_UP=new G(0,1,0);Ge.DEFAULT_MATRIX_AUTO_UPDATE=!0;Ge.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var Ji=new G,Rr=new G,fh=new G,Ir=new G,Eo=new G,Co=new G,Lp=new G,uh=new G,hh=new G,dh=new G,ph=new Ke,mh=new Ke,gh=new Ke,Pr=class i{constructor(t=new G,e=new G,n=new G){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,r){r.subVectors(n,e),Ji.subVectors(t,e),r.cross(Ji);let s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(t,e,n,r,s){Ji.subVectors(r,e),Rr.subVectors(n,e),fh.subVectors(t,e);let o=Ji.dot(Ji),a=Ji.dot(Rr),l=Ji.dot(fh),c=Rr.dot(Rr),u=Rr.dot(fh),f=o*c-a*a;if(f===0)return s.set(0,0,0),null;let m=1/f,h=(c*l-a*u)*m,d=(o*u-a*l)*m;return s.set(1-h-d,d,h)}static containsPoint(t,e,n,r){return this.getBarycoord(t,e,n,r,Ir)===null?!1:Ir.x>=0&&Ir.y>=0&&Ir.x+Ir.y<=1}static getInterpolation(t,e,n,r,s,o,a,l){return this.getBarycoord(t,e,n,r,Ir)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,Ir.x),l.addScaledVector(o,Ir.y),l.addScaledVector(a,Ir.z),l)}static getInterpolatedAttribute(t,e,n,r,s,o){return ph.setScalar(0),mh.setScalar(0),gh.setScalar(0),ph.fromBufferAttribute(t,e),mh.fromBufferAttribute(t,n),gh.fromBufferAttribute(t,r),o.setScalar(0),o.addScaledVector(ph,s.x),o.addScaledVector(mh,s.y),o.addScaledVector(gh,s.z),o}static isFrontFacing(t,e,n,r){return Ji.subVectors(n,e),Rr.subVectors(t,e),Ji.cross(Rr).dot(r)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,r){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[r]),this}setFromAttributeAndIndices(t,e,n,r){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,r),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return Ji.subVectors(this.c,this.b),Rr.subVectors(this.a,this.b),Ji.cross(Rr).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,r,s){return i.getInterpolation(t,this.a,this.b,this.c,e,n,r,s)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,r=this.b,s=this.c,o,a;Eo.subVectors(r,n),Co.subVectors(s,n),uh.subVectors(t,n);let l=Eo.dot(uh),c=Co.dot(uh);if(l<=0&&c<=0)return e.copy(n);hh.subVectors(t,r);let u=Eo.dot(hh),f=Co.dot(hh);if(u>=0&&f<=u)return e.copy(r);let m=l*f-u*c;if(m<=0&&l>=0&&u<=0)return o=l/(l-u),e.copy(n).addScaledVector(Eo,o);dh.subVectors(t,s);let h=Eo.dot(dh),d=Co.dot(dh);if(d>=0&&h<=d)return e.copy(s);let v=h*c-l*d;if(v<=0&&c>=0&&d<=0)return a=c/(c-d),e.copy(n).addScaledVector(Co,a);let x=u*d-h*f;if(x<=0&&f-u>=0&&h-d>=0)return Lp.subVectors(s,r),a=(f-u)/(f-u+(h-d)),e.copy(r).addScaledVector(Lp,a);let p=1/(x+v+m);return o=v*p,a=m*p,e.copy(n).addScaledVector(Eo,o).addScaledVector(Co,a)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},G0={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},os={h:0,s:0,l:0},mc={h:0,s:0,l:0};function xh(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var se=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let r=t;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=qe){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Ne.colorSpaceToWorking(this,e),this}setRGB(t,e,n,r=Ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,Ne.colorSpaceToWorking(this,r),this}setHSL(t,e,n,r=Ne.workingColorSpace){if(t=$h(t,1),e=Ae(e,0,1),n=Ae(n,0,1),e===0)this.r=this.g=this.b=n;else{let s=n<=.5?n*(1+e):n+e-n*e,o=2*n-s;this.r=xh(o,s,t+1/3),this.g=xh(o,s,t),this.b=xh(o,s,t-1/3)}return Ne.colorSpaceToWorking(this,r),this}setStyle(t,e=qe){function n(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(t)){let s,o=r[1],a=r[2];switch(o){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,e);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,e);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(a))return n(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(t)){let s=r[1],o=s.length;if(o===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,e);if(o===6)return this.setHex(parseInt(s,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=qe){let n=G0[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Lr(t.r),this.g=Lr(t.g),this.b=Lr(t.b),this}copyLinearToSRGB(t){return this.r=Oo(t.r),this.g=Oo(t.g),this.b=Oo(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=qe){return Ne.workingToColorSpace(Jn.copy(this),t),Math.round(Ae(Jn.r*255,0,255))*65536+Math.round(Ae(Jn.g*255,0,255))*256+Math.round(Ae(Jn.b*255,0,255))}getHexString(t=qe){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Ne.workingColorSpace){Ne.workingToColorSpace(Jn.copy(this),e);let n=Jn.r,r=Jn.g,s=Jn.b,o=Math.max(n,r,s),a=Math.min(n,r,s),l,c,u=(a+o)/2;if(a===o)l=0,c=0;else{let f=o-a;switch(c=u<=.5?f/(o+a):f/(2-o-a),o){case n:l=(r-s)/f+(r<s?6:0);break;case r:l=(s-n)/f+2;break;case s:l=(n-r)/f+4;break}l/=6}return t.h=l,t.s=c,t.l=u,t}getRGB(t,e=Ne.workingColorSpace){return Ne.workingToColorSpace(Jn.copy(this),e),t.r=Jn.r,t.g=Jn.g,t.b=Jn.b,t}getStyle(t=qe){Ne.workingToColorSpace(Jn.copy(this),t);let e=Jn.r,n=Jn.g,r=Jn.b;return t!==qe?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(r*255)})`}offsetHSL(t,e,n){return this.getHSL(os),this.setHSL(os.h+t,os.s+e,os.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(os),t.getHSL(mc);let n=tl(os.h,mc.h,e),r=tl(os.s,mc.s,e),s=tl(os.l,mc.l,e);return this.setHSL(n,r,s),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,r=this.b,s=t.elements;return this.r=s[0]*e+s[3]*n+s[6]*r,this.g=s[1]*e+s[4]*n+s[7]*r,this.b=s[2]*e+s[5]*n+s[8]*r,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Jn=new se;se.NAMES=G0;var Jg=0,Fi=class extends Ur{constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Jg++}),this.uuid=Dr(),this.name="",this.type="Material",this.blending=Bs,this.side=ji,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Bc,this.blendDst=Oc,this.blendEquation=cs,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new se(0,0,0),this.blendAlpha=0,this.depthFunc=Os,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ph,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ns,this.stencilZFail=Ns,this.stencilZPass=Ns,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.allowOverride=!0,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let r=this[e];if(r===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(n):r&&r.isVector3&&n&&n.isVector3?r.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.7,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.sheenColorMap&&this.sheenColorMap.isTexture&&(n.sheenColorMap=this.sheenColorMap.toJSON(t).uuid),this.sheenRoughnessMap&&this.sheenRoughnessMap.isTexture&&(n.sheenRoughnessMap=this.sheenRoughnessMap.toJSON(t).uuid),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Bs&&(n.blending=this.blending),this.side!==ji&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Bc&&(n.blendSrc=this.blendSrc),this.blendDst!==Oc&&(n.blendDst=this.blendDst),this.blendEquation!==cs&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Os&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ph&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ns&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ns&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ns&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function r(s){let o=[];for(let a in s){let l=s[a];delete l.metadata,o.push(l)}return o}if(e){let s=r(t.textures),o=r(t.images);s.length>0&&(n.textures=s),o.length>0&&(n.images=o)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let r=e.length;n=new Array(r);for(let s=0;s!==r;++s)n[s]=e[s].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}},ke=class extends Fi{constructor(t){super(),this.isMeshBasicMaterial=!0,this.type="MeshBasicMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var An=new G,gc=new Yt,$g=0,_e=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,Object.defineProperty(this,"id",{value:$g++}),this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=kc,this.updateRanges=[],this.gpuType=tr,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[t+r]=e.array[n+r];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)gc.fromBufferAttribute(this,e),gc.applyMatrix3(t),this.setXY(e,gc.x,gc.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix3(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyMatrix4(t),this.setXYZ(e,An.x,An.y,An.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.applyNormalMatrix(t),this.setXYZ(e,An.x,An.y,An.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)An.fromBufferAttribute(this,e),An.transformDirection(t),this.setXYZ(e,An.x,An.y,An.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=$i(e,this.array)),e}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=$i(e,this.array)),e}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=$i(e,this.array)),e}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=$i(e,this.array)),e}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,r){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t*=this.itemSize,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=r,this.array[t+3]=s,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==kc&&(t.usage=this.usage),t}};var ll=class extends _e{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var cl=class extends _e{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var ue=class extends _e{constructor(t,e,n){super(new Float32Array(t),e,n)}},Kg=0,Li=new Pe,vh=new Ge,Ro=new G,yi=new ur,Xa=new ur,Un=new G,ye=class i extends Ur{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kg++}),this.uuid=Dr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Kh(t)?cl:ll)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let s=new be().getNormalMatrix(t);n.applyNormalMatrix(s),n.needsUpdate=!0}let r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(t),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Li.makeRotationFromQuaternion(t),this.applyMatrix4(Li),this}rotateX(t){return Li.makeRotationX(t),this.applyMatrix4(Li),this}rotateY(t){return Li.makeRotationY(t),this.applyMatrix4(Li),this}rotateZ(t){return Li.makeRotationZ(t),this.applyMatrix4(Li),this}translate(t,e,n){return Li.makeTranslation(t,e,n),this.applyMatrix4(Li),this}scale(t,e,n){return Li.makeScale(t,e,n),this.applyMatrix4(Li),this}lookAt(t){return vh.lookAt(t),vh.updateMatrix(),this.applyMatrix4(vh.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ro).negate(),this.translate(Ro.x,Ro.y,Ro.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let r=0,s=t.length;r<s;r++){let o=t[r];n.push(o.x,o.y,o.z||0)}this.setAttribute("position",new ue(n,3))}else{let n=Math.min(t.length,e.count);for(let r=0;r<n;r++){let s=t[r];e.setXYZ(r,s.x,s.y,s.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ur);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new G(-1/0,-1/0,-1/0),new G(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,r=e.length;n<r;n++){let s=e[n];yi.setFromBufferAttribute(s),this.morphTargetsRelative?(Un.addVectors(this.boundingBox.min,yi.min),this.boundingBox.expandByPoint(Un),Un.addVectors(this.boundingBox.max,yi.max),this.boundingBox.expandByPoint(Un)):(this.boundingBox.expandByPoint(yi.min),this.boundingBox.expandByPoint(yi.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new hr);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new G,1/0);return}if(t){let n=this.boundingSphere.center;if(yi.setFromBufferAttribute(t),e)for(let s=0,o=e.length;s<o;s++){let a=e[s];Xa.setFromBufferAttribute(a),this.morphTargetsRelative?(Un.addVectors(yi.min,Xa.min),yi.expandByPoint(Un),Un.addVectors(yi.max,Xa.max),yi.expandByPoint(Un)):(yi.expandByPoint(Xa.min),yi.expandByPoint(Xa.max))}yi.getCenter(n);let r=0;for(let s=0,o=t.count;s<o;s++)Un.fromBufferAttribute(t,s),r=Math.max(r,n.distanceToSquared(Un));if(e)for(let s=0,o=e.length;s<o;s++){let a=e[s],l=this.morphTargetsRelative;for(let c=0,u=a.count;c<u;c++)Un.fromBufferAttribute(a,c),l&&(Ro.fromBufferAttribute(t,c),Un.add(Ro)),r=Math.max(r,n.distanceToSquared(Un))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,r=e.normal,s=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new _e(new Float32Array(4*n.count),4));let o=this.getAttribute("tangent"),a=[],l=[];for(let T=0;T<n.count;T++)a[T]=new G,l[T]=new G;let c=new G,u=new G,f=new G,m=new Yt,h=new Yt,d=new Yt,v=new G,x=new G;function p(T,_,S){c.fromBufferAttribute(n,T),u.fromBufferAttribute(n,_),f.fromBufferAttribute(n,S),m.fromBufferAttribute(s,T),h.fromBufferAttribute(s,_),d.fromBufferAttribute(s,S),u.sub(c),f.sub(c),h.sub(m),d.sub(m);let E=1/(h.x*d.y-d.x*h.y);isFinite(E)&&(v.copy(u).multiplyScalar(d.y).addScaledVector(f,-h.y).multiplyScalar(E),x.copy(f).multiplyScalar(h.x).addScaledVector(u,-d.x).multiplyScalar(E),a[T].add(v),a[_].add(v),a[S].add(v),l[T].add(x),l[_].add(x),l[S].add(x))}let b=this.groups;b.length===0&&(b=[{start:0,count:t.count}]);for(let T=0,_=b.length;T<_;++T){let S=b[T],E=S.start,R=S.count;for(let C=E,I=E+R;C<I;C+=3)p(t.getX(C+0),t.getX(C+1),t.getX(C+2))}let w=new G,g=new G,y=new G,M=new G;function A(T){y.fromBufferAttribute(r,T),M.copy(y);let _=a[T];w.copy(_),w.sub(y.multiplyScalar(y.dot(_))).normalize(),g.crossVectors(M,_);let E=g.dot(l[T])<0?-1:1;o.setXYZW(T,w.x,w.y,w.z,E)}for(let T=0,_=b.length;T<_;++T){let S=b[T],E=S.start,R=S.count;for(let C=E,I=E+R;C<I;C+=3)A(t.getX(C+0)),A(t.getX(C+1)),A(t.getX(C+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new _e(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let m=0,h=n.count;m<h;m++)n.setXYZ(m,0,0,0);let r=new G,s=new G,o=new G,a=new G,l=new G,c=new G,u=new G,f=new G;if(t)for(let m=0,h=t.count;m<h;m+=3){let d=t.getX(m+0),v=t.getX(m+1),x=t.getX(m+2);r.fromBufferAttribute(e,d),s.fromBufferAttribute(e,v),o.fromBufferAttribute(e,x),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),a.fromBufferAttribute(n,d),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,x),a.add(u),l.add(u),c.add(u),n.setXYZ(d,a.x,a.y,a.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(x,c.x,c.y,c.z)}else for(let m=0,h=e.count;m<h;m+=3)r.fromBufferAttribute(e,m+0),s.fromBufferAttribute(e,m+1),o.fromBufferAttribute(e,m+2),u.subVectors(o,s),f.subVectors(r,s),u.cross(f),n.setXYZ(m+0,u.x,u.y,u.z),n.setXYZ(m+1,u.x,u.y,u.z),n.setXYZ(m+2,u.x,u.y,u.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Un.fromBufferAttribute(t,e),Un.normalize(),t.setXYZ(e,Un.x,Un.y,Un.z)}toNonIndexed(){function t(a,l){let c=a.array,u=a.itemSize,f=a.normalized,m=new c.constructor(l.length*u),h=0,d=0;for(let v=0,x=l.length;v<x;v++){a.isInterleavedBufferAttribute?h=l[v]*a.data.stride+a.offset:h=l[v]*u;for(let p=0;p<u;p++)m[d++]=c[h++]}return new _e(m,u,f)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,r=this.attributes;for(let a in r){let l=r[a],c=t(l,n);e.setAttribute(a,c)}let s=this.morphAttributes;for(let a in s){let l=[],c=s[a];for(let u=0,f=c.length;u<f;u++){let m=c[u],h=t(m,n);l.push(h)}e.morphAttributes[a]=l}e.morphTargetsRelative=this.morphTargetsRelative;let o=this.groups;for(let a=0,l=o.length;a<l;a++){let c=o[a];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.7,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let r={},s=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],u=[];for(let f=0,m=c.length;f<m;f++){let h=c[f];u.push(h.toJSON(t.data))}u.length>0&&(r[l]=u,s=!0)}s&&(t.data.morphAttributes=r,t.data.morphTargetsRelative=this.morphTargetsRelative);let o=this.groups;o.length>0&&(t.data.groups=JSON.parse(JSON.stringify(o)));let a=this.boundingSphere;return a!==null&&(t.data.boundingSphere=a.toJSON()),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone());let r=t.attributes;for(let c in r){let u=r[c];this.setAttribute(c,u.clone(e))}let s=t.morphAttributes;for(let c in s){let u=[],f=s[c];for(let m=0,h=f.length;m<h;m++)u.push(f[m].clone(e));this.morphAttributes[c]=u}this.morphTargetsRelative=t.morphTargetsRelative;let o=t.groups;for(let c=0,u=o.length;c<u;c++){let f=o[c];this.addGroup(f.start,f.count,f.materialIndex)}let a=t.boundingBox;a!==null&&(this.boundingBox=a.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Up=new Pe,Us=new Wo,xc=new hr,Fp=new G,vc=new G,yc=new G,_c=new G,yh=new G,bc=new G,Np=new G,Mc=new G,ce=class extends Ge{constructor(t=new ye,e=new ke){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.count=1,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}getVertexPosition(t,e){let n=this.geometry,r=n.attributes.position,s=n.morphAttributes.position,o=n.morphTargetsRelative;e.fromBufferAttribute(r,t);let a=this.morphTargetInfluences;if(s&&a){bc.set(0,0,0);for(let l=0,c=s.length;l<c;l++){let u=a[l],f=s[l];u!==0&&(yh.fromBufferAttribute(f,t),o?bc.addScaledVector(yh,u):bc.addScaledVector(yh.sub(e),u))}e.add(bc)}return e}raycast(t,e){let n=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),xc.copy(n.boundingSphere),xc.applyMatrix4(s),Us.copy(t.ray).recast(t.near),!(xc.containsPoint(Us.origin)===!1&&(Us.intersectSphere(xc,Fp)===null||Us.origin.distanceToSquared(Fp)>(t.far-t.near)**2))&&(Up.copy(s).invert(),Us.copy(t.ray).applyMatrix4(Up),!(n.boundingBox!==null&&Us.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Us)))}_computeIntersections(t,e,n){let r,s=this.geometry,o=this.material,a=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,f=s.attributes.normal,m=s.groups,h=s.drawRange;if(a!==null)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let x=m[d],p=o[x.materialIndex],b=Math.max(x.start,h.start),w=Math.min(a.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,y=w;g<y;g+=3){let M=a.getX(g),A=a.getX(g+1),T=a.getX(g+2);r=Sc(this,p,t,n,c,u,f,M,A,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let d=Math.max(0,h.start),v=Math.min(a.count,h.start+h.count);for(let x=d,p=v;x<p;x+=3){let b=a.getX(x),w=a.getX(x+1),g=a.getX(x+2);r=Sc(this,o,t,n,c,u,f,b,w,g),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}else if(l!==void 0)if(Array.isArray(o))for(let d=0,v=m.length;d<v;d++){let x=m[d],p=o[x.materialIndex],b=Math.max(x.start,h.start),w=Math.min(l.count,Math.min(x.start+x.count,h.start+h.count));for(let g=b,y=w;g<y;g+=3){let M=g,A=g+1,T=g+2;r=Sc(this,p,t,n,c,u,f,M,A,T),r&&(r.faceIndex=Math.floor(g/3),r.face.materialIndex=x.materialIndex,e.push(r))}}else{let d=Math.max(0,h.start),v=Math.min(l.count,h.start+h.count);for(let x=d,p=v;x<p;x+=3){let b=x,w=x+1,g=x+2;r=Sc(this,o,t,n,c,u,f,b,w,g),r&&(r.faceIndex=Math.floor(x/3),e.push(r))}}}};function jg(i,t,e,n,r,s,o,a){let l;if(t.side===Hn?l=n.intersectTriangle(o,s,r,!0,a):l=n.intersectTriangle(r,s,o,t.side===ji,a),l===null)return null;Mc.copy(a),Mc.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Mc);return c<e.near||c>e.far?null:{distance:c,point:Mc.clone(),object:i}}function Sc(i,t,e,n,r,s,o,a,l,c){i.getVertexPosition(a,vc),i.getVertexPosition(l,yc),i.getVertexPosition(c,_c);let u=jg(i,t,e,n,vc,yc,_c,Np);if(u){let f=new G;Pr.getBarycoord(Np,vc,yc,_c,f),r&&(u.uv=Pr.getInterpolatedAttribute(r,a,l,c,f,new Yt)),s&&(u.uv1=Pr.getInterpolatedAttribute(s,a,l,c,f,new Yt)),o&&(u.normal=Pr.getInterpolatedAttribute(o,a,l,c,f,new G),u.normal.dot(n.direction)>0&&u.normal.multiplyScalar(-1));let m={a,b:l,c,normal:new G,materialIndex:0};Pr.getNormal(vc,yc,_c,m.normal),u.face=m,u.barycoord=f}return u}var _n=class i extends ye{constructor(t=1,e=1,n=1,r=1,s=1,o=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:r,heightSegments:s,depthSegments:o};let a=this;r=Math.floor(r),s=Math.floor(s),o=Math.floor(o);let l=[],c=[],u=[],f=[],m=0,h=0;d("z","y","x",-1,-1,n,e,t,o,s,0),d("z","y","x",1,-1,n,e,-t,o,s,1),d("x","z","y",1,1,t,n,e,r,o,2),d("x","z","y",1,-1,t,n,-e,r,o,3),d("x","y","z",1,-1,t,e,n,r,s,4),d("x","y","z",-1,-1,t,e,-n,r,s,5),this.setIndex(l),this.setAttribute("position",new ue(c,3)),this.setAttribute("normal",new ue(u,3)),this.setAttribute("uv",new ue(f,2));function d(v,x,p,b,w,g,y,M,A,T,_){let S=g/A,E=y/T,R=g/2,C=y/2,I=M/2,B=A+1,U=T+1,k=0,z=0,Z=new G;for(let N=0;N<U;N++){let J=N*E-C;for(let q=0;q<B;q++){let Y=q*S-R;Z[v]=Y*b,Z[x]=J*w,Z[p]=I,c.push(Z.x,Z.y,Z.z),Z[v]=0,Z[x]=0,Z[p]=M>0?1:-1,u.push(Z.x,Z.y,Z.z),f.push(q/A),f.push(1-N/T),k+=1}}for(let N=0;N<T;N++)for(let J=0;J<A;J++){let q=m+J+B*N,Y=m+J+B*(N+1),pt=m+(J+1)+B*(N+1),j=m+(J+1)+B*N;l.push(q,Y,j),l.push(Y,pt,j),z+=6}a.addGroup(h,z,_),h+=z,m+=k}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function Js(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let r=i[e][n];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=r.clone():Array.isArray(r)?t[e][n]=r.slice():t[e][n]=r}}return t}function Kn(i){let t={};for(let e=0;e<i.length;e++){let n=Js(i[e]);for(let r in n)t[r]=n[r]}return t}function Qg(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Ne.workingColorSpace}var H0={clone:Js,merge:Kn},t2=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,e2=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Ee=class extends Fi{constructor(t){super(),this.isShaderMaterial=!0,this.type="ShaderMaterial",this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=t2,this.fragmentShader=e2,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=Js(t.uniforms),this.uniformsGroups=Qg(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let r in this.uniforms){let o=this.uniforms[r].value;o&&o.isTexture?e.uniforms[r]={type:"t",value:o.toJSON(t).uuid}:o&&o.isColor?e.uniforms[r]={type:"c",value:o.getHex()}:o&&o.isVector2?e.uniforms[r]={type:"v2",value:o.toArray()}:o&&o.isVector3?e.uniforms[r]={type:"v3",value:o.toArray()}:o&&o.isVector4?e.uniforms[r]={type:"v4",value:o.toArray()}:o&&o.isMatrix3?e.uniforms[r]={type:"m3",value:o.toArray()}:o&&o.isMatrix4?e.uniforms[r]={type:"m4",value:o.toArray()}:e.uniforms[r]={value:o}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let r in this.extensions)this.extensions[r]===!0&&(n[r]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},fl=class extends Ge{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new Pe,this.projectionMatrix=new Pe,this.projectionMatrixInverse=new Pe,this.coordinateSystem=Ki,this._reversedDepth=!1}get reversedDepth(){return this._reversedDepth}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},as=new G,Bp=new Yt,Op=new Yt,Gn=class extends fl{constructor(t=50,e=1,n=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=r,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=ko*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Qa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return ko*2*Math.atan(Math.tan(Qa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){as.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(as.x,as.y).multiplyScalar(-t/as.z),as.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(as.x,as.y).multiplyScalar(-t/as.z)}getViewSize(t,e){return this.getViewBounds(t,Bp,Op),e.subVectors(Op,Bp)}setViewOffset(t,e,n,r,s,o){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Qa*.5*this.fov)/this.zoom,n=2*e,r=this.aspect*n,s=-.5*r,o=this.view;if(this.view!==null&&this.view.enabled){let l=o.fullWidth,c=o.fullHeight;s+=o.offsetX*r/l,e-=o.offsetY*n/c,r*=o.width/l,n*=o.height/c}let a=this.filmOffset;a!==0&&(s+=t*a/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,e,e-n,t,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Io=-90,Po=1,Wc=class extends Ge{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let r=new Gn(Io,Po,t,e);r.layers=this.layers,this.add(r);let s=new Gn(Io,Po,t,e);s.layers=this.layers,this.add(s);let o=new Gn(Io,Po,t,e);o.layers=this.layers,this.add(o);let a=new Gn(Io,Po,t,e);a.layers=this.layers,this.add(a);let l=new Gn(Io,Po,t,e);l.layers=this.layers,this.add(l);let c=new Gn(Io,Po,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,r,s,o,a,l]=e;for(let c of e)this.remove(c);if(t===Ki)n.up.set(0,1,0),n.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),o.up.set(0,0,1),o.lookAt(0,-1,0),a.up.set(0,1,0),a.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===sl)n.up.set(0,-1,0),n.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),o.up.set(0,0,-1),o.lookAt(0,-1,0),a.up.set(0,-1,0),a.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:r}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[s,o,a,l,c,u]=this.children,f=t.getRenderTarget(),m=t.getActiveCubeFace(),h=t.getActiveMipmapLevel(),d=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,r),t.render(e,s),t.setRenderTarget(n,1,r),t.render(e,o),t.setRenderTarget(n,2,r),t.render(e,a),t.setRenderTarget(n,3,r),t.render(e,l),t.setRenderTarget(n,4,r),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,r),t.render(e,u),t.setRenderTarget(f,m,h),t.xr.enabled=d,n.texture.needsPMREMUpdate=!0}},ul=class extends $n{constructor(t=[],e=Ys,n,r,s,o,a,l,c,u){super(t,e,n,r,s,o,a,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Xc=class extends Ui{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},r=[n,n,n,n,n,n];this.texture=new ul(r),this._setTextureOptions(e),this.texture.isRenderTargetTexture=!0}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},r=new _n(5,5,5),s=new Ee({name:"CubemapFromEquirect",uniforms:Js(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Hn,blending:Nr});s.uniforms.tEquirect.value=e;let o=new ce(r,s),a=e.minFilter;return e.minFilter===vn&&(e.minFilter=Ye),new Wc(1,10,this).update(t,o),e.minFilter=a,o.geometry.dispose(),o.material.dispose(),this}clear(t,e=!0,n=!0,r=!0){let s=t.getRenderTarget();for(let o=0;o<6;o++)t.setRenderTarget(this,o),t.clear(e,n,r);t.setRenderTarget(s)}},Ce=class extends Ge{constructor(){super(),this.isGroup=!0,this.type="Group"}},n2={type:"move"},Xo=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Ce,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Ce,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new G,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new G),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Ce,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new G,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new G),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let r=null,s=null,o=null,a=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){o=!0;for(let v of t.hand.values()){let x=e.getJointPose(v,n),p=this._getHandJoint(c,v);x!==null&&(p.matrix.fromArray(x.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=x.radius),p.visible=x!==null}let u=c.joints["index-finger-tip"],f=c.joints["thumb-tip"],m=u.position.distanceTo(f.position),h=.02,d=.005;c.inputState.pinching&&m>h+d?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&m<=h-d&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(s=e.getPose(t.gripSpace,n),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));a!==null&&(r=e.getPose(t.targetRaySpace,n),r===null&&s!==null&&(r=s),r!==null&&(a.matrix.fromArray(r.transform.matrix),a.matrix.decompose(a.position,a.rotation,a.scale),a.matrixWorldNeedsUpdate=!0,r.linearVelocity?(a.hasLinearVelocity=!0,a.linearVelocity.copy(r.linearVelocity)):a.hasLinearVelocity=!1,r.angularVelocity?(a.hasAngularVelocity=!0,a.angularVelocity.copy(r.angularVelocity)):a.hasAngularVelocity=!1,this.dispatchEvent(n2)))}return a!==null&&(a.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=o!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Ce;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},hl=class i{constructor(t,e=25e-5){this.isFogExp2=!0,this.name="",this.color=new se(t),this.density=e}clone(){return new i(this.color,this.density)}toJSON(){return{type:"FogExp2",name:this.name,color:this.color.getHex(),density:this.density}}};var qo=class extends Ge{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Fn,this.environmentIntensity=1,this.environmentRotation=new Fn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}},dl=class{constructor(t,e){this.isInterleavedBuffer=!0,this.array=t,this.stride=e,this.count=t!==void 0?t.length/e:0,this.usage=kc,this.updateRanges=[],this.version=0,this.uuid=Dr()}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.array=new t.array.constructor(t.array),this.count=t.count,this.stride=t.stride,this.usage=t.usage,this}copyAt(t,e,n){t*=this.stride,n*=e.stride;for(let r=0,s=this.stride;r<s;r++)this.array[t+r]=e.array[n+r];return this}set(t,e=0){return this.array.set(t,e),this}clone(t){t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=this.array.slice(0).buffer);let e=new this.array.constructor(t.arrayBuffers[this.array.buffer._uuid]),n=new this.constructor(e,this.stride);return n.setUsage(this.usage),n}onUpload(t){return this.onUploadCallback=t,this}toJSON(t){return t.arrayBuffers===void 0&&(t.arrayBuffers={}),this.array.buffer._uuid===void 0&&(this.array.buffer._uuid=Dr()),t.arrayBuffers[this.array.buffer._uuid]===void 0&&(t.arrayBuffers[this.array.buffer._uuid]=Array.from(new Uint32Array(this.array.buffer))),{uuid:this.uuid,buffer:this.array.buffer._uuid,type:this.array.constructor.name,stride:this.stride}}},ii=new G,Yo=class i{constructor(t,e,n,r=!1){this.isInterleavedBufferAttribute=!0,this.name="",this.data=t,this.itemSize=e,this.offset=n,this.normalized=r}get count(){return this.data.count}get array(){return this.data.array}set needsUpdate(t){this.data.needsUpdate=t}applyMatrix4(t){for(let e=0,n=this.data.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyMatrix4(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.applyNormalMatrix(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)ii.fromBufferAttribute(this,e),ii.transformDirection(t),this.setXYZ(e,ii.x,ii.y,ii.z);return this}getComponent(t,e){let n=this.array[t*this.data.stride+this.offset+e];return this.normalized&&(n=$i(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=$e(n,this.array)),this.data.array[t*this.data.stride+this.offset+e]=n,this}setX(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset]=e,this}setY(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+1]=e,this}setZ(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+2]=e,this}setW(t,e){return this.normalized&&(e=$e(e,this.array)),this.data.array[t*this.data.stride+this.offset+3]=e,this}getX(t){let e=this.data.array[t*this.data.stride+this.offset];return this.normalized&&(e=$i(e,this.array)),e}getY(t){let e=this.data.array[t*this.data.stride+this.offset+1];return this.normalized&&(e=$i(e,this.array)),e}getZ(t){let e=this.data.array[t*this.data.stride+this.offset+2];return this.normalized&&(e=$i(e,this.array)),e}getW(t){let e=this.data.array[t*this.data.stride+this.offset+3];return this.normalized&&(e=$i(e,this.array)),e}setXY(t,e,n){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this}setXYZ(t,e,n,r){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this}setXYZW(t,e,n,r,s){return t=t*this.data.stride+this.offset,this.normalized&&(e=$e(e,this.array),n=$e(n,this.array),r=$e(r,this.array),s=$e(s,this.array)),this.data.array[t+0]=e,this.data.array[t+1]=n,this.data.array[t+2]=r,this.data.array[t+3]=s,this}clone(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.clone(): Cloning an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return new _e(new this.array.constructor(e),this.itemSize,this.normalized)}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.clone(t)),new i(t.interleavedBuffers[this.data.uuid],this.itemSize,this.offset,this.normalized)}toJSON(t){if(t===void 0){console.log("THREE.InterleavedBufferAttribute.toJSON(): Serializing an interleaved buffer attribute will de-interleave buffer data.");let e=[];for(let n=0;n<this.count;n++){let r=n*this.data.stride+this.offset;for(let s=0;s<this.itemSize;s++)e.push(this.data.array[r+s])}return{itemSize:this.itemSize,type:this.array.constructor.name,array:e,normalized:this.normalized}}else return t.interleavedBuffers===void 0&&(t.interleavedBuffers={}),t.interleavedBuffers[this.data.uuid]===void 0&&(t.interleavedBuffers[this.data.uuid]=this.data.toJSON(t)),{isInterleavedBufferAttribute:!0,itemSize:this.itemSize,data:this.data.uuid,offset:this.offset,normalized:this.normalized}}},Zo=class extends Fi{constructor(t){super(),this.isSpriteMaterial=!0,this.type="SpriteMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.rotation=0,this.sizeAttenuation=!0,this.transparent=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.rotation=t.rotation,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Do,qa=new G,Lo=new G,Uo=new G,Fo=new Yt,Ya=new Yt,W0=new Pe,wc=new G,Za=new G,Tc=new G,zp=new Yt,_h=new Yt,kp=new Yt,pl=class extends Ge{constructor(t=new Zo){if(super(),this.isSprite=!0,this.type="Sprite",Do===void 0){Do=new ye;let e=new Float32Array([-.5,-.5,0,0,0,.5,-.5,0,1,0,.5,.5,0,1,1,-.5,.5,0,0,1]),n=new dl(e,5);Do.setIndex([0,1,2,0,2,3]),Do.setAttribute("position",new Yo(n,3,0,!1)),Do.setAttribute("uv",new Yo(n,2,3,!1))}this.geometry=Do,this.material=t,this.center=new Yt(.5,.5),this.count=1}raycast(t,e){t.camera===null&&console.error('THREE.Sprite: "Raycaster.camera" needs to be set in order to raycast against sprites.'),Lo.setFromMatrixScale(this.matrixWorld),W0.copy(t.camera.matrixWorld),this.modelViewMatrix.multiplyMatrices(t.camera.matrixWorldInverse,this.matrixWorld),Uo.setFromMatrixPosition(this.modelViewMatrix),t.camera.isPerspectiveCamera&&this.material.sizeAttenuation===!1&&Lo.multiplyScalar(-Uo.z);let n=this.material.rotation,r,s;n!==0&&(s=Math.cos(n),r=Math.sin(n));let o=this.center;Ac(wc.set(-.5,-.5,0),Uo,o,Lo,r,s),Ac(Za.set(.5,-.5,0),Uo,o,Lo,r,s),Ac(Tc.set(.5,.5,0),Uo,o,Lo,r,s),zp.set(0,0),_h.set(1,0),kp.set(1,1);let a=t.ray.intersectTriangle(wc,Za,Tc,!1,qa);if(a===null&&(Ac(Za.set(-.5,.5,0),Uo,o,Lo,r,s),_h.set(0,1),a=t.ray.intersectTriangle(wc,Tc,Za,!1,qa),a===null))return;let l=t.ray.origin.distanceTo(qa);l<t.near||l>t.far||e.push({distance:l,point:qa.clone(),uv:Pr.getInterpolation(qa,wc,Za,Tc,zp,_h,kp,new Yt),face:null,object:this})}copy(t,e){return super.copy(t,e),t.center!==void 0&&this.center.copy(t.center),this.material=t.material,this}};function Ac(i,t,e,n,r,s){Fo.subVectors(i,e).addScalar(.5).multiply(n),r!==void 0?(Ya.x=s*Fo.x-r*Fo.y,Ya.y=r*Fo.x+s*Fo.y):Ya.copy(Fo),i.copy(t),i.x+=Ya.x,i.y+=Ya.y,i.applyMatrix4(W0)}var xn=class extends $n{constructor(t=null,e=1,n=1,r,s,o,a,l,c=ui,u=ui,f,m){super(null,o,a,l,c,u,r,s,f,m),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var fn=class extends _e{constructor(t,e,n,r=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}},No=new Pe,Vp=new Pe,Ec=[],Gp=new ur,i2=new Pe,Ja=new ce,$a=new hr,En=class extends ce{constructor(t,e,n){super(t,e),this.isInstancedMesh=!0,this.instanceMatrix=new fn(new Float32Array(n*16),16),this.instanceColor=null,this.morphTexture=null,this.count=n,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<n;r++)this.setMatrixAt(r,i2)}computeBoundingBox(){let t=this.geometry,e=this.count;this.boundingBox===null&&(this.boundingBox=new ur),t.boundingBox===null&&t.computeBoundingBox(),this.boundingBox.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),Gp.copy(t.boundingBox).applyMatrix4(No),this.boundingBox.union(Gp)}computeBoundingSphere(){let t=this.geometry,e=this.count;this.boundingSphere===null&&(this.boundingSphere=new hr),t.boundingSphere===null&&t.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let n=0;n<e;n++)this.getMatrixAt(n,No),$a.copy(t.boundingSphere).applyMatrix4(No),this.boundingSphere.union($a)}copy(t,e){return super.copy(t,e),this.instanceMatrix.copy(t.instanceMatrix),t.morphTexture!==null&&(this.morphTexture=t.morphTexture.clone()),t.instanceColor!==null&&(this.instanceColor=t.instanceColor.clone()),this.count=t.count,t.boundingBox!==null&&(this.boundingBox=t.boundingBox.clone()),t.boundingSphere!==null&&(this.boundingSphere=t.boundingSphere.clone()),this}getColorAt(t,e){e.fromArray(this.instanceColor.array,t*3)}getMatrixAt(t,e){e.fromArray(this.instanceMatrix.array,t*16)}getMorphAt(t,e){let n=e.morphTargetInfluences,r=this.morphTexture.source.data.data,s=n.length+1,o=t*s+1;for(let a=0;a<n.length;a++)n[a]=r[o+a]}raycast(t,e){let n=this.matrixWorld,r=this.count;if(Ja.geometry=this.geometry,Ja.material=this.material,Ja.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),$a.copy(this.boundingSphere),$a.applyMatrix4(n),t.ray.intersectsSphere($a)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,No),Vp.multiplyMatrices(n,No),Ja.matrixWorld=Vp,Ja.raycast(t,Ec);for(let o=0,a=Ec.length;o<a;o++){let l=Ec[o];l.instanceId=s,l.object=this,e.push(l)}Ec.length=0}}setColorAt(t,e){this.instanceColor===null&&(this.instanceColor=new fn(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),e.toArray(this.instanceColor.array,t*3)}setMatrixAt(t,e){e.toArray(this.instanceMatrix.array,t*16)}setMorphAt(t,e){let n=e.morphTargetInfluences,r=n.length+1;this.morphTexture===null&&(this.morphTexture=new xn(new Float32Array(r*this.count),r,this.count,gr,tr));let s=this.morphTexture.source.data.data,o=0;for(let c=0;c<n.length;c++)o+=n[c];let a=this.geometry.morphTargetsRelative?1:1-o,l=r*t;s[l]=a,s.set(n,l+1)}updateMorphTargets(){}dispose(){this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null)}},bh=new G,r2=new G,s2=new be,cr=class{constructor(t=new G(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,r){return this.normal.set(t,e,n),this.constant=r,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let r=bh.subVectors(n,e).cross(r2.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(r,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(bh),r=this.normal.dot(n);if(r===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let s=-(t.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:e.copy(t.start).addScaledVector(n,s)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||s2.getNormalMatrix(t),r=this.coplanarPoint(bh).applyMatrix4(t),s=this.normal.applyMatrix3(n).normalize();return this.constant=-r.dot(s),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Fs=new hr,o2=new Yt(.5,.5),Cc=new G,Jo=class{constructor(t=new cr,e=new cr,n=new cr,r=new cr,s=new cr,o=new cr){this.planes=[t,e,n,r,s,o]}set(t,e,n,r,s,o){let a=this.planes;return a[0].copy(t),a[1].copy(e),a[2].copy(n),a[3].copy(r),a[4].copy(s),a[5].copy(o),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Ki,n=!1){let r=this.planes,s=t.elements,o=s[0],a=s[1],l=s[2],c=s[3],u=s[4],f=s[5],m=s[6],h=s[7],d=s[8],v=s[9],x=s[10],p=s[11],b=s[12],w=s[13],g=s[14],y=s[15];if(r[0].setComponents(c-o,h-u,p-d,y-b).normalize(),r[1].setComponents(c+o,h+u,p+d,y+b).normalize(),r[2].setComponents(c+a,h+f,p+v,y+w).normalize(),r[3].setComponents(c-a,h-f,p-v,y-w).normalize(),n)r[4].setComponents(l,m,x,g).normalize(),r[5].setComponents(c-l,h-m,p-x,y-g).normalize();else if(r[4].setComponents(c-l,h-m,p-x,y-g).normalize(),e===Ki)r[5].setComponents(c+l,h+m,p+x,y+g).normalize();else if(e===sl)r[5].setComponents(l,m,x,g).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Fs.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Fs.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Fs)}intersectsSprite(t){Fs.center.set(0,0,0);let e=o2.distanceTo(t.center);return Fs.radius=.7071067811865476+e,Fs.applyMatrix4(t.matrixWorld),this.intersectsSphere(Fs)}intersectsSphere(t){let e=this.planes,n=t.center,r=-t.radius;for(let s=0;s<6;s++)if(e[s].distanceToPoint(n)<r)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let r=e[n];if(Cc.x=r.normal.x>0?t.max.x:t.min.x,Cc.y=r.normal.y>0?t.max.y:t.min.y,Cc.z=r.normal.z>0?t.max.z:t.min.z,r.distanceToPoint(Cc)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};var $o=class extends Fi{constructor(t){super(),this.isLineBasicMaterial=!0,this.type="LineBasicMaterial",this.color=new se(16777215),this.map=null,this.linewidth=1,this.linecap="round",this.linejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.linewidth=t.linewidth,this.linecap=t.linecap,this.linejoin=t.linejoin,this.fog=t.fog,this}},qc=new G,Yc=new G,Hp=new Pe,Ka=new Wo,Rc=new hr,Mh=new G,Wp=new G,Zc=class extends Ge{constructor(t=new ye,e=new $o){super(),this.isLine=!0,this.type="Line",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[0];for(let r=1,s=e.count;r<s;r++)qc.fromBufferAttribute(e,r-1),Yc.fromBufferAttribute(e,r),n[r]=n[r-1],n[r]+=qc.distanceTo(Yc);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.Line.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Line.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Rc.copy(n.boundingSphere),Rc.applyMatrix4(r),Rc.radius+=s,t.ray.intersectsSphere(Rc)===!1)return;Hp.copy(r).invert(),Ka.copy(t.ray).applyMatrix4(Hp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=this.isLineSegments?2:1,u=n.index,m=n.attributes.position;if(u!==null){let h=Math.max(0,o.start),d=Math.min(u.count,o.start+o.count);for(let v=h,x=d-1;v<x;v+=c){let p=u.getX(v),b=u.getX(v+1),w=Ic(this,t,Ka,l,p,b,v);w&&e.push(w)}if(this.isLineLoop){let v=u.getX(d-1),x=u.getX(h),p=Ic(this,t,Ka,l,v,x,d-1);p&&e.push(p)}}else{let h=Math.max(0,o.start),d=Math.min(m.count,o.start+o.count);for(let v=h,x=d-1;v<x;v+=c){let p=Ic(this,t,Ka,l,v,v+1,v);p&&e.push(p)}if(this.isLineLoop){let v=Ic(this,t,Ka,l,d-1,h,d-1);v&&e.push(v)}}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Ic(i,t,e,n,r,s,o){let a=i.geometry.attributes.position;if(qc.fromBufferAttribute(a,r),Yc.fromBufferAttribute(a,s),e.distanceSqToSegment(qc,Yc,Mh,Wp)>n)return;Mh.applyMatrix4(i.matrixWorld);let c=t.ray.origin.distanceTo(Mh);if(!(c<t.near||c>t.far))return{distance:c,point:Wp.clone().applyMatrix4(i.matrixWorld),index:o,face:null,faceIndex:null,barycoord:null,object:i}}var Xp=new G,qp=new G,ml=class extends Zc{constructor(t,e){super(t,e),this.isLineSegments=!0,this.type="LineSegments"}computeLineDistances(){let t=this.geometry;if(t.index===null){let e=t.attributes.position,n=[];for(let r=0,s=e.count;r<s;r+=2)Xp.fromBufferAttribute(e,r),qp.fromBufferAttribute(e,r+1),n[r]=r===0?0:n[r-1],n[r+1]=n[r]+Xp.distanceTo(qp);t.setAttribute("lineDistance",new ue(n,1))}else console.warn("THREE.LineSegments.computeLineDistances(): Computation only possible with non-indexed BufferGeometry.");return this}};var Ko=class extends Fi{constructor(t){super(),this.isPointsMaterial=!0,this.type="PointsMaterial",this.color=new se(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.alphaMap=t.alphaMap,this.size=t.size,this.sizeAttenuation=t.sizeAttenuation,this.fog=t.fog,this}},Yp=new Pe,Dh=new Wo,Pc=new hr,Dc=new G,Fr=class extends Ge{constructor(t=new ye,e=new Ko){super(),this.isPoints=!0,this.type="Points",this.geometry=t,this.material=e,this.morphTargetDictionary=void 0,this.morphTargetInfluences=void 0,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}raycast(t,e){let n=this.geometry,r=this.matrixWorld,s=t.params.Points.threshold,o=n.drawRange;if(n.boundingSphere===null&&n.computeBoundingSphere(),Pc.copy(n.boundingSphere),Pc.applyMatrix4(r),Pc.radius+=s,t.ray.intersectsSphere(Pc)===!1)return;Yp.copy(r).invert(),Dh.copy(t.ray).applyMatrix4(Yp);let a=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=a*a,c=n.index,f=n.attributes.position;if(c!==null){let m=Math.max(0,o.start),h=Math.min(c.count,o.start+o.count);for(let d=m,v=h;d<v;d++){let x=c.getX(d);Dc.fromBufferAttribute(f,x),Zp(Dc,x,l,r,t,e,this)}}else{let m=Math.max(0,o.start),h=Math.min(f.count,o.start+o.count);for(let d=m,v=h;d<v;d++)Dc.fromBufferAttribute(f,d),Zp(Dc,d,l,r,t,e,this)}}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let r=e[n[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,o=r.length;s<o;s++){let a=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[a]=s}}}}};function Zp(i,t,e,n,r,s,o){let a=Dh.distanceSqToPoint(i);if(a<e){let l=new G;Dh.closestPointToPoint(i,l),l.applyMatrix4(n);let c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(a),point:l,index:t,face:null,faceIndex:null,barycoord:null,object:o})}}var Nn=class extends $n{constructor(t,e,n,r,s,o,a,l,c){super(t,e,n,r,s,o,a,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}},ks=class extends $n{constructor(t,e,n=mr,r,s,o,a=ui,l=ui,c,u=zo,f=1){if(u!==zo&&u!==ra)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");let m={width:t,height:e,depth:f};super(m,r,s,o,a,l,u,n,c),this.isDepthTexture=!0,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.source=new Ho(Object.assign({},t.image)),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},gl=class extends $n{constructor(t=null){super(),this.sourceTexture=t,this.isExternalTexture=!0}copy(t){return super.copy(t),this.sourceTexture=t.sourceTexture,this}};var dr=class i extends ye{constructor(t=1,e=1,n=1,r=32,s=1,o=!1,a=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:r,heightSegments:s,openEnded:o,thetaStart:a,thetaLength:l};let c=this;r=Math.floor(r),s=Math.floor(s);let u=[],f=[],m=[],h=[],d=0,v=[],x=n/2,p=0;b(),o===!1&&(t>0&&w(!0),e>0&&w(!1)),this.setIndex(u),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(h,2));function b(){let g=new G,y=new G,M=0,A=(e-t)/n;for(let T=0;T<=s;T++){let _=[],S=T/s,E=S*(e-t)+t;for(let R=0;R<=r;R++){let C=R/r,I=C*l+a,B=Math.sin(I),U=Math.cos(I);y.x=E*B,y.y=-S*n+x,y.z=E*U,f.push(y.x,y.y,y.z),g.set(B,A,U).normalize(),m.push(g.x,g.y,g.z),h.push(C,1-S),_.push(d++)}v.push(_)}for(let T=0;T<r;T++)for(let _=0;_<s;_++){let S=v[_][T],E=v[_+1][T],R=v[_+1][T+1],C=v[_][T+1];(t>0||_!==0)&&(u.push(S,E,C),M+=3),(e>0||_!==s-1)&&(u.push(E,R,C),M+=3)}c.addGroup(p,M,0),p+=M}function w(g){let y=d,M=new Yt,A=new G,T=0,_=g===!0?t:e,S=g===!0?1:-1;for(let R=1;R<=r;R++)f.push(0,x*S,0),m.push(0,S,0),h.push(.5,.5),d++;let E=d;for(let R=0;R<=r;R++){let I=R/r*l+a,B=Math.cos(I),U=Math.sin(I);A.x=_*U,A.y=x*S,A.z=_*B,f.push(A.x,A.y,A.z),m.push(0,S,0),M.x=B*.5+.5,M.y=U*.5*S+.5,h.push(M.x,M.y),d++}for(let R=0;R<r;R++){let C=y+R,I=E+R;g===!0?u.push(I,I+1,C):u.push(I+1,I,C),T+=3}c.addGroup(p,T,g===!0?1:2),p+=T}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ni=class{constructor(){this.type="Curve",this.arcLengthDivisions=200,this.needsUpdate=!1,this.cacheArcLengths=null}getPoint(){console.warn("THREE.Curve: .getPoint() not implemented.")}getPointAt(t,e){let n=this.getUtoTmapping(t);return this.getPoint(n,e)}getPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPoint(n/t));return e}getSpacedPoints(t=5){let e=[];for(let n=0;n<=t;n++)e.push(this.getPointAt(n/t));return e}getLength(){let t=this.getLengths();return t[t.length-1]}getLengths(t=this.arcLengthDivisions){if(this.cacheArcLengths&&this.cacheArcLengths.length===t+1&&!this.needsUpdate)return this.cacheArcLengths;this.needsUpdate=!1;let e=[],n,r=this.getPoint(0),s=0;e.push(0);for(let o=1;o<=t;o++)n=this.getPoint(o/t),s+=n.distanceTo(r),e.push(s),r=n;return this.cacheArcLengths=e,e}updateArcLengths(){this.needsUpdate=!0,this.getLengths()}getUtoTmapping(t,e=null){let n=this.getLengths(),r=0,s=n.length,o;e?o=e:o=t*n[s-1];let a=0,l=s-1,c;for(;a<=l;)if(r=Math.floor(a+(l-a)/2),c=n[r]-o,c<0)a=r+1;else if(c>0)l=r-1;else{l=r;break}if(r=l,n[r]===o)return r/(s-1);let u=n[r],m=n[r+1]-u,h=(o-u)/m;return(r+h)/(s-1)}getTangent(t,e){let r=t-1e-4,s=t+1e-4;r<0&&(r=0),s>1&&(s=1);let o=this.getPoint(r),a=this.getPoint(s),l=e||(o.isVector2?new Yt:new G);return l.copy(a).sub(o).normalize(),l}getTangentAt(t,e){let n=this.getUtoTmapping(t);return this.getTangent(n,e)}computeFrenetFrames(t,e=!1){let n=new G,r=[],s=[],o=[],a=new G,l=new Pe;for(let h=0;h<=t;h++){let d=h/t;r[h]=this.getTangentAt(d,new G)}s[0]=new G,o[0]=new G;let c=Number.MAX_VALUE,u=Math.abs(r[0].x),f=Math.abs(r[0].y),m=Math.abs(r[0].z);u<=c&&(c=u,n.set(1,0,0)),f<=c&&(c=f,n.set(0,1,0)),m<=c&&n.set(0,0,1),a.crossVectors(r[0],n).normalize(),s[0].crossVectors(r[0],a),o[0].crossVectors(r[0],s[0]);for(let h=1;h<=t;h++){if(s[h]=s[h-1].clone(),o[h]=o[h-1].clone(),a.crossVectors(r[h-1],r[h]),a.length()>Number.EPSILON){a.normalize();let d=Math.acos(Ae(r[h-1].dot(r[h]),-1,1));s[h].applyMatrix4(l.makeRotationAxis(a,d))}o[h].crossVectors(r[h],s[h])}if(e===!0){let h=Math.acos(Ae(s[0].dot(s[t]),-1,1));h/=t,r[0].dot(a.crossVectors(s[0],s[t]))>0&&(h=-h);for(let d=1;d<=t;d++)s[d].applyMatrix4(l.makeRotationAxis(r[d],h*d)),o[d].crossVectors(r[d],s[d])}return{tangents:r,normals:s,binormals:o}}clone(){return new this.constructor().copy(this)}copy(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}toJSON(){let t={metadata:{version:4.7,type:"Curve",generator:"Curve.toJSON"}};return t.arcLengthDivisions=this.arcLengthDivisions,t.type=this.type,t}fromJSON(t){return this.arcLengthDivisions=t.arcLengthDivisions,this}},xl=class extends Ni{constructor(t=0,e=0,n=1,r=1,s=0,o=Math.PI*2,a=!1,l=0){super(),this.isEllipseCurve=!0,this.type="EllipseCurve",this.aX=t,this.aY=e,this.xRadius=n,this.yRadius=r,this.aStartAngle=s,this.aEndAngle=o,this.aClockwise=a,this.aRotation=l}getPoint(t,e=new Yt){let n=e,r=Math.PI*2,s=this.aEndAngle-this.aStartAngle,o=Math.abs(s)<Number.EPSILON;for(;s<0;)s+=r;for(;s>r;)s-=r;s<Number.EPSILON&&(o?s=0:s=r),this.aClockwise===!0&&!o&&(s===r?s=-r:s=s-r);let a=this.aStartAngle+t*s,l=this.aX+this.xRadius*Math.cos(a),c=this.aY+this.yRadius*Math.sin(a);if(this.aRotation!==0){let u=Math.cos(this.aRotation),f=Math.sin(this.aRotation),m=l-this.aX,h=c-this.aY;l=m*u-h*f+this.aX,c=m*f+h*u+this.aY}return n.set(l,c)}copy(t){return super.copy(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}toJSON(){let t=super.toJSON();return t.aX=this.aX,t.aY=this.aY,t.xRadius=this.xRadius,t.yRadius=this.yRadius,t.aStartAngle=this.aStartAngle,t.aEndAngle=this.aEndAngle,t.aClockwise=this.aClockwise,t.aRotation=this.aRotation,t}fromJSON(t){return super.fromJSON(t),this.aX=t.aX,this.aY=t.aY,this.xRadius=t.xRadius,this.yRadius=t.yRadius,this.aStartAngle=t.aStartAngle,this.aEndAngle=t.aEndAngle,this.aClockwise=t.aClockwise,this.aRotation=t.aRotation,this}},Jc=class extends xl{constructor(t,e,n,r,s,o){super(t,e,n,n,r,s,o),this.isArcCurve=!0,this.type="ArcCurve"}};function Qh(){let i=0,t=0,e=0,n=0;function r(s,o,a,l){i=s,t=a,e=-3*s+3*o-2*a-l,n=2*s-2*o+a+l}return{initCatmullRom:function(s,o,a,l,c){r(o,a,c*(a-s),c*(l-o))},initNonuniformCatmullRom:function(s,o,a,l,c,u,f){let m=(o-s)/c-(a-s)/(c+u)+(a-o)/u,h=(a-o)/u-(l-o)/(u+f)+(l-a)/f;m*=u,h*=u,r(o,a,m,h)},calc:function(s){let o=s*s,a=o*s;return i+t*s+e*o+n*a}}}var Lc=new G,Sh=new Qh,wh=new Qh,Th=new Qh,_i=class extends Ni{constructor(t=[],e=!1,n="centripetal",r=.5){super(),this.isCatmullRomCurve3=!0,this.type="CatmullRomCurve3",this.points=t,this.closed=e,this.curveType=n,this.tension=r}getPoint(t,e=new G){let n=e,r=this.points,s=r.length,o=(s-(this.closed?0:1))*t,a=Math.floor(o),l=o-a;this.closed?a+=a>0?0:(Math.floor(Math.abs(a)/s)+1)*s:l===0&&a===s-1&&(a=s-2,l=1);let c,u;this.closed||a>0?c=r[(a-1)%s]:(Lc.subVectors(r[0],r[1]).add(r[0]),c=Lc);let f=r[a%s],m=r[(a+1)%s];if(this.closed||a+2<s?u=r[(a+2)%s]:(Lc.subVectors(r[s-1],r[s-2]).add(r[s-1]),u=Lc),this.curveType==="centripetal"||this.curveType==="chordal"){let h=this.curveType==="chordal"?.5:.25,d=Math.pow(c.distanceToSquared(f),h),v=Math.pow(f.distanceToSquared(m),h),x=Math.pow(m.distanceToSquared(u),h);v<1e-4&&(v=1),d<1e-4&&(d=v),x<1e-4&&(x=v),Sh.initNonuniformCatmullRom(c.x,f.x,m.x,u.x,d,v,x),wh.initNonuniformCatmullRom(c.y,f.y,m.y,u.y,d,v,x),Th.initNonuniformCatmullRom(c.z,f.z,m.z,u.z,d,v,x)}else this.curveType==="catmullrom"&&(Sh.initCatmullRom(c.x,f.x,m.x,u.x,this.tension),wh.initCatmullRom(c.y,f.y,m.y,u.y,this.tension),Th.initCatmullRom(c.z,f.z,m.z,u.z,this.tension));return n.set(Sh.calc(l),wh.calc(l),Th.calc(l)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t.closed=this.closed,t.curveType=this.curveType,t.tension=this.tension,t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new G().fromArray(r))}return this.closed=t.closed,this.curveType=t.curveType,this.tension=t.tension,this}};function Jp(i,t,e,n,r){let s=(n-t)*.5,o=(r-e)*.5,a=i*i,l=i*a;return(2*e-2*n+s+o)*l+(-3*e+3*n-2*s-o)*a+s*i+e}function a2(i,t){let e=1-i;return e*e*t}function l2(i,t){return 2*(1-i)*i*t}function c2(i,t){return i*i*t}function el(i,t,e,n){return a2(i,t)+l2(i,e)+c2(i,n)}function f2(i,t){let e=1-i;return e*e*e*t}function u2(i,t){let e=1-i;return 3*e*e*i*t}function h2(i,t){return 3*(1-i)*i*i*t}function d2(i,t){return i*i*i*t}function nl(i,t,e,n,r){return f2(i,t)+u2(i,e)+h2(i,n)+d2(i,r)}var $c=class extends Ni{constructor(t=new Yt,e=new Yt,n=new Yt,r=new Yt){super(),this.isCubicBezierCurve=!0,this.type="CubicBezierCurve",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new Yt){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(nl(t,r.x,s.x,o.x,a.x),nl(t,r.y,s.y,o.y,a.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},Kc=class extends Ni{constructor(t=new G,e=new G,n=new G,r=new G){super(),this.isCubicBezierCurve3=!0,this.type="CubicBezierCurve3",this.v0=t,this.v1=e,this.v2=n,this.v3=r}getPoint(t,e=new G){let n=e,r=this.v0,s=this.v1,o=this.v2,a=this.v3;return n.set(nl(t,r.x,s.x,o.x,a.x),nl(t,r.y,s.y,o.y,a.y),nl(t,r.z,s.z,o.z,a.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this.v3.copy(t.v3),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t.v3=this.v3.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this.v3.fromArray(t.v3),this}},jc=class extends Ni{constructor(t=new Yt,e=new Yt){super(),this.isLineCurve=!0,this.type="LineCurve",this.v1=t,this.v2=e}getPoint(t,e=new Yt){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new Yt){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},Qc=class extends Ni{constructor(t=new G,e=new G){super(),this.isLineCurve3=!0,this.type="LineCurve3",this.v1=t,this.v2=e}getPoint(t,e=new G){let n=e;return t===1?n.copy(this.v2):(n.copy(this.v2).sub(this.v1),n.multiplyScalar(t).add(this.v1)),n}getPointAt(t,e){return this.getPoint(t,e)}getTangent(t,e=new G){return e.subVectors(this.v2,this.v1).normalize()}getTangentAt(t,e){return this.getTangent(t,e)}copy(t){return super.copy(t),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},tf=class extends Ni{constructor(t=new Yt,e=new Yt,n=new Yt){super(),this.isQuadraticBezierCurve=!0,this.type="QuadraticBezierCurve",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new Yt){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(el(t,r.x,s.x,o.x),el(t,r.y,s.y,o.y)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},vl=class extends Ni{constructor(t=new G,e=new G,n=new G){super(),this.isQuadraticBezierCurve3=!0,this.type="QuadraticBezierCurve3",this.v0=t,this.v1=e,this.v2=n}getPoint(t,e=new G){let n=e,r=this.v0,s=this.v1,o=this.v2;return n.set(el(t,r.x,s.x,o.x),el(t,r.y,s.y,o.y),el(t,r.z,s.z,o.z)),n}copy(t){return super.copy(t),this.v0.copy(t.v0),this.v1.copy(t.v1),this.v2.copy(t.v2),this}toJSON(){let t=super.toJSON();return t.v0=this.v0.toArray(),t.v1=this.v1.toArray(),t.v2=this.v2.toArray(),t}fromJSON(t){return super.fromJSON(t),this.v0.fromArray(t.v0),this.v1.fromArray(t.v1),this.v2.fromArray(t.v2),this}},ef=class extends Ni{constructor(t=[]){super(),this.isSplineCurve=!0,this.type="SplineCurve",this.points=t}getPoint(t,e=new Yt){let n=e,r=this.points,s=(r.length-1)*t,o=Math.floor(s),a=s-o,l=r[o===0?o:o-1],c=r[o],u=r[o>r.length-2?r.length-1:o+1],f=r[o>r.length-3?r.length-1:o+2];return n.set(Jp(a,l.x,c.x,u.x,f.x),Jp(a,l.y,c.y,u.y,f.y)),n}copy(t){super.copy(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(r.clone())}return this}toJSON(){let t=super.toJSON();t.points=[];for(let e=0,n=this.points.length;e<n;e++){let r=this.points[e];t.points.push(r.toArray())}return t}fromJSON(t){super.fromJSON(t),this.points=[];for(let e=0,n=t.points.length;e<n;e++){let r=t.points[e];this.points.push(new Yt().fromArray(r))}return this}},p2=Object.freeze({__proto__:null,ArcCurve:Jc,CatmullRomCurve3:_i,CubicBezierCurve:$c,CubicBezierCurve3:Kc,EllipseCurve:xl,LineCurve:jc,LineCurve3:Qc,QuadraticBezierCurve:tf,QuadraticBezierCurve3:vl,SplineCurve:ef});var bi=class i extends ye{constructor(t=[new Yt(0,-.5),new Yt(.5,0),new Yt(0,.5)],e=12,n=0,r=Math.PI*2){super(),this.type="LatheGeometry",this.parameters={points:t,segments:e,phiStart:n,phiLength:r},e=Math.floor(e),r=Ae(r,0,Math.PI*2);let s=[],o=[],a=[],l=[],c=[],u=1/e,f=new G,m=new Yt,h=new G,d=new G,v=new G,x=0,p=0;for(let b=0;b<=t.length-1;b++)switch(b){case 0:x=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,h.x=p*1,h.y=-x,h.z=p*0,v.copy(h),h.normalize(),l.push(h.x,h.y,h.z);break;case t.length-1:l.push(v.x,v.y,v.z);break;default:x=t[b+1].x-t[b].x,p=t[b+1].y-t[b].y,h.x=p*1,h.y=-x,h.z=p*0,d.copy(h),h.x+=v.x,h.y+=v.y,h.z+=v.z,h.normalize(),l.push(h.x,h.y,h.z),v.copy(d)}for(let b=0;b<=e;b++){let w=n+b*u*r,g=Math.sin(w),y=Math.cos(w);for(let M=0;M<=t.length-1;M++){f.x=t[M].x*g,f.y=t[M].y,f.z=t[M].x*y,o.push(f.x,f.y,f.z),m.x=b/e,m.y=M/(t.length-1),a.push(m.x,m.y);let A=l[3*M+0]*g,T=l[3*M+1],_=l[3*M+0]*y;c.push(A,T,_)}}for(let b=0;b<e;b++)for(let w=0;w<t.length-1;w++){let g=w+b*t.length,y=g,M=g+t.length,A=g+t.length+1,T=g+1;s.push(y,M,T),s.push(A,T,M)}this.setIndex(s),this.setAttribute("position",new ue(o,3)),this.setAttribute("uv",new ue(a,2)),this.setAttribute("normal",new ue(c,3))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.points,t.segments,t.phiStart,t.phiLength)}};var Qe=class i extends ye{constructor(t=1,e=1,n=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:r};let s=t/2,o=e/2,a=Math.floor(n),l=Math.floor(r),c=a+1,u=l+1,f=t/a,m=e/l,h=[],d=[],v=[],x=[];for(let p=0;p<u;p++){let b=p*m-o;for(let w=0;w<c;w++){let g=w*f-s;d.push(g,-b,0),v.push(0,0,1),x.push(w/a),x.push(1-p/l)}}for(let p=0;p<l;p++)for(let b=0;b<a;b++){let w=b+c*p,g=b+c*(p+1),y=b+1+c*(p+1),M=b+1+c*p;h.push(w,g,M),h.push(g,y,M)}this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},Vs=class i extends ye{constructor(t=.5,e=1,n=32,r=1,s=0,o=Math.PI*2){super(),this.type="RingGeometry",this.parameters={innerRadius:t,outerRadius:e,thetaSegments:n,phiSegments:r,thetaStart:s,thetaLength:o},n=Math.max(3,n),r=Math.max(1,r);let a=[],l=[],c=[],u=[],f=t,m=(e-t)/r,h=new G,d=new Yt;for(let v=0;v<=r;v++){for(let x=0;x<=n;x++){let p=s+x/n*o;h.x=f*Math.cos(p),h.y=f*Math.sin(p),l.push(h.x,h.y,h.z),c.push(0,0,1),d.x=(h.x/e+1)/2,d.y=(h.y/e+1)/2,u.push(d.x,d.y)}f+=m}for(let v=0;v<r;v++){let x=v*(n+1);for(let p=0;p<n;p++){let b=p+x,w=b,g=b+n+1,y=b+n+2,M=b+1;a.push(w,g,M),a.push(g,y,M)}}this.setIndex(a),this.setAttribute("position",new ue(l,3)),this.setAttribute("normal",new ue(c,3)),this.setAttribute("uv",new ue(u,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.innerRadius,t.outerRadius,t.thetaSegments,t.phiSegments,t.thetaStart,t.thetaLength)}};var Cn=class i extends ye{constructor(t=1,e=32,n=16,r=0,s=Math.PI*2,o=0,a=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:r,phiLength:s,thetaStart:o,thetaLength:a},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(o+a,Math.PI),c=0,u=[],f=new G,m=new G,h=[],d=[],v=[],x=[];for(let p=0;p<=n;p++){let b=[],w=p/n,g=0;p===0&&o===0?g=.5/e:p===n&&l===Math.PI&&(g=-.5/e);for(let y=0;y<=e;y++){let M=y/e;f.x=-t*Math.cos(r+M*s)*Math.sin(o+w*a),f.y=t*Math.cos(o+w*a),f.z=t*Math.sin(r+M*s)*Math.sin(o+w*a),d.push(f.x,f.y,f.z),m.copy(f).normalize(),v.push(m.x,m.y,m.z),x.push(M+g,1-w),b.push(c++)}u.push(b)}for(let p=0;p<n;p++)for(let b=0;b<e;b++){let w=u[p][b+1],g=u[p][b],y=u[p+1][b],M=u[p+1][b+1];(p!==0||o>0)&&h.push(w,g,M),(p!==n-1||l<Math.PI)&&h.push(g,y,M)}this.setIndex(h),this.setAttribute("position",new ue(d,3)),this.setAttribute("normal",new ue(v,3)),this.setAttribute("uv",new ue(x,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};var Ze=class i extends ye{constructor(t=1,e=.4,n=12,r=48,s=Math.PI*2){super(),this.type="TorusGeometry",this.parameters={radius:t,tube:e,radialSegments:n,tubularSegments:r,arc:s},n=Math.floor(n),r=Math.floor(r);let o=[],a=[],l=[],c=[],u=new G,f=new G,m=new G;for(let h=0;h<=n;h++)for(let d=0;d<=r;d++){let v=d/r*s,x=h/n*Math.PI*2;f.x=(t+e*Math.cos(x))*Math.cos(v),f.y=(t+e*Math.cos(x))*Math.sin(v),f.z=e*Math.sin(x),a.push(f.x,f.y,f.z),u.x=t*Math.cos(v),u.y=t*Math.sin(v),m.subVectors(f,u).normalize(),l.push(m.x,m.y,m.z),c.push(d/r),c.push(h/n)}for(let h=1;h<=n;h++)for(let d=1;d<=r;d++){let v=(r+1)*h+d-1,x=(r+1)*(h-1)+d-1,p=(r+1)*(h-1)+d,b=(r+1)*h+d;o.push(v,x,b),o.push(x,p,b)}this.setIndex(o),this.setAttribute("position",new ue(a,3)),this.setAttribute("normal",new ue(l,3)),this.setAttribute("uv",new ue(c,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.tube,t.radialSegments,t.tubularSegments,t.arc)}};var fs=class i extends ye{constructor(t=new vl(new G(-1,-1,0),new G(-1,1,0),new G(1,1,0)),e=64,n=1,r=8,s=!1){super(),this.type="TubeGeometry",this.parameters={path:t,tubularSegments:e,radius:n,radialSegments:r,closed:s};let o=t.computeFrenetFrames(e,s);this.tangents=o.tangents,this.normals=o.normals,this.binormals=o.binormals;let a=new G,l=new G,c=new Yt,u=new G,f=[],m=[],h=[],d=[];v(),this.setIndex(d),this.setAttribute("position",new ue(f,3)),this.setAttribute("normal",new ue(m,3)),this.setAttribute("uv",new ue(h,2));function v(){for(let w=0;w<e;w++)x(w);x(s===!1?e:0),b(),p()}function x(w){u=t.getPointAt(w/e,u);let g=o.normals[w],y=o.binormals[w];for(let M=0;M<=r;M++){let A=M/r*Math.PI*2,T=Math.sin(A),_=-Math.cos(A);l.x=_*g.x+T*y.x,l.y=_*g.y+T*y.y,l.z=_*g.z+T*y.z,l.normalize(),m.push(l.x,l.y,l.z),a.x=u.x+n*l.x,a.y=u.y+n*l.y,a.z=u.z+n*l.z,f.push(a.x,a.y,a.z)}}function p(){for(let w=1;w<=e;w++)for(let g=1;g<=r;g++){let y=(r+1)*(w-1)+(g-1),M=(r+1)*w+(g-1),A=(r+1)*w+g,T=(r+1)*(w-1)+g;d.push(y,M,T),d.push(M,A,T)}}function b(){for(let w=0;w<=e;w++)for(let g=0;g<=r;g++)c.x=w/e,c.y=g/r,h.push(c.x,c.y)}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}toJSON(){let t=super.toJSON();return t.path=this.parameters.path.toJSON(),t}static fromJSON(t){return new i(new p2[t.path.type]().fromJSON(t.path),t.tubularSegments,t.radius,t.radialSegments,t.closed)}};var Se=class extends Fi{constructor(t){super(),this.isMeshStandardMaterial=!0,this.type="MeshStandardMaterial",this.defines={STANDARD:""},this.color=new se(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.defines={STANDARD:""},this.color.copy(t.color),this.roughness=t.roughness,this.metalness=t.metalness,this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.roughnessMap=t.roughnessMap,this.metalnessMap=t.metalnessMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.envMapIntensity=t.envMapIntensity,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}};var Gs=class extends Fi{constructor(t){super(),this.isMeshLambertMaterial=!0,this.type="MeshLambertMaterial",this.color=new se(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new se(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=ou,this.normalScale=new Yt(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Fn,this.combine=Sf,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.emissive.copy(t.emissive),this.emissiveMap=t.emissiveMap,this.emissiveIntensity=t.emissiveIntensity,this.bumpMap=t.bumpMap,this.bumpScale=t.bumpScale,this.normalMap=t.normalMap,this.normalMapType=t.normalMapType,this.normalScale.copy(t.normalScale),this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.flatShading=t.flatShading,this.fog=t.fog,this}},nf=class extends Fi{constructor(t){super(),this.isMeshDepthMaterial=!0,this.type="MeshDepthMaterial",this.depthPacking=I0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},rf=class extends Fi{constructor(t){super(),this.isMeshDistanceMaterial=!0,this.type="MeshDistanceMaterial",this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}};function Uc(i,t){return!i||i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function m2(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Hs=class{constructor(t,e,n,r){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=r!==void 0?r:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,r=e[n],s=e[n-1];n:{t:{let o;e:{i:if(!(t<r)){for(let a=n+2;;){if(r===void 0){if(t<s)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===a)break;if(s=r,r=e[++n],t<r)break t}o=e.length;break e}if(!(t>=s)){let a=e[1];t<a&&(n=2,s=a);for(let l=n-2;;){if(s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(r=s,s=e[--n-1],t>=s)break t}o=n,n=0;break e}break n}for(;n<o;){let a=n+o>>>1;t<e[a]?o=a:n=a+1}if(r=e[n],s=e[n-1],s===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(r===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,s,r)}return this.interpolate_(n,s,t,r)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,r=this.valueSize,s=t*r;for(let o=0;o!==r;++o)e[o]=n[s+o];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},sf=class extends Hs{constructor(t,e,n,r){super(t,e,n,r),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ch,endingEnd:Ch}}intervalChanged_(t,e,n){let r=this.parameterPositions,s=t-2,o=t+1,a=r[s],l=r[o];if(a===void 0)switch(this.getSettings_().endingStart){case Rh:s=t,a=2*e-n;break;case Ih:s=r.length-2,a=e+r[s]-r[s+1];break;default:s=t,a=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rh:o=t,l=2*n-e;break;case Ih:o=1,l=n+r[1]-r[0];break;default:o=t-1,l=e}let c=(n-e)*.5,u=this.valueSize;this._weightPrev=c/(e-a),this._weightNext=c/(l-n),this._offsetPrev=s*u,this._offsetNext=o*u}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=this._offsetPrev,f=this._offsetNext,m=this._weightPrev,h=this._weightNext,d=(n-e)/(r-e),v=d*d,x=v*d,p=-m*x+2*m*v-m*d,b=(1+m)*x+(-1.5-2*m)*v+(-.5+m)*d+1,w=(-1-h)*x+(1.5+h)*v+.5*d,g=h*x-h*v;for(let y=0;y!==a;++y)s[y]=p*o[u+y]+b*o[c+y]+w*o[l+y]+g*o[f+y];return s}},of=class extends Hs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=t*a,c=l-a,u=(n-e)/(r-e),f=1-u;for(let m=0;m!==a;++m)s[m]=o[c+m]*f+o[l+m]*u;return s}},af=class extends Hs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t){return this.copySampleValue_(t-1)}},Mi=class{constructor(t,e,n,r){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Uc(e,this.TimeBufferType),this.values=Uc(n,this.ValueBufferType),this.setInterpolation(r||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Uc(t.times,Array),values:Uc(t.values,Array)};let r=t.getInterpolation();r!==t.DefaultInterpolation&&(n.interpolation=r)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new af(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new of(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new sf(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case il:e=this.InterpolantFactoryMethodDiscrete;break;case zc:e=this.InterpolantFactoryMethodLinear;break;case Fc:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return il;case this.InterpolantFactoryMethodLinear:return zc;case this.InterpolantFactoryMethodSmooth:return Fc}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,r=e.length;n!==r;++n)e[n]*=t}return this}trim(t,e){let n=this.times,r=n.length,s=0,o=r-1;for(;s!==r&&n[s]<t;)++s;for(;o!==-1&&n[o]>e;)--o;if(++o,s!==0||o!==r){s>=o&&(o=Math.max(o,1),s=o-1);let a=this.getValueSize();this.times=n.slice(s,o),this.values=this.values.slice(s*a,o*a)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,r=this.values,s=n.length;s===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let o=null;for(let a=0;a!==s;a++){let l=n[a];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,a,l),t=!1;break}if(o!==null&&o>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,a,l,o),t=!1;break}o=l}if(r!==void 0&&m2(r))for(let a=0,l=r.length;a!==l;++a){let c=r[a];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,a,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),r=this.getInterpolation()===Fc,s=t.length-1,o=1;for(let a=1;a<s;++a){let l=!1,c=t[a],u=t[a+1];if(c!==u&&(a!==1||c!==t[0]))if(r)l=!0;else{let f=a*n,m=f-n,h=f+n;for(let d=0;d!==n;++d){let v=e[f+d];if(v!==e[m+d]||v!==e[h+d]){l=!0;break}}}if(l){if(a!==o){t[o]=t[a];let f=a*n,m=o*n;for(let h=0;h!==n;++h)e[m+h]=e[f+h]}++o}}if(s>0){t[o]=t[s];for(let a=s*n,l=o*n,c=0;c!==n;++c)e[l+c]=e[a+c];++o}return o!==t.length?(this.times=t.slice(0,o),this.values=e.slice(0,o*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,r=new n(this.name,t,e);return r.createInterpolant=this.createInterpolant,r}};Mi.prototype.ValueTypeName="";Mi.prototype.TimeBufferType=Float32Array;Mi.prototype.ValueBufferType=Float32Array;Mi.prototype.DefaultInterpolation=zc;var us=class extends Mi{constructor(t,e,n){super(t,e,n)}};us.prototype.ValueTypeName="bool";us.prototype.ValueBufferType=Array;us.prototype.DefaultInterpolation=il;us.prototype.InterpolantFactoryMethodLinear=void 0;us.prototype.InterpolantFactoryMethodSmooth=void 0;var lf=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}};lf.prototype.ValueTypeName="color";var cf=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}};cf.prototype.ValueTypeName="number";var ff=class extends Hs{constructor(t,e,n,r){super(t,e,n,r)}interpolate_(t,e,n,r){let s=this.resultBuffer,o=this.sampleValues,a=this.valueSize,l=(n-e)/(r-e),c=t*a;for(let u=c+a;c!==u;c+=4)hn.slerpFlat(s,0,o,c-a,o,c,l);return s}},yl=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}InterpolantFactoryMethodLinear(t){return new ff(this.times,this.values,this.getValueSize(),t)}};yl.prototype.ValueTypeName="quaternion";yl.prototype.InterpolantFactoryMethodSmooth=void 0;var hs=class extends Mi{constructor(t,e,n){super(t,e,n)}};hs.prototype.ValueTypeName="string";hs.prototype.ValueBufferType=Array;hs.prototype.DefaultInterpolation=il;hs.prototype.InterpolantFactoryMethodLinear=void 0;hs.prototype.InterpolantFactoryMethodSmooth=void 0;var uf=class extends Mi{constructor(t,e,n,r){super(t,e,n,r)}};uf.prototype.ValueTypeName="vector";var Nc={enabled:!1,files:{},add:function(i,t){this.enabled!==!1&&(this.files[i]=t)},get:function(i){if(this.enabled!==!1)return this.files[i]},remove:function(i){delete this.files[i]},clear:function(){this.files={}}},hf=class{constructor(t,e,n){let r=this,s=!1,o=0,a=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.abortController=new AbortController,this.itemStart=function(u){a++,s===!1&&r.onStart!==void 0&&r.onStart(u,o,a),s=!0},this.itemEnd=function(u){o++,r.onProgress!==void 0&&r.onProgress(u,o,a),o===a&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,f){return c.push(u,f),this},this.removeHandler=function(u){let f=c.indexOf(u);return f!==-1&&c.splice(f,2),this},this.getHandler=function(u){for(let f=0,m=c.length;f<m;f+=2){let h=c[f],d=c[f+1];if(h.global&&(h.lastIndex=0),h.test(u))return d}return null},this.abort=function(){return this.abortController.abort(),this.abortController=new AbortController,this}}},X0=new hf,jo=class{constructor(t){this.manager=t!==void 0?t:X0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(r,s){n.load(t,r,e,s)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}abort(){return this}};jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Bo=new WeakMap,df=class extends jo{constructor(t){super(t)}load(t,e,n,r){this.path!==void 0&&(t=this.path+t),t=this.manager.resolveURL(t);let s=this,o=Nc.get(`image:${t}`);if(o!==void 0){if(o.complete===!0)s.manager.itemStart(t),setTimeout(function(){e&&e(o),s.manager.itemEnd(t)},0);else{let f=Bo.get(o);f===void 0&&(f=[],Bo.set(o,f)),f.push({onLoad:e,onError:r})}return o}let a=Vo("img");function l(){u(),e&&e(this);let f=Bo.get(this)||[];for(let m=0;m<f.length;m++){let h=f[m];h.onLoad&&h.onLoad(this)}Bo.delete(this),s.manager.itemEnd(t)}function c(f){u(),r&&r(f),Nc.remove(`image:${t}`);let m=Bo.get(this)||[];for(let h=0;h<m.length;h++){let d=m[h];d.onError&&d.onError(f)}Bo.delete(this),s.manager.itemError(t),s.manager.itemEnd(t)}function u(){a.removeEventListener("load",l,!1),a.removeEventListener("error",c,!1)}return a.addEventListener("load",l,!1),a.addEventListener("error",c,!1),t.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(a.crossOrigin=this.crossOrigin),Nc.add(`image:${t}`,a),s.manager.itemStart(t),a.src=t,a}};var Ws=class extends jo{constructor(t){super(t)}load(t,e,n,r){let s=new $n,o=new df(this.manager);return o.setCrossOrigin(this.crossOrigin),o.setPath(this.path),o.load(t,function(a){s.image=a,s.needsUpdate=!0,e!==void 0&&e(s)},n,r),s}},Qo=class extends Ge{constructor(t,e=1){super(),this.isLight=!0,this.type="Light",this.color=new se(t),this.intensity=e}dispose(){}copy(t,e){return super.copy(t,e),this.color.copy(t.color),this.intensity=t.intensity,this}toJSON(t){let e=super.toJSON(t);return e.object.color=this.color.getHex(),e.object.intensity=this.intensity,this.groundColor!==void 0&&(e.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(e.object.distance=this.distance),this.angle!==void 0&&(e.object.angle=this.angle),this.decay!==void 0&&(e.object.decay=this.decay),this.penumbra!==void 0&&(e.object.penumbra=this.penumbra),this.shadow!==void 0&&(e.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(e.object.target=this.target.uuid),e}},_l=class extends Qo{constructor(t,e,n){super(t,n),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.groundColor=new se(e)}copy(t,e){return super.copy(t,e),this.groundColor.copy(t.groundColor),this}},Ah=new Pe,$p=new G,Kp=new G,pf=class{constructor(t){this.camera=t,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new Yt(512,512),this.mapType=Qi,this.map=null,this.mapPass=null,this.matrix=new Pe,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new Jo,this._frameExtents=new Yt(1,1),this._viewportCount=1,this._viewports=[new Ke(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(t){let e=this.camera,n=this.matrix;$p.setFromMatrixPosition(t.matrixWorld),e.position.copy($p),Kp.setFromMatrixPosition(t.target.matrixWorld),e.lookAt(Kp),e.updateMatrixWorld(),Ah.multiplyMatrices(e.projectionMatrix,e.matrixWorldInverse),this._frustum.setFromProjectionMatrix(Ah,e.coordinateSystem,e.reversedDepth),e.reversedDepth?n.set(.5,0,0,.5,0,.5,0,.5,0,0,1,0,0,0,0,1):n.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),n.multiply(Ah)}getViewport(t){return this._viewports[t]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(t){return this.camera=t.camera.clone(),this.intensity=t.intensity,this.bias=t.bias,this.radius=t.radius,this.autoUpdate=t.autoUpdate,this.needsUpdate=t.needsUpdate,this.normalBias=t.normalBias,this.blurSamples=t.blurSamples,this.mapSize.copy(t.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){let t={};return this.intensity!==1&&(t.intensity=this.intensity),this.bias!==0&&(t.bias=this.bias),this.normalBias!==0&&(t.normalBias=this.normalBias),this.radius!==1&&(t.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(t.mapSize=this.mapSize.toArray()),t.camera=this.camera.toJSON(!1).object,delete t.camera.matrix,t}};var jp=new Pe,ja=new G,Eh=new G,Lh=class extends pf{constructor(){super(new Gn(90,1,.5,500)),this.isPointLightShadow=!0,this._frameExtents=new Yt(4,2),this._viewportCount=6,this._viewports=[new Ke(2,1,1,1),new Ke(0,1,1,1),new Ke(3,1,1,1),new Ke(1,1,1,1),new Ke(3,0,1,1),new Ke(1,0,1,1)],this._cubeDirections=[new G(1,0,0),new G(-1,0,0),new G(0,0,1),new G(0,0,-1),new G(0,1,0),new G(0,-1,0)],this._cubeUps=[new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,1,0),new G(0,0,1),new G(0,0,-1)]}updateMatrices(t,e=0){let n=this.camera,r=this.matrix,s=t.distance||n.far;s!==n.far&&(n.far=s,n.updateProjectionMatrix()),ja.setFromMatrixPosition(t.matrixWorld),n.position.copy(ja),Eh.copy(n.position),Eh.add(this._cubeDirections[e]),n.up.copy(this._cubeUps[e]),n.lookAt(Eh),n.updateMatrixWorld(),r.makeTranslation(-ja.x,-ja.y,-ja.z),jp.multiplyMatrices(n.projectionMatrix,n.matrixWorldInverse),this._frustum.setFromProjectionMatrix(jp,n.coordinateSystem,n.reversedDepth)}},Xs=class extends Qo{constructor(t,e,n=0,r=2){super(t,e),this.isPointLight=!0,this.type="PointLight",this.distance=n,this.decay=r,this.shadow=new Lh}get power(){return this.intensity*4*Math.PI}set power(t){this.intensity=t/(4*Math.PI)}dispose(){this.shadow.dispose()}copy(t,e){return super.copy(t,e),this.distance=t.distance,this.decay=t.decay,this.shadow=t.shadow.clone(),this}},qs=class extends fl{constructor(t=-1,e=1,n=1,r=-1,s=.1,o=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=r,this.near=s,this.far=o,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,r,s,o){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=r,this.view.width=s,this.view.height=o,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,r=(this.top+this.bottom)/2,s=n-t,o=n+t,a=r+e,l=r-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,o=s+c*this.view.width,a-=u*this.view.offsetY,l=a-u*this.view.height}this.projectionMatrix.makeOrthographic(s,o,a,l,this.near,this.far,this.coordinateSystem,this.reversedDepth),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Uh=class extends pf{constructor(){super(new qs(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}},bl=class extends Qo{constructor(t,e){super(t,e),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(Ge.DEFAULT_UP),this.updateMatrix(),this.target=new Ge,this.shadow=new Uh}dispose(){this.shadow.dispose()}copy(t){return super.copy(t),this.target=t.target.clone(),this.shadow=t.shadow.clone(),this}};var Bn=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var mf=class extends Gn{constructor(t=[]){super(),this.isArrayCamera=!0,this.isMultiViewCamera=!1,this.cameras=t}};var td="\\[\\]\\.:\\/",g2=new RegExp("["+td+"]","g"),ed="[^"+td+"]",x2="[^"+td.replace("\\.","")+"]",v2=/((?:WC+[\/:])*)/.source.replace("WC",ed),y2=/(WCOD+)?/.source.replace("WCOD",x2),_2=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ed),b2=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ed),M2=new RegExp("^"+v2+y2+_2+b2+"$"),S2=["material","materials","bones","map"],Fh=class{constructor(t,e,n){let r=n||cn.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,r)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,r=this._bindings[n];r!==void 0&&r.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let r=this._targetGroup.nCachedObjects_,s=n.length;r!==s;++r)n[r].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},cn=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(g2,"")}static parseTrackName(t){let e=M2.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},r=n.nodeName&&n.nodeName.lastIndexOf(".");if(r!==void 0&&r!==-1){let s=n.nodeName.substring(r+1);S2.indexOf(s)!==-1&&(n.nodeName=n.nodeName.substring(0,r),n.objectName=s)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(s){for(let o=0;o<s.length;o++){let a=s[o];if(a.name===e||a.uuid===e)return a;let l=n(a.children);if(l)return l}return null},r=n(t.children);if(r)return r}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)t[e++]=n[r]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let r=0,s=n.length;r!==s;++r)n[r]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,r=e.propertyName,s=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let u=0;u<t.length;u++)if(t[u].name===c){c=u;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let o=t[r];if(o===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+r+" but it wasn't found.",t);return}let a=this.Versioning.None;this.targetObject=t,t.isMaterial===!0?a=this.Versioning.NeedsUpdate:t.isObject3D===!0&&(a=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(s!==void 0){if(r==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[s]!==void 0&&(s=t.morphTargetDictionary[s])}l=this.BindingType.ArrayElement,this.resolvedProperty=o,this.propertyIndex=s}else o.fromArray!==void 0&&o.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=o):Array.isArray(o)?(l=this.BindingType.EntireArray,this.resolvedProperty=o):this.propertyName=r;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][a]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};cn.Composite=Fh;cn.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};cn.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};cn.prototype.GetterByBindingType=[cn.prototype._getValue_direct,cn.prototype._getValue_array,cn.prototype._getValue_arrayElement,cn.prototype._getValue_toArray];cn.prototype.SetterByBindingTypeAndVersioning=[[cn.prototype._setValue_direct,cn.prototype._setValue_direct_setNeedsUpdate,cn.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_array,cn.prototype._setValue_array_setNeedsUpdate,cn.prototype._setValue_array_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_arrayElement,cn.prototype._setValue_arrayElement_setNeedsUpdate,cn.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[cn.prototype._setValue_fromArray,cn.prototype._setValue_fromArray_setNeedsUpdate,cn.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var H4=new Float32Array(1);function nd(i,t,e,n){let r=w2(n);switch(e){case Xh:return i*t;case gr:return i*t/r.components*r.byteLength;case Rf:return i*t/r.components*r.byteLength;case Yh:return i*t*2/r.components*r.byteLength;case If:return i*t*2/r.components*r.byteLength;case qh:return i*t*3/r.components*r.byteLength;case ri:return i*t*4/r.components*r.byteLength;case Pf:return i*t*4/r.components*r.byteLength;case Tl:case Al:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case El:case Cl:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Lf:case Ff:return Math.max(i,16)*Math.max(t,8)/4;case Df:case Uf:return Math.max(i,8)*Math.max(t,8)/2;case Nf:case Bf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Of:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zf:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case kf:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Vf:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Gf:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Hf:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Wf:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Xf:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case qf:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Yf:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Zf:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Jf:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case $f:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Kf:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case jf:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Qf:case tu:case eu:return Math.ceil(i/4)*Math.ceil(t/4)*16;case nu:case iu:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ru:case su:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function w2(i){switch(i){case Qi:case Vh:return{byteLength:1,components:1};case ea:case Gh:case na:return{byteLength:2,components:1};case Ef:case Cf:return{byteLength:2,components:4};case mr:case Af:case tr:return{byteLength:4,components:1};case Hh:case Wh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:"180"}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__="180");function m1(){let i=null,t=!1,e=null,n=null;function r(s,o){e(s,o),n=i.requestAnimationFrame(r)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(r),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(s){e=s},setContext:function(s){i=s}}}function R2(i){let t=new WeakMap;function e(a,l){let c=a.array,u=a.usage,f=c.byteLength,m=i.createBuffer();i.bindBuffer(l,m),i.bufferData(l,c,u),a.onUploadCallback();let h;if(c instanceof Float32Array)h=i.FLOAT;else if(typeof Float16Array<"u"&&c instanceof Float16Array)h=i.HALF_FLOAT;else if(c instanceof Uint16Array)a.isFloat16BufferAttribute?h=i.HALF_FLOAT:h=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)h=i.SHORT;else if(c instanceof Uint32Array)h=i.UNSIGNED_INT;else if(c instanceof Int32Array)h=i.INT;else if(c instanceof Int8Array)h=i.BYTE;else if(c instanceof Uint8Array)h=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)h=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:m,type:h,bytesPerElement:c.BYTES_PER_ELEMENT,version:a.version,size:f}}function n(a,l,c){let u=l.array,f=l.updateRanges;if(i.bindBuffer(c,a),f.length===0)i.bufferSubData(c,0,u);else{f.sort((h,d)=>h.start-d.start);let m=0;for(let h=1;h<f.length;h++){let d=f[m],v=f[h];v.start<=d.start+d.count+1?d.count=Math.max(d.count,v.start+v.count-d.start):(++m,f[m]=v)}f.length=m+1;for(let h=0,d=f.length;h<d;h++){let v=f[h];i.bufferSubData(c,v.start*u.BYTES_PER_ELEMENT,u,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(a){return a.isInterleavedBufferAttribute&&(a=a.data),t.get(a)}function s(a){a.isInterleavedBufferAttribute&&(a=a.data);let l=t.get(a);l&&(i.deleteBuffer(l.buffer),t.delete(a))}function o(a,l){if(a.isInterleavedBufferAttribute&&(a=a.data),a.isGLBufferAttribute){let u=t.get(a);(!u||u.version<a.version)&&t.set(a,{buffer:a.buffer,type:a.type,bytesPerElement:a.elementSize,version:a.version});return}let c=t.get(a);if(c===void 0)t.set(a,e(a,l));else if(c.version<a.version){if(c.size!==a.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,a,l),c.version=a.version}}return{get:r,remove:s,update:o}}var I2=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,P2=`#ifdef USE_ALPHAHASH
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
#endif`,D2=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,L2=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,U2=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,F2=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,N2=`#ifdef USE_AOMAP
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
#endif`,B2=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,O2=`#ifdef USE_BATCHING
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
#endif`,z2=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,k2=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,V2=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,G2=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,H2=`#ifdef USE_IRIDESCENCE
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
#endif`,W2=`#ifdef USE_BUMPMAP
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
#endif`,X2=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,q2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Y2=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Z2=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,J2=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,$2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,K2=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,j2=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Q2=`#define PI 3.141592653589793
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
} // validated`,tx=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,ex=`vec3 transformedNormal = objectNormal;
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
#endif`,nx=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,ix=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,rx=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,sx=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ox="gl_FragColor = linearToOutputTexel( gl_FragColor );",ax=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,lx=`#ifdef USE_ENVMAP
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
#endif`,cx=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,fx=`#ifdef USE_ENVMAP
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
#endif`,ux=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,hx=`#ifdef USE_ENVMAP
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
#endif`,dx=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,px=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,mx=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,gx=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,xx=`#ifdef USE_GRADIENTMAP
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
}`,vx=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,yx=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,_x=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,bx=`uniform bool receiveShadow;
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
#endif`,Mx=`#ifdef USE_ENVMAP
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
#endif`,Sx=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,wx=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,Tx=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Ax=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,Ex=`PhysicalMaterial material;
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
#endif`,Cx=`struct PhysicalMaterial {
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
}`,Rx=`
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
#endif`,Ix=`#if defined( RE_IndirectDiffuse )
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
#endif`,Px=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Dx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Lx=`#if defined( USE_LOGARITHMIC_DEPTH_BUFFER )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Ux=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Fx=`#ifdef USE_LOGARITHMIC_DEPTH_BUFFER
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Nx=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Bx=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ox=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,zx=`#if defined( USE_POINTS_UV )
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
#endif`,kx=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Vx=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Gx=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Hx=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Wx=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Xx=`#ifdef USE_MORPHTARGETS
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
#endif`,qx=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Yx=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Zx=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Jx=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,$x=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Kx=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,jx=`#ifdef USE_NORMALMAP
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
#endif`,Qx=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,tv=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,ev=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,nv=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,iv=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,rv=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,sv=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ov=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,av=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,lv=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,cv=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,fv=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,uv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,hv=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,dv=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,pv=`float getShadowMask() {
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
}`,mv=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,gv=`#ifdef USE_SKINNING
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
#endif`,xv=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,vv=`#ifdef USE_SKINNING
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
#endif`,yv=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,_v=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,bv=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Mv=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Sv=`#ifdef USE_TRANSMISSION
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
#endif`,wv=`#ifdef USE_TRANSMISSION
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
#endif`,Tv=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Av=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Ev=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Cv=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Rv=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Iv=`uniform sampler2D t2D;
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
}`,Pv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Dv=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Lv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Uv=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fv=`#include <common>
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
}`,Nv=`#if DEPTH_PACKING == 3200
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
}`,Bv=`#define DISTANCE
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
}`,Ov=`#define DISTANCE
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
}`,zv=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,kv=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Vv=`uniform float scale;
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
}`,Gv=`uniform vec3 diffuse;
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
}`,Hv=`#include <common>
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
}`,Wv=`uniform vec3 diffuse;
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
}`,Xv=`#define LAMBERT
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
}`,qv=`#define LAMBERT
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
}`,Yv=`#define MATCAP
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
}`,Zv=`#define MATCAP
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
}`,Jv=`#define NORMAL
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
}`,$v=`#define NORMAL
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
}`,Kv=`#define PHONG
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
}`,jv=`#define PHONG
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
}`,Qv=`#define STANDARD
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
}`,ty=`#define STANDARD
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
}`,ey=`#define TOON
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
}`,ny=`#define TOON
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
}`,iy=`uniform float size;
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
}`,ry=`uniform vec3 diffuse;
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
}`,sy=`#include <common>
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
}`,oy=`uniform vec3 color;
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
}`,ay=`uniform float rotation;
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
}`,ly=`uniform vec3 diffuse;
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
}`,we={alphahash_fragment:I2,alphahash_pars_fragment:P2,alphamap_fragment:D2,alphamap_pars_fragment:L2,alphatest_fragment:U2,alphatest_pars_fragment:F2,aomap_fragment:N2,aomap_pars_fragment:B2,batching_pars_vertex:O2,batching_vertex:z2,begin_vertex:k2,beginnormal_vertex:V2,bsdfs:G2,iridescence_fragment:H2,bumpmap_pars_fragment:W2,clipping_planes_fragment:X2,clipping_planes_pars_fragment:q2,clipping_planes_pars_vertex:Y2,clipping_planes_vertex:Z2,color_fragment:J2,color_pars_fragment:$2,color_pars_vertex:K2,color_vertex:j2,common:Q2,cube_uv_reflection_fragment:tx,defaultnormal_vertex:ex,displacementmap_pars_vertex:nx,displacementmap_vertex:ix,emissivemap_fragment:rx,emissivemap_pars_fragment:sx,colorspace_fragment:ox,colorspace_pars_fragment:ax,envmap_fragment:lx,envmap_common_pars_fragment:cx,envmap_pars_fragment:fx,envmap_pars_vertex:ux,envmap_physical_pars_fragment:Mx,envmap_vertex:hx,fog_vertex:dx,fog_pars_vertex:px,fog_fragment:mx,fog_pars_fragment:gx,gradientmap_pars_fragment:xx,lightmap_pars_fragment:vx,lights_lambert_fragment:yx,lights_lambert_pars_fragment:_x,lights_pars_begin:bx,lights_toon_fragment:Sx,lights_toon_pars_fragment:wx,lights_phong_fragment:Tx,lights_phong_pars_fragment:Ax,lights_physical_fragment:Ex,lights_physical_pars_fragment:Cx,lights_fragment_begin:Rx,lights_fragment_maps:Ix,lights_fragment_end:Px,logdepthbuf_fragment:Dx,logdepthbuf_pars_fragment:Lx,logdepthbuf_pars_vertex:Ux,logdepthbuf_vertex:Fx,map_fragment:Nx,map_pars_fragment:Bx,map_particle_fragment:Ox,map_particle_pars_fragment:zx,metalnessmap_fragment:kx,metalnessmap_pars_fragment:Vx,morphinstance_vertex:Gx,morphcolor_vertex:Hx,morphnormal_vertex:Wx,morphtarget_pars_vertex:Xx,morphtarget_vertex:qx,normal_fragment_begin:Yx,normal_fragment_maps:Zx,normal_pars_fragment:Jx,normal_pars_vertex:$x,normal_vertex:Kx,normalmap_pars_fragment:jx,clearcoat_normal_fragment_begin:Qx,clearcoat_normal_fragment_maps:tv,clearcoat_pars_fragment:ev,iridescence_pars_fragment:nv,opaque_fragment:iv,packing:rv,premultiplied_alpha_fragment:sv,project_vertex:ov,dithering_fragment:av,dithering_pars_fragment:lv,roughnessmap_fragment:cv,roughnessmap_pars_fragment:fv,shadowmap_pars_fragment:uv,shadowmap_pars_vertex:hv,shadowmap_vertex:dv,shadowmask_pars_fragment:pv,skinbase_vertex:mv,skinning_pars_vertex:gv,skinning_vertex:xv,skinnormal_vertex:vv,specularmap_fragment:yv,specularmap_pars_fragment:_v,tonemapping_fragment:bv,tonemapping_pars_fragment:Mv,transmission_fragment:Sv,transmission_pars_fragment:wv,uv_pars_fragment:Tv,uv_pars_vertex:Av,uv_vertex:Ev,worldpos_vertex:Cv,background_vert:Rv,background_frag:Iv,backgroundCube_vert:Pv,backgroundCube_frag:Dv,cube_vert:Lv,cube_frag:Uv,depth_vert:Fv,depth_frag:Nv,distanceRGBA_vert:Bv,distanceRGBA_frag:Ov,equirect_vert:zv,equirect_frag:kv,linedashed_vert:Vv,linedashed_frag:Gv,meshbasic_vert:Hv,meshbasic_frag:Wv,meshlambert_vert:Xv,meshlambert_frag:qv,meshmatcap_vert:Yv,meshmatcap_frag:Zv,meshnormal_vert:Jv,meshnormal_frag:$v,meshphong_vert:Kv,meshphong_frag:jv,meshphysical_vert:Qv,meshphysical_frag:ty,meshtoon_vert:ey,meshtoon_frag:ny,points_vert:iy,points_frag:ry,shadow_vert:sy,shadow_frag:oy,sprite_vert:ay,sprite_frag:ly},Jt={common:{diffuse:{value:new se(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new be}},envmap:{envMap:{value:null},envMapRotation:{value:new be},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new be}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new be}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new be},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new be},normalScale:{value:new Yt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new be},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new be}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new be}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new be}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new se(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new se(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0},uvTransform:{value:new be}},sprite:{diffuse:{value:new se(16777215)},opacity:{value:1},center:{value:new Yt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new be},alphaMap:{value:null},alphaMapTransform:{value:new be},alphaTest:{value:0}}},xr={basic:{uniforms:Kn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.fog]),vertexShader:we.meshbasic_vert,fragmentShader:we.meshbasic_frag},lambert:{uniforms:Kn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new se(0)}}]),vertexShader:we.meshlambert_vert,fragmentShader:we.meshlambert_frag},phong:{uniforms:Kn([Jt.common,Jt.specularmap,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,Jt.lights,{emissive:{value:new se(0)},specular:{value:new se(1118481)},shininess:{value:30}}]),vertexShader:we.meshphong_vert,fragmentShader:we.meshphong_frag},standard:{uniforms:Kn([Jt.common,Jt.envmap,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.roughnessmap,Jt.metalnessmap,Jt.fog,Jt.lights,{emissive:{value:new se(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag},toon:{uniforms:Kn([Jt.common,Jt.aomap,Jt.lightmap,Jt.emissivemap,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.gradientmap,Jt.fog,Jt.lights,{emissive:{value:new se(0)}}]),vertexShader:we.meshtoon_vert,fragmentShader:we.meshtoon_frag},matcap:{uniforms:Kn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,Jt.fog,{matcap:{value:null}}]),vertexShader:we.meshmatcap_vert,fragmentShader:we.meshmatcap_frag},points:{uniforms:Kn([Jt.points,Jt.fog]),vertexShader:we.points_vert,fragmentShader:we.points_frag},dashed:{uniforms:Kn([Jt.common,Jt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:we.linedashed_vert,fragmentShader:we.linedashed_frag},depth:{uniforms:Kn([Jt.common,Jt.displacementmap]),vertexShader:we.depth_vert,fragmentShader:we.depth_frag},normal:{uniforms:Kn([Jt.common,Jt.bumpmap,Jt.normalmap,Jt.displacementmap,{opacity:{value:1}}]),vertexShader:we.meshnormal_vert,fragmentShader:we.meshnormal_frag},sprite:{uniforms:Kn([Jt.sprite,Jt.fog]),vertexShader:we.sprite_vert,fragmentShader:we.sprite_frag},background:{uniforms:{uvTransform:{value:new be},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:we.background_vert,fragmentShader:we.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new be}},vertexShader:we.backgroundCube_vert,fragmentShader:we.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:we.cube_vert,fragmentShader:we.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:we.equirect_vert,fragmentShader:we.equirect_frag},distanceRGBA:{uniforms:Kn([Jt.common,Jt.displacementmap,{referencePosition:{value:new G},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:we.distanceRGBA_vert,fragmentShader:we.distanceRGBA_frag},shadow:{uniforms:Kn([Jt.lights,Jt.fog,{color:{value:new se(0)},opacity:{value:1}}]),vertexShader:we.shadow_vert,fragmentShader:we.shadow_frag}};xr.physical={uniforms:Kn([xr.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new be},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new be},clearcoatNormalScale:{value:new Yt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new be},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new be},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new be},sheen:{value:0},sheenColor:{value:new se(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new be},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new be},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new be},transmissionSamplerSize:{value:new Yt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new be},attenuationDistance:{value:0},attenuationColor:{value:new se(0)},specularColor:{value:new se(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new be},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new be},anisotropyVector:{value:new Yt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new be}}]),vertexShader:we.meshphysical_vert,fragmentShader:we.meshphysical_frag};var lu={r:0,b:0,g:0},$s=new Fn,cy=new Pe;function fy(i,t,e,n,r,s,o){let a=new se(0),l=s===!0?0:1,c,u,f=null,m=0,h=null;function d(w){let g=w.isScene===!0?w.background:null;return g&&g.isTexture&&(g=(w.backgroundBlurriness>0?e:t).get(g)),g}function v(w){let g=!1,y=d(w);y===null?p(a,l):y&&y.isColor&&(p(y,1),g=!0);let M=i.xr.getEnvironmentBlendMode();M==="additive"?n.buffers.color.setClear(0,0,0,1,o):M==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,o),(i.autoClear||g)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function x(w,g){let y=d(g);y&&(y.isCubeTexture||y.mapping===Sl)?(u===void 0&&(u=new ce(new _n(1,1,1),new Ee({name:"BackgroundCubeMaterial",uniforms:Js(xr.backgroundCube.uniforms),vertexShader:xr.backgroundCube.vertexShader,fragmentShader:xr.backgroundCube.fragmentShader,side:Hn,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(M,A,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),$s.copy(g.backgroundRotation),$s.x*=-1,$s.y*=-1,$s.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&($s.y*=-1,$s.z*=-1),u.material.uniforms.envMap.value=y,u.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=g.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(cy.makeRotationFromEuler($s)),u.material.toneMapped=Ne.getTransfer(y.colorSpace)!==je,(f!==y||m!==y.version||h!==i.toneMapping)&&(u.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),u.layers.enableAll(),w.unshift(u,u.geometry,u.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ce(new Qe(2,2),new Ee({name:"BackgroundMaterial",uniforms:Js(xr.background.uniforms),vertexShader:xr.background.vertexShader,fragmentShader:xr.background.fragmentShader,side:ji,depthTest:!1,depthWrite:!1,fog:!1,allowOverride:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=g.backgroundIntensity,c.material.toneMapped=Ne.getTransfer(y.colorSpace)!==je,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(f!==y||m!==y.version||h!==i.toneMapping)&&(c.material.needsUpdate=!0,f=y,m=y.version,h=i.toneMapping),c.layers.enableAll(),w.unshift(c,c.geometry,c.material,0,0,null))}function p(w,g){w.getRGB(lu,jh(i)),n.buffers.color.setClear(lu.r,lu.g,lu.b,g,o)}function b(){u!==void 0&&(u.geometry.dispose(),u.material.dispose(),u=void 0),c!==void 0&&(c.geometry.dispose(),c.material.dispose(),c=void 0)}return{getClearColor:function(){return a},setClearColor:function(w,g=1){a.set(w),l=g,p(a,l)},getClearAlpha:function(){return l},setClearAlpha:function(w){l=w,p(a,l)},render:v,addToRenderList:x,dispose:b}}function uy(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},r=m(null),s=r,o=!1;function a(S,E,R,C,I){let B=!1,U=f(C,R,E);s!==U&&(s=U,c(s.object)),B=h(S,C,R,I),B&&d(S,C,R,I),I!==null&&t.update(I,i.ELEMENT_ARRAY_BUFFER),(B||o)&&(o=!1,g(S,E,R,C),I!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(I).buffer))}function l(){return i.createVertexArray()}function c(S){return i.bindVertexArray(S)}function u(S){return i.deleteVertexArray(S)}function f(S,E,R){let C=R.wireframe===!0,I=n[S.id];I===void 0&&(I={},n[S.id]=I);let B=I[E.id];B===void 0&&(B={},I[E.id]=B);let U=B[C];return U===void 0&&(U=m(l()),B[C]=U),U}function m(S){let E=[],R=[],C=[];for(let I=0;I<e;I++)E[I]=0,R[I]=0,C[I]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:E,enabledAttributes:R,attributeDivisors:C,object:S,attributes:{},index:null}}function h(S,E,R,C){let I=s.attributes,B=E.attributes,U=0,k=R.getAttributes();for(let z in k)if(k[z].location>=0){let N=I[z],J=B[z];if(J===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(J=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(J=S.instanceColor)),N===void 0||N.attribute!==J||J&&N.data!==J.data)return!0;U++}return s.attributesNum!==U||s.index!==C}function d(S,E,R,C){let I={},B=E.attributes,U=0,k=R.getAttributes();for(let z in k)if(k[z].location>=0){let N=B[z];N===void 0&&(z==="instanceMatrix"&&S.instanceMatrix&&(N=S.instanceMatrix),z==="instanceColor"&&S.instanceColor&&(N=S.instanceColor));let J={};J.attribute=N,N&&N.data&&(J.data=N.data),I[z]=J,U++}s.attributes=I,s.attributesNum=U,s.index=C}function v(){let S=s.newAttributes;for(let E=0,R=S.length;E<R;E++)S[E]=0}function x(S){p(S,0)}function p(S,E){let R=s.newAttributes,C=s.enabledAttributes,I=s.attributeDivisors;R[S]=1,C[S]===0&&(i.enableVertexAttribArray(S),C[S]=1),I[S]!==E&&(i.vertexAttribDivisor(S,E),I[S]=E)}function b(){let S=s.newAttributes,E=s.enabledAttributes;for(let R=0,C=E.length;R<C;R++)E[R]!==S[R]&&(i.disableVertexAttribArray(R),E[R]=0)}function w(S,E,R,C,I,B,U){U===!0?i.vertexAttribIPointer(S,E,R,I,B):i.vertexAttribPointer(S,E,R,C,I,B)}function g(S,E,R,C){v();let I=C.attributes,B=R.getAttributes(),U=E.defaultAttributeValues;for(let k in B){let z=B[k];if(z.location>=0){let Z=I[k];if(Z===void 0&&(k==="instanceMatrix"&&S.instanceMatrix&&(Z=S.instanceMatrix),k==="instanceColor"&&S.instanceColor&&(Z=S.instanceColor)),Z!==void 0){let N=Z.normalized,J=Z.itemSize,q=t.get(Z);if(q===void 0)continue;let Y=q.buffer,pt=q.type,j=q.bytesPerElement,X=pt===i.INT||pt===i.UNSIGNED_INT||Z.gpuType===Af;if(Z.isInterleavedBufferAttribute){let V=Z.data,ot=V.stride,ft=Z.offset;if(V.isInstancedInterleavedBuffer){for(let ht=0;ht<z.locationSize;ht++)p(z.location+ht,V.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=V.meshPerAttribute*V.count)}else for(let ht=0;ht<z.locationSize;ht++)x(z.location+ht);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let ht=0;ht<z.locationSize;ht++)w(z.location+ht,J/z.locationSize,pt,N,ot*j,(ft+J/z.locationSize*ht)*j,X)}else{if(Z.isInstancedBufferAttribute){for(let V=0;V<z.locationSize;V++)p(z.location+V,Z.meshPerAttribute);S.isInstancedMesh!==!0&&C._maxInstanceCount===void 0&&(C._maxInstanceCount=Z.meshPerAttribute*Z.count)}else for(let V=0;V<z.locationSize;V++)x(z.location+V);i.bindBuffer(i.ARRAY_BUFFER,Y);for(let V=0;V<z.locationSize;V++)w(z.location+V,J/z.locationSize,pt,N,J*j,J/z.locationSize*V*j,X)}}else if(U!==void 0){let N=U[k];if(N!==void 0)switch(N.length){case 2:i.vertexAttrib2fv(z.location,N);break;case 3:i.vertexAttrib3fv(z.location,N);break;case 4:i.vertexAttrib4fv(z.location,N);break;default:i.vertexAttrib1fv(z.location,N)}}}}b()}function y(){T();for(let S in n){let E=n[S];for(let R in E){let C=E[R];for(let I in C)u(C[I].object),delete C[I];delete E[R]}delete n[S]}}function M(S){if(n[S.id]===void 0)return;let E=n[S.id];for(let R in E){let C=E[R];for(let I in C)u(C[I].object),delete C[I];delete E[R]}delete n[S.id]}function A(S){for(let E in n){let R=n[E];if(R[S.id]===void 0)continue;let C=R[S.id];for(let I in C)u(C[I].object),delete C[I];delete R[S.id]}}function T(){_(),o=!0,s!==r&&(s=r,c(s.object))}function _(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:a,reset:T,resetDefaultState:_,dispose:y,releaseStatesOfGeometry:M,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:x,disableUnusedAttributes:b}}function hy(i,t,e){let n;function r(c){n=c}function s(c,u){i.drawArrays(n,c,u),e.update(u,n,1)}function o(c,u,f){f!==0&&(i.drawArraysInstanced(n,c,u,f),e.update(u,n,f))}function a(c,u,f){if(f===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,u,0,f);let h=0;for(let d=0;d<f;d++)h+=u[d];e.update(h,n,1)}function l(c,u,f,m){if(f===0)return;let h=t.get("WEBGL_multi_draw");if(h===null)for(let d=0;d<c.length;d++)o(c[d],u[d],m[d]);else{h.multiDrawArraysInstancedWEBGL(n,c,0,u,0,m,0,f);let d=0;for(let v=0;v<f;v++)d+=u[v]*m[v];e.update(d,n,1)}}this.setMode=r,this.render=s,this.renderInstances=o,this.renderMultiDraw=a,this.renderMultiDrawInstances=l}function dy(i,t,e,n){let r;function s(){if(r!==void 0)return r;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");r=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function o(A){return!(A!==ri&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function a(A){let T=A===na&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==Qi&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==tr&&!T)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);let f=e.logarithmicDepthBuffer===!0,m=e.reversedDepthBuffer===!0&&t.has("EXT_clip_control"),h=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),d=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),x=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),b=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),w=i.getParameter(i.MAX_VARYING_VECTORS),g=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),y=d>0,M=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:o,textureTypeReadable:a,precision:c,logarithmicDepthBuffer:f,reversedDepthBuffer:m,maxTextures:h,maxVertexTextures:d,maxTextureSize:v,maxCubemapSize:x,maxAttributes:p,maxVertexUniforms:b,maxVaryings:w,maxFragmentUniforms:g,vertexTextures:y,maxSamples:M}}function py(i){let t=this,e=null,n=0,r=!1,s=!1,o=new cr,a=new be,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(f,m){let h=f.length!==0||m||n!==0||r;return r=m,n=f.length,h},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(f,m){e=u(f,m,0)},this.setState=function(f,m,h){let d=f.clippingPlanes,v=f.clipIntersection,x=f.clipShadows,p=i.get(f);if(!r||d===null||d.length===0||s&&!x)s?u(null):c();else{let b=s?0:n,w=b*4,g=p.clippingState||null;l.value=g,g=u(d,m,w,h);for(let y=0;y!==w;++y)g[y]=e[y];p.clippingState=g,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=b}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function u(f,m,h,d){let v=f!==null?f.length:0,x=null;if(v!==0){if(x=l.value,d!==!0||x===null){let p=h+v*4,b=m.matrixWorldInverse;a.getNormalMatrix(b),(x===null||x.length<p)&&(x=new Float32Array(p));for(let w=0,g=h;w!==v;++w,g+=4)o.copy(f[w]).applyMatrix4(b,a),o.normal.toArray(x,g),x[g+3]=o.constant}l.value=x,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,x}}function my(i){let t=new WeakMap;function e(o,a){return a===ta?o.mapping=Ys:a===wf&&(o.mapping=Zs),o}function n(o){if(o&&o.isTexture){let a=o.mapping;if(a===ta||a===wf)if(t.has(o)){let l=t.get(o).texture;return e(l,o.mapping)}else{let l=o.image;if(l&&l.height>0){let c=new Xc(l.height);return c.fromEquirectangularTexture(i,o),t.set(o,c),o.addEventListener("dispose",r),e(c.texture,o.mapping)}else return null}}return o}function r(o){let a=o.target;a.removeEventListener("dispose",r);let l=t.get(a);l!==void 0&&(t.delete(a),l.dispose())}function s(){t=new WeakMap}return{get:n,dispose:s}}var oa=4,q0=[.125,.215,.35,.446,.526,.582],Qs=20,id=new qs,Y0=new se,rd=null,sd=0,od=0,ad=!1,js=(1+Math.sqrt(5))/2,sa=1/js,Z0=[new G(-js,sa,0),new G(js,sa,0),new G(-sa,0,js),new G(sa,0,js),new G(0,js,-sa),new G(0,js,sa),new G(-1,1,-1),new G(1,1,-1),new G(-1,1,1),new G(1,1,1)],gy=new G,uu=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,r=100,s={}){let{size:o=256,position:a=gy}=s;rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(o);let l=this._allocateTargets();return l.depthBuffer=!0,this._sceneToCubeUV(t,n,r,l,a),e>0&&this._blur(l,0,0,e),this._applyPMREM(l),this._cleanup(l),l}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=K0(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=$0(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(rd,sd,od),this._renderer.xr.enabled=ad,t.scissorTest=!1,cu(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Ys||t.mapping===Zs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),rd=this._renderer.getRenderTarget(),sd=this._renderer.getActiveCubeFace(),od=this._renderer.getActiveMipmapLevel(),ad=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:na,format:ri,colorSpace:zs,depthBuffer:!1},r=J0(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=J0(t,e,n);let{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=xy(s)),this._blurMaterial=vy(s,t,e)}return r}_compileMaterial(t){let e=new ce(this._lodPlanes[0],t);this._renderer.compile(e,id)}_sceneToCubeUV(t,e,n,r,s){let l=new Gn(90,1,e,n),c=[1,-1,1,1,1,1],u=[1,1,1,-1,-1,-1],f=this._renderer,m=f.autoClear,h=f.toneMapping;f.getClearColor(Y0),f.toneMapping=Br,f.autoClear=!1,f.state.buffers.depth.getReversed()&&(f.setRenderTarget(r),f.clearDepth(),f.setRenderTarget(null));let v=new ke({name:"PMREM.Background",side:Hn,depthWrite:!1,depthTest:!1}),x=new ce(new _n,v),p=!1,b=t.background;b?b.isColor&&(v.color.copy(b),t.background=null,p=!0):(v.color.copy(Y0),p=!0);for(let w=0;w<6;w++){let g=w%3;g===0?(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x+u[w],s.y,s.z)):g===1?(l.up.set(0,0,c[w]),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y+u[w],s.z)):(l.up.set(0,c[w],0),l.position.set(s.x,s.y,s.z),l.lookAt(s.x,s.y,s.z+u[w]));let y=this._cubeSize;cu(r,g*y,w>2?y:0,y,y),f.setRenderTarget(r),p&&f.render(x,l),f.render(t,l)}x.geometry.dispose(),x.material.dispose(),f.toneMapping=h,f.autoClear=m,t.background=b}_textureToCubeUV(t,e){let n=this._renderer,r=t.mapping===Ys||t.mapping===Zs;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=K0()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=$0());let s=r?this._cubemapMaterial:this._equirectMaterial,o=new ce(this._lodPlanes[0],s),a=s.uniforms;a.envMap.value=t;let l=this._cubeSize;cu(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(o,id)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let r=this._lodPlanes.length;for(let s=1;s<r;s++){let o=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),a=Z0[(r-s-1)%Z0.length];this._blur(t,s-1,s,o,a)}e.autoClear=n}_blur(t,e,n,r,s){let o=this._pingPongRenderTarget;this._halfBlur(t,o,e,n,r,"latitudinal",s),this._halfBlur(o,t,n,n,r,"longitudinal",s)}_halfBlur(t,e,n,r,s,o,a){let l=this._renderer,c=this._blurMaterial;o!=="latitudinal"&&o!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let u=3,f=new ce(this._lodPlanes[r],c),m=c.uniforms,h=this._sizeLods[n]-1,d=isFinite(s)?Math.PI/(2*h):2*Math.PI/(2*Qs-1),v=s/d,x=isFinite(s)?1+Math.floor(u*v):Qs;x>Qs&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${x} samples when the maximum is set to ${Qs}`);let p=[],b=0;for(let A=0;A<Qs;++A){let T=A/v,_=Math.exp(-T*T/2);p.push(_),A===0?b+=_:A<x&&(b+=2*_)}for(let A=0;A<p.length;A++)p[A]=p[A]/b;m.envMap.value=t.texture,m.samples.value=x,m.weights.value=p,m.latitudinal.value=o==="latitudinal",a&&(m.poleAxis.value=a);let{_lodMax:w}=this;m.dTheta.value=d,m.mipInt.value=w-n;let g=this._sizeLods[r],y=3*g*(r>w-oa?r-w+oa:0),M=4*(this._cubeSize-g);cu(e,y,M,3*g,2*g),l.setRenderTarget(e),l.render(f,id)}};function xy(i){let t=[],e=[],n=[],r=i,s=i-oa+1+q0.length;for(let o=0;o<s;o++){let a=Math.pow(2,r);e.push(a);let l=1/a;o>i-oa?l=q0[o-i+oa-1]:o===0&&(l=0),n.push(l);let c=1/(a-2),u=-c,f=1+c,m=[u,u,f,u,f,f,u,u,f,f,u,f],h=6,d=6,v=3,x=2,p=1,b=new Float32Array(v*d*h),w=new Float32Array(x*d*h),g=new Float32Array(p*d*h);for(let M=0;M<h;M++){let A=M%3*2/3-1,T=M>2?0:-1,_=[A,T,0,A+2/3,T,0,A+2/3,T+1,0,A,T,0,A+2/3,T+1,0,A,T+1,0];b.set(_,v*d*M),w.set(m,x*d*M);let S=[M,M,M,M,M,M];g.set(S,p*d*M)}let y=new ye;y.setAttribute("position",new _e(b,v)),y.setAttribute("uv",new _e(w,x)),y.setAttribute("faceIndex",new _e(g,p)),t.push(y),r>oa&&r--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function J0(i,t,e){let n=new Ui(i,t,e);return n.texture.mapping=Sl,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function cu(i,t,e,n,r){i.viewport.set(t,e,n,r),i.scissor.set(t,e,n,r)}function vy(i,t,e){let n=new Float32Array(Qs),r=new G(0,1,0);return new Ee({name:"SphericalGaussianBlur",defines:{n:Qs,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:xd(),fragmentShader:`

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
		`,blending:Nr,depthTest:!1,depthWrite:!1})}function $0(){return new Ee({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:xd(),fragmentShader:`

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
		`,blending:Nr,depthTest:!1,depthWrite:!1})}function K0(){return new Ee({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:xd(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Nr,depthTest:!1,depthWrite:!1})}function xd(){return`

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
	`}function yy(i){let t=new WeakMap,e=null;function n(a){if(a&&a.isTexture){let l=a.mapping,c=l===ta||l===wf,u=l===Ys||l===Zs;if(c||u){let f=t.get(a),m=f!==void 0?f.texture.pmremVersion:0;if(a.isRenderTargetTexture&&a.pmremVersion!==m)return e===null&&(e=new uu(i)),f=c?e.fromEquirectangular(a,f):e.fromCubemap(a,f),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),f.texture;if(f!==void 0)return f.texture;{let h=a.image;return c&&h&&h.height>0||u&&h&&r(h)?(e===null&&(e=new uu(i)),f=c?e.fromEquirectangular(a):e.fromCubemap(a),f.texture.pmremVersion=a.pmremVersion,t.set(a,f),a.addEventListener("dispose",s),f.texture):null}}}return a}function r(a){let l=0,c=6;for(let u=0;u<c;u++)a[u]!==void 0&&l++;return l===c}function s(a){let l=a.target;l.removeEventListener("dispose",s);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function o(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:o}}function _y(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let r;switch(n){case"WEBGL_depth_texture":r=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=i.getExtension(n)}return t[n]=r,r}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let r=e(n);return r===null&&Go("THREE.WebGLRenderer: "+n+" extension not supported."),r}}}function by(i,t,e,n){let r={},s=new WeakMap;function o(f){let m=f.target;m.index!==null&&t.remove(m.index);for(let d in m.attributes)t.remove(m.attributes[d]);m.removeEventListener("dispose",o),delete r[m.id];let h=s.get(m);h&&(t.remove(h),s.delete(m)),n.releaseStatesOfGeometry(m),m.isInstancedBufferGeometry===!0&&delete m._maxInstanceCount,e.memory.geometries--}function a(f,m){return r[m.id]===!0||(m.addEventListener("dispose",o),r[m.id]=!0,e.memory.geometries++),m}function l(f){let m=f.attributes;for(let h in m)t.update(m[h],i.ARRAY_BUFFER)}function c(f){let m=[],h=f.index,d=f.attributes.position,v=0;if(h!==null){let b=h.array;v=h.version;for(let w=0,g=b.length;w<g;w+=3){let y=b[w+0],M=b[w+1],A=b[w+2];m.push(y,M,M,A,A,y)}}else if(d!==void 0){let b=d.array;v=d.version;for(let w=0,g=b.length/3-1;w<g;w+=3){let y=w+0,M=w+1,A=w+2;m.push(y,M,M,A,A,y)}}else return;let x=new(Kh(m)?cl:ll)(m,1);x.version=v;let p=s.get(f);p&&t.remove(p),s.set(f,x)}function u(f){let m=s.get(f);if(m){let h=f.index;h!==null&&m.version<h.version&&c(f)}else c(f);return s.get(f)}return{get:a,update:l,getWireframeAttribute:u}}function My(i,t,e){let n;function r(m){n=m}let s,o;function a(m){s=m.type,o=m.bytesPerElement}function l(m,h){i.drawElements(n,h,s,m*o),e.update(h,n,1)}function c(m,h,d){d!==0&&(i.drawElementsInstanced(n,h,s,m*o,d),e.update(h,n,d))}function u(m,h,d){if(d===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,h,0,s,m,0,d);let x=0;for(let p=0;p<d;p++)x+=h[p];e.update(x,n,1)}function f(m,h,d,v){if(d===0)return;let x=t.get("WEBGL_multi_draw");if(x===null)for(let p=0;p<m.length;p++)c(m[p]/o,h[p],v[p]);else{x.multiDrawElementsInstancedWEBGL(n,h,0,s,m,0,v,0,d);let p=0;for(let b=0;b<d;b++)p+=h[b]*v[b];e.update(p,n,1)}}this.setMode=r,this.setIndex=a,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=f}function Sy(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(s,o,a){switch(e.calls++,o){case i.TRIANGLES:e.triangles+=a*(s/3);break;case i.LINES:e.lines+=a*(s/2);break;case i.LINE_STRIP:e.lines+=a*(s-1);break;case i.LINE_LOOP:e.lines+=a*s;break;case i.POINTS:e.points+=a*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",o);break}}function r(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:r,update:n}}function wy(i,t,e){let n=new WeakMap,r=new Ke;function s(o,a,l){let c=o.morphTargetInfluences,u=a.morphAttributes.position||a.morphAttributes.normal||a.morphAttributes.color,f=u!==void 0?u.length:0,m=n.get(a);if(m===void 0||m.count!==f){let _=function(){A.dispose(),n.delete(a),a.removeEventListener("dispose",_)};m!==void 0&&m.texture.dispose();let h=a.morphAttributes.position!==void 0,d=a.morphAttributes.normal!==void 0,v=a.morphAttributes.color!==void 0,x=a.morphAttributes.position||[],p=a.morphAttributes.normal||[],b=a.morphAttributes.color||[],w=0;h===!0&&(w=1),d===!0&&(w=2),v===!0&&(w=3);let g=a.attributes.position.count*w,y=1;g>t.maxTextureSize&&(y=Math.ceil(g/t.maxTextureSize),g=t.maxTextureSize);let M=new Float32Array(g*y*4*f),A=new ol(M,g,y,f);A.type=tr,A.needsUpdate=!0;let T=w*4;for(let S=0;S<f;S++){let E=x[S],R=p[S],C=b[S],I=g*y*4*S;for(let B=0;B<E.count;B++){let U=B*T;h===!0&&(r.fromBufferAttribute(E,B),M[I+U+0]=r.x,M[I+U+1]=r.y,M[I+U+2]=r.z,M[I+U+3]=0),d===!0&&(r.fromBufferAttribute(R,B),M[I+U+4]=r.x,M[I+U+5]=r.y,M[I+U+6]=r.z,M[I+U+7]=0),v===!0&&(r.fromBufferAttribute(C,B),M[I+U+8]=r.x,M[I+U+9]=r.y,M[I+U+10]=r.z,M[I+U+11]=C.itemSize===4?r.w:1)}}m={count:f,texture:A,size:new Yt(g,y)},n.set(a,m),a.addEventListener("dispose",_)}if(o.isInstancedMesh===!0&&o.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",o.morphTexture,e);else{let h=0;for(let v=0;v<c.length;v++)h+=c[v];let d=a.morphTargetsRelative?1:1-h;l.getUniforms().setValue(i,"morphTargetBaseInfluence",d),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",m.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",m.size)}return{update:s}}function Ty(i,t,e,n){let r=new WeakMap;function s(l){let c=n.render.frame,u=l.geometry,f=t.get(l,u);if(r.get(f)!==c&&(t.update(f),r.set(f,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",a)===!1&&l.addEventListener("dispose",a),r.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){let m=l.skeleton;r.get(m)!==c&&(m.update(),r.set(m,c))}return f}function o(){r=new WeakMap}function a(l){let c=l.target;c.removeEventListener("dispose",a),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:s,dispose:o}}var g1=new $n,j0=new ks(1,1),x1=new ol,v1=new Hc,y1=new ul,Q0=[],t1=[],e1=new Float32Array(16),n1=new Float32Array(9),i1=new Float32Array(4);function la(i,t,e){let n=i[0];if(n<=0||n>0)return i;let r=t*e,s=Q0[r];if(s===void 0&&(s=new Float32Array(r),Q0[r]=s),t!==0){n.toArray(s,0);for(let o=1,a=0;o!==t;++o)a+=e,i[o].toArray(s,a)}return s}function In(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Pn(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function hu(i,t){let e=t1[t];e===void 0&&(e=new Int32Array(t),t1[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function Ay(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Ey(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2fv(this.addr,t),Pn(e,t)}}function Cy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(In(e,t))return;i.uniform3fv(this.addr,t),Pn(e,t)}}function Ry(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4fv(this.addr,t),Pn(e,t)}}function Iy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,n))return;i1.set(n),i.uniformMatrix2fv(this.addr,!1,i1),Pn(e,n)}}function Py(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,n))return;n1.set(n),i.uniformMatrix3fv(this.addr,!1,n1),Pn(e,n)}}function Dy(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(In(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Pn(e,t)}else{if(In(e,n))return;e1.set(n),i.uniformMatrix4fv(this.addr,!1,e1),Pn(e,n)}}function Ly(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Uy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2iv(this.addr,t),Pn(e,t)}}function Fy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3iv(this.addr,t),Pn(e,t)}}function Ny(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4iv(this.addr,t),Pn(e,t)}}function By(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Oy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(In(e,t))return;i.uniform2uiv(this.addr,t),Pn(e,t)}}function zy(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(In(e,t))return;i.uniform3uiv(this.addr,t),Pn(e,t)}}function ky(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(In(e,t))return;i.uniform4uiv(this.addr,t),Pn(e,t)}}function Vy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r);let s;this.type===i.SAMPLER_2D_SHADOW?(j0.compareFunction=Zh,s=j0):s=g1,e.setTexture2D(t||s,r)}function Gy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture3D(t||v1,r)}function Hy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTextureCube(t||y1,r)}function Wy(i,t,e){let n=this.cache,r=e.allocateTextureUnit();n[0]!==r&&(i.uniform1i(this.addr,r),n[0]=r),e.setTexture2DArray(t||x1,r)}function Xy(i){switch(i){case 5126:return Ay;case 35664:return Ey;case 35665:return Cy;case 35666:return Ry;case 35674:return Iy;case 35675:return Py;case 35676:return Dy;case 5124:case 35670:return Ly;case 35667:case 35671:return Uy;case 35668:case 35672:return Fy;case 35669:case 35673:return Ny;case 5125:return By;case 36294:return Oy;case 36295:return zy;case 36296:return ky;case 35678:case 36198:case 36298:case 36306:case 35682:return Vy;case 35679:case 36299:case 36307:return Gy;case 35680:case 36300:case 36308:case 36293:return Hy;case 36289:case 36303:case 36311:case 36292:return Wy}}function qy(i,t){i.uniform1fv(this.addr,t)}function Yy(i,t){let e=la(t,this.size,2);i.uniform2fv(this.addr,e)}function Zy(i,t){let e=la(t,this.size,3);i.uniform3fv(this.addr,e)}function Jy(i,t){let e=la(t,this.size,4);i.uniform4fv(this.addr,e)}function $y(i,t){let e=la(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Ky(i,t){let e=la(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function jy(i,t){let e=la(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Qy(i,t){i.uniform1iv(this.addr,t)}function t3(i,t){i.uniform2iv(this.addr,t)}function e3(i,t){i.uniform3iv(this.addr,t)}function n3(i,t){i.uniform4iv(this.addr,t)}function i3(i,t){i.uniform1uiv(this.addr,t)}function r3(i,t){i.uniform2uiv(this.addr,t)}function s3(i,t){i.uniform3uiv(this.addr,t)}function o3(i,t){i.uniform4uiv(this.addr,t)}function a3(i,t,e){let n=this.cache,r=t.length,s=hu(e,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));for(let o=0;o!==r;++o)e.setTexture2D(t[o]||g1,s[o])}function l3(i,t,e){let n=this.cache,r=t.length,s=hu(e,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));for(let o=0;o!==r;++o)e.setTexture3D(t[o]||v1,s[o])}function c3(i,t,e){let n=this.cache,r=t.length,s=hu(e,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));for(let o=0;o!==r;++o)e.setTextureCube(t[o]||y1,s[o])}function f3(i,t,e){let n=this.cache,r=t.length,s=hu(e,r);In(n,s)||(i.uniform1iv(this.addr,s),Pn(n,s));for(let o=0;o!==r;++o)e.setTexture2DArray(t[o]||x1,s[o])}function u3(i){switch(i){case 5126:return qy;case 35664:return Yy;case 35665:return Zy;case 35666:return Jy;case 35674:return $y;case 35675:return Ky;case 35676:return jy;case 5124:case 35670:return Qy;case 35667:case 35671:return t3;case 35668:case 35672:return e3;case 35669:case 35673:return n3;case 5125:return i3;case 36294:return r3;case 36295:return s3;case 36296:return o3;case 35678:case 36198:case 36298:case 36306:case 35682:return a3;case 35679:case 36299:case 36307:return l3;case 35680:case 36300:case 36308:case 36293:return c3;case 36289:case 36303:case 36311:case 36292:return f3}}var cd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Xy(e.type)}},fd=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=u3(e.type)}},ud=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let r=this.seq;for(let s=0,o=r.length;s!==o;++s){let a=r[s];a.setValue(t,e[a.id],n)}}},ld=/(\w+)(\])?(\[|\.)?/g;function r1(i,t){i.seq.push(t),i.map[t.id]=t}function h3(i,t,e){let n=i.name,r=n.length;for(ld.lastIndex=0;;){let s=ld.exec(n),o=ld.lastIndex,a=s[1],l=s[2]==="]",c=s[3];if(l&&(a=a|0),c===void 0||c==="["&&o+2===r){r1(e,c===void 0?new cd(a,i,t):new fd(a,i,t));break}else{let f=e.map[a];f===void 0&&(f=new ud(a),r1(e,f)),e=f}}}var aa=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let r=0;r<n;++r){let s=t.getActiveUniform(e,r),o=t.getUniformLocation(e,s.name);h3(s,o,this)}}setValue(t,e,n,r){let s=this.map[e];s!==void 0&&s.setValue(t,n,r)}setOptional(t,e,n){let r=e[n];r!==void 0&&this.setValue(t,n,r)}static upload(t,e,n,r){for(let s=0,o=e.length;s!==o;++s){let a=e[s],l=n[a.id];l.needsUpdate!==!1&&a.setValue(t,l.value,r)}}static seqWithValue(t,e){let n=[];for(let r=0,s=t.length;r!==s;++r){let o=t[r];o.id in e&&n.push(o)}return n}};function s1(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var d3=37297,p3=0;function m3(i,t){let e=i.split(`
`),n=[],r=Math.max(t-6,0),s=Math.min(t+6,e.length);for(let o=r;o<s;o++){let a=o+1;n.push(`${a===t?">":" "} ${a}: ${e[o]}`)}return n.join(`
`)}var o1=new be;function g3(i){Ne._getMatrix(o1,Ne.workingColorSpace,i);let t=`mat3( ${o1.elements.map(e=>e.toFixed(4))} )`;switch(Ne.getTransfer(i)){case rl:return[t,"LinearTransferOETF"];case je:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function a1(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=(i.getShaderInfoLog(t)||"").trim();if(n&&s==="")return"";let o=/ERROR: 0:(\d+)/.exec(s);if(o){let a=parseInt(o[1]);return e.toUpperCase()+`

`+s+`

`+m3(i.getShaderSource(t),a)}else return s}function x3(i,t){let e=g3(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function v3(i,t){let e;switch(t){case M0:e="Linear";break;case S0:e="Reinhard";break;case w0:e="Cineon";break;case T0:e="ACESFilmic";break;case E0:e="AgX";break;case C0:e="Neutral";break;case A0:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var fu=new G;function y3(){Ne.getLuminanceCoefficients(fu);let i=fu.x.toFixed(4),t=fu.y.toFixed(4),e=fu.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function _3(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rl).join(`
`)}function b3(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function M3(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let r=0;r<n;r++){let s=i.getActiveAttrib(t,r),o=s.name,a=1;s.type===i.FLOAT_MAT2&&(a=2),s.type===i.FLOAT_MAT3&&(a=3),s.type===i.FLOAT_MAT4&&(a=4),e[o]={type:s.type,location:i.getAttribLocation(t,o),locationSize:a}}return e}function Rl(i){return i!==""}function l1(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function c1(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var S3=/^[ \t]*#include +<([\w\d./]+)>/gm;function hd(i){return i.replace(S3,T3)}var w3=new Map;function T3(i,t){let e=we[t];if(e===void 0){let n=w3.get(t);if(n!==void 0)e=we[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return hd(e)}var A3=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function f1(i){return i.replace(A3,E3)}function E3(i,t,e,n){let r="";for(let s=parseInt(t);s<parseInt(e);s++)r+=n.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function u1(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function C3(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Ml?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===e0?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===pr&&(t="SHADOWMAP_TYPE_VSM"),t}function R3(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Ys:case Zs:t="ENVMAP_TYPE_CUBE";break;case Sl:t="ENVMAP_TYPE_CUBE_UV";break}return t}function I3(i){let t="ENVMAP_MODE_REFLECTION";return i.envMap&&i.envMapMode===Zs&&(t="ENVMAP_MODE_REFRACTION"),t}function P3(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sf:t="ENVMAP_BLENDING_MULTIPLY";break;case _0:t="ENVMAP_BLENDING_MIX";break;case b0:t="ENVMAP_BLENDING_ADD";break}return t}function D3(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),112)),texelHeight:n,maxMip:e}}function L3(i,t,e,n){let r=i.getContext(),s=e.defines,o=e.vertexShader,a=e.fragmentShader,l=C3(e),c=R3(e),u=I3(e),f=P3(e),m=D3(e),h=_3(e),d=b3(s),v=r.createProgram(),x,p,b=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(x=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rl).join(`
`),x.length>0&&(x+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d].filter(Rl).join(`
`),p.length>0&&(p+=`
`)):(x=[u1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+u:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rl).join(`
`),p=[u1(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,d,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",e.envMap?"#define "+f:"",m?"#define CUBEUV_TEXEL_WIDTH "+m.texelWidth:"",m?"#define CUBEUV_TEXEL_HEIGHT "+m.texelHeight:"",m?"#define CUBEUV_MAX_MIP "+m.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGARITHMIC_DEPTH_BUFFER":"",e.reversedDepthBuffer?"#define USE_REVERSED_DEPTH_BUFFER":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Br?"#define TONE_MAPPING":"",e.toneMapping!==Br?we.tonemapping_pars_fragment:"",e.toneMapping!==Br?v3("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",we.colorspace_pars_fragment,x3("linearToOutputTexel",e.outputColorSpace),y3(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rl).join(`
`)),o=hd(o),o=l1(o,e),o=c1(o,e),a=hd(a),a=l1(a,e),a=c1(a,e),o=f1(o),a=f1(a),e.isRawShaderMaterial!==!0&&(b=`#version 300 es
`,x=[h,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+x,p=["#define varying in",e.glslVersion===Jh?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Jh?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let w=b+x+o,g=b+p+a,y=s1(r,r.VERTEX_SHADER,w),M=s1(r,r.FRAGMENT_SHADER,g);r.attachShader(v,y),r.attachShader(v,M),e.index0AttributeName!==void 0?r.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&r.bindAttribLocation(v,0,"position"),r.linkProgram(v);function A(E){if(i.debug.checkShaderErrors){let R=r.getProgramInfoLog(v)||"",C=r.getShaderInfoLog(y)||"",I=r.getShaderInfoLog(M)||"",B=R.trim(),U=C.trim(),k=I.trim(),z=!0,Z=!0;if(r.getProgramParameter(v,r.LINK_STATUS)===!1)if(z=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(r,v,y,M);else{let N=a1(r,y,"vertex"),J=a1(r,M,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(v,r.VALIDATE_STATUS)+`

Material Name: `+E.name+`
Material Type: `+E.type+`

Program Info Log: `+B+`
`+N+`
`+J)}else B!==""?console.warn("THREE.WebGLProgram: Program Info Log:",B):(U===""||k==="")&&(Z=!1);Z&&(E.diagnostics={runnable:z,programLog:B,vertexShader:{log:U,prefix:x},fragmentShader:{log:k,prefix:p}})}r.deleteShader(y),r.deleteShader(M),T=new aa(r,v),_=M3(r,v)}let T;this.getUniforms=function(){return T===void 0&&A(this),T};let _;this.getAttributes=function(){return _===void 0&&A(this),_};let S=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return S===!1&&(S=r.getProgramParameter(v,d3)),S},this.destroy=function(){n.releaseStatesOfProgram(this),r.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=p3++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=y,this.fragmentShader=M,this}var U3=0,dd=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,r=this._getShaderStage(e),s=this._getShaderStage(n),o=this._getShaderCacheForMaterial(t);return o.has(r)===!1&&(o.add(r),r.usedTimes++),o.has(s)===!1&&(o.add(s),s.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new pd(t),e.set(t,n)),n}},pd=class{constructor(t){this.id=U3++,this.code=t,this.usedTimes=0}};function F3(i,t,e,n,r,s,o){let a=new al,l=new dd,c=new Set,u=[],f=r.logarithmicDepthBuffer,m=r.vertexTextures,h=r.precision,d={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(_){return c.add(_),_===0?"uv":`uv${_}`}function x(_,S,E,R,C){let I=R.fog,B=C.geometry,U=_.isMeshStandardMaterial?R.environment:null,k=(_.isMeshStandardMaterial?e:t).get(_.envMap||U),z=k&&k.mapping===Sl?k.image.height:null,Z=d[_.type];_.precision!==null&&(h=r.getMaxPrecision(_.precision),h!==_.precision&&console.warn("THREE.WebGLProgram.getParameters:",_.precision,"not supported, using",h,"instead."));let N=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,J=N!==void 0?N.length:0,q=0;B.morphAttributes.position!==void 0&&(q=1),B.morphAttributes.normal!==void 0&&(q=2),B.morphAttributes.color!==void 0&&(q=3);let Y,pt,j,X;if(Z){let L=xr[Z];Y=L.vertexShader,pt=L.fragmentShader}else Y=_.vertexShader,pt=_.fragmentShader,l.update(_),j=l.getVertexShaderID(_),X=l.getFragmentShaderID(_);let V=i.getRenderTarget(),ot=i.state.buffers.depth.getReversed(),ft=C.isInstancedMesh===!0,ht=C.isBatchedMesh===!0,Lt=!!_.map,Mt=!!_.matcap,D=!!k,ct=!!_.aoMap,mt=!!_.lightMap,Pt=!!_.bumpMap,it=!!_.normalMap,St=!!_.displacementMap,Et=!!_.emissiveMap,Tt=!!_.metalnessMap,ie=!!_.roughnessMap,le=_.anisotropy>0,O=_.clearcoat>0,P=_.dispersion>0,nt=_.iridescence>0,W=_.sheen>0,rt=_.transmission>0,K=le&&!!_.anisotropyMap,At=O&&!!_.clearcoatMap,bt=O&&!!_.clearcoatNormalMap,Rt=O&&!!_.clearcoatRoughnessMap,$=nt&&!!_.iridescenceMap,et=nt&&!!_.iridescenceThicknessMap,xt=W&&!!_.sheenColorMap,Xt=W&&!!_.sheenRoughnessMap,Ht=!!_.specularMap,Nt=!!_.specularColorMap,jt=!!_.specularIntensityMap,Q=rt&&!!_.transmissionMap,kt=rt&&!!_.thicknessMap,Gt=!!_.gradientMap,Kt=!!_.alphaMap,zt=_.alphaTest>0,Ut=!!_.alphaHash,re=!!_.extensions,xe=Br;_.toneMapped&&(V===null||V.isXRRenderTarget===!0)&&(xe=i.toneMapping);let We={shaderID:Z,shaderType:_.type,shaderName:_.name,vertexShader:Y,fragmentShader:pt,defines:_.defines,customVertexShaderID:j,customFragmentShaderID:X,isRawShaderMaterial:_.isRawShaderMaterial===!0,glslVersion:_.glslVersion,precision:h,batching:ht,batchingColor:ht&&C._colorsTexture!==null,instancing:ft,instancingColor:ft&&C.instanceColor!==null,instancingMorph:ft&&C.morphTexture!==null,supportsVertexTextures:m,outputColorSpace:V===null?i.outputColorSpace:V.isXRRenderTarget===!0?V.texture.colorSpace:zs,alphaToCoverage:!!_.alphaToCoverage,map:Lt,matcap:Mt,envMap:D,envMapMode:D&&k.mapping,envMapCubeUVHeight:z,aoMap:ct,lightMap:mt,bumpMap:Pt,normalMap:it,displacementMap:m&&St,emissiveMap:Et,normalMapObjectSpace:it&&_.normalMapType===D0,normalMapTangentSpace:it&&_.normalMapType===ou,metalnessMap:Tt,roughnessMap:ie,anisotropy:le,anisotropyMap:K,clearcoat:O,clearcoatMap:At,clearcoatNormalMap:bt,clearcoatRoughnessMap:Rt,dispersion:P,iridescence:nt,iridescenceMap:$,iridescenceThicknessMap:et,sheen:W,sheenColorMap:xt,sheenRoughnessMap:Xt,specularMap:Ht,specularColorMap:Nt,specularIntensityMap:jt,transmission:rt,transmissionMap:Q,thicknessMap:kt,gradientMap:Gt,opaque:_.transparent===!1&&_.blending===Bs&&_.alphaToCoverage===!1,alphaMap:Kt,alphaTest:zt,alphaHash:Ut,combine:_.combine,mapUv:Lt&&v(_.map.channel),aoMapUv:ct&&v(_.aoMap.channel),lightMapUv:mt&&v(_.lightMap.channel),bumpMapUv:Pt&&v(_.bumpMap.channel),normalMapUv:it&&v(_.normalMap.channel),displacementMapUv:St&&v(_.displacementMap.channel),emissiveMapUv:Et&&v(_.emissiveMap.channel),metalnessMapUv:Tt&&v(_.metalnessMap.channel),roughnessMapUv:ie&&v(_.roughnessMap.channel),anisotropyMapUv:K&&v(_.anisotropyMap.channel),clearcoatMapUv:At&&v(_.clearcoatMap.channel),clearcoatNormalMapUv:bt&&v(_.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:Rt&&v(_.clearcoatRoughnessMap.channel),iridescenceMapUv:$&&v(_.iridescenceMap.channel),iridescenceThicknessMapUv:et&&v(_.iridescenceThicknessMap.channel),sheenColorMapUv:xt&&v(_.sheenColorMap.channel),sheenRoughnessMapUv:Xt&&v(_.sheenRoughnessMap.channel),specularMapUv:Ht&&v(_.specularMap.channel),specularColorMapUv:Nt&&v(_.specularColorMap.channel),specularIntensityMapUv:jt&&v(_.specularIntensityMap.channel),transmissionMapUv:Q&&v(_.transmissionMap.channel),thicknessMapUv:kt&&v(_.thicknessMap.channel),alphaMapUv:Kt&&v(_.alphaMap.channel),vertexTangents:!!B.attributes.tangent&&(it||le),vertexColors:_.vertexColors,vertexAlphas:_.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,pointsUvs:C.isPoints===!0&&!!B.attributes.uv&&(Lt||Kt),fog:!!I,useFog:_.fog===!0,fogExp2:!!I&&I.isFogExp2,flatShading:_.flatShading===!0&&_.wireframe===!1,sizeAttenuation:_.sizeAttenuation===!0,logarithmicDepthBuffer:f,reversedDepthBuffer:ot,skinning:C.isSkinnedMesh===!0,morphTargets:B.morphAttributes.position!==void 0,morphNormals:B.morphAttributes.normal!==void 0,morphColors:B.morphAttributes.color!==void 0,morphTargetsCount:J,morphTextureStride:q,numDirLights:S.directional.length,numPointLights:S.point.length,numSpotLights:S.spot.length,numSpotLightMaps:S.spotLightMap.length,numRectAreaLights:S.rectArea.length,numHemiLights:S.hemi.length,numDirLightShadows:S.directionalShadowMap.length,numPointLightShadows:S.pointShadowMap.length,numSpotLightShadows:S.spotShadowMap.length,numSpotLightShadowsWithMaps:S.numSpotLightShadowsWithMaps,numLightProbes:S.numLightProbes,numClippingPlanes:o.numPlanes,numClipIntersection:o.numIntersection,dithering:_.dithering,shadowMapEnabled:i.shadowMap.enabled&&E.length>0,shadowMapType:i.shadowMap.type,toneMapping:xe,decodeVideoTexture:Lt&&_.map.isVideoTexture===!0&&Ne.getTransfer(_.map.colorSpace)===je,decodeVideoTextureEmissive:Et&&_.emissiveMap.isVideoTexture===!0&&Ne.getTransfer(_.emissiveMap.colorSpace)===je,premultipliedAlpha:_.premultipliedAlpha,doubleSided:_.side===Re,flipSided:_.side===Hn,useDepthPacking:_.depthPacking>=0,depthPacking:_.depthPacking||0,index0AttributeName:_.index0AttributeName,extensionClipCullDistance:re&&_.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(re&&_.extensions.multiDraw===!0||ht)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:_.customProgramCacheKey()};return We.vertexUv1s=c.has(1),We.vertexUv2s=c.has(2),We.vertexUv3s=c.has(3),c.clear(),We}function p(_){let S=[];if(_.shaderID?S.push(_.shaderID):(S.push(_.customVertexShaderID),S.push(_.customFragmentShaderID)),_.defines!==void 0)for(let E in _.defines)S.push(E),S.push(_.defines[E]);return _.isRawShaderMaterial===!1&&(b(S,_),w(S,_),S.push(i.outputColorSpace)),S.push(_.customProgramCacheKey),S.join()}function b(_,S){_.push(S.precision),_.push(S.outputColorSpace),_.push(S.envMapMode),_.push(S.envMapCubeUVHeight),_.push(S.mapUv),_.push(S.alphaMapUv),_.push(S.lightMapUv),_.push(S.aoMapUv),_.push(S.bumpMapUv),_.push(S.normalMapUv),_.push(S.displacementMapUv),_.push(S.emissiveMapUv),_.push(S.metalnessMapUv),_.push(S.roughnessMapUv),_.push(S.anisotropyMapUv),_.push(S.clearcoatMapUv),_.push(S.clearcoatNormalMapUv),_.push(S.clearcoatRoughnessMapUv),_.push(S.iridescenceMapUv),_.push(S.iridescenceThicknessMapUv),_.push(S.sheenColorMapUv),_.push(S.sheenRoughnessMapUv),_.push(S.specularMapUv),_.push(S.specularColorMapUv),_.push(S.specularIntensityMapUv),_.push(S.transmissionMapUv),_.push(S.thicknessMapUv),_.push(S.combine),_.push(S.fogExp2),_.push(S.sizeAttenuation),_.push(S.morphTargetsCount),_.push(S.morphAttributeCount),_.push(S.numDirLights),_.push(S.numPointLights),_.push(S.numSpotLights),_.push(S.numSpotLightMaps),_.push(S.numHemiLights),_.push(S.numRectAreaLights),_.push(S.numDirLightShadows),_.push(S.numPointLightShadows),_.push(S.numSpotLightShadows),_.push(S.numSpotLightShadowsWithMaps),_.push(S.numLightProbes),_.push(S.shadowMapType),_.push(S.toneMapping),_.push(S.numClippingPlanes),_.push(S.numClipIntersection),_.push(S.depthPacking)}function w(_,S){a.disableAll(),S.supportsVertexTextures&&a.enable(0),S.instancing&&a.enable(1),S.instancingColor&&a.enable(2),S.instancingMorph&&a.enable(3),S.matcap&&a.enable(4),S.envMap&&a.enable(5),S.normalMapObjectSpace&&a.enable(6),S.normalMapTangentSpace&&a.enable(7),S.clearcoat&&a.enable(8),S.iridescence&&a.enable(9),S.alphaTest&&a.enable(10),S.vertexColors&&a.enable(11),S.vertexAlphas&&a.enable(12),S.vertexUv1s&&a.enable(13),S.vertexUv2s&&a.enable(14),S.vertexUv3s&&a.enable(15),S.vertexTangents&&a.enable(16),S.anisotropy&&a.enable(17),S.alphaHash&&a.enable(18),S.batching&&a.enable(19),S.dispersion&&a.enable(20),S.batchingColor&&a.enable(21),S.gradientMap&&a.enable(22),_.push(a.mask),a.disableAll(),S.fog&&a.enable(0),S.useFog&&a.enable(1),S.flatShading&&a.enable(2),S.logarithmicDepthBuffer&&a.enable(3),S.reversedDepthBuffer&&a.enable(4),S.skinning&&a.enable(5),S.morphTargets&&a.enable(6),S.morphNormals&&a.enable(7),S.morphColors&&a.enable(8),S.premultipliedAlpha&&a.enable(9),S.shadowMapEnabled&&a.enable(10),S.doubleSided&&a.enable(11),S.flipSided&&a.enable(12),S.useDepthPacking&&a.enable(13),S.dithering&&a.enable(14),S.transmission&&a.enable(15),S.sheen&&a.enable(16),S.opaque&&a.enable(17),S.pointsUvs&&a.enable(18),S.decodeVideoTexture&&a.enable(19),S.decodeVideoTextureEmissive&&a.enable(20),S.alphaToCoverage&&a.enable(21),_.push(a.mask)}function g(_){let S=d[_.type],E;if(S){let R=xr[S];E=H0.clone(R.uniforms)}else E=_.uniforms;return E}function y(_,S){let E;for(let R=0,C=u.length;R<C;R++){let I=u[R];if(I.cacheKey===S){E=I,++E.usedTimes;break}}return E===void 0&&(E=new L3(i,S,_,s),u.push(E)),E}function M(_){if(--_.usedTimes===0){let S=u.indexOf(_);u[S]=u[u.length-1],u.pop(),_.destroy()}}function A(_){l.remove(_)}function T(){l.dispose()}return{getParameters:x,getProgramCacheKey:p,getUniforms:g,acquireProgram:y,releaseProgram:M,releaseShaderCache:A,programs:u,dispose:T}}function N3(){let i=new WeakMap;function t(o){return i.has(o)}function e(o){let a=i.get(o);return a===void 0&&(a={},i.set(o,a)),a}function n(o){i.delete(o)}function r(o,a,l){i.get(o)[a]=l}function s(){i=new WeakMap}return{has:t,get:e,remove:n,update:r,dispose:s}}function B3(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function h1(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function d1(){let i=[],t=0,e=[],n=[],r=[];function s(){t=0,e.length=0,n.length=0,r.length=0}function o(f,m,h,d,v,x){let p=i[t];return p===void 0?(p={id:f.id,object:f,geometry:m,material:h,groupOrder:d,renderOrder:f.renderOrder,z:v,group:x},i[t]=p):(p.id=f.id,p.object=f,p.geometry=m,p.material=h,p.groupOrder=d,p.renderOrder=f.renderOrder,p.z=v,p.group=x),t++,p}function a(f,m,h,d,v,x){let p=o(f,m,h,d,v,x);h.transmission>0?n.push(p):h.transparent===!0?r.push(p):e.push(p)}function l(f,m,h,d,v,x){let p=o(f,m,h,d,v,x);h.transmission>0?n.unshift(p):h.transparent===!0?r.unshift(p):e.unshift(p)}function c(f,m){e.length>1&&e.sort(f||B3),n.length>1&&n.sort(m||h1),r.length>1&&r.sort(m||h1)}function u(){for(let f=t,m=i.length;f<m;f++){let h=i[f];if(h.id===null)break;h.id=null,h.object=null,h.geometry=null,h.material=null,h.group=null}}return{opaque:e,transmissive:n,transparent:r,init:s,push:a,unshift:l,finish:u,sort:c}}function O3(){let i=new WeakMap;function t(n,r){let s=i.get(n),o;return s===void 0?(o=new d1,i.set(n,[o])):r>=s.length?(o=new d1,s.push(o)):o=s[r],o}function e(){i=new WeakMap}return{get:t,dispose:e}}function z3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new G,color:new se};break;case"SpotLight":e={position:new G,direction:new G,color:new se,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new G,color:new se,distance:0,decay:0};break;case"HemisphereLight":e={direction:new G,skyColor:new se,groundColor:new se};break;case"RectAreaLight":e={color:new se,position:new G,halfWidth:new G,halfHeight:new G};break}return i[t.id]=e,e}}}function k3(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Yt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var V3=0;function G3(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function H3(i){let t=new z3,e=k3(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new G);let r=new G,s=new Pe,o=new Pe;function a(c){let u=0,f=0,m=0;for(let _=0;_<9;_++)n.probe[_].set(0,0,0);let h=0,d=0,v=0,x=0,p=0,b=0,w=0,g=0,y=0,M=0,A=0;c.sort(G3);for(let _=0,S=c.length;_<S;_++){let E=c[_],R=E.color,C=E.intensity,I=E.distance,B=E.shadow&&E.shadow.map?E.shadow.map.texture:null;if(E.isAmbientLight)u+=R.r*C,f+=R.g*C,m+=R.b*C;else if(E.isLightProbe){for(let U=0;U<9;U++)n.probe[U].addScaledVector(E.sh.coefficients[U],C);A++}else if(E.isDirectionalLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),E.castShadow){let k=E.shadow,z=e.get(E);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.directionalShadow[h]=z,n.directionalShadowMap[h]=B,n.directionalShadowMatrix[h]=E.shadow.matrix,b++}n.directional[h]=U,h++}else if(E.isSpotLight){let U=t.get(E);U.position.setFromMatrixPosition(E.matrixWorld),U.color.copy(R).multiplyScalar(C),U.distance=I,U.coneCos=Math.cos(E.angle),U.penumbraCos=Math.cos(E.angle*(1-E.penumbra)),U.decay=E.decay,n.spot[v]=U;let k=E.shadow;if(E.map&&(n.spotLightMap[y]=E.map,y++,k.updateMatrices(E),E.castShadow&&M++),n.spotLightMatrix[v]=k.matrix,E.castShadow){let z=e.get(E);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,n.spotShadow[v]=z,n.spotShadowMap[v]=B,g++}v++}else if(E.isRectAreaLight){let U=t.get(E);U.color.copy(R).multiplyScalar(C),U.halfWidth.set(E.width*.5,0,0),U.halfHeight.set(0,E.height*.5,0),n.rectArea[x]=U,x++}else if(E.isPointLight){let U=t.get(E);if(U.color.copy(E.color).multiplyScalar(E.intensity),U.distance=E.distance,U.decay=E.decay,E.castShadow){let k=E.shadow,z=e.get(E);z.shadowIntensity=k.intensity,z.shadowBias=k.bias,z.shadowNormalBias=k.normalBias,z.shadowRadius=k.radius,z.shadowMapSize=k.mapSize,z.shadowCameraNear=k.camera.near,z.shadowCameraFar=k.camera.far,n.pointShadow[d]=z,n.pointShadowMap[d]=B,n.pointShadowMatrix[d]=E.shadow.matrix,w++}n.point[d]=U,d++}else if(E.isHemisphereLight){let U=t.get(E);U.skyColor.copy(E.color).multiplyScalar(C),U.groundColor.copy(E.groundColor).multiplyScalar(C),n.hemi[p]=U,p++}}x>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=Jt.LTC_FLOAT_1,n.rectAreaLTC2=Jt.LTC_FLOAT_2):(n.rectAreaLTC1=Jt.LTC_HALF_1,n.rectAreaLTC2=Jt.LTC_HALF_2)),n.ambient[0]=u,n.ambient[1]=f,n.ambient[2]=m;let T=n.hash;(T.directionalLength!==h||T.pointLength!==d||T.spotLength!==v||T.rectAreaLength!==x||T.hemiLength!==p||T.numDirectionalShadows!==b||T.numPointShadows!==w||T.numSpotShadows!==g||T.numSpotMaps!==y||T.numLightProbes!==A)&&(n.directional.length=h,n.spot.length=v,n.rectArea.length=x,n.point.length=d,n.hemi.length=p,n.directionalShadow.length=b,n.directionalShadowMap.length=b,n.pointShadow.length=w,n.pointShadowMap.length=w,n.spotShadow.length=g,n.spotShadowMap.length=g,n.directionalShadowMatrix.length=b,n.pointShadowMatrix.length=w,n.spotLightMatrix.length=g+y-M,n.spotLightMap.length=y,n.numSpotLightShadowsWithMaps=M,n.numLightProbes=A,T.directionalLength=h,T.pointLength=d,T.spotLength=v,T.rectAreaLength=x,T.hemiLength=p,T.numDirectionalShadows=b,T.numPointShadows=w,T.numSpotShadows=g,T.numSpotMaps=y,T.numLightProbes=A,n.version=V3++)}function l(c,u){let f=0,m=0,h=0,d=0,v=0,x=u.matrixWorldInverse;for(let p=0,b=c.length;p<b;p++){let w=c[p];if(w.isDirectionalLight){let g=n.directional[f];g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),f++}else if(w.isSpotLight){let g=n.spot[h];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(x),g.direction.setFromMatrixPosition(w.matrixWorld),r.setFromMatrixPosition(w.target.matrixWorld),g.direction.sub(r),g.direction.transformDirection(x),h++}else if(w.isRectAreaLight){let g=n.rectArea[d];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(x),o.identity(),s.copy(w.matrixWorld),s.premultiply(x),o.extractRotation(s),g.halfWidth.set(w.width*.5,0,0),g.halfHeight.set(0,w.height*.5,0),g.halfWidth.applyMatrix4(o),g.halfHeight.applyMatrix4(o),d++}else if(w.isPointLight){let g=n.point[m];g.position.setFromMatrixPosition(w.matrixWorld),g.position.applyMatrix4(x),m++}else if(w.isHemisphereLight){let g=n.hemi[v];g.direction.setFromMatrixPosition(w.matrixWorld),g.direction.transformDirection(x),v++}}}return{setup:a,setupView:l,state:n}}function p1(i){let t=new H3(i),e=[],n=[];function r(u){c.camera=u,e.length=0,n.length=0}function s(u){e.push(u)}function o(u){n.push(u)}function a(){t.setup(e)}function l(u){t.setupView(e,u)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:a,setupLightsView:l,pushLight:s,pushShadow:o}}function W3(i){let t=new WeakMap;function e(r,s=0){let o=t.get(r),a;return o===void 0?(a=new p1(i),t.set(r,[a])):s>=o.length?(a=new p1(i),o.push(a)):a=o[s],a}function n(){t=new WeakMap}return{get:e,dispose:n}}var X3=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,q3=`uniform sampler2D shadow_pass;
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
}`;function Y3(i,t,e){let n=new Jo,r=new Yt,s=new Yt,o=new Ke,a=new nf({depthPacking:P0}),l=new rf,c={},u=e.maxTextureSize,f={[ji]:Hn,[Hn]:ji,[Re]:Re},m=new Ee({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Yt},radius:{value:4}},vertexShader:X3,fragmentShader:q3}),h=m.clone();h.defines.HORIZONTAL_PASS=1;let d=new ye;d.setAttribute("position",new _e(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ce(d,m),x=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Ml;let p=this.type;this.render=function(M,A,T){if(x.enabled===!1||x.autoUpdate===!1&&x.needsUpdate===!1||M.length===0)return;let _=i.getRenderTarget(),S=i.getActiveCubeFace(),E=i.getActiveMipmapLevel(),R=i.state;R.setBlending(Nr),R.buffers.depth.getReversed()===!0?R.buffers.color.setClear(0,0,0,0):R.buffers.color.setClear(1,1,1,1),R.buffers.depth.setTest(!0),R.setScissorTest(!1);let C=p!==pr&&this.type===pr,I=p===pr&&this.type!==pr;for(let B=0,U=M.length;B<U;B++){let k=M[B],z=k.shadow;if(z===void 0){console.warn("THREE.WebGLShadowMap:",k,"has no shadow.");continue}if(z.autoUpdate===!1&&z.needsUpdate===!1)continue;r.copy(z.mapSize);let Z=z.getFrameExtents();if(r.multiply(Z),s.copy(z.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/Z.x),r.x=s.x*Z.x,z.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/Z.y),r.y=s.y*Z.y,z.mapSize.y=s.y)),z.map===null||C===!0||I===!0){let J=this.type!==pr?{minFilter:ui,magFilter:ui}:{};z.map!==null&&z.map.dispose(),z.map=new Ui(r.x,r.y,J),z.map.texture.name=k.name+".shadowMap",z.camera.updateProjectionMatrix()}i.setRenderTarget(z.map),i.clear();let N=z.getViewportCount();for(let J=0;J<N;J++){let q=z.getViewport(J);o.set(s.x*q.x,s.y*q.y,s.x*q.z,s.y*q.w),R.viewport(o),z.updateMatrices(k,J),n=z.getFrustum(),g(A,T,z.camera,k,this.type)}z.isPointLightShadow!==!0&&this.type===pr&&b(z,T),z.needsUpdate=!1}p=this.type,x.needsUpdate=!1,i.setRenderTarget(_,S,E)};function b(M,A){let T=t.update(v);m.defines.VSM_SAMPLES!==M.blurSamples&&(m.defines.VSM_SAMPLES=M.blurSamples,h.defines.VSM_SAMPLES=M.blurSamples,m.needsUpdate=!0,h.needsUpdate=!0),M.mapPass===null&&(M.mapPass=new Ui(r.x,r.y)),m.uniforms.shadow_pass.value=M.map.texture,m.uniforms.resolution.value=M.mapSize,m.uniforms.radius.value=M.radius,i.setRenderTarget(M.mapPass),i.clear(),i.renderBufferDirect(A,null,T,m,v,null),h.uniforms.shadow_pass.value=M.mapPass.texture,h.uniforms.resolution.value=M.mapSize,h.uniforms.radius.value=M.radius,i.setRenderTarget(M.map),i.clear(),i.renderBufferDirect(A,null,T,h,v,null)}function w(M,A,T,_){let S=null,E=T.isPointLight===!0?M.customDistanceMaterial:M.customDepthMaterial;if(E!==void 0)S=E;else if(S=T.isPointLight===!0?l:a,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0||A.alphaToCoverage===!0){let R=S.uuid,C=A.uuid,I=c[R];I===void 0&&(I={},c[R]=I);let B=I[C];B===void 0&&(B=S.clone(),I[C]=B,A.addEventListener("dispose",y)),S=B}if(S.visible=A.visible,S.wireframe=A.wireframe,_===pr?S.side=A.shadowSide!==null?A.shadowSide:A.side:S.side=A.shadowSide!==null?A.shadowSide:f[A.side],S.alphaMap=A.alphaMap,S.alphaTest=A.alphaToCoverage===!0?.5:A.alphaTest,S.map=A.map,S.clipShadows=A.clipShadows,S.clippingPlanes=A.clippingPlanes,S.clipIntersection=A.clipIntersection,S.displacementMap=A.displacementMap,S.displacementScale=A.displacementScale,S.displacementBias=A.displacementBias,S.wireframeLinewidth=A.wireframeLinewidth,S.linewidth=A.linewidth,T.isPointLight===!0&&S.isMeshDistanceMaterial===!0){let R=i.properties.get(S);R.light=T}return S}function g(M,A,T,_,S){if(M.visible===!1)return;if(M.layers.test(A.layers)&&(M.isMesh||M.isLine||M.isPoints)&&(M.castShadow||M.receiveShadow&&S===pr)&&(!M.frustumCulled||n.intersectsObject(M))){M.modelViewMatrix.multiplyMatrices(T.matrixWorldInverse,M.matrixWorld);let C=t.update(M),I=M.material;if(Array.isArray(I)){let B=C.groups;for(let U=0,k=B.length;U<k;U++){let z=B[U],Z=I[z.materialIndex];if(Z&&Z.visible){let N=w(M,Z,_,S);M.onBeforeShadow(i,M,A,T,C,N,z),i.renderBufferDirect(T,null,C,N,M,z),M.onAfterShadow(i,M,A,T,C,N,z)}}}else if(I.visible){let B=w(M,I,_,S);M.onBeforeShadow(i,M,A,T,C,B,null),i.renderBufferDirect(T,null,C,B,M,null),M.onAfterShadow(i,M,A,T,C,B,null)}}let R=M.children;for(let C=0,I=R.length;C<I;C++)g(R[C],A,T,_,S)}function y(M){M.target.removeEventListener("dispose",y);for(let T in c){let _=c[T],S=M.target.uuid;S in _&&(_[S].dispose(),delete _[S])}}}var Z3={[gf]:xf,[vf]:bf,[yf]:Mf,[Os]:_f,[xf]:gf,[bf]:vf,[Mf]:yf,[_f]:Os};function J3(i,t){function e(){let Q=!1,kt=new Ke,Gt=null,Kt=new Ke(0,0,0,0);return{setMask:function(zt){Gt!==zt&&!Q&&(i.colorMask(zt,zt,zt,zt),Gt=zt)},setLocked:function(zt){Q=zt},setClear:function(zt,Ut,re,xe,We){We===!0&&(zt*=xe,Ut*=xe,re*=xe),kt.set(zt,Ut,re,xe),Kt.equals(kt)===!1&&(i.clearColor(zt,Ut,re,xe),Kt.copy(kt))},reset:function(){Q=!1,Gt=null,Kt.set(-1,0,0,0)}}}function n(){let Q=!1,kt=!1,Gt=null,Kt=null,zt=null;return{setReversed:function(Ut){if(kt!==Ut){let re=t.get("EXT_clip_control");Ut?re.clipControlEXT(re.LOWER_LEFT_EXT,re.ZERO_TO_ONE_EXT):re.clipControlEXT(re.LOWER_LEFT_EXT,re.NEGATIVE_ONE_TO_ONE_EXT),kt=Ut;let xe=zt;zt=null,this.setClear(xe)}},getReversed:function(){return kt},setTest:function(Ut){Ut?V(i.DEPTH_TEST):ot(i.DEPTH_TEST)},setMask:function(Ut){Gt!==Ut&&!Q&&(i.depthMask(Ut),Gt=Ut)},setFunc:function(Ut){if(kt&&(Ut=Z3[Ut]),Kt!==Ut){switch(Ut){case gf:i.depthFunc(i.NEVER);break;case xf:i.depthFunc(i.ALWAYS);break;case vf:i.depthFunc(i.LESS);break;case Os:i.depthFunc(i.LEQUAL);break;case yf:i.depthFunc(i.EQUAL);break;case _f:i.depthFunc(i.GEQUAL);break;case bf:i.depthFunc(i.GREATER);break;case Mf:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}Kt=Ut}},setLocked:function(Ut){Q=Ut},setClear:function(Ut){zt!==Ut&&(kt&&(Ut=1-Ut),i.clearDepth(Ut),zt=Ut)},reset:function(){Q=!1,Gt=null,Kt=null,zt=null,kt=!1}}}function r(){let Q=!1,kt=null,Gt=null,Kt=null,zt=null,Ut=null,re=null,xe=null,We=null;return{setTest:function(L){Q||(L?V(i.STENCIL_TEST):ot(i.STENCIL_TEST))},setMask:function(L){kt!==L&&!Q&&(i.stencilMask(L),kt=L)},setFunc:function(L,at,H){(Gt!==L||Kt!==at||zt!==H)&&(i.stencilFunc(L,at,H),Gt=L,Kt=at,zt=H)},setOp:function(L,at,H){(Ut!==L||re!==at||xe!==H)&&(i.stencilOp(L,at,H),Ut=L,re=at,xe=H)},setLocked:function(L){Q=L},setClear:function(L){We!==L&&(i.clearStencil(L),We=L)},reset:function(){Q=!1,kt=null,Gt=null,Kt=null,zt=null,Ut=null,re=null,xe=null,We=null}}}let s=new e,o=new n,a=new r,l=new WeakMap,c=new WeakMap,u={},f={},m=new WeakMap,h=[],d=null,v=!1,x=null,p=null,b=null,w=null,g=null,y=null,M=null,A=new se(0,0,0),T=0,_=!1,S=null,E=null,R=null,C=null,I=null,B=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),U=!1,k=0,z=i.getParameter(i.VERSION);z.indexOf("WebGL")!==-1?(k=parseFloat(/^WebGL (\d)/.exec(z)[1]),U=k>=1):z.indexOf("OpenGL ES")!==-1&&(k=parseFloat(/^OpenGL ES (\d)/.exec(z)[1]),U=k>=2);let Z=null,N={},J=i.getParameter(i.SCISSOR_BOX),q=i.getParameter(i.VIEWPORT),Y=new Ke().fromArray(J),pt=new Ke().fromArray(q);function j(Q,kt,Gt,Kt){let zt=new Uint8Array(4),Ut=i.createTexture();i.bindTexture(Q,Ut),i.texParameteri(Q,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(Q,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let re=0;re<Gt;re++)Q===i.TEXTURE_3D||Q===i.TEXTURE_2D_ARRAY?i.texImage3D(kt,0,i.RGBA,1,1,Kt,0,i.RGBA,i.UNSIGNED_BYTE,zt):i.texImage2D(kt+re,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,zt);return Ut}let X={};X[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),X[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),X[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),X[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),s.setClear(0,0,0,1),o.setClear(1),a.setClear(0),V(i.DEPTH_TEST),o.setFunc(Os),Pt(!1),it(Nh),V(i.CULL_FACE),ct(Nr);function V(Q){u[Q]!==!0&&(i.enable(Q),u[Q]=!0)}function ot(Q){u[Q]!==!1&&(i.disable(Q),u[Q]=!1)}function ft(Q,kt){return f[Q]!==kt?(i.bindFramebuffer(Q,kt),f[Q]=kt,Q===i.DRAW_FRAMEBUFFER&&(f[i.FRAMEBUFFER]=kt),Q===i.FRAMEBUFFER&&(f[i.DRAW_FRAMEBUFFER]=kt),!0):!1}function ht(Q,kt){let Gt=h,Kt=!1;if(Q){Gt=m.get(kt),Gt===void 0&&(Gt=[],m.set(kt,Gt));let zt=Q.textures;if(Gt.length!==zt.length||Gt[0]!==i.COLOR_ATTACHMENT0){for(let Ut=0,re=zt.length;Ut<re;Ut++)Gt[Ut]=i.COLOR_ATTACHMENT0+Ut;Gt.length=zt.length,Kt=!0}}else Gt[0]!==i.BACK&&(Gt[0]=i.BACK,Kt=!0);Kt&&i.drawBuffers(Gt)}function Lt(Q){return d!==Q?(i.useProgram(Q),d=Q,!0):!1}let Mt={[cs]:i.FUNC_ADD,[i0]:i.FUNC_SUBTRACT,[r0]:i.FUNC_REVERSE_SUBTRACT};Mt[s0]=i.MIN,Mt[o0]=i.MAX;let D={[a0]:i.ZERO,[l0]:i.ONE,[c0]:i.SRC_COLOR,[Bc]:i.SRC_ALPHA,[m0]:i.SRC_ALPHA_SATURATE,[d0]:i.DST_COLOR,[u0]:i.DST_ALPHA,[f0]:i.ONE_MINUS_SRC_COLOR,[Oc]:i.ONE_MINUS_SRC_ALPHA,[p0]:i.ONE_MINUS_DST_COLOR,[h0]:i.ONE_MINUS_DST_ALPHA,[g0]:i.CONSTANT_COLOR,[x0]:i.ONE_MINUS_CONSTANT_COLOR,[v0]:i.CONSTANT_ALPHA,[y0]:i.ONE_MINUS_CONSTANT_ALPHA};function ct(Q,kt,Gt,Kt,zt,Ut,re,xe,We,L){if(Q===Nr){v===!0&&(ot(i.BLEND),v=!1);return}if(v===!1&&(V(i.BLEND),v=!0),Q!==n0){if(Q!==x||L!==_){if((p!==cs||g!==cs)&&(i.blendEquation(i.FUNC_ADD),p=cs,g=cs),L)switch(Q){case Bs:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFunc(i.ONE,i.ONE);break;case Bh:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Oh:i.blendFuncSeparate(i.DST_COLOR,i.ONE_MINUS_SRC_ALPHA,i.ZERO,i.ONE);break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}else switch(Q){case Bs:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case hi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE,i.ONE,i.ONE);break;case Bh:console.error("THREE.WebGLState: SubtractiveBlending requires material.premultipliedAlpha = true");break;case Oh:console.error("THREE.WebGLState: MultiplyBlending requires material.premultipliedAlpha = true");break;default:console.error("THREE.WebGLState: Invalid blending: ",Q);break}b=null,w=null,y=null,M=null,A.set(0,0,0),T=0,x=Q,_=L}return}zt=zt||kt,Ut=Ut||Gt,re=re||Kt,(kt!==p||zt!==g)&&(i.blendEquationSeparate(Mt[kt],Mt[zt]),p=kt,g=zt),(Gt!==b||Kt!==w||Ut!==y||re!==M)&&(i.blendFuncSeparate(D[Gt],D[Kt],D[Ut],D[re]),b=Gt,w=Kt,y=Ut,M=re),(xe.equals(A)===!1||We!==T)&&(i.blendColor(xe.r,xe.g,xe.b,We),A.copy(xe),T=We),x=Q,_=!1}function mt(Q,kt){Q.side===Re?ot(i.CULL_FACE):V(i.CULL_FACE);let Gt=Q.side===Hn;kt&&(Gt=!Gt),Pt(Gt),Q.blending===Bs&&Q.transparent===!1?ct(Nr):ct(Q.blending,Q.blendEquation,Q.blendSrc,Q.blendDst,Q.blendEquationAlpha,Q.blendSrcAlpha,Q.blendDstAlpha,Q.blendColor,Q.blendAlpha,Q.premultipliedAlpha),o.setFunc(Q.depthFunc),o.setTest(Q.depthTest),o.setMask(Q.depthWrite),s.setMask(Q.colorWrite);let Kt=Q.stencilWrite;a.setTest(Kt),Kt&&(a.setMask(Q.stencilWriteMask),a.setFunc(Q.stencilFunc,Q.stencilRef,Q.stencilFuncMask),a.setOp(Q.stencilFail,Q.stencilZFail,Q.stencilZPass)),Et(Q.polygonOffset,Q.polygonOffsetFactor,Q.polygonOffsetUnits),Q.alphaToCoverage===!0?V(i.SAMPLE_ALPHA_TO_COVERAGE):ot(i.SAMPLE_ALPHA_TO_COVERAGE)}function Pt(Q){S!==Q&&(Q?i.frontFace(i.CW):i.frontFace(i.CCW),S=Q)}function it(Q){Q!==Qp?(V(i.CULL_FACE),Q!==E&&(Q===Nh?i.cullFace(i.BACK):Q===t0?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):ot(i.CULL_FACE),E=Q}function St(Q){Q!==R&&(U&&i.lineWidth(Q),R=Q)}function Et(Q,kt,Gt){Q?(V(i.POLYGON_OFFSET_FILL),(C!==kt||I!==Gt)&&(i.polygonOffset(kt,Gt),C=kt,I=Gt)):ot(i.POLYGON_OFFSET_FILL)}function Tt(Q){Q?V(i.SCISSOR_TEST):ot(i.SCISSOR_TEST)}function ie(Q){Q===void 0&&(Q=i.TEXTURE0+B-1),Z!==Q&&(i.activeTexture(Q),Z=Q)}function le(Q,kt,Gt){Gt===void 0&&(Z===null?Gt=i.TEXTURE0+B-1:Gt=Z);let Kt=N[Gt];Kt===void 0&&(Kt={type:void 0,texture:void 0},N[Gt]=Kt),(Kt.type!==Q||Kt.texture!==kt)&&(Z!==Gt&&(i.activeTexture(Gt),Z=Gt),i.bindTexture(Q,kt||X[Q]),Kt.type=Q,Kt.texture=kt)}function O(){let Q=N[Z];Q!==void 0&&Q.type!==void 0&&(i.bindTexture(Q.type,null),Q.type=void 0,Q.texture=void 0)}function P(){try{i.compressedTexImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function nt(){try{i.compressedTexImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function W(){try{i.texSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function rt(){try{i.texSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function K(){try{i.compressedTexSubImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function At(){try{i.compressedTexSubImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function bt(){try{i.texStorage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function Rt(){try{i.texStorage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function $(){try{i.texImage2D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function et(){try{i.texImage3D(...arguments)}catch(Q){console.error("THREE.WebGLState:",Q)}}function xt(Q){Y.equals(Q)===!1&&(i.scissor(Q.x,Q.y,Q.z,Q.w),Y.copy(Q))}function Xt(Q){pt.equals(Q)===!1&&(i.viewport(Q.x,Q.y,Q.z,Q.w),pt.copy(Q))}function Ht(Q,kt){let Gt=c.get(kt);Gt===void 0&&(Gt=new WeakMap,c.set(kt,Gt));let Kt=Gt.get(Q);Kt===void 0&&(Kt=i.getUniformBlockIndex(kt,Q.name),Gt.set(Q,Kt))}function Nt(Q,kt){let Kt=c.get(kt).get(Q);l.get(kt)!==Kt&&(i.uniformBlockBinding(kt,Kt,Q.__bindingPointIndex),l.set(kt,Kt))}function jt(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),o.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),u={},Z=null,N={},f={},m=new WeakMap,h=[],d=null,v=!1,x=null,p=null,b=null,w=null,g=null,y=null,M=null,A=new se(0,0,0),T=0,_=!1,S=null,E=null,R=null,C=null,I=null,Y.set(0,0,i.canvas.width,i.canvas.height),pt.set(0,0,i.canvas.width,i.canvas.height),s.reset(),o.reset(),a.reset()}return{buffers:{color:s,depth:o,stencil:a},enable:V,disable:ot,bindFramebuffer:ft,drawBuffers:ht,useProgram:Lt,setBlending:ct,setMaterial:mt,setFlipSided:Pt,setCullFace:it,setLineWidth:St,setPolygonOffset:Et,setScissorTest:Tt,activeTexture:ie,bindTexture:le,unbindTexture:O,compressedTexImage2D:P,compressedTexImage3D:nt,texImage2D:$,texImage3D:et,updateUBOMapping:Ht,uniformBlockBinding:Nt,texStorage2D:bt,texStorage3D:Rt,texSubImage2D:W,texSubImage3D:rt,compressedTexSubImage2D:K,compressedTexSubImage3D:At,scissor:xt,viewport:Xt,reset:jt}}function $3(i,t,e,n,r,s,o){let a=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new Yt,u=new WeakMap,f,m=new WeakMap,h=!1;try{h=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function d(O,P){return h?new OffscreenCanvas(O,P):Vo("canvas")}function v(O,P,nt){let W=1,rt=le(O);if((rt.width>nt||rt.height>nt)&&(W=nt/Math.max(rt.width,rt.height)),W<1)if(typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&O instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&O instanceof ImageBitmap||typeof VideoFrame<"u"&&O instanceof VideoFrame){let K=Math.floor(W*rt.width),At=Math.floor(W*rt.height);f===void 0&&(f=d(K,At));let bt=P?d(K,At):f;return bt.width=K,bt.height=At,bt.getContext("2d").drawImage(O,0,0,K,At),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+rt.width+"x"+rt.height+") to ("+K+"x"+At+")."),bt}else return"data"in O&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+rt.width+"x"+rt.height+")."),O;return O}function x(O){return O.generateMipmaps}function p(O){i.generateMipmap(O)}function b(O){return O.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:O.isWebGL3DRenderTarget?i.TEXTURE_3D:O.isWebGLArrayRenderTarget||O.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function w(O,P,nt,W,rt=!1){if(O!==null){if(i[O]!==void 0)return i[O];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+O+"'")}let K=P;if(P===i.RED&&(nt===i.FLOAT&&(K=i.R32F),nt===i.HALF_FLOAT&&(K=i.R16F),nt===i.UNSIGNED_BYTE&&(K=i.R8)),P===i.RED_INTEGER&&(nt===i.UNSIGNED_BYTE&&(K=i.R8UI),nt===i.UNSIGNED_SHORT&&(K=i.R16UI),nt===i.UNSIGNED_INT&&(K=i.R32UI),nt===i.BYTE&&(K=i.R8I),nt===i.SHORT&&(K=i.R16I),nt===i.INT&&(K=i.R32I)),P===i.RG&&(nt===i.FLOAT&&(K=i.RG32F),nt===i.HALF_FLOAT&&(K=i.RG16F),nt===i.UNSIGNED_BYTE&&(K=i.RG8)),P===i.RG_INTEGER&&(nt===i.UNSIGNED_BYTE&&(K=i.RG8UI),nt===i.UNSIGNED_SHORT&&(K=i.RG16UI),nt===i.UNSIGNED_INT&&(K=i.RG32UI),nt===i.BYTE&&(K=i.RG8I),nt===i.SHORT&&(K=i.RG16I),nt===i.INT&&(K=i.RG32I)),P===i.RGB_INTEGER&&(nt===i.UNSIGNED_BYTE&&(K=i.RGB8UI),nt===i.UNSIGNED_SHORT&&(K=i.RGB16UI),nt===i.UNSIGNED_INT&&(K=i.RGB32UI),nt===i.BYTE&&(K=i.RGB8I),nt===i.SHORT&&(K=i.RGB16I),nt===i.INT&&(K=i.RGB32I)),P===i.RGBA_INTEGER&&(nt===i.UNSIGNED_BYTE&&(K=i.RGBA8UI),nt===i.UNSIGNED_SHORT&&(K=i.RGBA16UI),nt===i.UNSIGNED_INT&&(K=i.RGBA32UI),nt===i.BYTE&&(K=i.RGBA8I),nt===i.SHORT&&(K=i.RGBA16I),nt===i.INT&&(K=i.RGBA32I)),P===i.RGB&&(nt===i.UNSIGNED_INT_5_9_9_9_REV&&(K=i.RGB9_E5),nt===i.UNSIGNED_INT_10F_11F_11F_REV&&(K=i.R11F_G11F_B10F)),P===i.RGBA){let At=rt?rl:Ne.getTransfer(W);nt===i.FLOAT&&(K=i.RGBA32F),nt===i.HALF_FLOAT&&(K=i.RGBA16F),nt===i.UNSIGNED_BYTE&&(K=At===je?i.SRGB8_ALPHA8:i.RGBA8),nt===i.UNSIGNED_SHORT_4_4_4_4&&(K=i.RGBA4),nt===i.UNSIGNED_SHORT_5_5_5_1&&(K=i.RGB5_A1)}return(K===i.R16F||K===i.R32F||K===i.RG16F||K===i.RG32F||K===i.RGBA16F||K===i.RGBA32F)&&t.get("EXT_color_buffer_float"),K}function g(O,P){let nt;return O?P===null||P===mr||P===ia?nt=i.DEPTH24_STENCIL8:P===tr?nt=i.DEPTH32F_STENCIL8:P===ea&&(nt=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):P===null||P===mr||P===ia?nt=i.DEPTH_COMPONENT24:P===tr?nt=i.DEPTH_COMPONENT32F:P===ea&&(nt=i.DEPTH_COMPONENT16),nt}function y(O,P){return x(O)===!0||O.isFramebufferTexture&&O.minFilter!==ui&&O.minFilter!==Ye?Math.log2(Math.max(P.width,P.height))+1:O.mipmaps!==void 0&&O.mipmaps.length>0?O.mipmaps.length:O.isCompressedTexture&&Array.isArray(O.image)?P.mipmaps.length:1}function M(O){let P=O.target;P.removeEventListener("dispose",M),T(P),P.isVideoTexture&&u.delete(P)}function A(O){let P=O.target;P.removeEventListener("dispose",A),S(P)}function T(O){let P=n.get(O);if(P.__webglInit===void 0)return;let nt=O.source,W=m.get(nt);if(W){let rt=W[P.__cacheKey];rt.usedTimes--,rt.usedTimes===0&&_(O),Object.keys(W).length===0&&m.delete(nt)}n.remove(O)}function _(O){let P=n.get(O);i.deleteTexture(P.__webglTexture);let nt=O.source,W=m.get(nt);delete W[P.__cacheKey],o.memory.textures--}function S(O){let P=n.get(O);if(O.depthTexture&&(O.depthTexture.dispose(),n.remove(O.depthTexture)),O.isWebGLCubeRenderTarget)for(let W=0;W<6;W++){if(Array.isArray(P.__webglFramebuffer[W]))for(let rt=0;rt<P.__webglFramebuffer[W].length;rt++)i.deleteFramebuffer(P.__webglFramebuffer[W][rt]);else i.deleteFramebuffer(P.__webglFramebuffer[W]);P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer[W])}else{if(Array.isArray(P.__webglFramebuffer))for(let W=0;W<P.__webglFramebuffer.length;W++)i.deleteFramebuffer(P.__webglFramebuffer[W]);else i.deleteFramebuffer(P.__webglFramebuffer);if(P.__webglDepthbuffer&&i.deleteRenderbuffer(P.__webglDepthbuffer),P.__webglMultisampledFramebuffer&&i.deleteFramebuffer(P.__webglMultisampledFramebuffer),P.__webglColorRenderbuffer)for(let W=0;W<P.__webglColorRenderbuffer.length;W++)P.__webglColorRenderbuffer[W]&&i.deleteRenderbuffer(P.__webglColorRenderbuffer[W]);P.__webglDepthRenderbuffer&&i.deleteRenderbuffer(P.__webglDepthRenderbuffer)}let nt=O.textures;for(let W=0,rt=nt.length;W<rt;W++){let K=n.get(nt[W]);K.__webglTexture&&(i.deleteTexture(K.__webglTexture),o.memory.textures--),n.remove(nt[W])}n.remove(O)}let E=0;function R(){E=0}function C(){let O=E;return O>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+O+" texture units while this GPU supports only "+r.maxTextures),E+=1,O}function I(O){let P=[];return P.push(O.wrapS),P.push(O.wrapT),P.push(O.wrapR||0),P.push(O.magFilter),P.push(O.minFilter),P.push(O.anisotropy),P.push(O.internalFormat),P.push(O.format),P.push(O.type),P.push(O.generateMipmaps),P.push(O.premultiplyAlpha),P.push(O.flipY),P.push(O.unpackAlignment),P.push(O.colorSpace),P.join()}function B(O,P){let nt=n.get(O);if(O.isVideoTexture&&Tt(O),O.isRenderTargetTexture===!1&&O.isExternalTexture!==!0&&O.version>0&&nt.__version!==O.version){let W=O.image;if(W===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(W.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(nt,O,P);return}}else O.isExternalTexture&&(nt.__webglTexture=O.sourceTexture?O.sourceTexture:null);e.bindTexture(i.TEXTURE_2D,nt.__webglTexture,i.TEXTURE0+P)}function U(O,P){let nt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){X(nt,O,P);return}e.bindTexture(i.TEXTURE_2D_ARRAY,nt.__webglTexture,i.TEXTURE0+P)}function k(O,P){let nt=n.get(O);if(O.isRenderTargetTexture===!1&&O.version>0&&nt.__version!==O.version){X(nt,O,P);return}e.bindTexture(i.TEXTURE_3D,nt.__webglTexture,i.TEXTURE0+P)}function z(O,P){let nt=n.get(O);if(O.version>0&&nt.__version!==O.version){V(nt,O,P);return}e.bindTexture(i.TEXTURE_CUBE_MAP,nt.__webglTexture,i.TEXTURE0+P)}let Z={[gn]:i.REPEAT,[ls]:i.CLAMP_TO_EDGE,[fr]:i.MIRRORED_REPEAT},N={[ui]:i.NEAREST,[R0]:i.NEAREST_MIPMAP_NEAREST,[wl]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Tf]:i.LINEAR_MIPMAP_NEAREST,[vn]:i.LINEAR_MIPMAP_LINEAR},J={[L0]:i.NEVER,[z0]:i.ALWAYS,[U0]:i.LESS,[Zh]:i.LEQUAL,[F0]:i.EQUAL,[O0]:i.GEQUAL,[N0]:i.GREATER,[B0]:i.NOTEQUAL};function q(O,P){if(P.type===tr&&t.has("OES_texture_float_linear")===!1&&(P.magFilter===Ye||P.magFilter===Tf||P.magFilter===wl||P.magFilter===vn||P.minFilter===Ye||P.minFilter===Tf||P.minFilter===wl||P.minFilter===vn)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(O,i.TEXTURE_WRAP_S,Z[P.wrapS]),i.texParameteri(O,i.TEXTURE_WRAP_T,Z[P.wrapT]),(O===i.TEXTURE_3D||O===i.TEXTURE_2D_ARRAY)&&i.texParameteri(O,i.TEXTURE_WRAP_R,Z[P.wrapR]),i.texParameteri(O,i.TEXTURE_MAG_FILTER,N[P.magFilter]),i.texParameteri(O,i.TEXTURE_MIN_FILTER,N[P.minFilter]),P.compareFunction&&(i.texParameteri(O,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(O,i.TEXTURE_COMPARE_FUNC,J[P.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(P.magFilter===ui||P.minFilter!==wl&&P.minFilter!==vn||P.type===tr&&t.has("OES_texture_float_linear")===!1)return;if(P.anisotropy>1||n.get(P).__currentAnisotropy){let nt=t.get("EXT_texture_filter_anisotropic");i.texParameterf(O,nt.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(P.anisotropy,r.getMaxAnisotropy())),n.get(P).__currentAnisotropy=P.anisotropy}}}function Y(O,P){let nt=!1;O.__webglInit===void 0&&(O.__webglInit=!0,P.addEventListener("dispose",M));let W=P.source,rt=m.get(W);rt===void 0&&(rt={},m.set(W,rt));let K=I(P);if(K!==O.__cacheKey){rt[K]===void 0&&(rt[K]={texture:i.createTexture(),usedTimes:0},o.memory.textures++,nt=!0),rt[K].usedTimes++;let At=rt[O.__cacheKey];At!==void 0&&(rt[O.__cacheKey].usedTimes--,At.usedTimes===0&&_(P)),O.__cacheKey=K,O.__webglTexture=rt[K].texture}return nt}function pt(O,P,nt){return Math.floor(Math.floor(O/nt)/P)}function j(O,P,nt,W){let K=O.updateRanges;if(K.length===0)e.texSubImage2D(i.TEXTURE_2D,0,0,0,P.width,P.height,nt,W,P.data);else{K.sort((et,xt)=>et.start-xt.start);let At=0;for(let et=1;et<K.length;et++){let xt=K[At],Xt=K[et],Ht=xt.start+xt.count,Nt=pt(Xt.start,P.width,4),jt=pt(xt.start,P.width,4);Xt.start<=Ht+1&&Nt===jt&&pt(Xt.start+Xt.count-1,P.width,4)===Nt?xt.count=Math.max(xt.count,Xt.start+Xt.count-xt.start):(++At,K[At]=Xt)}K.length=At+1;let bt=i.getParameter(i.UNPACK_ROW_LENGTH),Rt=i.getParameter(i.UNPACK_SKIP_PIXELS),$=i.getParameter(i.UNPACK_SKIP_ROWS);i.pixelStorei(i.UNPACK_ROW_LENGTH,P.width);for(let et=0,xt=K.length;et<xt;et++){let Xt=K[et],Ht=Math.floor(Xt.start/4),Nt=Math.ceil(Xt.count/4),jt=Ht%P.width,Q=Math.floor(Ht/P.width),kt=Nt,Gt=1;i.pixelStorei(i.UNPACK_SKIP_PIXELS,jt),i.pixelStorei(i.UNPACK_SKIP_ROWS,Q),e.texSubImage2D(i.TEXTURE_2D,0,jt,Q,kt,Gt,nt,W,P.data)}O.clearUpdateRanges(),i.pixelStorei(i.UNPACK_ROW_LENGTH,bt),i.pixelStorei(i.UNPACK_SKIP_PIXELS,Rt),i.pixelStorei(i.UNPACK_SKIP_ROWS,$)}}function X(O,P,nt){let W=i.TEXTURE_2D;(P.isDataArrayTexture||P.isCompressedArrayTexture)&&(W=i.TEXTURE_2D_ARRAY),P.isData3DTexture&&(W=i.TEXTURE_3D);let rt=Y(O,P),K=P.source;e.bindTexture(W,O.__webglTexture,i.TEXTURE0+nt);let At=n.get(K);if(K.version!==At.__version||rt===!0){e.activeTexture(i.TEXTURE0+nt);let bt=Ne.getPrimaries(Ne.workingColorSpace),Rt=P.colorSpace===er?null:Ne.getPrimaries(P.colorSpace),$=P.colorSpace===er||bt===Rt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,$);let et=v(P.image,!1,r.maxTextureSize);et=ie(P,et);let xt=s.convert(P.format,P.colorSpace),Xt=s.convert(P.type),Ht=w(P.internalFormat,xt,Xt,P.colorSpace,P.isVideoTexture);q(W,P);let Nt,jt=P.mipmaps,Q=P.isVideoTexture!==!0,kt=At.__version===void 0||rt===!0,Gt=K.dataReady,Kt=y(P,et);if(P.isDepthTexture)Ht=g(P.format===ra,P.type),kt&&(Q?e.texStorage2D(i.TEXTURE_2D,1,Ht,et.width,et.height):e.texImage2D(i.TEXTURE_2D,0,Ht,et.width,et.height,0,xt,Xt,null));else if(P.isDataTexture)if(jt.length>0){Q&&kt&&e.texStorage2D(i.TEXTURE_2D,Kt,Ht,jt[0].width,jt[0].height);for(let zt=0,Ut=jt.length;zt<Ut;zt++)Nt=jt[zt],Q?Gt&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Nt.width,Nt.height,xt,Xt,Nt.data):e.texImage2D(i.TEXTURE_2D,zt,Ht,Nt.width,Nt.height,0,xt,Xt,Nt.data);P.generateMipmaps=!1}else Q?(kt&&e.texStorage2D(i.TEXTURE_2D,Kt,Ht,et.width,et.height),Gt&&j(P,et,xt,Xt)):e.texImage2D(i.TEXTURE_2D,0,Ht,et.width,et.height,0,xt,Xt,et.data);else if(P.isCompressedTexture)if(P.isCompressedArrayTexture){Q&&kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Ht,jt[0].width,jt[0].height,et.depth);for(let zt=0,Ut=jt.length;zt<Ut;zt++)if(Nt=jt[zt],P.format!==ri)if(xt!==null)if(Q){if(Gt)if(P.layerUpdates.size>0){let re=nd(Nt.width,Nt.height,P.format,P.type);for(let xe of P.layerUpdates){let We=Nt.data.subarray(xe*re/Nt.data.BYTES_PER_ELEMENT,(xe+1)*re/Nt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,xe,Nt.width,Nt.height,1,xt,We)}P.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Nt.width,Nt.height,et.depth,xt,Nt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,zt,Ht,Nt.width,Nt.height,et.depth,0,Nt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Q?Gt&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,zt,0,0,0,Nt.width,Nt.height,et.depth,xt,Xt,Nt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,zt,Ht,Nt.width,Nt.height,et.depth,0,xt,Xt,Nt.data)}else{Q&&kt&&e.texStorage2D(i.TEXTURE_2D,Kt,Ht,jt[0].width,jt[0].height);for(let zt=0,Ut=jt.length;zt<Ut;zt++)Nt=jt[zt],P.format!==ri?xt!==null?Q?Gt&&e.compressedTexSubImage2D(i.TEXTURE_2D,zt,0,0,Nt.width,Nt.height,xt,Nt.data):e.compressedTexImage2D(i.TEXTURE_2D,zt,Ht,Nt.width,Nt.height,0,Nt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Q?Gt&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,Nt.width,Nt.height,xt,Xt,Nt.data):e.texImage2D(i.TEXTURE_2D,zt,Ht,Nt.width,Nt.height,0,xt,Xt,Nt.data)}else if(P.isDataArrayTexture)if(Q){if(kt&&e.texStorage3D(i.TEXTURE_2D_ARRAY,Kt,Ht,et.width,et.height,et.depth),Gt)if(P.layerUpdates.size>0){let zt=nd(et.width,et.height,P.format,P.type);for(let Ut of P.layerUpdates){let re=et.data.subarray(Ut*zt/et.data.BYTES_PER_ELEMENT,(Ut+1)*zt/et.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,Ut,et.width,et.height,1,xt,Xt,re)}P.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,et.width,et.height,et.depth,xt,Xt,et.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,et.width,et.height,et.depth,0,xt,Xt,et.data);else if(P.isData3DTexture)Q?(kt&&e.texStorage3D(i.TEXTURE_3D,Kt,Ht,et.width,et.height,et.depth),Gt&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,et.width,et.height,et.depth,xt,Xt,et.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,et.width,et.height,et.depth,0,xt,Xt,et.data);else if(P.isFramebufferTexture){if(kt)if(Q)e.texStorage2D(i.TEXTURE_2D,Kt,Ht,et.width,et.height);else{let zt=et.width,Ut=et.height;for(let re=0;re<Kt;re++)e.texImage2D(i.TEXTURE_2D,re,Ht,zt,Ut,0,xt,Xt,null),zt>>=1,Ut>>=1}}else if(jt.length>0){if(Q&&kt){let zt=le(jt[0]);e.texStorage2D(i.TEXTURE_2D,Kt,Ht,zt.width,zt.height)}for(let zt=0,Ut=jt.length;zt<Ut;zt++)Nt=jt[zt],Q?Gt&&e.texSubImage2D(i.TEXTURE_2D,zt,0,0,xt,Xt,Nt):e.texImage2D(i.TEXTURE_2D,zt,Ht,xt,Xt,Nt);P.generateMipmaps=!1}else if(Q){if(kt){let zt=le(et);e.texStorage2D(i.TEXTURE_2D,Kt,Ht,zt.width,zt.height)}Gt&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,xt,Xt,et)}else e.texImage2D(i.TEXTURE_2D,0,Ht,xt,Xt,et);x(P)&&p(W),At.__version=K.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function V(O,P,nt){if(P.image.length!==6)return;let W=Y(O,P),rt=P.source;e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+nt);let K=n.get(rt);if(rt.version!==K.__version||W===!0){e.activeTexture(i.TEXTURE0+nt);let At=Ne.getPrimaries(Ne.workingColorSpace),bt=P.colorSpace===er?null:Ne.getPrimaries(P.colorSpace),Rt=P.colorSpace===er||At===bt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,P.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,P.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,P.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Rt);let $=P.isCompressedTexture||P.image[0].isCompressedTexture,et=P.image[0]&&P.image[0].isDataTexture,xt=[];for(let Ut=0;Ut<6;Ut++)!$&&!et?xt[Ut]=v(P.image[Ut],!0,r.maxCubemapSize):xt[Ut]=et?P.image[Ut].image:P.image[Ut],xt[Ut]=ie(P,xt[Ut]);let Xt=xt[0],Ht=s.convert(P.format,P.colorSpace),Nt=s.convert(P.type),jt=w(P.internalFormat,Ht,Nt,P.colorSpace),Q=P.isVideoTexture!==!0,kt=K.__version===void 0||W===!0,Gt=rt.dataReady,Kt=y(P,Xt);q(i.TEXTURE_CUBE_MAP,P);let zt;if($){Q&&kt&&e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,jt,Xt.width,Xt.height);for(let Ut=0;Ut<6;Ut++){zt=xt[Ut].mipmaps;for(let re=0;re<zt.length;re++){let xe=zt[re];P.format!==ri?Ht!==null?Q?Gt&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re,0,0,xe.width,xe.height,Ht,xe.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re,jt,xe.width,xe.height,0,xe.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Q?Gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re,0,0,xe.width,xe.height,Ht,Nt,xe.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re,jt,xe.width,xe.height,0,Ht,Nt,xe.data)}}}else{if(zt=P.mipmaps,Q&&kt){zt.length>0&&Kt++;let Ut=le(xt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,Kt,jt,Ut.width,Ut.height)}for(let Ut=0;Ut<6;Ut++)if(et){Q?Gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,xt[Ut].width,xt[Ut].height,Ht,Nt,xt[Ut].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,jt,xt[Ut].width,xt[Ut].height,0,Ht,Nt,xt[Ut].data);for(let re=0;re<zt.length;re++){let We=zt[re].image[Ut].image;Q?Gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re+1,0,0,We.width,We.height,Ht,Nt,We.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re+1,jt,We.width,We.height,0,Ht,Nt,We.data)}}else{Q?Gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,0,0,Ht,Nt,xt[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,0,jt,Ht,Nt,xt[Ut]);for(let re=0;re<zt.length;re++){let xe=zt[re];Q?Gt&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re+1,0,0,Ht,Nt,xe.image[Ut]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+Ut,re+1,jt,Ht,Nt,xe.image[Ut])}}}x(P)&&p(i.TEXTURE_CUBE_MAP),K.__version=rt.version,P.onUpdate&&P.onUpdate(P)}O.__version=P.version}function ot(O,P,nt,W,rt,K){let At=s.convert(nt.format,nt.colorSpace),bt=s.convert(nt.type),Rt=w(nt.internalFormat,At,bt,nt.colorSpace),$=n.get(P),et=n.get(nt);if(et.__renderTarget=P,!$.__hasExternalTextures){let xt=Math.max(1,P.width>>K),Xt=Math.max(1,P.height>>K);rt===i.TEXTURE_3D||rt===i.TEXTURE_2D_ARRAY?e.texImage3D(rt,K,Rt,xt,Xt,P.depth,0,At,bt,null):e.texImage2D(rt,K,Rt,xt,Xt,0,At,bt,null)}e.bindFramebuffer(i.FRAMEBUFFER,O),Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,W,rt,et.__webglTexture,0,St(P)):(rt===i.TEXTURE_2D||rt>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&rt<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,W,rt,et.__webglTexture,K),e.bindFramebuffer(i.FRAMEBUFFER,null)}function ft(O,P,nt){if(i.bindRenderbuffer(i.RENDERBUFFER,O),P.depthBuffer){let W=P.depthTexture,rt=W&&W.isDepthTexture?W.type:null,K=g(P.stencilBuffer,rt),At=P.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=St(P);Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,bt,K,P.width,P.height):nt?i.renderbufferStorageMultisample(i.RENDERBUFFER,bt,K,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,K,P.width,P.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,At,i.RENDERBUFFER,O)}else{let W=P.textures;for(let rt=0;rt<W.length;rt++){let K=W[rt],At=s.convert(K.format,K.colorSpace),bt=s.convert(K.type),Rt=w(K.internalFormat,At,bt,K.colorSpace),$=St(P);nt&&Et(P)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,$,Rt,P.width,P.height):Et(P)?a.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,$,Rt,P.width,P.height):i.renderbufferStorage(i.RENDERBUFFER,Rt,P.width,P.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function ht(O,P){if(P&&P.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,O),!(P.depthTexture&&P.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let W=n.get(P.depthTexture);W.__renderTarget=P,(!W.__webglTexture||P.depthTexture.image.width!==P.width||P.depthTexture.image.height!==P.height)&&(P.depthTexture.image.width=P.width,P.depthTexture.image.height=P.height,P.depthTexture.needsUpdate=!0),B(P.depthTexture,0);let rt=W.__webglTexture,K=St(P);if(P.depthTexture.format===zo)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,rt,0);else if(P.depthTexture.format===ra)Et(P)?a.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0,K):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,rt,0);else throw new Error("Unknown depthTexture format")}function Lt(O){let P=n.get(O),nt=O.isWebGLCubeRenderTarget===!0;if(P.__boundDepthTexture!==O.depthTexture){let W=O.depthTexture;if(P.__depthDisposeCallback&&P.__depthDisposeCallback(),W){let rt=()=>{delete P.__boundDepthTexture,delete P.__depthDisposeCallback,W.removeEventListener("dispose",rt)};W.addEventListener("dispose",rt),P.__depthDisposeCallback=rt}P.__boundDepthTexture=W}if(O.depthTexture&&!P.__autoAllocateDepthBuffer){if(nt)throw new Error("target.depthTexture not supported in Cube render targets");let W=O.texture.mipmaps;W&&W.length>0?ht(P.__webglFramebuffer[0],O):ht(P.__webglFramebuffer,O)}else if(nt){P.__webglDepthbuffer=[];for(let W=0;W<6;W++)if(e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[W]),P.__webglDepthbuffer[W]===void 0)P.__webglDepthbuffer[W]=i.createRenderbuffer(),ft(P.__webglDepthbuffer[W],O,!1);else{let rt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer[W];i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}else{let W=O.texture.mipmaps;if(W&&W.length>0?e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer[0]):e.bindFramebuffer(i.FRAMEBUFFER,P.__webglFramebuffer),P.__webglDepthbuffer===void 0)P.__webglDepthbuffer=i.createRenderbuffer(),ft(P.__webglDepthbuffer,O,!1);else{let rt=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,K=P.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,K),i.framebufferRenderbuffer(i.FRAMEBUFFER,rt,i.RENDERBUFFER,K)}}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Mt(O,P,nt){let W=n.get(O);P!==void 0&&ot(W.__webglFramebuffer,O,O.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),nt!==void 0&&Lt(O)}function D(O){let P=O.texture,nt=n.get(O),W=n.get(P);O.addEventListener("dispose",A);let rt=O.textures,K=O.isWebGLCubeRenderTarget===!0,At=rt.length>1;if(At||(W.__webglTexture===void 0&&(W.__webglTexture=i.createTexture()),W.__version=P.version,o.memory.textures++),K){nt.__webglFramebuffer=[];for(let bt=0;bt<6;bt++)if(P.mipmaps&&P.mipmaps.length>0){nt.__webglFramebuffer[bt]=[];for(let Rt=0;Rt<P.mipmaps.length;Rt++)nt.__webglFramebuffer[bt][Rt]=i.createFramebuffer()}else nt.__webglFramebuffer[bt]=i.createFramebuffer()}else{if(P.mipmaps&&P.mipmaps.length>0){nt.__webglFramebuffer=[];for(let bt=0;bt<P.mipmaps.length;bt++)nt.__webglFramebuffer[bt]=i.createFramebuffer()}else nt.__webglFramebuffer=i.createFramebuffer();if(At)for(let bt=0,Rt=rt.length;bt<Rt;bt++){let $=n.get(rt[bt]);$.__webglTexture===void 0&&($.__webglTexture=i.createTexture(),o.memory.textures++)}if(O.samples>0&&Et(O)===!1){nt.__webglMultisampledFramebuffer=i.createFramebuffer(),nt.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,nt.__webglMultisampledFramebuffer);for(let bt=0;bt<rt.length;bt++){let Rt=rt[bt];nt.__webglColorRenderbuffer[bt]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,nt.__webglColorRenderbuffer[bt]);let $=s.convert(Rt.format,Rt.colorSpace),et=s.convert(Rt.type),xt=w(Rt.internalFormat,$,et,Rt.colorSpace,O.isXRRenderTarget===!0),Xt=St(O);i.renderbufferStorageMultisample(i.RENDERBUFFER,Xt,xt,O.width,O.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+bt,i.RENDERBUFFER,nt.__webglColorRenderbuffer[bt])}i.bindRenderbuffer(i.RENDERBUFFER,null),O.depthBuffer&&(nt.__webglDepthRenderbuffer=i.createRenderbuffer(),ft(nt.__webglDepthRenderbuffer,O,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(K){e.bindTexture(i.TEXTURE_CUBE_MAP,W.__webglTexture),q(i.TEXTURE_CUBE_MAP,P);for(let bt=0;bt<6;bt++)if(P.mipmaps&&P.mipmaps.length>0)for(let Rt=0;Rt<P.mipmaps.length;Rt++)ot(nt.__webglFramebuffer[bt][Rt],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,Rt);else ot(nt.__webglFramebuffer[bt],O,P,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+bt,0);x(P)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(At){for(let bt=0,Rt=rt.length;bt<Rt;bt++){let $=rt[bt],et=n.get($),xt=i.TEXTURE_2D;(O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(xt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(xt,et.__webglTexture),q(xt,$),ot(nt.__webglFramebuffer,O,$,i.COLOR_ATTACHMENT0+bt,xt,0),x($)&&p(xt)}e.unbindTexture()}else{let bt=i.TEXTURE_2D;if((O.isWebGL3DRenderTarget||O.isWebGLArrayRenderTarget)&&(bt=O.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(bt,W.__webglTexture),q(bt,P),P.mipmaps&&P.mipmaps.length>0)for(let Rt=0;Rt<P.mipmaps.length;Rt++)ot(nt.__webglFramebuffer[Rt],O,P,i.COLOR_ATTACHMENT0,bt,Rt);else ot(nt.__webglFramebuffer,O,P,i.COLOR_ATTACHMENT0,bt,0);x(P)&&p(bt),e.unbindTexture()}O.depthBuffer&&Lt(O)}function ct(O){let P=O.textures;for(let nt=0,W=P.length;nt<W;nt++){let rt=P[nt];if(x(rt)){let K=b(O),At=n.get(rt).__webglTexture;e.bindTexture(K,At),p(K),e.unbindTexture()}}}let mt=[],Pt=[];function it(O){if(O.samples>0){if(Et(O)===!1){let P=O.textures,nt=O.width,W=O.height,rt=i.COLOR_BUFFER_BIT,K=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,At=n.get(O),bt=P.length>1;if(bt)for(let $=0;$<P.length;$++)e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,At.__webglMultisampledFramebuffer);let Rt=O.texture.mipmaps;Rt&&Rt.length>0?e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer[0]):e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglFramebuffer);for(let $=0;$<P.length;$++){if(O.resolveDepthBuffer&&(O.depthBuffer&&(rt|=i.DEPTH_BUFFER_BIT),O.stencilBuffer&&O.resolveStencilBuffer&&(rt|=i.STENCIL_BUFFER_BIT)),bt){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,At.__webglColorRenderbuffer[$]);let et=n.get(P[$]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,et,0)}i.blitFramebuffer(0,0,nt,W,0,0,nt,W,rt,i.NEAREST),l===!0&&(mt.length=0,Pt.length=0,mt.push(i.COLOR_ATTACHMENT0+$),O.depthBuffer&&O.resolveDepthBuffer===!1&&(mt.push(K),Pt.push(K),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,Pt)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,mt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),bt)for(let $=0;$<P.length;$++){e.bindFramebuffer(i.FRAMEBUFFER,At.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.RENDERBUFFER,At.__webglColorRenderbuffer[$]);let et=n.get(P[$]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,At.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+$,i.TEXTURE_2D,et,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,At.__webglMultisampledFramebuffer)}else if(O.depthBuffer&&O.resolveDepthBuffer===!1&&l){let P=O.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[P])}}}function St(O){return Math.min(r.maxSamples,O.samples)}function Et(O){let P=n.get(O);return O.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&P.__useRenderToTexture!==!1}function Tt(O){let P=o.render.frame;u.get(O)!==P&&(u.set(O,P),O.update())}function ie(O,P){let nt=O.colorSpace,W=O.format,rt=O.type;return O.isCompressedTexture===!0||O.isVideoTexture===!0||nt!==zs&&nt!==er&&(Ne.getTransfer(nt)===je?(W!==ri||rt!==Qi)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",nt)),P}function le(O){return typeof HTMLImageElement<"u"&&O instanceof HTMLImageElement?(c.width=O.naturalWidth||O.width,c.height=O.naturalHeight||O.height):typeof VideoFrame<"u"&&O instanceof VideoFrame?(c.width=O.displayWidth,c.height=O.displayHeight):(c.width=O.width,c.height=O.height),c}this.allocateTextureUnit=C,this.resetTextureUnits=R,this.setTexture2D=B,this.setTexture2DArray=U,this.setTexture3D=k,this.setTextureCube=z,this.rebindTextures=Mt,this.setupRenderTarget=D,this.updateRenderTargetMipmap=ct,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Lt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Et}function K3(i,t){function e(n,r=er){let s,o=Ne.getTransfer(r);if(n===Qi)return i.UNSIGNED_BYTE;if(n===Ef)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Cf)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Wh)return i.UNSIGNED_INT_10F_11F_11F_REV;if(n===Vh)return i.BYTE;if(n===Gh)return i.SHORT;if(n===ea)return i.UNSIGNED_SHORT;if(n===Af)return i.INT;if(n===mr)return i.UNSIGNED_INT;if(n===tr)return i.FLOAT;if(n===na)return i.HALF_FLOAT;if(n===Xh)return i.ALPHA;if(n===qh)return i.RGB;if(n===ri)return i.RGBA;if(n===zo)return i.DEPTH_COMPONENT;if(n===ra)return i.DEPTH_STENCIL;if(n===gr)return i.RED;if(n===Rf)return i.RED_INTEGER;if(n===Yh)return i.RG;if(n===If)return i.RG_INTEGER;if(n===Pf)return i.RGBA_INTEGER;if(n===Tl||n===Al||n===El||n===Cl)if(o===je)if(s=t.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(n===Tl)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Al)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===El)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Cl)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=t.get("WEBGL_compressed_texture_s3tc"),s!==null){if(n===Tl)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Al)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===El)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Cl)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Df||n===Lf||n===Uf||n===Ff)if(s=t.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(n===Df)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Lf)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Uf)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Ff)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Nf||n===Bf||n===Of)if(s=t.get("WEBGL_compressed_texture_etc"),s!==null){if(n===Nf||n===Bf)return o===je?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(n===Of)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zf||n===kf||n===Vf||n===Gf||n===Hf||n===Wf||n===Xf||n===qf||n===Yf||n===Zf||n===Jf||n===$f||n===Kf||n===jf)if(s=t.get("WEBGL_compressed_texture_astc"),s!==null){if(n===zf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===kf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Vf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Gf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Hf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Wf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Xf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===qf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Yf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Zf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Jf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===$f)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Kf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===jf)return o===je?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Qf||n===tu||n===eu)if(s=t.get("EXT_texture_compression_bptc"),s!==null){if(n===Qf)return o===je?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===tu)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===eu)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===nu||n===iu||n===ru||n===su)if(s=t.get("EXT_texture_compression_rgtc"),s!==null){if(n===nu)return s.COMPRESSED_RED_RGTC1_EXT;if(n===iu)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ru)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===su)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ia?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var j3=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Q3=`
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

}`,md=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e){if(this.texture===null){let n=new gl(t.texture);(t.depthNear!==e.depthNear||t.depthFar!==e.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=n}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Ee({vertexShader:j3,fragmentShader:Q3,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ce(new Qe(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gd=class extends Ur{constructor(t,e){super();let n=this,r=null,s=1,o=null,a="local-floor",l=1,c=null,u=null,f=null,m=null,h=null,d=null,v=typeof XRWebGLBinding<"u",x=new md,p={},b=e.getContextAttributes(),w=null,g=null,y=[],M=[],A=new Yt,T=null,_=new Gn;_.viewport=new Ke;let S=new Gn;S.viewport=new Ke;let E=[_,S],R=new mf,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let V=y[X];return V===void 0&&(V=new Xo,y[X]=V),V.getTargetRaySpace()},this.getControllerGrip=function(X){let V=y[X];return V===void 0&&(V=new Xo,y[X]=V),V.getGripSpace()},this.getHand=function(X){let V=y[X];return V===void 0&&(V=new Xo,y[X]=V),V.getHandSpace()};function B(X){let V=M.indexOf(X.inputSource);if(V===-1)return;let ot=y[V];ot!==void 0&&(ot.update(X.inputSource,X.frame,c||o),ot.dispatchEvent({type:X.type,data:X.inputSource}))}function U(){r.removeEventListener("select",B),r.removeEventListener("selectstart",B),r.removeEventListener("selectend",B),r.removeEventListener("squeeze",B),r.removeEventListener("squeezestart",B),r.removeEventListener("squeezeend",B),r.removeEventListener("end",U),r.removeEventListener("inputsourceschange",k);for(let X=0;X<y.length;X++){let V=M[X];V!==null&&(M[X]=null,y[X].disconnect(V))}C=null,I=null,x.reset();for(let X in p)delete p[X];t.setRenderTarget(w),h=null,m=null,f=null,r=null,g=null,j.stop(),n.isPresenting=!1,t.setPixelRatio(T),t.setSize(A.width,A.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){s=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){a=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||o},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return m!==null?m:h},this.getBinding=function(){return f===null&&v&&(f=new XRWebGLBinding(r,e)),f},this.getFrame=function(){return d},this.getSession=function(){return r},this.setSession=async function(X){if(r=X,r!==null){if(w=t.getRenderTarget(),r.addEventListener("select",B),r.addEventListener("selectstart",B),r.addEventListener("selectend",B),r.addEventListener("squeeze",B),r.addEventListener("squeezestart",B),r.addEventListener("squeezeend",B),r.addEventListener("end",U),r.addEventListener("inputsourceschange",k),b.xrCompatible!==!0&&await e.makeXRCompatible(),T=t.getPixelRatio(),t.getSize(A),v&&"createProjectionLayer"in XRWebGLBinding.prototype){let ot=null,ft=null,ht=null;b.depth&&(ht=b.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,ot=b.stencil?ra:zo,ft=b.stencil?ia:mr);let Lt={colorFormat:e.RGBA8,depthFormat:ht,scaleFactor:s};f=this.getBinding(),m=f.createProjectionLayer(Lt),r.updateRenderState({layers:[m]}),t.setPixelRatio(1),t.setSize(m.textureWidth,m.textureHeight,!1),g=new Ui(m.textureWidth,m.textureHeight,{format:ri,type:Qi,depthTexture:new ks(m.textureWidth,m.textureHeight,ft,void 0,void 0,void 0,void 0,void 0,void 0,ot),stencilBuffer:b.stencil,colorSpace:t.outputColorSpace,samples:b.antialias?4:0,resolveDepthBuffer:m.ignoreDepthValues===!1,resolveStencilBuffer:m.ignoreDepthValues===!1})}else{let ot={antialias:b.antialias,alpha:!0,depth:b.depth,stencil:b.stencil,framebufferScaleFactor:s};h=new XRWebGLLayer(r,e,ot),r.updateRenderState({baseLayer:h}),t.setPixelRatio(1),t.setSize(h.framebufferWidth,h.framebufferHeight,!1),g=new Ui(h.framebufferWidth,h.framebufferHeight,{format:ri,type:Qi,colorSpace:t.outputColorSpace,stencilBuffer:b.stencil,resolveDepthBuffer:h.ignoreDepthValues===!1,resolveStencilBuffer:h.ignoreDepthValues===!1})}g.isXRRenderTarget=!0,this.setFoveation(l),c=null,o=await r.requestReferenceSpace(a),j.setContext(r),j.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function k(X){for(let V=0;V<X.removed.length;V++){let ot=X.removed[V],ft=M.indexOf(ot);ft>=0&&(M[ft]=null,y[ft].disconnect(ot))}for(let V=0;V<X.added.length;V++){let ot=X.added[V],ft=M.indexOf(ot);if(ft===-1){for(let Lt=0;Lt<y.length;Lt++)if(Lt>=M.length){M.push(ot),ft=Lt;break}else if(M[Lt]===null){M[Lt]=ot,ft=Lt;break}if(ft===-1)break}let ht=y[ft];ht&&ht.connect(ot)}}let z=new G,Z=new G;function N(X,V,ot){z.setFromMatrixPosition(V.matrixWorld),Z.setFromMatrixPosition(ot.matrixWorld);let ft=z.distanceTo(Z),ht=V.projectionMatrix.elements,Lt=ot.projectionMatrix.elements,Mt=ht[14]/(ht[10]-1),D=ht[14]/(ht[10]+1),ct=(ht[9]+1)/ht[5],mt=(ht[9]-1)/ht[5],Pt=(ht[8]-1)/ht[0],it=(Lt[8]+1)/Lt[0],St=Mt*Pt,Et=Mt*it,Tt=ft/(-Pt+it),ie=Tt*-Pt;if(V.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(ie),X.translateZ(Tt),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),ht[10]===-1)X.projectionMatrix.copy(V.projectionMatrix),X.projectionMatrixInverse.copy(V.projectionMatrixInverse);else{let le=Mt+Tt,O=D+Tt,P=St-ie,nt=Et+(ft-ie),W=ct*D/O*le,rt=mt*D/O*le;X.projectionMatrix.makePerspective(P,nt,W,rt,le,O),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function J(X,V){V===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(V.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(r===null)return;let V=X.near,ot=X.far;x.texture!==null&&(x.depthNear>0&&(V=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),R.near=S.near=_.near=V,R.far=S.far=_.far=ot,(C!==R.near||I!==R.far)&&(r.updateRenderState({depthNear:R.near,depthFar:R.far}),C=R.near,I=R.far),R.layers.mask=X.layers.mask|6,_.layers.mask=R.layers.mask&3,S.layers.mask=R.layers.mask&5;let ft=X.parent,ht=R.cameras;J(R,ft);for(let Lt=0;Lt<ht.length;Lt++)J(ht[Lt],ft);ht.length===2?N(R,_,S):R.projectionMatrix.copy(_.projectionMatrix),q(X,R,ft)};function q(X,V,ot){ot===null?X.matrix.copy(V.matrixWorld):(X.matrix.copy(ot.matrixWorld),X.matrix.invert(),X.matrix.multiply(V.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(V.projectionMatrix),X.projectionMatrixInverse.copy(V.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=ko*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return R},this.getFoveation=function(){if(!(m===null&&h===null))return l},this.setFoveation=function(X){l=X,m!==null&&(m.fixedFoveation=X),h!==null&&h.fixedFoveation!==void 0&&(h.fixedFoveation=X)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(R)},this.getCameraTexture=function(X){return p[X]};let Y=null;function pt(X,V){if(u=V.getViewerPose(c||o),d=V,u!==null){let ot=u.views;h!==null&&(t.setRenderTargetFramebuffer(g,h.framebuffer),t.setRenderTarget(g));let ft=!1;ot.length!==R.cameras.length&&(R.cameras.length=0,ft=!0);for(let D=0;D<ot.length;D++){let ct=ot[D],mt=null;if(h!==null)mt=h.getViewport(ct);else{let it=f.getViewSubImage(m,ct);mt=it.viewport,D===0&&(t.setRenderTargetTextures(g,it.colorTexture,it.depthStencilTexture),t.setRenderTarget(g))}let Pt=E[D];Pt===void 0&&(Pt=new Gn,Pt.layers.enable(D),Pt.viewport=new Ke,E[D]=Pt),Pt.matrix.fromArray(ct.transform.matrix),Pt.matrix.decompose(Pt.position,Pt.quaternion,Pt.scale),Pt.projectionMatrix.fromArray(ct.projectionMatrix),Pt.projectionMatrixInverse.copy(Pt.projectionMatrix).invert(),Pt.viewport.set(mt.x,mt.y,mt.width,mt.height),D===0&&(R.matrix.copy(Pt.matrix),R.matrix.decompose(R.position,R.quaternion,R.scale)),ft===!0&&R.cameras.push(Pt)}let ht=r.enabledFeatures;if(ht&&ht.includes("depth-sensing")&&r.depthUsage=="gpu-optimized"&&v){f=n.getBinding();let D=f.getDepthInformation(ot[0]);D&&D.isValid&&D.texture&&x.init(D,r.renderState)}if(ht&&ht.includes("camera-access")&&v){t.state.unbindTexture(),f=n.getBinding();for(let D=0;D<ot.length;D++){let ct=ot[D].camera;if(ct){let mt=p[ct];mt||(mt=new gl,p[ct]=mt);let Pt=f.getCameraImage(ct);mt.sourceTexture=Pt}}}}for(let ot=0;ot<y.length;ot++){let ft=M[ot],ht=y[ot];ft!==null&&ht!==void 0&&ht.update(ft,V,c||o)}Y&&Y(X,V),V.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:V}),d=null}let j=new m1;j.setAnimationLoop(pt),this.setAnimationLoop=function(X){Y=X},this.dispose=function(){}}},Ks=new Fn,t_=new Pe;function e_(i,t){function e(x,p){x.matrixAutoUpdate===!0&&x.updateMatrix(),p.value.copy(x.matrix)}function n(x,p){p.color.getRGB(x.fogColor.value,jh(i)),p.isFog?(x.fogNear.value=p.near,x.fogFar.value=p.far):p.isFogExp2&&(x.fogDensity.value=p.density)}function r(x,p,b,w,g){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(x,p):p.isMeshToonMaterial?(s(x,p),f(x,p)):p.isMeshPhongMaterial?(s(x,p),u(x,p)):p.isMeshStandardMaterial?(s(x,p),m(x,p),p.isMeshPhysicalMaterial&&h(x,p,g)):p.isMeshMatcapMaterial?(s(x,p),d(x,p)):p.isMeshDepthMaterial?s(x,p):p.isMeshDistanceMaterial?(s(x,p),v(x,p)):p.isMeshNormalMaterial?s(x,p):p.isLineBasicMaterial?(o(x,p),p.isLineDashedMaterial&&a(x,p)):p.isPointsMaterial?l(x,p,b,w):p.isSpriteMaterial?c(x,p):p.isShadowMaterial?(x.color.value.copy(p.color),x.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(x,p){x.opacity.value=p.opacity,p.color&&x.diffuse.value.copy(p.color),p.emissive&&x.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.bumpMap&&(x.bumpMap.value=p.bumpMap,e(p.bumpMap,x.bumpMapTransform),x.bumpScale.value=p.bumpScale,p.side===Hn&&(x.bumpScale.value*=-1)),p.normalMap&&(x.normalMap.value=p.normalMap,e(p.normalMap,x.normalMapTransform),x.normalScale.value.copy(p.normalScale),p.side===Hn&&x.normalScale.value.negate()),p.displacementMap&&(x.displacementMap.value=p.displacementMap,e(p.displacementMap,x.displacementMapTransform),x.displacementScale.value=p.displacementScale,x.displacementBias.value=p.displacementBias),p.emissiveMap&&(x.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,x.emissiveMapTransform)),p.specularMap&&(x.specularMap.value=p.specularMap,e(p.specularMap,x.specularMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest);let b=t.get(p),w=b.envMap,g=b.envMapRotation;w&&(x.envMap.value=w,Ks.copy(g),Ks.x*=-1,Ks.y*=-1,Ks.z*=-1,w.isCubeTexture&&w.isRenderTargetTexture===!1&&(Ks.y*=-1,Ks.z*=-1),x.envMapRotation.value.setFromMatrix4(t_.makeRotationFromEuler(Ks)),x.flipEnvMap.value=w.isCubeTexture&&w.isRenderTargetTexture===!1?-1:1,x.reflectivity.value=p.reflectivity,x.ior.value=p.ior,x.refractionRatio.value=p.refractionRatio),p.lightMap&&(x.lightMap.value=p.lightMap,x.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,x.lightMapTransform)),p.aoMap&&(x.aoMap.value=p.aoMap,x.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,x.aoMapTransform))}function o(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform))}function a(x,p){x.dashSize.value=p.dashSize,x.totalSize.value=p.dashSize+p.gapSize,x.scale.value=p.scale}function l(x,p,b,w){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.size.value=p.size*b,x.scale.value=w*.5,p.map&&(x.map.value=p.map,e(p.map,x.uvTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function c(x,p){x.diffuse.value.copy(p.color),x.opacity.value=p.opacity,x.rotation.value=p.rotation,p.map&&(x.map.value=p.map,e(p.map,x.mapTransform)),p.alphaMap&&(x.alphaMap.value=p.alphaMap,e(p.alphaMap,x.alphaMapTransform)),p.alphaTest>0&&(x.alphaTest.value=p.alphaTest)}function u(x,p){x.specular.value.copy(p.specular),x.shininess.value=Math.max(p.shininess,1e-4)}function f(x,p){p.gradientMap&&(x.gradientMap.value=p.gradientMap)}function m(x,p){x.metalness.value=p.metalness,p.metalnessMap&&(x.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,x.metalnessMapTransform)),x.roughness.value=p.roughness,p.roughnessMap&&(x.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,x.roughnessMapTransform)),p.envMap&&(x.envMapIntensity.value=p.envMapIntensity)}function h(x,p,b){x.ior.value=p.ior,p.sheen>0&&(x.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),x.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(x.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,x.sheenColorMapTransform)),p.sheenRoughnessMap&&(x.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,x.sheenRoughnessMapTransform))),p.clearcoat>0&&(x.clearcoat.value=p.clearcoat,x.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(x.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,x.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(x.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,x.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(x.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,x.clearcoatNormalMapTransform),x.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Hn&&x.clearcoatNormalScale.value.negate())),p.dispersion>0&&(x.dispersion.value=p.dispersion),p.iridescence>0&&(x.iridescence.value=p.iridescence,x.iridescenceIOR.value=p.iridescenceIOR,x.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],x.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(x.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,x.iridescenceMapTransform)),p.iridescenceThicknessMap&&(x.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,x.iridescenceThicknessMapTransform))),p.transmission>0&&(x.transmission.value=p.transmission,x.transmissionSamplerMap.value=b.texture,x.transmissionSamplerSize.value.set(b.width,b.height),p.transmissionMap&&(x.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,x.transmissionMapTransform)),x.thickness.value=p.thickness,p.thicknessMap&&(x.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,x.thicknessMapTransform)),x.attenuationDistance.value=p.attenuationDistance,x.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(x.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(x.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,x.anisotropyMapTransform))),x.specularIntensity.value=p.specularIntensity,x.specularColor.value.copy(p.specularColor),p.specularColorMap&&(x.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,x.specularColorMapTransform)),p.specularIntensityMap&&(x.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,x.specularIntensityMapTransform))}function d(x,p){p.matcap&&(x.matcap.value=p.matcap)}function v(x,p){let b=t.get(p).light;x.referencePosition.value.setFromMatrixPosition(b.matrixWorld),x.nearDistance.value=b.shadow.camera.near,x.farDistance.value=b.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:r}}function n_(i,t,e,n){let r={},s={},o=[],a=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(b,w){let g=w.program;n.uniformBlockBinding(b,g)}function c(b,w){let g=r[b.id];g===void 0&&(d(b),g=u(b),r[b.id]=g,b.addEventListener("dispose",x));let y=w.program;n.updateUBOMapping(b,y);let M=t.render.frame;s[b.id]!==M&&(m(b),s[b.id]=M)}function u(b){let w=f();b.__bindingPointIndex=w;let g=i.createBuffer(),y=b.__size,M=b.usage;return i.bindBuffer(i.UNIFORM_BUFFER,g),i.bufferData(i.UNIFORM_BUFFER,y,M),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,w,g),g}function f(){for(let b=0;b<a;b++)if(o.indexOf(b)===-1)return o.push(b),b;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function m(b){let w=r[b.id],g=b.uniforms,y=b.__cache;i.bindBuffer(i.UNIFORM_BUFFER,w);for(let M=0,A=g.length;M<A;M++){let T=Array.isArray(g[M])?g[M]:[g[M]];for(let _=0,S=T.length;_<S;_++){let E=T[_];if(h(E,M,_,y)===!0){let R=E.__offset,C=Array.isArray(E.value)?E.value:[E.value],I=0;for(let B=0;B<C.length;B++){let U=C[B],k=v(U);typeof U=="number"||typeof U=="boolean"?(E.__data[0]=U,i.bufferSubData(i.UNIFORM_BUFFER,R+I,E.__data)):U.isMatrix3?(E.__data[0]=U.elements[0],E.__data[1]=U.elements[1],E.__data[2]=U.elements[2],E.__data[3]=0,E.__data[4]=U.elements[3],E.__data[5]=U.elements[4],E.__data[6]=U.elements[5],E.__data[7]=0,E.__data[8]=U.elements[6],E.__data[9]=U.elements[7],E.__data[10]=U.elements[8],E.__data[11]=0):(U.toArray(E.__data,I),I+=k.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,R,E.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function h(b,w,g,y){let M=b.value,A=w+"_"+g;if(y[A]===void 0)return typeof M=="number"||typeof M=="boolean"?y[A]=M:y[A]=M.clone(),!0;{let T=y[A];if(typeof M=="number"||typeof M=="boolean"){if(T!==M)return y[A]=M,!0}else if(T.equals(M)===!1)return T.copy(M),!0}return!1}function d(b){let w=b.uniforms,g=0,y=16;for(let A=0,T=w.length;A<T;A++){let _=Array.isArray(w[A])?w[A]:[w[A]];for(let S=0,E=_.length;S<E;S++){let R=_[S],C=Array.isArray(R.value)?R.value:[R.value];for(let I=0,B=C.length;I<B;I++){let U=C[I],k=v(U),z=g%y,Z=z%k.boundary,N=z+Z;g+=Z,N!==0&&y-N<k.storage&&(g+=y-N),R.__data=new Float32Array(k.storage/Float32Array.BYTES_PER_ELEMENT),R.__offset=g,g+=k.storage}}}let M=g%y;return M>0&&(g+=y-M),b.__size=g,b.__cache={},this}function v(b){let w={boundary:0,storage:0};return typeof b=="number"||typeof b=="boolean"?(w.boundary=4,w.storage=4):b.isVector2?(w.boundary=8,w.storage=8):b.isVector3||b.isColor?(w.boundary=16,w.storage=12):b.isVector4?(w.boundary=16,w.storage=16):b.isMatrix3?(w.boundary=48,w.storage=48):b.isMatrix4?(w.boundary=64,w.storage=64):b.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",b),w}function x(b){let w=b.target;w.removeEventListener("dispose",x);let g=o.indexOf(w.__bindingPointIndex);o.splice(g,1),i.deleteBuffer(r[w.id]),delete r[w.id],delete s[w.id]}function p(){for(let b in r)i.deleteBuffer(r[b]);o=[],r={},s={}}return{bind:l,update:c,dispose:p}}var Il=class{constructor(t={}){let{canvas:e=k0(),context:n=null,depth:r=!0,stencil:s=!1,alpha:o=!1,antialias:a=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:f=!1,reversedDepthBuffer:m=!1}=t;this.isWebGLRenderer=!0;let h;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");h=n.getContextAttributes().alpha}else h=o;let d=new Uint32Array(4),v=new Int32Array(4),x=null,p=null,b=[],w=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this.toneMapping=Br,this.toneMappingExposure=1,this.transmissionResolutionScale=1;let g=this,y=!1;this._outputColorSpace=qe;let M=0,A=0,T=null,_=-1,S=null,E=new Ke,R=new Ke,C=null,I=new se(0),B=0,U=e.width,k=e.height,z=1,Z=null,N=null,J=new Ke(0,0,U,k),q=new Ke(0,0,U,k),Y=!1,pt=new Jo,j=!1,X=!1,V=new Pe,ot=new G,ft=new Ke,ht={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},Lt=!1;function Mt(){return T===null?z:1}let D=n;function ct(F,tt){return e.getContext(F,tt)}try{let F={alpha:!0,depth:r,stencil:s,antialias:a,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:f};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${"180"}`),e.addEventListener("webglcontextlost",Gt,!1),e.addEventListener("webglcontextrestored",Kt,!1),e.addEventListener("webglcontextcreationerror",zt,!1),D===null){let tt="webgl2";if(D=ct(tt,F),D===null)throw ct(tt)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(F){throw console.error("THREE.WebGLRenderer: "+F.message),F}let mt,Pt,it,St,Et,Tt,ie,le,O,P,nt,W,rt,K,At,bt,Rt,$,et,xt,Xt,Ht,Nt,jt;function Q(){mt=new _y(D),mt.init(),Ht=new K3(D,mt),Pt=new dy(D,mt,t,Ht),it=new J3(D,mt),Pt.reversedDepthBuffer&&m&&it.buffers.depth.setReversed(!0),St=new Sy(D),Et=new N3,Tt=new $3(D,mt,it,Et,Pt,Ht,St),ie=new my(g),le=new yy(g),O=new R2(D),Nt=new uy(D,O),P=new by(D,O,St,Nt),nt=new Ty(D,P,O,St),et=new wy(D,Pt,Tt),bt=new py(Et),W=new F3(g,ie,le,mt,Pt,Nt,bt),rt=new e_(g,Et),K=new O3,At=new W3(mt),$=new fy(g,ie,le,it,nt,h,l),Rt=new Y3(g,nt,Pt),jt=new n_(D,St,Pt,it),xt=new hy(D,mt,St),Xt=new My(D,mt,St),St.programs=W.programs,g.capabilities=Pt,g.extensions=mt,g.properties=Et,g.renderLists=K,g.shadowMap=Rt,g.state=it,g.info=St}Q();let kt=new gd(g,D);this.xr=kt,this.getContext=function(){return D},this.getContextAttributes=function(){return D.getContextAttributes()},this.forceContextLoss=function(){let F=mt.get("WEBGL_lose_context");F&&F.loseContext()},this.forceContextRestore=function(){let F=mt.get("WEBGL_lose_context");F&&F.restoreContext()},this.getPixelRatio=function(){return z},this.setPixelRatio=function(F){F!==void 0&&(z=F,this.setSize(U,k,!1))},this.getSize=function(F){return F.set(U,k)},this.setSize=function(F,tt,dt=!0){if(kt.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}U=F,k=tt,e.width=Math.floor(F*z),e.height=Math.floor(tt*z),dt===!0&&(e.style.width=F+"px",e.style.height=tt+"px"),this.setViewport(0,0,F,tt)},this.getDrawingBufferSize=function(F){return F.set(U*z,k*z).floor()},this.setDrawingBufferSize=function(F,tt,dt){U=F,k=tt,z=dt,e.width=Math.floor(F*dt),e.height=Math.floor(tt*dt),this.setViewport(0,0,F,tt)},this.getCurrentViewport=function(F){return F.copy(E)},this.getViewport=function(F){return F.copy(J)},this.setViewport=function(F,tt,dt,ut){F.isVector4?J.set(F.x,F.y,F.z,F.w):J.set(F,tt,dt,ut),it.viewport(E.copy(J).multiplyScalar(z).round())},this.getScissor=function(F){return F.copy(q)},this.setScissor=function(F,tt,dt,ut){F.isVector4?q.set(F.x,F.y,F.z,F.w):q.set(F,tt,dt,ut),it.scissor(R.copy(q).multiplyScalar(z).round())},this.getScissorTest=function(){return Y},this.setScissorTest=function(F){it.setScissorTest(Y=F)},this.setOpaqueSort=function(F){Z=F},this.setTransparentSort=function(F){N=F},this.getClearColor=function(F){return F.copy($.getClearColor())},this.setClearColor=function(){$.setClearColor(...arguments)},this.getClearAlpha=function(){return $.getClearAlpha()},this.setClearAlpha=function(){$.setClearAlpha(...arguments)},this.clear=function(F=!0,tt=!0,dt=!0){let ut=0;if(F){let st=!1;if(T!==null){let Ft=T.texture.format;st=Ft===Pf||Ft===If||Ft===Rf}if(st){let Ft=T.texture.type,Wt=Ft===Qi||Ft===mr||Ft===ea||Ft===ia||Ft===Ef||Ft===Cf,$t=$.getClearColor(),Qt=$.getClearAlpha(),de=$t.r,pe=$t.g,fe=$t.b;Wt?(d[0]=de,d[1]=pe,d[2]=fe,d[3]=Qt,D.clearBufferuiv(D.COLOR,0,d)):(v[0]=de,v[1]=pe,v[2]=fe,v[3]=Qt,D.clearBufferiv(D.COLOR,0,v))}else ut|=D.COLOR_BUFFER_BIT}tt&&(ut|=D.DEPTH_BUFFER_BIT),dt&&(ut|=D.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),D.clear(ut)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",Gt,!1),e.removeEventListener("webglcontextrestored",Kt,!1),e.removeEventListener("webglcontextcreationerror",zt,!1),$.dispose(),K.dispose(),At.dispose(),Et.dispose(),ie.dispose(),le.dispose(),nt.dispose(),Nt.dispose(),jt.dispose(),W.dispose(),kt.dispose(),kt.removeEventListener("sessionstart",H),kt.removeEventListener("sessionend",gt),lt.stop()};function Gt(F){F.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),y=!0}function Kt(){console.log("THREE.WebGLRenderer: Context Restored."),y=!1;let F=St.autoReset,tt=Rt.enabled,dt=Rt.autoUpdate,ut=Rt.needsUpdate,st=Rt.type;Q(),St.autoReset=F,Rt.enabled=tt,Rt.autoUpdate=dt,Rt.needsUpdate=ut,Rt.type=st}function zt(F){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",F.statusMessage)}function Ut(F){let tt=F.target;tt.removeEventListener("dispose",Ut),re(tt)}function re(F){xe(F),Et.remove(F)}function xe(F){let tt=Et.get(F).programs;tt!==void 0&&(tt.forEach(function(dt){W.releaseProgram(dt)}),F.isShaderMaterial&&W.releaseShaderCache(F))}this.renderBufferDirect=function(F,tt,dt,ut,st,Ft){tt===null&&(tt=ht);let Wt=st.isMesh&&st.matrixWorld.determinant()<0,$t=Ct(F,tt,dt,ut,st);it.setMaterial(ut,Wt);let Qt=dt.index,de=1;if(ut.wireframe===!0){if(Qt=P.getWireframeAttribute(dt),Qt===void 0)return;de=2}let pe=dt.drawRange,fe=dt.attributes.position,Me=pe.start*de,Fe=(pe.start+pe.count)*de;Ft!==null&&(Me=Math.max(Me,Ft.start*de),Fe=Math.min(Fe,(Ft.start+Ft.count)*de)),Qt!==null?(Me=Math.max(Me,0),Fe=Math.min(Fe,Qt.count)):fe!=null&&(Me=Math.max(Me,0),Fe=Math.min(Fe,fe.count));let tn=Fe-Me;if(tn<0||tn===1/0)return;Nt.setup(st,ut,$t,dt,Qt);let Ve,Xe=xt;if(Qt!==null&&(Ve=O.get(Qt),Xe=Xt,Xe.setIndex(Ve)),st.isMesh)ut.wireframe===!0?(it.setLineWidth(ut.wireframeLinewidth*Mt()),Xe.setMode(D.LINES)):Xe.setMode(D.TRIANGLES);else if(st.isLine){let me=ut.linewidth;me===void 0&&(me=1),it.setLineWidth(me*Mt()),st.isLineSegments?Xe.setMode(D.LINES):st.isLineLoop?Xe.setMode(D.LINE_LOOP):Xe.setMode(D.LINE_STRIP)}else st.isPoints?Xe.setMode(D.POINTS):st.isSprite&&Xe.setMode(D.TRIANGLES);if(st.isBatchedMesh)if(st._multiDrawInstances!==null)Go("THREE.WebGLRenderer: renderMultiDrawInstances has been deprecated and will be removed in r184. Append to renderMultiDraw arguments and use indirection."),Xe.renderMultiDrawInstances(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount,st._multiDrawInstances);else if(mt.get("WEBGL_multi_draw"))Xe.renderMultiDraw(st._multiDrawStarts,st._multiDrawCounts,st._multiDrawCount);else{let me=st._multiDrawStarts,dn=st._multiDrawCounts,ze=st._multiDrawCount,gi=Qt?O.get(Qt).bytesPerElement:1,vo=Et.get(ut).currentProgram.getUniforms();for(let xi=0;xi<ze;xi++)vo.setValue(D,"_gl_DrawID",xi),Xe.render(me[xi]/gi,dn[xi])}else if(st.isInstancedMesh)Xe.renderInstances(Me,tn,st.count);else if(dt.isInstancedBufferGeometry){let me=dt._maxInstanceCount!==void 0?dt._maxInstanceCount:1/0,dn=Math.min(dt.instanceCount,me);Xe.renderInstances(Me,tn,dn)}else Xe.render(Me,tn)};function We(F,tt,dt){F.transparent===!0&&F.side===Re&&F.forceSinglePass===!1?(F.side=Hn,F.needsUpdate=!0,Bt(F,tt,dt),F.side=ji,F.needsUpdate=!0,Bt(F,tt,dt),F.side=Re):Bt(F,tt,dt)}this.compile=function(F,tt,dt=null){dt===null&&(dt=F),p=At.get(dt),p.init(tt),w.push(p),dt.traverseVisible(function(st){st.isLight&&st.layers.test(tt.layers)&&(p.pushLight(st),st.castShadow&&p.pushShadow(st))}),F!==dt&&F.traverseVisible(function(st){st.isLight&&st.layers.test(tt.layers)&&(p.pushLight(st),st.castShadow&&p.pushShadow(st))}),p.setupLights();let ut=new Set;return F.traverse(function(st){if(!(st.isMesh||st.isPoints||st.isLine||st.isSprite))return;let Ft=st.material;if(Ft)if(Array.isArray(Ft))for(let Wt=0;Wt<Ft.length;Wt++){let $t=Ft[Wt];We($t,dt,st),ut.add($t)}else We(Ft,dt,st),ut.add(Ft)}),p=w.pop(),ut},this.compileAsync=function(F,tt,dt=null){let ut=this.compile(F,tt,dt);return new Promise(st=>{function Ft(){if(ut.forEach(function(Wt){Et.get(Wt).currentProgram.isReady()&&ut.delete(Wt)}),ut.size===0){st(F);return}setTimeout(Ft,10)}mt.get("KHR_parallel_shader_compile")!==null?Ft():setTimeout(Ft,10)})};let L=null;function at(F){L&&L(F)}function H(){lt.stop()}function gt(){lt.start()}let lt=new m1;lt.setAnimationLoop(at),typeof self<"u"&&lt.setContext(self),this.setAnimationLoop=function(F){L=F,kt.setAnimationLoop(F),F===null?lt.stop():lt.start()},kt.addEventListener("sessionstart",H),kt.addEventListener("sessionend",gt),this.render=function(F,tt){if(tt!==void 0&&tt.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(y===!0)return;if(F.matrixWorldAutoUpdate===!0&&F.updateMatrixWorld(),tt.parent===null&&tt.matrixWorldAutoUpdate===!0&&tt.updateMatrixWorld(),kt.enabled===!0&&kt.isPresenting===!0&&(kt.cameraAutoUpdate===!0&&kt.updateCamera(tt),tt=kt.getCamera()),F.isScene===!0&&F.onBeforeRender(g,F,tt,T),p=At.get(F,w.length),p.init(tt),w.push(p),V.multiplyMatrices(tt.projectionMatrix,tt.matrixWorldInverse),pt.setFromProjectionMatrix(V,Ki,tt.reversedDepth),X=this.localClippingEnabled,j=bt.init(this.clippingPlanes,X),x=K.get(F,b.length),x.init(),b.push(x),kt.enabled===!0&&kt.isPresenting===!0){let Ft=g.xr.getDepthSensingMesh();Ft!==null&&vt(Ft,tt,-1/0,g.sortObjects)}vt(F,tt,0,g.sortObjects),x.finish(),g.sortObjects===!0&&x.sort(Z,N),Lt=kt.enabled===!1||kt.isPresenting===!1||kt.hasDepthSensing()===!1,Lt&&$.addToRenderList(x,F),this.info.render.frame++,j===!0&&bt.beginShadows();let dt=p.state.shadowsArray;Rt.render(dt,F,tt),j===!0&&bt.endShadows(),this.info.autoReset===!0&&this.info.reset();let ut=x.opaque,st=x.transmissive;if(p.setupLights(),tt.isArrayCamera){let Ft=tt.cameras;if(st.length>0)for(let Wt=0,$t=Ft.length;Wt<$t;Wt++){let Qt=Ft[Wt];yt(ut,st,F,Qt)}Lt&&$.render(F);for(let Wt=0,$t=Ft.length;Wt<$t;Wt++){let Qt=Ft[Wt];_t(x,F,Qt,Qt.viewport)}}else st.length>0&&yt(ut,st,F,tt),Lt&&$.render(F),_t(x,F,tt);T!==null&&A===0&&(Tt.updateMultisampleRenderTarget(T),Tt.updateRenderTargetMipmap(T)),F.isScene===!0&&F.onAfterRender(g,F,tt),Nt.resetDefaultState(),_=-1,S=null,w.pop(),w.length>0?(p=w[w.length-1],j===!0&&bt.setGlobalState(g.clippingPlanes,p.state.camera)):p=null,b.pop(),b.length>0?x=b[b.length-1]:x=null};function vt(F,tt,dt,ut){if(F.visible===!1)return;if(F.layers.test(tt.layers)){if(F.isGroup)dt=F.renderOrder;else if(F.isLOD)F.autoUpdate===!0&&F.update(tt);else if(F.isLight)p.pushLight(F),F.castShadow&&p.pushShadow(F);else if(F.isSprite){if(!F.frustumCulled||pt.intersectsSprite(F)){ut&&ft.setFromMatrixPosition(F.matrixWorld).applyMatrix4(V);let Wt=nt.update(F),$t=F.material;$t.visible&&x.push(F,Wt,$t,dt,ft.z,null)}}else if((F.isMesh||F.isLine||F.isPoints)&&(!F.frustumCulled||pt.intersectsObject(F))){let Wt=nt.update(F),$t=F.material;if(ut&&(F.boundingSphere!==void 0?(F.boundingSphere===null&&F.computeBoundingSphere(),ft.copy(F.boundingSphere.center)):(Wt.boundingSphere===null&&Wt.computeBoundingSphere(),ft.copy(Wt.boundingSphere.center)),ft.applyMatrix4(F.matrixWorld).applyMatrix4(V)),Array.isArray($t)){let Qt=Wt.groups;for(let de=0,pe=Qt.length;de<pe;de++){let fe=Qt[de],Me=$t[fe.materialIndex];Me&&Me.visible&&x.push(F,Wt,Me,dt,ft.z,fe)}}else $t.visible&&x.push(F,Wt,$t,dt,ft.z,null)}}let Ft=F.children;for(let Wt=0,$t=Ft.length;Wt<$t;Wt++)vt(Ft[Wt],tt,dt,ut)}function _t(F,tt,dt,ut){let st=F.opaque,Ft=F.transmissive,Wt=F.transparent;p.setupLightsView(dt),j===!0&&bt.setGlobalState(g.clippingPlanes,dt),ut&&it.viewport(E.copy(ut)),st.length>0&&te(st,tt,dt),Ft.length>0&&te(Ft,tt,dt),Wt.length>0&&te(Wt,tt,dt),it.buffers.depth.setTest(!0),it.buffers.depth.setMask(!0),it.buffers.color.setMask(!0),it.setPolygonOffset(!1)}function yt(F,tt,dt,ut){if((dt.isScene===!0?dt.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[ut.id]===void 0&&(p.state.transmissionRenderTarget[ut.id]=new Ui(1,1,{generateMipmaps:!0,type:mt.has("EXT_color_buffer_half_float")||mt.has("EXT_color_buffer_float")?na:Qi,minFilter:vn,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Ne.workingColorSpace}));let Ft=p.state.transmissionRenderTarget[ut.id],Wt=ut.viewport||E;Ft.setSize(Wt.z*g.transmissionResolutionScale,Wt.w*g.transmissionResolutionScale);let $t=g.getRenderTarget(),Qt=g.getActiveCubeFace(),de=g.getActiveMipmapLevel();g.setRenderTarget(Ft),g.getClearColor(I),B=g.getClearAlpha(),B<1&&g.setClearColor(16777215,.5),g.clear(),Lt&&$.render(dt);let pe=g.toneMapping;g.toneMapping=Br;let fe=ut.viewport;if(ut.viewport!==void 0&&(ut.viewport=void 0),p.setupLightsView(ut),j===!0&&bt.setGlobalState(g.clippingPlanes,ut),te(F,dt,ut),Tt.updateMultisampleRenderTarget(Ft),Tt.updateRenderTargetMipmap(Ft),mt.has("WEBGL_multisampled_render_to_texture")===!1){let Me=!1;for(let Fe=0,tn=tt.length;Fe<tn;Fe++){let Ve=tt[Fe],Xe=Ve.object,me=Ve.geometry,dn=Ve.material,ze=Ve.group;if(dn.side===Re&&Xe.layers.test(ut.layers)){let gi=dn.side;dn.side=Hn,dn.needsUpdate=!0,wt(Xe,dt,ut,me,dn,ze),dn.side=gi,dn.needsUpdate=!0,Me=!0}}Me===!0&&(Tt.updateMultisampleRenderTarget(Ft),Tt.updateRenderTargetMipmap(Ft))}g.setRenderTarget($t,Qt,de),g.setClearColor(I,B),fe!==void 0&&(ut.viewport=fe),g.toneMapping=pe}function te(F,tt,dt){let ut=tt.isScene===!0?tt.overrideMaterial:null;for(let st=0,Ft=F.length;st<Ft;st++){let Wt=F[st],$t=Wt.object,Qt=Wt.geometry,de=Wt.group,pe=Wt.material;pe.allowOverride===!0&&ut!==null&&(pe=ut),$t.layers.test(dt.layers)&&wt($t,tt,dt,Qt,pe,de)}}function wt(F,tt,dt,ut,st,Ft){F.onBeforeRender(g,tt,dt,ut,st,Ft),F.modelViewMatrix.multiplyMatrices(dt.matrixWorldInverse,F.matrixWorld),F.normalMatrix.getNormalMatrix(F.modelViewMatrix),st.onBeforeRender(g,tt,dt,ut,F,Ft),st.transparent===!0&&st.side===Re&&st.forceSinglePass===!1?(st.side=Hn,st.needsUpdate=!0,g.renderBufferDirect(dt,tt,ut,st,F,Ft),st.side=ji,st.needsUpdate=!0,g.renderBufferDirect(dt,tt,ut,st,F,Ft),st.side=Re):g.renderBufferDirect(dt,tt,ut,st,F,Ft),F.onAfterRender(g,tt,dt,ut,st,Ft)}function Bt(F,tt,dt){tt.isScene!==!0&&(tt=ht);let ut=Et.get(F),st=p.state.lights,Ft=p.state.shadowsArray,Wt=st.state.version,$t=W.getParameters(F,st.state,Ft,tt,dt),Qt=W.getProgramCacheKey($t),de=ut.programs;ut.environment=F.isMeshStandardMaterial?tt.environment:null,ut.fog=tt.fog,ut.envMap=(F.isMeshStandardMaterial?le:ie).get(F.envMap||ut.environment),ut.envMapRotation=ut.environment!==null&&F.envMap===null?tt.environmentRotation:F.envMapRotation,de===void 0&&(F.addEventListener("dispose",Ut),de=new Map,ut.programs=de);let pe=de.get(Qt);if(pe!==void 0){if(ut.currentProgram===pe&&ut.lightsStateVersion===Wt)return Zt(F,$t),pe}else $t.uniforms=W.getUniforms(F),F.onBeforeCompile($t,g),pe=W.acquireProgram($t,Qt),de.set(Qt,pe),ut.uniforms=$t.uniforms;let fe=ut.uniforms;return(!F.isShaderMaterial&&!F.isRawShaderMaterial||F.clipping===!0)&&(fe.clippingPlanes=bt.uniform),Zt(F,$t),ut.needsLights=ee(F),ut.lightsStateVersion=Wt,ut.needsLights&&(fe.ambientLightColor.value=st.state.ambient,fe.lightProbe.value=st.state.probe,fe.directionalLights.value=st.state.directional,fe.directionalLightShadows.value=st.state.directionalShadow,fe.spotLights.value=st.state.spot,fe.spotLightShadows.value=st.state.spotShadow,fe.rectAreaLights.value=st.state.rectArea,fe.ltc_1.value=st.state.rectAreaLTC1,fe.ltc_2.value=st.state.rectAreaLTC2,fe.pointLights.value=st.state.point,fe.pointLightShadows.value=st.state.pointShadow,fe.hemisphereLights.value=st.state.hemi,fe.directionalShadowMap.value=st.state.directionalShadowMap,fe.directionalShadowMatrix.value=st.state.directionalShadowMatrix,fe.spotShadowMap.value=st.state.spotShadowMap,fe.spotLightMatrix.value=st.state.spotLightMatrix,fe.spotLightMap.value=st.state.spotLightMap,fe.pointShadowMap.value=st.state.pointShadowMap,fe.pointShadowMatrix.value=st.state.pointShadowMatrix),ut.currentProgram=pe,ut.uniformsList=null,pe}function qt(F){if(F.uniformsList===null){let tt=F.currentProgram.getUniforms();F.uniformsList=aa.seqWithValue(tt.seq,F.uniforms)}return F.uniformsList}function Zt(F,tt){let dt=Et.get(F);dt.outputColorSpace=tt.outputColorSpace,dt.batching=tt.batching,dt.batchingColor=tt.batchingColor,dt.instancing=tt.instancing,dt.instancingColor=tt.instancingColor,dt.instancingMorph=tt.instancingMorph,dt.skinning=tt.skinning,dt.morphTargets=tt.morphTargets,dt.morphNormals=tt.morphNormals,dt.morphColors=tt.morphColors,dt.morphTargetsCount=tt.morphTargetsCount,dt.numClippingPlanes=tt.numClippingPlanes,dt.numIntersection=tt.numClipIntersection,dt.vertexAlphas=tt.vertexAlphas,dt.vertexTangents=tt.vertexTangents,dt.toneMapping=tt.toneMapping}function Ct(F,tt,dt,ut,st){tt.isScene!==!0&&(tt=ht),Tt.resetTextureUnits();let Ft=tt.fog,Wt=ut.isMeshStandardMaterial?tt.environment:null,$t=T===null?g.outputColorSpace:T.isXRRenderTarget===!0?T.texture.colorSpace:zs,Qt=(ut.isMeshStandardMaterial?le:ie).get(ut.envMap||Wt),de=ut.vertexColors===!0&&!!dt.attributes.color&&dt.attributes.color.itemSize===4,pe=!!dt.attributes.tangent&&(!!ut.normalMap||ut.anisotropy>0),fe=!!dt.morphAttributes.position,Me=!!dt.morphAttributes.normal,Fe=!!dt.morphAttributes.color,tn=Br;ut.toneMapped&&(T===null||T.isXRRenderTarget===!0)&&(tn=g.toneMapping);let Ve=dt.morphAttributes.position||dt.morphAttributes.normal||dt.morphAttributes.color,Xe=Ve!==void 0?Ve.length:0,me=Et.get(ut),dn=p.state.lights;if(j===!0&&(X===!0||F!==S)){let ni=F===S&&ut.id===_;bt.setState(ut,F,ni)}let ze=!1;ut.version===me.__version?(me.needsLights&&me.lightsStateVersion!==dn.state.version||me.outputColorSpace!==$t||st.isBatchedMesh&&me.batching===!1||!st.isBatchedMesh&&me.batching===!0||st.isBatchedMesh&&me.batchingColor===!0&&st.colorTexture===null||st.isBatchedMesh&&me.batchingColor===!1&&st.colorTexture!==null||st.isInstancedMesh&&me.instancing===!1||!st.isInstancedMesh&&me.instancing===!0||st.isSkinnedMesh&&me.skinning===!1||!st.isSkinnedMesh&&me.skinning===!0||st.isInstancedMesh&&me.instancingColor===!0&&st.instanceColor===null||st.isInstancedMesh&&me.instancingColor===!1&&st.instanceColor!==null||st.isInstancedMesh&&me.instancingMorph===!0&&st.morphTexture===null||st.isInstancedMesh&&me.instancingMorph===!1&&st.morphTexture!==null||me.envMap!==Qt||ut.fog===!0&&me.fog!==Ft||me.numClippingPlanes!==void 0&&(me.numClippingPlanes!==bt.numPlanes||me.numIntersection!==bt.numIntersection)||me.vertexAlphas!==de||me.vertexTangents!==pe||me.morphTargets!==fe||me.morphNormals!==Me||me.morphColors!==Fe||me.toneMapping!==tn||me.morphTargetsCount!==Xe)&&(ze=!0):(ze=!0,me.__version=ut.version);let gi=me.currentProgram;ze===!0&&(gi=Bt(ut,tt,st));let vo=!1,xi=!1,Na=!1,pn=gi.getUniforms(),Ci=me.uniforms;if(it.useProgram(gi.program)&&(vo=!0,xi=!0,Na=!0),ut.id!==_&&(_=ut.id,xi=!0),vo||S!==F){it.buffers.depth.getReversed()&&F.reversedDepth!==!0&&(F._reversedDepth=!0,F.updateProjectionMatrix()),pn.setValue(D,"projectionMatrix",F.projectionMatrix),pn.setValue(D,"viewMatrix",F.matrixWorldInverse);let fi=pn.map.cameraPosition;fi!==void 0&&fi.setValue(D,ot.setFromMatrixPosition(F.matrixWorld)),Pt.logarithmicDepthBuffer&&pn.setValue(D,"logDepthBufFC",2/(Math.log(F.far+1)/Math.LN2)),(ut.isMeshPhongMaterial||ut.isMeshToonMaterial||ut.isMeshLambertMaterial||ut.isMeshBasicMaterial||ut.isMeshStandardMaterial||ut.isShaderMaterial)&&pn.setValue(D,"isOrthographic",F.isOrthographicCamera===!0),S!==F&&(S=F,xi=!0,Na=!0)}if(st.isSkinnedMesh){pn.setOptional(D,st,"bindMatrix"),pn.setOptional(D,st,"bindMatrixInverse");let ni=st.skeleton;ni&&(ni.boneTexture===null&&ni.computeBoneTexture(),pn.setValue(D,"boneTexture",ni.boneTexture,Tt))}st.isBatchedMesh&&(pn.setOptional(D,st,"batchingTexture"),pn.setValue(D,"batchingTexture",st._matricesTexture,Tt),pn.setOptional(D,st,"batchingIdTexture"),pn.setValue(D,"batchingIdTexture",st._indirectTexture,Tt),pn.setOptional(D,st,"batchingColorTexture"),st._colorsTexture!==null&&pn.setValue(D,"batchingColorTexture",st._colorsTexture,Tt));let Ri=dt.morphAttributes;if((Ri.position!==void 0||Ri.normal!==void 0||Ri.color!==void 0)&&et.update(st,dt,gi),(xi||me.receiveShadow!==st.receiveShadow)&&(me.receiveShadow=st.receiveShadow,pn.setValue(D,"receiveShadow",st.receiveShadow)),ut.isMeshGouraudMaterial&&ut.envMap!==null&&(Ci.envMap.value=Qt,Ci.flipEnvMap.value=Qt.isCubeTexture&&Qt.isRenderTargetTexture===!1?-1:1),ut.isMeshStandardMaterial&&ut.envMap===null&&tt.environment!==null&&(Ci.envMapIntensity.value=tt.environmentIntensity),xi&&(pn.setValue(D,"toneMappingExposure",g.toneMappingExposure),me.needsLights&&Vt(Ci,Na),Ft&&ut.fog===!0&&rt.refreshFogUniforms(Ci,Ft),rt.refreshMaterialUniforms(Ci,ut,z,k,p.state.transmissionRenderTarget[F.id]),aa.upload(D,qt(me),Ci,Tt)),ut.isShaderMaterial&&ut.uniformsNeedUpdate===!0&&(aa.upload(D,qt(me),Ci,Tt),ut.uniformsNeedUpdate=!1),ut.isSpriteMaterial&&pn.setValue(D,"center",st.center),pn.setValue(D,"modelViewMatrix",st.modelViewMatrix),pn.setValue(D,"normalMatrix",st.normalMatrix),pn.setValue(D,"modelMatrix",st.matrixWorld),ut.isShaderMaterial||ut.isRawShaderMaterial){let ni=ut.uniformsGroups;for(let fi=0,Zu=ni.length;fi<Zu;fi++){let As=ni[fi];jt.update(As,gi),jt.bind(As,gi)}}return gi}function Vt(F,tt){F.ambientLightColor.needsUpdate=tt,F.lightProbe.needsUpdate=tt,F.directionalLights.needsUpdate=tt,F.directionalLightShadows.needsUpdate=tt,F.pointLights.needsUpdate=tt,F.pointLightShadows.needsUpdate=tt,F.spotLights.needsUpdate=tt,F.spotLightShadows.needsUpdate=tt,F.rectAreaLights.needsUpdate=tt,F.hemisphereLights.needsUpdate=tt}function ee(F){return F.isMeshLambertMaterial||F.isMeshToonMaterial||F.isMeshPhongMaterial||F.isMeshStandardMaterial||F.isShadowMaterial||F.isShaderMaterial&&F.lights===!0}this.getActiveCubeFace=function(){return M},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return T},this.setRenderTargetTextures=function(F,tt,dt){let ut=Et.get(F);ut.__autoAllocateDepthBuffer=F.resolveDepthBuffer===!1,ut.__autoAllocateDepthBuffer===!1&&(ut.__useRenderToTexture=!1),Et.get(F.texture).__webglTexture=tt,Et.get(F.depthTexture).__webglTexture=ut.__autoAllocateDepthBuffer?void 0:dt,ut.__hasExternalTextures=!0},this.setRenderTargetFramebuffer=function(F,tt){let dt=Et.get(F);dt.__webglFramebuffer=tt,dt.__useDefaultFramebuffer=tt===void 0};let ae=D.createFramebuffer();this.setRenderTarget=function(F,tt=0,dt=0){T=F,M=tt,A=dt;let ut=!0,st=null,Ft=!1,Wt=!1;if(F){let Qt=Et.get(F);if(Qt.__useDefaultFramebuffer!==void 0)it.bindFramebuffer(D.FRAMEBUFFER,null),ut=!1;else if(Qt.__webglFramebuffer===void 0)Tt.setupRenderTarget(F);else if(Qt.__hasExternalTextures)Tt.rebindTextures(F,Et.get(F.texture).__webglTexture,Et.get(F.depthTexture).__webglTexture);else if(F.depthBuffer){let fe=F.depthTexture;if(Qt.__boundDepthTexture!==fe){if(fe!==null&&Et.has(fe)&&(F.width!==fe.image.width||F.height!==fe.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");Tt.setupDepthRenderbuffer(F)}}let de=F.texture;(de.isData3DTexture||de.isDataArrayTexture||de.isCompressedArrayTexture)&&(Wt=!0);let pe=Et.get(F).__webglFramebuffer;F.isWebGLCubeRenderTarget?(Array.isArray(pe[tt])?st=pe[tt][dt]:st=pe[tt],Ft=!0):F.samples>0&&Tt.useMultisampledRTT(F)===!1?st=Et.get(F).__webglMultisampledFramebuffer:Array.isArray(pe)?st=pe[dt]:st=pe,E.copy(F.viewport),R.copy(F.scissor),C=F.scissorTest}else E.copy(J).multiplyScalar(z).floor(),R.copy(q).multiplyScalar(z).floor(),C=Y;if(dt!==0&&(st=ae),it.bindFramebuffer(D.FRAMEBUFFER,st)&&ut&&it.drawBuffers(F,st),it.viewport(E),it.scissor(R),it.setScissorTest(C),Ft){let Qt=Et.get(F.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_CUBE_MAP_POSITIVE_X+tt,Qt.__webglTexture,dt)}else if(Wt){let Qt=tt;for(let de=0;de<F.textures.length;de++){let pe=Et.get(F.textures[de]);D.framebufferTextureLayer(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0+de,pe.__webglTexture,dt,Qt)}}else if(F!==null&&dt!==0){let Qt=Et.get(F.texture);D.framebufferTexture2D(D.FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Qt.__webglTexture,dt)}_=-1},this.readRenderTargetPixels=function(F,tt,dt,ut,st,Ft,Wt,$t=0){if(!(F&&F.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Qt=Et.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Wt!==void 0&&(Qt=Qt[Wt]),Qt){it.bindFramebuffer(D.FRAMEBUFFER,Qt);try{let de=F.textures[$t],pe=de.format,fe=de.type;if(!Pt.textureFormatReadable(pe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Pt.textureTypeReadable(fe)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}tt>=0&&tt<=F.width-ut&&dt>=0&&dt<=F.height-st&&(F.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+$t),D.readPixels(tt,dt,ut,st,Ht.convert(pe),Ht.convert(fe),Ft))}finally{let de=T!==null?Et.get(T).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,de)}}},this.readRenderTargetPixelsAsync=async function(F,tt,dt,ut,st,Ft,Wt,$t=0){if(!(F&&F.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Qt=Et.get(F).__webglFramebuffer;if(F.isWebGLCubeRenderTarget&&Wt!==void 0&&(Qt=Qt[Wt]),Qt)if(tt>=0&&tt<=F.width-ut&&dt>=0&&dt<=F.height-st){it.bindFramebuffer(D.FRAMEBUFFER,Qt);let de=F.textures[$t],pe=de.format,fe=de.type;if(!Pt.textureFormatReadable(pe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Pt.textureTypeReadable(fe))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");let Me=D.createBuffer();D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.bufferData(D.PIXEL_PACK_BUFFER,Ft.byteLength,D.STREAM_READ),F.textures.length>1&&D.readBuffer(D.COLOR_ATTACHMENT0+$t),D.readPixels(tt,dt,ut,st,Ht.convert(pe),Ht.convert(fe),0);let Fe=T!==null?Et.get(T).__webglFramebuffer:null;it.bindFramebuffer(D.FRAMEBUFFER,Fe);let tn=D.fenceSync(D.SYNC_GPU_COMMANDS_COMPLETE,0);return D.flush(),await V0(D,tn,4),D.bindBuffer(D.PIXEL_PACK_BUFFER,Me),D.getBufferSubData(D.PIXEL_PACK_BUFFER,0,Ft),D.deleteBuffer(Me),D.deleteSync(tn),Ft}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")},this.copyFramebufferToTexture=function(F,tt=null,dt=0){let ut=Math.pow(2,-dt),st=Math.floor(F.image.width*ut),Ft=Math.floor(F.image.height*ut),Wt=tt!==null?tt.x:0,$t=tt!==null?tt.y:0;Tt.setTexture2D(F,0),D.copyTexSubImage2D(D.TEXTURE_2D,dt,0,0,Wt,$t,st,Ft),it.unbindTexture()};let oe=D.createFramebuffer(),sn=D.createFramebuffer();this.copyTextureToTexture=function(F,tt,dt=null,ut=null,st=0,Ft=null){Ft===null&&(st!==0?(Go("WebGLRenderer: copyTextureToTexture function signature has changed to support src and dst mipmap levels."),Ft=st,st=0):Ft=0);let Wt,$t,Qt,de,pe,fe,Me,Fe,tn,Ve=F.isCompressedTexture?F.mipmaps[Ft]:F.image;if(dt!==null)Wt=dt.max.x-dt.min.x,$t=dt.max.y-dt.min.y,Qt=dt.isBox3?dt.max.z-dt.min.z:1,de=dt.min.x,pe=dt.min.y,fe=dt.isBox3?dt.min.z:0;else{let Ri=Math.pow(2,-st);Wt=Math.floor(Ve.width*Ri),$t=Math.floor(Ve.height*Ri),F.isDataArrayTexture?Qt=Ve.depth:F.isData3DTexture?Qt=Math.floor(Ve.depth*Ri):Qt=1,de=0,pe=0,fe=0}ut!==null?(Me=ut.x,Fe=ut.y,tn=ut.z):(Me=0,Fe=0,tn=0);let Xe=Ht.convert(tt.format),me=Ht.convert(tt.type),dn;tt.isData3DTexture?(Tt.setTexture3D(tt,0),dn=D.TEXTURE_3D):tt.isDataArrayTexture||tt.isCompressedArrayTexture?(Tt.setTexture2DArray(tt,0),dn=D.TEXTURE_2D_ARRAY):(Tt.setTexture2D(tt,0),dn=D.TEXTURE_2D),D.pixelStorei(D.UNPACK_FLIP_Y_WEBGL,tt.flipY),D.pixelStorei(D.UNPACK_PREMULTIPLY_ALPHA_WEBGL,tt.premultiplyAlpha),D.pixelStorei(D.UNPACK_ALIGNMENT,tt.unpackAlignment);let ze=D.getParameter(D.UNPACK_ROW_LENGTH),gi=D.getParameter(D.UNPACK_IMAGE_HEIGHT),vo=D.getParameter(D.UNPACK_SKIP_PIXELS),xi=D.getParameter(D.UNPACK_SKIP_ROWS),Na=D.getParameter(D.UNPACK_SKIP_IMAGES);D.pixelStorei(D.UNPACK_ROW_LENGTH,Ve.width),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,Ve.height),D.pixelStorei(D.UNPACK_SKIP_PIXELS,de),D.pixelStorei(D.UNPACK_SKIP_ROWS,pe),D.pixelStorei(D.UNPACK_SKIP_IMAGES,fe);let pn=F.isDataArrayTexture||F.isData3DTexture,Ci=tt.isDataArrayTexture||tt.isData3DTexture;if(F.isDepthTexture){let Ri=Et.get(F),ni=Et.get(tt),fi=Et.get(Ri.__renderTarget),Zu=Et.get(ni.__renderTarget);it.bindFramebuffer(D.READ_FRAMEBUFFER,fi.__webglFramebuffer),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,Zu.__webglFramebuffer);for(let As=0;As<Qt;As++)pn&&(D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(F).__webglTexture,st,fe+As),D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Et.get(tt).__webglTexture,Ft,tn+As)),D.blitFramebuffer(de,pe,Wt,$t,Me,Fe,Wt,$t,D.DEPTH_BUFFER_BIT,D.NEAREST);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else if(st!==0||F.isRenderTargetTexture||Et.has(F)){let Ri=Et.get(F),ni=Et.get(tt);it.bindFramebuffer(D.READ_FRAMEBUFFER,oe),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,sn);for(let fi=0;fi<Qt;fi++)pn?D.framebufferTextureLayer(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,Ri.__webglTexture,st,fe+fi):D.framebufferTexture2D(D.READ_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,Ri.__webglTexture,st),Ci?D.framebufferTextureLayer(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,ni.__webglTexture,Ft,tn+fi):D.framebufferTexture2D(D.DRAW_FRAMEBUFFER,D.COLOR_ATTACHMENT0,D.TEXTURE_2D,ni.__webglTexture,Ft),st!==0?D.blitFramebuffer(de,pe,Wt,$t,Me,Fe,Wt,$t,D.COLOR_BUFFER_BIT,D.NEAREST):Ci?D.copyTexSubImage3D(dn,Ft,Me,Fe,tn+fi,de,pe,Wt,$t):D.copyTexSubImage2D(dn,Ft,Me,Fe,de,pe,Wt,$t);it.bindFramebuffer(D.READ_FRAMEBUFFER,null),it.bindFramebuffer(D.DRAW_FRAMEBUFFER,null)}else Ci?F.isDataTexture||F.isData3DTexture?D.texSubImage3D(dn,Ft,Me,Fe,tn,Wt,$t,Qt,Xe,me,Ve.data):tt.isCompressedArrayTexture?D.compressedTexSubImage3D(dn,Ft,Me,Fe,tn,Wt,$t,Qt,Xe,Ve.data):D.texSubImage3D(dn,Ft,Me,Fe,tn,Wt,$t,Qt,Xe,me,Ve):F.isDataTexture?D.texSubImage2D(D.TEXTURE_2D,Ft,Me,Fe,Wt,$t,Xe,me,Ve.data):F.isCompressedTexture?D.compressedTexSubImage2D(D.TEXTURE_2D,Ft,Me,Fe,Ve.width,Ve.height,Xe,Ve.data):D.texSubImage2D(D.TEXTURE_2D,Ft,Me,Fe,Wt,$t,Xe,me,Ve);D.pixelStorei(D.UNPACK_ROW_LENGTH,ze),D.pixelStorei(D.UNPACK_IMAGE_HEIGHT,gi),D.pixelStorei(D.UNPACK_SKIP_PIXELS,vo),D.pixelStorei(D.UNPACK_SKIP_ROWS,xi),D.pixelStorei(D.UNPACK_SKIP_IMAGES,Na),Ft===0&&tt.generateMipmaps&&D.generateMipmap(dn),it.unbindTexture()},this.initRenderTarget=function(F){Et.get(F).__webglFramebuffer===void 0&&Tt.setupRenderTarget(F)},this.initTexture=function(F){F.isCubeTexture?Tt.setTextureCube(F,0):F.isData3DTexture?Tt.setTexture3D(F,0):F.isDataArrayTexture||F.isCompressedArrayTexture?Tt.setTexture2DArray(F,0):Tt.setTexture2D(F,0),it.unbindTexture()},this.resetState=function(){M=0,A=0,T=null,it.reset(),Nt.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Ki}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorSpace=Ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=Ne._getUnpackColorSpace()}};var i_=[16733472,16760107,2342074,13445445,13813921,7768388],r_=[3156521,2106411,6700328,3288116,2368549],s_=[9195576,14655082,6502700,11694413,10444094],Or=9012608,zr=1381658,Pl=15851441;function _1(i,t,e,n,r,s,o=null){let a=Math.imul(s+37,2654435761),l=()=>(a=Math.imul(a,1664525)+1013904223>>>0)/4294967296;l(),l(),l();let c=U=>U[Math.floor(l()*U.length)],u=c(i_),f=c(r_),m=c([3554118,4932408,2170659]),h=c(s_),d=l()<.44?h:f,v=.94+l()*.14,x=Math.cos(r)*v,p=Math.sin(r)*v,b=(U,k,z,Z,N=1)=>i.pt(t+x*U+p*z,e+k*v,n+x*z-p*U,Z,N),w=(U,k,z,Z,N)=>i.quad(b(...U,N),b(...k,N),b(...z,N),b(...Z,N));function g(U,k,z,Z,N=6){let J=k[0]-U[0],q=k[1]-U[1],Y=k[2]-U[2],pt=Math.hypot(J,q),j=Math.hypot(pt,Y),X=pt?q/pt:1,V=pt?-J/pt:0,ot=V*Y/j,ft=-X*Y/j,ht=pt/j,Lt;for(let[Mt,D,ct=D,mt=1]of Z){let Pt=[];for(let it=0;it<N;it++){let St=(it+.5)*Math.PI*2/N,Et=D*Math.cos(St),Tt=ct*Math.sin(St);Pt.push(b(U[0]+J*Mt+X*Et+ot*Tt,U[1]+q*Mt+V*Et+ft*Tt,U[2]+Y*Mt+ht*Tt,z,mt))}if(Lt)for(let it=0;it<N;it++){let St=(it+1)%N;i.quad(Lt[it],Pt[it],Pt[St],Lt[St])}else for(let it=1;it<N-1;it++)i.tri(Pt[0],Pt[it],Pt[it+1]);Lt=Pt}for(let Mt=1;Mt<N-1;Mt++)i.tri(Lt[0],Lt[Mt+1],Lt[Mt])}let y=(U,k,z,Z,N,J,q,Y=6)=>g([U,k,z],[U,k+J,z],q,[[0,Z,N,.65],[1,Z,N]],Y),M=(U,k,z,Z,N,J)=>g(U,k,J,[[z,Z],[z+N,Z]],5),A=l()>.5?1:-1,T=A*l()*.09,_=.19+l()*.16,S=(l()-.5)*.27,E=Math.floor(l()*6);for(let U of[-1,1]){let k=U*_,z=U*S,Z=[k,.115,z],N=[k*.77,.53,z*.63+.082],J=[U*.108,.99,0];y(k,-.04,z+.049,.106,.171,.18,zr),g(Z,N,zr,[[0,.083],[.52,.102],[.87,.092]]),M(Z,N,.63,.113,.084,U===A?u:Or),g(N,J,m,[[-.16,.089],[.22,.115],[.77,.14],[1,.113]]),y(N[0],.456,N[2]+.08,.091,.049,.15,U===A?Or:f,5),U===A&&y(J[0]+U*.135,.728,.01,.065,.105,.154,f,4)}g([0,.89,0],[T,1.61,.07],f,[[0,.186,.134,.6],[.34,.195,.132],[.76,.286,.173],[.89,.283,.16],[1,.127,.105]],8),y(T*.2,1.014,.014,.237,.168,.09,zr,8),y(T*.2,1.024,.175,.082,.03,.062,Or,4),w([-.145,1.116,.176],[-.087,1.116,.18],[T*.6+.051,1.325,.219],[T*.6-.012,1.325,.218],10120776),w([T*.6-.012,1.325,.218],[T*.6+.051,1.325,.219],[T+.178,1.526,.212],[T+.116,1.526,.23],10120776),w([T-.186,1.391,.183],[T-.084,1.398,.228],[T-.101,1.503,.215],[T-.206,1.5,.174],u),w([T-.129,1.41,.222],[T-.101,1.415,.23],[T-.138,1.488,.21],[T-.166,1.49,.201],Pl);for(let U of[-1,1]){let k=U===A||E===1||E===4,z=[T+U*.244,1.487,.054],Z=k?[T+U*(.502+l()*.056),1.618+l()*.146,.119]:[T+U*.416,1.203,.067],N=k?[Z[0]+U*(l()*.33-.19),Z[1]+.318,.141+l()*.14]:E===0||E===3?[T+U*.206,1.081,.173]:[Z[0]+U*.062,.904,.234],J=i;o&&U===A&&(o.pivot=[t+x*z[0]+p*z[2],e+z[1]*v,n+x*z[2]-p*z[0]],i=o),g(z,Z,d,[[-.08,.091],[.42,.104],[1.1,.072]]),g(Z,N,zr,[[-.08,.072],[.26,.091],[.89,.058]]),M(Z,N,.64,.081,.114,U===A?u:Or),y(N[0],N[1]-.08,N[2],.083,.086,.167,f),y(N[0],N[1]+.009,N[2]+.047,.079,.044,.046,Or,4),y(N[0]-U*.07,N[1]-.033,N[2]+.026,.037,.046,.078,zr,5),i=J;let q=z[0]+U*.036;if(g([q,1.467,.06],[q,1.635,.06],U===A?Or:zr,[[0,.147,.158,.44],[.76,.135,.147],[1,.081,.086]]),U===A)for(let Y of[-1,1]){let pt=q+U*.057,j=.06+Y*.068;i.tri(b(pt-.035,1.599,j-.03,Pl),b(pt+.035,1.599,j+.03,Pl),b(pt+U*.078,1.763,j,Or))}}let I=T;y(I,1.556,.084,.166,.156,.106,u,8),w([I,1.556,-.035],[I,1.657,-.05],[I-.206,1.626,-.357],[I-.172,1.562,-.387],u),w([I-.172,1.562,-.387],[I-.206,1.626,-.357],[I-.243,1.552,-.576],[I-.215,1.528,-.52],u);let B=c([u,zr,Or,Pl]);g([I,1.624,.102],[I,1.952,.102],B,[[0,.097,.116,.7],[.38,.156,.167],[.76,.15,.168],[.94,.102,.118],[1,.052,.075]],8),y(I,1.752,.16,.159,.152,.087,zr,8);for(let U of[-1,1]){let k=I+U*.012,z=I+U*.123;w([k,1.774,.306],[z,1.779,.253],[z,1.823,.258],[k,1.823,.309],4762299),w([k,1.813,.308],[z,1.814,.259],[z,1.826,.264],[k,1.826,.31],Pl)}y(I,1.65,.226,.099,.081,.11,zr);for(let U=-1;U<=1;U++)y(I+.034*U,1.678,.301,.012,.01,.063,Or,4);if(s%3===1)for(let U=0;U<4;U++){let k=-.027+U*.071;g([I,1.893,k],[I,2.059-.024*U,k-.044],u,[[0,.04,.055],[1,.012,.031]],4)}}var{sin:Dl,cos:Ll,PI:vd}=Math,bn=3487290,ds=1250329,di=7632503,kr=13556449,to=9652264,yd=4467235,S1=15390628,o_=16749609,du=[12993057,4489088,15049511,8923431,6911571,12235684],b1=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]];function M1(i){let t=Math.hypot(...i);return i.map(e=>e/t)}function w1(i,t,e,n,r,s=0){let o=Ll(r),a=Dl(r),l=(b,w)=>Dt(t+o*b+a*w,-n+a*b-o*w),c=b=>Math.max(-.55,Math.min(.55,b)),u=c((l(0,1)-l(0,-1))*.5),f=c(l(.5,0)-l(-.5,0));function m([b,w,g]){let y=b+w*s;return[t+o*y+a*g,e+w+f*y+u*g,n-a*y+o*g]}function h(b,w,g,y,M,A=.74,T=1){i.panel(m(b),m(w),m(g),m(y),M,A,T)}function d(b,w,g,y,M,A,T,_=0){let S=(Z,N,J)=>[b+Z*y*.5+_*N*.5,w+N*M*.5,g+J*A*.5],E=S(-1,-1,1),R=S(1,-1,1),C=S(1,-1,-1),I=S(-1,-1,-1),B=S(-1,1,1),U=S(1,1,1),k=S(1,1,-1),z=S(-1,1,-1);h(E,R,U,B,T),h(R,C,k,U,T),h(C,I,z,k,T),h(I,E,B,z,T),h(B,U,k,z,T,1.19,1.19),h(I,C,R,E,T,.43,.43)}function v(b,w,g,y){let M=M1(w),A=M1(b1(M,Math.abs(M[1])>.9?[1,0,0]:[0,1,0])),T=b1(M,A),_=g.map(([E,R,C,I=1])=>{let B=[];for(let U=0;U<y;U++){let k=U*2*vd/y,z=b.map((Z,N)=>Z+M[N]*E+R*(A[N]*Ll(k)+T[N]*Dl(k)));B.push(i.pt(...m(z),C,I))}return B});function S(E,R){for(let C=0;C<y;C++){let I=(C+1)%y;i.quad(E[C],E[I],R[I],R[C])}}for(let E=1;E<_.length;E++)S(_[E-1],_[E]);return{seal(){for(let E=1;E<y-1;E++){let R=_[0],C=_.at(-1);i.tri(R[0],R[E+1],R[E]),i.tri(C[0],C[E],C[E+1])}},close(){S(_.at(-1),_[0])}}}function x(b,w,g,y,M=4,A=!1){let T=w.map((S,E)=>S-b[E]),_=v(b,T,[[0,g,y,.77],[Math.hypot(...T),g,y,1.12]],M);A&&_.seal()}function p(b,w,g,y,M=12){v(b,w,[[-y,g*.51,di],[-y,g*.85,ds],[-y*.66,g,bn,.65],[y*.66,g,bn,.66],[y,g*.85,ds],[y,g*.51,di]],M).close()}return{bar:x,box:d,plate:h,lathe:v,tire:p}}function T1(i,t,e,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=w1(i,t,e-.032,n,r,s%2?.115:-.12),f=du[s%du.length],m=s%3===1?kr:di,h=s%3*.09;for(let d of[-1,1]){let v=d===1?1.06:-.92,x=d===1?.424:.463,p=d===1?.119:.176;u([0,x,v],[1,0,0],x,p),o([-.222,x,v],[.222,x,v],.093,di,7,!0);for(let b=0;b<3;b++){let w=b*vd/3,g=Dl(w)*x*.55,y=Ll(w)*x*.55;o([0,x-g,v-y],[0,x+g,v+y],.027,kr)}for(let b=0;b<12;b++){let w=b*vd/6,g=(y,M)=>[y*p,x+Dl(w+M)*x*1.014,v+Ll(w+M)*x*1.014];l(g(-.68,-.13),g(.68,-.03),g(.68,.14),g(-.68,.04),4801600)}for(let b=0;b<4;b++){let w=.83+b*.37,g=(y,M)=>[y*p*1.1,x+Dl(w+M)*(x+.052),v+Ll(w+M)*(x+.052)];l(g(-1,0),g(1,0),g(1,.37),g(-1,.37),d===1?bn:f)}}for(let d of[-1,1]){let v=d*.164;o([d*.18,.46,-.92],[v,.36,.31],.048,bn),o([d*.18,.46,-.92],[v,.82,-.41],.044,kr),o([v,.36,.31],[v,1.04,.55],.057,bn),o([v,1.04,.55],[v,.82,-.41],.047,f),o([v,.82,-.41],[v,.36,-.16],.036,bn),o([v,.421,1.06],[v,.83,.812],.061,f,6),o([v,.83,.812],[v,1.25,.56],.039,m,6),o([v,1.25,.56],[.42*d,1.48+h,.36],.031,kr),o([.42*d,1.48+h,.36],[.605*d,1.46+h,.275],.04,ds,5,!0),o([.42*d,1.48+h,.36],[.49*d,1.64+h,.39],.016,kr),a(.49*d,1.65+h,.39,.133,.075,.036,di);let x=[d*.25,.53,.13],p=[d*.286,.32,-.25];o(x,p,.066,to,6);let b=[d*.292,.57+h,-1.26];o(p,b,.068,di,7),c(b,[0,.25+h,-1],[[-.51,.09,bn],[-.09,.107,bn],[-.03,.107,kr],[0,.091,kr],[.001,.073,ds],[-.1,.065,ds]],7),a(d*.275,.305,-.01,.21,.053,.123,bn)}o([-.36,.36,-.22],[-.48,-.04,-.44],.027,di),a(0,.41,-.03,.43,.32,.52,bn);for(let d of[-1,1]){o([0,.42,0],[0,.765,.243*d],.153,ds,6,!0);for(let v=0;v<4;v++){let x=.555+.058*v,p=d*(.096+.047*v),b=v===3?kr:di;l([-.185,x,p+.094],[.185,x,p+.094],[.185,x,p-.094],[-.185,x,p-.094],b);for(let w of[-.185,.185])l([w,x-.019,p-.094],[w,x-.019,p+.094],[w,x,p+.094],[w,x,p-.094],b)}}if(o([-.25,.439,-.06],[.25,.439,-.06],.154,di,8,!0),a(0,.847,-.482,.406,.115,.556,yd),o([-.192,.849,-.72],[.192,.849,-.72],.096,ds,5,!0),c([0,.996,0],[0,.16,1],[[-.28,.075,bn],[-.04,.215,f],[.29,.237,f],[.49,.12,f]],8).seal(),a(0,1.24,.199,.075,.037,.32,S1),o([-.22,1.198,.575],[.22,1.198,.575],.047,bn),c([0,1.139,.72],[0,0,1],[[-.09,.095,bn],[.096,.166,bn],[.119,.166,kr],[.127,.128,16760649,2],[.151,.076,16773057,4]],9).seal(),a(0,.962,-1.125,.196,.077,.085,14956055),s%2)for(let d of[-1,1])a(d*.283,.755,-.782,.184,.24,.369,yd),a(d*.283,.815,-.782,.201,.066,.391,bn),a(d*.383,.771,-.782,.012,.072,.059,o_)}function A1(i,t,e,n,r,s){let{bar:o,box:a,plate:l,lathe:c,tire:u}=w1(i,t,e,n,r),f=s+1^298223,m=()=>((f=Math.imul(f,1664525)+1013904223|0)>>>0)/4294967296,h=du[s%du.length];if(s%3===0){a(0,.194,0,2.96,.38,1.24,to),a(-.944,.48,0,1.16,.245,1.3,h,-.11),a(1.057,.445,0,.78,.221,1.32,bn,.065),a(.25,1.035,0,1.26,.084,1.1,h);for(let d of[-1,1])o([-.89,.53,d*.618],[-.335,1.026,d*.526],.068,bn),o([1.023,.523,d*.614],[.807,1.025,d*.526],.077,to),o([.32,.28,d*.573],[.314,1.035,d*.526],.047,bn),o([-.98,.518,d*.616],[1.19,.525,d*.616],.037,di),u([-1,.17,d*.64],[0,0,1],.358,.117,9);o([-1.6,.228,-.76],[-1.57,.312,.752],.086,di),u([1.078,.108,.857],[0,1,.163],.365,.112,9)}else if(s%3===1){for(let d=0;d<3;d++){let v=d===0?h:to,x=d===2?[.936,.129,.18]:[m()*.47-.16,1,m()*.31-.13];c(d===2?[.293,.22,.26]:[-1+d*.807,-.148,-.123],x,[[0,.315,bn],[.252,.31,v],[.281,.334,di],[.329,.31,v],[.604,.299,v],[.671,.331,S1],[.834,.292,v],[.92,.315,bn]],9).seal()}for(let d=0;d<4;d++)a(-.973,.033,.485+d*.156,1.215,.122,.127,yd);u([.21,.122,-.678],[0,1,.31],.413,.121,10)}else{a(-.235,.378,.056,1.641,.78,.552,bn,.21);for(let d=0;d<12;d++)a(-.91+.124*d,.416,.35,.057,.625,.077,d%3?di:to,.16);a(-.132,.851,.101,1.751,.195,.711,h);for(let d of[-1,1])o([-.137+d*.598,.815,.415],[-.137+d*.598,.815,.482],.144,ds,8,!0),o([1+d*.167,.275,.12],[1+d*.25,1.328+.317*d,-.13],.077,to,6);u([1.05,.134,.213],[0,1,.316],.436,.146,10),u([1.097,.406,.057],[0,1,.212],.419,.129,10)}for(let d=0;d<8;d++){let v=m()*2.9-1.45,x=(d%2?1:-1)*(.6+m()*.51),p=.12+m()*.27;l([v,-.073,x],[v+.28,-.05,x+.18],[v+.381,p,x+.044],[v-.12,p*.47,x-.18],d%2?di:to),d%3===0&&o([v-.26,.02,x+.135],[v+.181,p,x-.073],.04,bn)}}var{min:a_,max:eo,abs:wi,sin:yn,cos:ir,PI:gu}=Math,Si=i=>(i=Ot(i,0,1),i*i*(3-2*i)),fa=i=>()=>((i=Math.imul(1664525,i)+1013904223|0)>>>0)/4294967296;function l_(){let t=fa(45),e=new Uint8Array(512*512*4),n=Float32Array.from({length:1024},t);function r(o,a,l){o*=l/512,a*=l/512;let c=o|0,u=a|0,f=Si(o-c),m=Si(a-u),h=l-1,d=c&h,v=c+1&h,x=(u&h)*32,p=(u+1&h)*32;return(n[x+d]*(1-f)+n[x+v]*f)*(1-m)+(n[p+d]*(1-f)+n[p+v]*f)*m}for(let o=0;o<512;o++)for(let a=0;a<512;a++){let l=(o*512+a)*4,c=r(a,o,4),u=r(a,o,16),f=r(a,o,32),m=(o*22+a*4)*gu*2/512+c*14+u*1.3+f*.62,h=(o*19+a*7)*gu*2/512+c*11+u*2.2,d=m+.31*ir(m)+.33*yn(h-m);e[l]=t()*255,e[l+1]=Ot(125+yn(d)*83+ir(2*d+.7)*25+yn(h)*27,0,255),e[l+2]=(c*.57+u*.31+f*.12)*255,e[l+3]=183}for(let o=0;o<3100;o++){let a=t()*512|0,l=t()*512|0,c=.7+3.4*t()**6;for(let u=-4;u<=4;u++)for(let f=-4;f<=4;f++)f*f+u*u*1.8<c*c&&(e[4*((l+u&511)*512+(a+f&511))+3]=f+u>.35*c?234:45+90*t())}let s=new xn(e,512,512,ri);return s.wrapT=s.wrapS=gn,s.anisotropy=4,s.generateMipmaps=!0,s.magFilter=Ye,s.minFilter=vn,s.needsUpdate=!0,s}var c_=[.963,.963,1.036,.906,.897];function f_(i){let t=1.42*yn(.039*i)+.47*yn(.102*i);return[-2.65+t+.84*yn(.061*i),2.65+t-.76*yn(.084*i),-6.02+1.82*yn(.026*i+.9)+.63*yn(.124*i+.21),6.13+1.78*yn(.043*i+2.45)+.74*ir(.112*i),3.6*yn(.031*i+.17)+.56*ir(.106*i)]}function u_(i){let{width:t,data:e}=i.image,n=new Uint8Array(t*t*4),r=t-1,s=(a,l,c,u)=>Ot(128+(e[a+c]-e[l+c])*u,0,255);for(let a=0;a<t;a++)for(let l=0;l<t;l++){let c=4*(a*t+l),u=4*(a*t+(l-1&r)),f=4*(a*t+(l+1&r)),m=4*((a-1&r)*t+l),h=4*((a+1&r)*t+l);n[c]=s(f,u,1,1.43),n[c+1]=s(h,m,1,1.43),n[c+2]=s(f,u,3,.72),n[c+3]=s(h,m,3,.72)}let o=new xn(n,t,t,ri);return o.wrapS=o.wrapT=gn,o.anisotropy=4,o.minFilter=vn,o.magFilter=Ye,o.generateMipmaps=!0,o.needsUpdate=!0,o}function h_(i,t){let e=new Se({roughness:.97,vertexColors:!0}),n={value:0},r=u_(i),s=new Ws().load("sand.webp",()=>{n.value=1});return s.wrapT=s.wrapS=fr,s.anisotropy=8,e.onBeforeCompile=o=>{o.uniforms.driftAtlas={value:i},o.uniforms.sandPhoto={value:s},o.uniforms.driftSlopes={value:r},o.uniforms.photoReady=n,o.uniforms.coast=t,o.vertexShader=`
   ${nc}
   uniform vec2 coast;
   varying float vToSurf;
   attribute vec4 grooves;
   attribute float skid;
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
  `+o.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vDrift=vec4(position.x,-position.z,uv);
   vGrooves=grooves;
   vSkid=skid;
   vToSurf=coast.x>.5?swash(-position.z,coast.y)-uv.x:100.;
  `),o.fragmentShader=`
   varying vec4 vDrift,vGrooves;
   varying float vSkid;
   uniform sampler2D driftAtlas,sandPhoto,driftSlopes;
   uniform float photoReady;
   uniform vec2 coast;
   varying float vToSurf;
   // Each pair contributes a cut, an upturned edge and a signed distance
   // from the nearest tyre centre. Width varies with churn and speed.
   vec3 sandTrack(float d,float width,float wear,float widthAA){
    float off=abs(d)-width;
    float cut=1.-smoothstep(.083,.24+widthAA,abs(off));
    float lip=1.-smoothstep(.018,.14+widthAA,abs(abs(off)-.235));
    return vec3(cut*wear,lip*wear,off);
   }
  `+o.fragmentShader.replace("#include <color_fragment>",`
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
   // Compact damp sand stains the high-tide line. A much narrower
   // reflecting film tracks the current swash all the way around corners.
   float strand=coast.x*smoothstep(-6.,1.,q+2.2*loose+3.2*cloud+.45*rough);
   float film=1.-smoothstep(.12,3.9,vToSurf+1.13*loose+.41*rough);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.91,1.14,1.46),coast.x);
   diffuseColor.rgb*=mix(vec3(1.),vec3(.53,.535,.56),strand)*(1.-.24*film);
   // Heights in metres. Layer broad corrugations, ridges and wind-carved
   // crests, retaining fine sand and gravel relief only under the camera.
   float relief=.043*banks+.036*road*(.52*threads+.22*broken)-.046*cut+.022*lip+.006*tread;
   relief+=.006*rough+.008*(rip.b-.5);
   relief*=1.-smoothstep(44.,105.,viewDist);
   relief*=1.-.48*strand-.45*film;
  `).replace("#include <roughnessmap_fragment>",`
   #include <roughnessmap_fragment>
   roughnessFactor=mix(roughnessFactor,.49+.18*rough,strand);
   roughnessFactor=mix(roughnessFactor,.152+.07*rough,film);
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
   normal=normalize(normal-(slopeView-dot(normal,slopeView)*normal)*(1.-.49*strand-.42*film));
   if(strand>0.){
    vec3 ray=normalize(vViewPosition);
    float grazing=pow(1.-clamp(dot(normal,ray),0.,1.),4.);
    vec3 skyRay=reflect(-ray,normal);
    float sparkle=pow(max(0.,dot(skyRay,mat3(viewMatrix)*vec3(.692,.478,-.544))),126.);
    totalEmissiveRadiance+=vec3(.34,.57,.78)*grazing*(.06*strand+.47*film)
                      +vec3(1.,.83,.57)*sparkle*(.045*strand+.74*film);
   }
  `)},e}function Ul(){let i=[],t=[],e=[],n=new Map;function r(c,u,f,m,h=1){let d=i.length/3,v=n.get(m);return v||(v=new se(m),n.set(m,v)),i.push(c,u,f),t.push(v.r*h,v.g*h,v.b*h),d}function s(c,u,f,m){e.push(c,u,f,c,f,m)}function o(c,u,f,m,h,d=1,v=1){s(r(...c,h,d),r(...u,h,d),r(...f,h,v),r(...m,h,v))}function a(c,u,f,m,h,d,v){let x=c-m/2,p=c+m/2,b=f-d/2,w=f+d/2,g=u+h;o([x,u,w],[p,u,w],[p,g,w],[x,g,w],v,.77),o([p,u,w],[p,u,b],[p,g,b],[p,g,w],v,.77),o([p,u,b],[x,u,b],[x,g,b],[p,g,b],v,.77),o([x,u,b],[x,u,w],[x,g,w],[x,g,b],v,.77),o([x,g,w],[p,g,w],[p,g,b],[x,g,b],v)}function l(c){let u=new ye;u.setAttribute("position",new ue(i,3)),u.setAttribute("color",new ue(t,3)),u.setIndex(e),u.computeVertexNormals();let f=new ce(u,c);return f.castShadow=f.receiveShadow=!0,f}return{pt:r,quad:s,panel:o,post:a,finish:l,tri:(c,u,f)=>e.push(c,u,f)}}var yr=[0];for(let i=1;i<=40;i++)yr.push(i*.3);for(let i=1;i<=7;i++)yr.push(12+i*6/7);for(let i=1;i<=72;i++)yr.push(18+i*1.75);for(let i=1;i<=31;i++)yr.push(144+i*2.4);for(let i=1;i<=6;i++)yr.push(218.4+i*3.6);for(let i=1;i<=12;i++)yr.push(240+8*2**i);yr.unshift(...yr.slice(1).reverse().map(i=>-i));var d_=yr.filter(i=>i<48);function*p_(i,t,e,n){let r=n?d_:yr,s=r.length,o=t/2,a=new ye,l=s*(o+1),c=new Float32Array(l*3),u=new Float32Array(l*2),f=new Float32Array(l*4),m=new Float32Array(l),h=new Float32Array(l*3),d=new Uint16Array(o*(s-1)*6),v=0;for(let b=0;b<=o;b++){b%10===0&&(yield);let w=i+b*2,g=ve(w),y=en(w),M=n?0:Di(w),A=f_(w),T=w<500?46:1e3*Math.round(w/1e3),_=wi(w-T)<2.5&&T<=Vn;for(let S=0;S<s;S++){let E=r[S],R=wi(E),C=g+E,I=Dt(C,w);if(n&&E>16&&(I-=2.3*Si((E-16)/13)),R<y){let k=0;for(let z=0;z<5;z++){let Z=wi(wi(E-A[z])-c_[z]);k=eo(k,Si(1-Z/.48)*(z<2?1:.66))}I-=.019*k*Si(y-R)}let B=b*s+S;for(let k=0;k<4;k++)f[B*4+k]=A[k];m[B]=A[4],c[3*B]=C,c[3*B+1]=I,c[3*B+2]=-w,u[2*B]=E,u[2*B+1]=y;let U=.962+(1-Si((R-156)/84))*(.052*ir(C*.19+w*.1)+.079*yn(I*.32+C*.04));if(R>16&&R<178&&M<.95){let k=0;for(let z of[7,17,29]){let Z=C+z*.786,N=w+z*.618,J=Dt(Z,N)-I;k=eo(k,Si((J/z-.411)/.215))}U*=1-.44*k*Si((R-16)/12)*Si((178-R)/60)}if(_){let k=wi(C-ve(T))-en(T)-1.38;U*=1-.64*Si(1-Math.hypot(k*.57,(w-T)*.48))}if(h[3*B]=(.887-.076*M)*U,h[3*B+1]=(.484+.226*M)*U,h[3*B+2]=(.219+.328*M)*U,b&&S){let k=B-s-1,z=B-s,Z=B-1,N=!1;if(R>13&&R<240){let J=c[k*3+1]+I,q=c[z*3+1]+c[Z*3+1];if(wi(J-q)>.01){let Y=2*Dt((C+c[k*3])*.5,w-1);N=wi(J-Y)>wi(q-Y)}}N?(d[v++]=k,d[v++]=z,d[v++]=Z,d[v++]=z,d[v++]=B,d[v++]=Z):(d[v++]=k,d[v++]=z,d[v++]=B,d[v++]=k,d[v++]=B,d[v++]=Z)}}}yield,a.setAttribute("position",new _e(c,3)),a.setAttribute("uv",new _e(u,2)),a.setAttribute("color",new _e(h,3)),a.setAttribute("grooves",new _e(f,4)),a.setAttribute("skid",new _e(m,1)),a.setIndex(new _e(d,1)),a.computeVertexNormals();for(let b of[0,o]){let w=i+b*2;for(let g=0;g<s;g++){let y=b*s+g,M=c[y*3],A=Dt(M-.65,w)-Dt(M+.65,w),T=Dt(M,w+.65)-Dt(M,w-.65),_=1/Math.hypot(A,1.3,T);a.attributes.normal.setXYZ(y,_*A,_*1.3,_*T)}}let x=a.attributes.normal.array;for(let b=0;b<x.length;b+=3){let w=.69*x[b]+.48*x[b+1]-.54*x[b+2],g=Si((.43-w)/.48);h[b]*=1-.42*g,h[b+1]*=1-.43*g,h[b+2]*=1-.21*g}let p=new ce(a,e);return p.receiveShadow=!0,p}function m_(i,t){let e=new Gs({vertexColors:!0});return e.onBeforeCompile=n=>{n.uniforms.scree={value:i},n.uniforms.coast=t,n.vertexShader=`varying vec3 vButte;
`+n.vertexShader.replace("#include <begin_vertex>",`
   #include <begin_vertex>
   vButte=position;
  `),n.fragmentShader=`varying vec3 vButte;uniform vec2 coast;uniform sampler2D scree;
`+n.fragmentShader.replace("#include <color_fragment>",`
   #include <color_fragment>
   float horizonFade=smoothstep(520.,760.,length(vViewPosition));
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711056,.00583715))));
   if(horizonFade>stipple)discard;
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
   hazeColor=mix(hazeColor,mix(vec3(.81,.85,.846),vec3(.58,.694,.766),smoothstep(8.,138.,vButte.y)),coast.x);
   gl_FragColor.rgb=mix(gl_FragColor.rgb,hazeColor,rHaze*(1.-.17*coast.x));
  `)},e}function pu(i,t,e,n,r,s,o=!1){let l=t()*6,c=[],u=.32+.54*t(),f=.83+.68*t(),m=t()*.42;for(let b=0;b<34;b++){let w=l+2*gu*(b+.34*t())/34,g=t()**4,y=.93+.078*yn(5*w)+.058*ir(7*w)+t()*.1-.17*g,M=.012*yn(w*3)+.03*t()-.08*g-m*Si((.46+yn(w))*.9);c.push([ir(w)*y,yn(w)*y*f,M,.91+.15*t()-.51*g])}let h=.43+.19*t(),d=fa(e*713+n*831|0),v=[[-.72,1.65,10180673],[.1,1.25,12811605],[.17,1.11,11757889],[.194,1.075,8533284],[.206,1.1,14062688],[.227,1.091,10966331],[.26,1.04,11757889],[.29,.971,8010021],[h-.11,.9,10703669],[h-.05,.8,8404528],[h,.81,11757121],[h+.05,.74,13928528],[.73,.7,10440758],[.79,.69,8470058],[.81,.68,12017726],[.89,.65,11492153],[.926,.6,8075306],[.956,.62,11363648],[1,.55,13468242]],x;for(let b=0;b<v.length;b++){let[w,g,y]=v[b],M=[],A=b>=2&&b<=6?d:t;for(let T=0;T<34;T++){let[_,S,E,R]=c[T],C=g*(1+eo(0,w)*(u-.66))*(.96+.08*A())*s,I=r*(w+eo(0,w)**2*E)+.34*(d()-.5);if(o){let B=eo(0,w),U=C*(1-.91*B*B),k=[5786692,7496530,7694164,7496272,6509893,8943465][b%6];M.push(i.pt(e+_*U-B*r*.08,I,n+S*U+B*r*.12,k,R*(.84+d()*.32)))}else M.push(i.pt(e+_*C,I,n+S*C,y,R*(.84+d()*.32)))}if(b)for(let T=0;T<34;T++){let _=(T+1)%34;i.quad(x[_],x[T],M[T],M[_])}x=M}let p=o?i.pt(e-r*.08,r,n+r*.12,8877153):i.pt(e,r*(.998-m*.2),n,13074515);for(let b=0;b<34;b++)i.tri(x[b],p,x[(b+1)%34])}function E1(i,t,e,n,r,s,o){let l=t()*6,c=s*(.5+t()*.78),u=i.pt(e,n+c,r,o),f;for(let m=0;m<5;m++){let h=l+m*2*gu/5,d=s*(.69+t()*.52),v=ir(h)*d,x=yn(h)*d,p=i.pt(e+v,n-.31*s,r+x,o,.39);m||(f=p),i.pt(e+.61*v,n+c*(.56+.43*t()),r+.61*x,o,.97+t()*.23)}for(let m=0;m<5;m++){let h=f+m*2,d=f+(m+1)%5*2;i.quad(d,h,h+1,d+1),i.tri(d+1,h+1,u)}}function g_(i,t,e,n,r,s){for(let o=0;o<16;o++){let a=o*2.4,l=s*(.3+.76*t()),c=s*(.05+.84*t()),u=s*(.035+t()*.07),f=ir(a)*c,m=yn(a)*c,h=o%3?12162891:8943681;i.tri(i.pt(e+f*.16-u,n-.09,r+m*.16,h,.3),i.pt(e+f*.16+u,n-.09,r+m*.16+u,h,.42),i.pt(e+f+.18*l,n+l,r+m,h,1.55))}}var nr=1384744,ca=16774104,vr=16733964,mu=6709849;function x_(i,t,e){let n=ve(t)+e*(en(t)+.3),r=Dt(n,t),s=-t,o=(qi(t+16)-qi(t-16))/32;if(i.post(n,r-.61,s,.092,1.67,.084,ca),i.post(n,r+.79,s,.118,.31,.103,vr),i.post(n,r+.68,s,.111,.11,.105,nr),wi(o)>.0052&&Math.sign(o)===-e){i.post(n,r+.82,s,.084,1.14,.08,mu);let a=Math.atan(qi(t-16))+.22*e,l=(c,u,f=0)=>[n+c*ir(a)-f*yn(a),r+u,s+c*yn(a)+f*ir(a)];i.panel(l(-1.25,1.02),l(1.25,1.02),l(1.25,2.4),l(-1.25,2.4),ca),i.panel(l(-1.19,1.08,.012),l(1.19,1.08,.012),l(1.19,2.34,.012),l(-1.19,2.34,.012),nr);for(let c of[-.52,.52]){let u=c+e*.49,f=c+e*.06;i.panel(l(u,1.17,.023),l(f,1.17,.023),l(f-e*.57,1.71,.023),l(u-e*.57,1.71,.023),16763941),i.panel(l(u-e*.57,1.71,.023),l(f-e*.57,1.71,.023),l(f,2.25,.023),l(u,2.25,.023),16763941)}}else if(t%60===0){i.post(n,r+.75,s,.056,3.52,.056,nr);let a=(u,f)=>{let m=Ot((u-3.52)*1.42,0,1),h=Ot((u-1.21)/3,0,1);return[n+e*(f?.85-m*m*.8:.018),r+u,s+.11*yn(4*h+t)*f]},l=[1.21,1.52,1.8,1.95,2.43,2.68,2.89,3.52,3.75,3.99,4.23],c=[nr,ca,nr,vr,ca,vr,vr,vr,vr,vr];for(let u=1;u<l.length;u++){let f=l[u-1],m=l[u];i.panel(a(f,0),a(f,1),a(m,1),a(m,0),c[u-1])}}}function v_(i,t,e){let n=ve(t),r=Dt(n,t),s=en(t)+1.38,o=eo(r,Dt(n-s,t),Dt(n+s,t))+7.35,a=-t;for(let c of[-1,1]){let u=n+c*s,f=Dt(u,t)-.13;i.post(u,f-.94,a,1.04,o-f+2.32,.81,nr),i.post(u,f-.94,a,1.39,1.19,1.19,nr),i.post(u,f-.94,a,1.13,1.38,.86,mu),i.post(u,f+.44,a,1.11,.84,.85,vr);for(let m=0;m<3;m++){let h=f+1.54+m*.66;i.panel([u-.51,h,a+.41],[u+.51,h+.41,a+.41],[u+.51,h+.72,a+.41],[u-.51,h+.31,a+.41],ca)}for(let m of[-1,1])i.post(u+m*.507,f,a+.394,.072,o-f+1.28,.068,10263968);for(let m of[-1,1]){let h=u+c*m*1.39;i.post(h,Dt(h,t)-.7,a,.056,o-Dt(h,t)+3.4,.056,mu),i.post(h,Dt(h,t)-.7,a,.161,.884,.161,nr),i.panel([h,o+1.41,a],[h+c*1.53,o+1.16,a-.43],[h+c*1.53,o+2.11,a-.43],[h,o+2.7,a],m>0?vr:nr)}}i.post(n,o,a,2*s+1.05,1.91,1.04,nr),i.post(n,o-.11,a,2*s+1.05,.12,1.04,vr),i.post(n,o+1.9,a,2*s+1.05,.08,1.04,mu),i.post(n,o-.17,a,2*s+.25,.07,.77,nr);for(let c of[-1,1])for(let u=0;u<7;u++)for(let f=0;f<5;f++)(u+f)%2===0&&i.post(n+c*(s-u*.36),o+.05+f*.36,a+.546,.36,.36,.04,ca);if(!e.has(t)){let c=document.createElement("canvas");c.width=1024,c.height=128;let u=c.getContext("2d");u.fillStyle="#152128",u.fillRect(0,0,1024,128),u.fillStyle="#fff1d9",u.textBaseline="middle",u.textAlign="center",u.font="102px Head, sans-serif",u.fillText(t===46?"DUST RIOT   /   START":t===Vn?"FINISH":t/1e3+" KM    /    DUST RIOT",512,62,950);let f=new Nn(c);f.colorSpace=qe,f.anisotropy=4,e.set(t,new ke({map:f}))}let l=new ce(new Qe(a_(13.5,2*s-5.3),1.69),e.get(t));return l.position.set(n,o+.945,a+.556),l}function _d(i,t,e,n){let r=9+n()*7,s=3.6+n()*1.4,o=4+Math.floor(n()*5),a=7554607,l=7826526,c=12688498,u=Math.floor(n()*(o-2))+1,f=[[.02,-.27],[.104,-.24],[.137,-.18],[.092,-.095],[.019,-.038],[.019,.041],[.112,.111],[.138,.178],[.104,.238],[.016,.264]],m;for(let h=0;h<=o;h++){let d=t+h*s,v=en(d)+r+.48*yn(h*.87),x=ve(d)+e*v,p=-d,b=Dt(x,d),w=h===u||h===o,g=.92-.36*n()-(w?.83:0),y=e*(.21*n()+(w?.57:0)),M=f.map(([A,T])=>[x+y*T-e*(A+.08),b+g+T,p+.18*T]);if(w||(i.post(x,b-.81,p,.143,g+1.23,.171,a),i.post(x,b+g+.306,p,.167,.095,.197,c),i.post(x-e*.134,b+g-.034,p,.142,.068,.072,2696997)),h&&h!==u+1){let A=n()>.5;for(let T=1;T<M.length;T++){let _=T===9||T===4?a:A&&T>5?c:l;i.panel(m[T-1],M[T-1],M[T],m[T],_,.64+.31*n(),.75+.33*n())}}m=M}}function y_(i){let t=new Se({vertexColors:!0,roughness:.92,side:Re});return t.onBeforeCompile=e=>{e.uniforms.wearAtlas={value:i},e.vertexShader=`varying vec3 vSurface;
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
  `)},t}function __(i,t,e,n){let r=Ul(),s=fa(38708+i),o=n?0:Di(i),a=i<2e3||i>5900&&i<8100,l=!1;if(n){let u=i+t*s(),f=ve(u)-205-77*s(),m=84+81*s()+43*yn(u/211);pu(r,s,f,-u,m,69+s()*33,!0),pu(r,s,f+61,-u-43,43+s()*45,36+s()*19,!0),s()<.74&&pu(r,s,ve(u)-117-s()*24,-u+26,23+s()*38,19+s()*14),l=!0}else for(let u of[-1,1])if(o<.5&&s()<(a?.81:.24)){let f=i+s()*t,m=ve(f)+u*(a?164+s()*51:184+s()*65),h=a?41+s()*44:22+s()*26,d=a?2+Math.floor(s()*3):2;for(let v=0;v<d;v++){let x=m+u*s()*25,p=-f+s()*90-45,b=v===0?34+s()*19:14+s()*19;pu(r,s,x,p,h*(1-v*.17)+s()*3,b),l=!0}}if(!l)return null;let c=r.finish(e);return c.castShadow=c.receiveShadow=!1,c.name="Skyline "+i,c}function*b_(i,t,e,n,r){let s=Ul(),o=fa(i+9476),a=fa(8517+i),l=[],c=r?0:Di(i),u=i<2e3||i>5900&&i<8100,f=fa(11689+i*23);i>=0&&i<Vn&&c<.65&&(i===0?(r||_d(s,19,1,f),_d(s,74,-1,f)):f()<(u?.67:.32)&&_d(s,i+7+f()*67,!r&&f()>.5?1:-1,f));for(let m of r?[-1]:[-1,1]){for(let h=0;h<t;h+=12){let d=i+h;d>=0&&d<=Vn&&wi(d-46)>4&&wi(d-1e3*Math.round(d/1e3))>3&&x_(s,d,m)}yield;for(let h=0;h<48;h++){h%16===0&&(yield);let d=i+o()*t,v=en(d)+.78+o()**2*19,x=ve(d)+v*m,p=.11+o()**2*(v<en(d)+4?.29:.76);if(h%3===0&&c<.8){let b=2+o()*3;for(let w=0;w<b;w++){let g=x+o()-.5,y=d+o()-.5;g_(s,o,g,Dt(g,y)-.045,-y,.15+o()*.77)}}else if(c<.5||o()>.57){let b=1+o()*2.3;for(let w=0;w<b;w++){let g=x+o()-.5,y=d+o()-.5;E1(s,o,g,Dt(g,y)-p*.21,-y,p,o()>.42?10049332:12748883),p*=.47}}}}if(c<.7)for(let m=0;m<28;m++){m===14&&(yield);let h=i+a()*t,d=(r||a()>.5?-1:1)*(en(h)-1.73+a()*5.26),v=.047+a()**2*.102,x=5+a()*12;for(let p=0;p<x;p++){let b=h+(a()-.5)*4.3,w=ve(b)+d+a()+a()-1,g=v*(.21+.81*a()**2);E1(s,a,w,Dt(w,b)-g*.34,-b,g,a()>.41?9133888:11501914)}}for(let m=Math.ceil(i/1e3)*1e3;m<i+t;m+=1e3)m>=0&&m<=Vn&&l.push(v_(s,m===0?46:m,n));return yield,l.push(s.finish(e)),l}function C1(i){let t={value:new Yt},e=l_(),n=h_(e,t),r=m_(e,t),s=y_(e),o=120,a=new Map,l=new Map,c=new Map,u=new Map,f=!1;function*m(d,v){let x=d*o,p=yield*p_(x,o,n,v),b=yield*b_(x,o,s,l,v);return[p,...b]}function h(d){d&&(i.remove(d),d.geometry.dispose())}return(d,v=ve(d),x=!1,p=0)=>{let b=Math.floor(d/o),w=f!==x;f=x,t.value.set(x?1:0,p);for(let[T,_]of a)if(w||T<b-1||T>b+6){for(let S of _)h(S);a.delete(T)}for(let T of u.keys())(w||T<b-1||T>b+6)&&u.delete(T);for(let[T,_]of c)(w||T<b-2||T>b+9)&&(h(_),c.delete(T));let g=v-ve(d),y=Math.sign(g)*eo(0,wi(g)-20)*Si((wi(g)-20)/20);for(let T=b-2;T<=b+9;T++){if(!c.has(T)){let S=__(T*o,o,r,x);c.set(T,S),S&&i.add(S)}let _=c.get(T);_&&(_.position.x=y)}let M=0,A;for(let T=b-1;T<=b+6;T++)if(!a.has(T)){u.has(T)||u.set(T,m(T,x));let _=u.get(T),S;do{if(T>b+3){if(M||(A=performance.now()+2),M>=2&&performance.now()>=A)return;M++}S=_.next()}while(!S.done);a.set(T,S.value),i.add(...S.value),u.delete(T)}}}function R1(i){let t=new Gs({vertexColors:!0,side:Re});t.onBeforeCompile=s=>{s.fragmentShader=s.fragmentShader.replace("#include <fog_fragment>",`
   #include <fog_fragment>
   #ifdef USE_FOG
   float stipple=fract(52.982*fract(dot(gl_FragCoord.xy,vec2(.06711,.00584))));
   if(smoothstep(158.,258.,vFogDepth)>stipple)discard;
   #endif
  `)};let e=new Map,n;function r(s){let o=Ul(),a=[];for(let{s:c,d:u,type:f,q:m,seed:h,hostile:d}of s){let v=ve(c)+u*(en(c)+m),x=Dt(v,c),p=-c;if(f===3){let b=d?16724241:2630438;o.post(v,x-.23,p,.077,4.24,.077,6246982);for(let w=0;w<5;w++){let g=M=>[v+.37*u*M,x+3.99-.048*M,p+.16*Math.sin(M*1.5)],y=M=>{let A=g(M);return A[1]-=.99-.12*M+M%2*.16,A};o.panel(y(w),y(w+1),g(w+1),g(w),w===1?16376747:b,.55,1.22)}for(let w=0;w<3;w++)o.post(v,x+w*.32,p,.14,.17,.14,b)}else if(f)f===1?T1(o,v,x,p,-u*1.14,h):A1(o,v,x,p,h*2.39,h);else{let b=d?Ul():null;if(_1(o,v,x,p,-u*(.71+.27*Math.sin(h)),h,b),b){let w=b.finish(t);w.position.fromArray(b.pivot),w.geometry.translate(-w.position.x,-w.position.y,-w.position.z),w.userData={d:u,s:c},a.push(w)}}}let l=o.finish(t);for(let c of a)l.add(c);return i.add(l),l}return(s,o,a)=>{let l=Math.floor(s/60);for(let[c,u]of e)(c<l-1||c>l+6||n!==o)&&(u&&(i.remove(u),u.traverse(f=>f.geometry.dispose())),e.delete(c));n=o;for(let c=l-1;c<=l+6;c++){if(!e.has(c)){let f=Cs[+o].pieces.filter(m=>Math.floor(m.s/60)===c);e.set(c,f.length?r(f):null)}let u=e.get(c);if(u){u.visible=c*60<=s+260,u.castShadow=c*60<s+68;for(let f of u.children){let m=a.throws?.find(v=>v.s===f.userData.s+3),h=m?a.t-m.at:0,d=Math.sin(Math.min(1,Math.max(0,h)/.68)**.65*Math.PI);f.rotation.z=f.userData.d*d*1.48,f.rotation.x=.45*d}}}}}function ua(i,t){let e=Cs[+!!i.beach].ambushes[t.id],n=ve(e.s)+e.d*(en(e.s)+1.95+.45*Math.sin(e.seed)),r=Dt(n,e.s)+1.92,s=i.t-t.at,o=Ot(s/1.35,0,1),a=t.x,l=Dt(a,t.s)+.06,c=-t.s;return{age:s,u:o,x:n+(a-n)*o,y:r+(l-r)*o+19*o*(1-o),z:-e.s+(c+e.s)*o,tx:a,ty:l,tz:c}}var{cos:bd,sin:Fl,PI:M_,max:JS,min:S_}=Math,I1=1.35,P1=2.6;function w_(i){let t=new Qe(2*P1,2*P1,14,14),e=t.attributes.position;t.rotateX(-M_/2);let n={value:0},r=new Ee({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{age:n},vertexShader:`
   varying vec2 q;
   void main(){q=uv*2.-1.;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}
  `,fragmentShader:`
   uniform float age;
   varying vec2 q;
   void main(){
    float d=length(q);
    if(d>1.)discard;
    float pulse=.5+.5*cos(19.*age);
    float rim=smoothstep(.87,.925,d);
    float fizz=sin(q.x*27.+q.y*19.)*.06+sin(q.y*36.+sin(q.x*15.))*.07;
    if(age<1.35){
     float ticks=step(.39,fract(atan(q.y,q.x)*2.546+age*.43));
     float countdown=1.-smoothstep(.021,.056,abs(d-(1.-age/1.35)));
     float light=max(countdown,rim*ticks);
     gl_FragColor=vec4(mix(vec3(1.,.031,.002),vec3(1.,.73,.095),light),max(.16+.19*pulse,max(rim,countdown)));
    }else{
     float burn=age-1.35;
     float edge=d+fizz;
     float flame=smoothstep(.34,.71,edge)*(.67+.33*sin(22.*burn+q.x*13.));
     gl_FragColor=vec4(mix(vec3(.055,.016,.004),vec3(1.,.17,.002),flame),
       (1.-smoothstep(.72,1.,edge))*(1.-smoothstep(2.5,3.,burn))*.82);
    }
    #include <colorspace_fragment>
   }`}),s=new ce(t,r);s.renderOrder=2,i.add(s);let o,a,l;return{marker:s,update({tx:c,ty:u,tz:f,age:m}){if(s.visible=!0,c!==o||f!==a||u!==l){s.position.set(c,u,f);for(let h=0;h<e.count;h++)e.setY(h,Dt(c+e.getX(h),-f-e.getZ(h))-u+.09);e.needsUpdate=!0,t.computeBoundingSphere(),o=c,a=f,l=u}n.value=m}}}function T_(i){let t=[[0,-.29],[.116,-.29],[.139,-.254],[.139,-.186],[.139,.016],[.139,.072],[.055,.135],[.055,.283],[.067,.3],[.034,.321],[.028,.416],[0,.42]],e=new bi(t.map(s=>new Yt(...s)),12),n=[];for(let s=0;s<e.attributes.position.count;s++){let o=s%t.length,a=new se(o>=9?16755252:o===4||o===3?16761945:o===8?13996355:3232314);n.push(a.r,a.g,a.b)}e.setAttribute("color",new ue(n,3));let r=new ce(e,new Se({vertexColors:!0,roughness:.21,metalness:.26}));return i.add(r),r}function A_(i){let t=new Bn().copy(new Qe(2,2)),e=f=>{let m=new fn(new Float32Array(768),4).setUsage(Ue);return t.setAttribute(f,m),m},n=e("place"),r=e("fx"),s=new Uint8Array(16384),o=12;for(let f=0;f<s.length;f++)s[f]=(o=Math.imul(o,1664525)+1013904223>>>0)>>>24;let a=new xn(s,128,128,gr);a.generateMipmaps=!0,a.magFilter=Ye,a.minFilter=vn,a.wrapS=a.wrapT=gn,a.needsUpdate=!0;let l=new Ee({uniforms:{tile:{value:a}},transparent:!0,depthWrite:!1,vertexShader:`
   attribute vec4 place,fx;
   varying vec2 q;
   varying vec4 data;
   void main(){
    vec4 eye=viewMatrix*vec4(place.xyz,1.);
    q=position.xy;data=fx;
    data.w*=smoothstep(.65,2.6,-eye.z);
    eye.xy+=place.w*q*vec2(1.,fx.x>1.5?1.67:1.);
    gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   uniform sampler2D tile;
   varying vec2 q;
   varying vec4 data;
   void main(){
    if(dot(q,q)>1.)discard;
    vec2 p=q*vec2(.029,.017)+vec2(data.y,data.y-data.z*.085);
    float curl=texture2D(tile,p).r-.5;
    float rough=texture2D(tile,p*3.7+curl*.011).r-.5;
    float noise=.47*curl+.26*rough+.115*(texture2D(tile,p*11.).r-.5);
    float r=length(q);
    if(data.x<.5){
     float shade=.44+.22*q.y+.3*noise;
     gl_FragColor=vec4(mix(vec3(.008,.007,.009),vec3(.27,.196,.143),shade*shade),
       data.w*(1.-smoothstep(.21,.91,r+noise)));
    }else{
     float edge=r+noise;
     if(data.x>1.5)edge+=.30*q.y+abs(q.x)*.32+curl*q.y*.2;
     vec3 color=mix(vec3(1.,.055,.001),vec3(1.,.55,.019),1.-smoothstep(.08,.72,edge));
     color=mix(color,vec3(1.,.99,.71),1.-smoothstep(.07,.42,edge));
     gl_FragColor=vec4(color,data.w*max(.28*(1.-r),1.-smoothstep(.33,.85,edge))*(1.-smoothstep(.75,1.,r)));
    }
    #include <colorspace_fragment>
   }`}),c=new ce(t,l);c.renderOrder=5,c.frustumCulled=!1,i.add(c);let u=0;return{add(f,m,h,d,v,x,p,b){u>=192||b<=0||(n.setXYZW(u,f,m,h,d),r.setXYZW(u++,v,x,p,b))},flush(){c.visible=u>0,t.instanceCount=u,u&&(n.needsUpdate=r.needsUpdate=!0),u=0}}}function D1(i){let t=new Ce,e=[];t.name="Roadside ambush",t.visible=!1,i.add(t);let n;return(r,s,o)=>{if(t.visible=!1,!r.throws?.length)return;let a=0;for(let l of r.throws){if(a>=3||l.s-s.s>150||l.s-s.s<-34)continue;let c=ua(r,l);if(c.age<0||c.age>=I1+3)continue;t.visible=!0,n??=A_(t);let u=e[a]??={ring:w_(t),object:T_(t)};a++,u.ring.update(c);let{x:f,y:m,z:h,tx:d,ty:v,tz:x,age:p}=c,b=p-I1,w=u.object;if(w.visible=b<0,b<0){w.position.set(f,m,h),w.rotation.set(p*5.2,l.id*.52,p*6.17);let g=w.localToWorld(new G(0,.403,0));for(let y=11;y>0;y--){let M=y*.028;if(M>p)continue;let A=ua(r,{...l,at:l.at+M});n.add(A.x,A.y+M*1.47,A.z,.13+.034*y,0,y*.22,p,.53*(1-y/12)),n.add(A.x,A.y+M,A.z,.39-y*.021,1,y*.11,p,1-y/12)}n.add(g.x,g.y+.124,g.z,.39,2,l.id,p,1),n.add(f,m,h,.89,1,.13,p,.24)}else{let g=S_(1,(3-b)*2.4);for(let y=0;y<12;y++){let M=(b*.69+y/12)%1;M>b*.69||n.add(d+M*M*2.1+Fl(43*y)*.75,v+.51+5.6*M,x+bd(11*y)*.72,1.12+M*1.39,0,y*.37,b,.75*(1-M)*g)}for(let y=0;y<15;y++){let M=y*2.4,A=Math.sqrt(y/15)*2.33,T=d+A*Fl(M),_=x+A*bd(M),S=(1.31-A*.22+.16*Fl(y+18*b)+.13*Fl(y*13+7*b))*g;n.add(T,Dt(T,-_)+S*.58,_,S,2,y*.31,b,.99)}for(let y=0;y<20;y++){let M=(b+y*.05)%1,A=y*2.4;M>b||n.add(d+Fl(A)*(1+M)+M,v+.37+M*2.79,x+bd(A)*(1+M),.043,1,y,b,(1-M)*g)}b<.32&&n.add(d,v+.68,x,1.62+b*6,1,0,b,1-b/.32)}}for(let l=a;l<e.length;l++)e[l].ring.marker.visible=e[l].object.visible=!1;n?.flush()}}function E_(){let e=new Uint8Array(262144),n=new Float32Array(256*256),r=1681,s=()=>(r=Math.imul(1664525,r)+1013904223>>>0)/4294967296,o=Float32Array.from({length:256*256},s);function a(c,u,f){let m=c|0,h=u|0,d=c-m,v=u-h,x=d*d*(3-2*d),p=v*v*(3-2*v),b=m&f,w=m+1&f,g=(h&f)*256,y=(h+1&f)*256;return(o[g+b]*(1-x)+o[g+w]*x)*(1-p)+(o[y+b]*(1-x)+o[y+w]*x)*p}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=u+c*256,m=a(u/32,c/32,7),h=a(u/16,c/16,15),d=a(u/8,c/8,31),v=a(u/4,c/4,63),x=a(u/2,c/2,127);n[f]=m+.58*h+.31*d+.155*v+.072*x+.033*o[f],e[f*4+2]=255*(.35*m+.26*h+.19*d+.11*v+.06*x+.03*o[f]);let p=u/8+.53*h,b=c/8+.47*m,w=8,g=8;for(let y=(b|0)-1;y<=(b|0)+1;y++)for(let M=(p|0)-1;M<=(p|0)+1;M++){let A=(M&31)+(y&31)*32,T=p-M-o[A],_=b-y-o[A+1324],S=T*T+_*_;S<w?(g=w,w=S):S<g&&(g=S)}e[f*4+3]=255*Math.max(0,1-(Math.sqrt(g)-Math.sqrt(w))*4.7)}for(let c=0;c<256;c++)for(let u=0;u<256;u++){let f=(u+c*256)*4;e[f]=au.clamp(128+345*(n[(u+1&255)+c*256]-n[(u-1&255)+c*256]),0,255),e[f+1]=au.clamp(128+345*(n[u+(c+1&255)*256]-n[u+(c-1&255)*256]),0,255)}let l=new xn(e,256,256);return l.generateMipmaps=!0,l.minFilter=vn,l.magFilter=Ye,l.wrapS=l.wrapT=gn,l.needsUpdate=!0,l}function C_(){let i=[-1.25,-.5,0,.25,.5],t=[];for(let a=1;a<=38;a+=.5)i.push(a);for(let a=39;a<=92;a++)i.push(a);for(let a=94;a<=158;a+=2)i.push(a);i.push(164,172,186,208,246,320,450,660,920,1200,1600);for(let a=-1600;a<-128;a+=128)t.push(a);for(let a=-128;a<-32;a+=4)t.push(a);for(let a=-32;a<96;a++)t.push(a);for(let a=96;a<224;a+=2)t.push(a);for(let a=224;a<480;a+=8)t.push(a);t.push(480,520,576,640,768,960,1200,1600);let e=new ye,n=[],r=new Float32Array(i.length*t.length*3);for(let a=0;a<t.length;a++)for(let l=0;l<i.length;l++){let c=l+a*i.length;r[c*3]=i[l],l&&a&&n.push(c-i.length-1,c-i.length,c,c-i.length-1,c,c-1)}let s=new _e(r,3).setUsage(Ue);e.setAttribute("position",s),e.setIndex(n);let o;return{geo:e,move(a){let l=Math.floor(a/8)*8;if(l!==o){o=l;for(let c=0;c<t.length;c++){let u=l+t[c],f=ve(u);for(let m=c*i.length;m<(c+1)*i.length;m++)r[3*m+1]=f,r[3*m+2]=u}s.needsUpdate=!0}}}}var R_=`
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
${nc}
void main(){
 float s=position.z,t=seconds;
 float edge=swash(s,t);
 float dist=position.x;
 float q=dist+edge;
 float offshore=smoothstep(25.,205.,q);
 float x=mix(position.y+q,dist+7.,offshore);
 // Breakers travel inland. Each component has its own heading and frequency.
 // Shoreward shoaling steepens the crest but attenuates its height in the wash.
 float reach=1.-smoothstep(88.,212.,abs(s+cameraPosition.z));
 float w=mix(q,x,offshore);
 float u=.382*w+1.87*t+.064*s+1.05*sin(.094*s-.36*t);
 float v=.64*w+2.46*t-.145*s+.5*sin(.053*s+.4*t);
 float h=.182*x+.053*s+1.32*t;
 float crest=sin(u)+.32*sin(2.*u-1.35);
 float swell=.29*crest+.128*sin(v)+.23*sin(h);
 float surf=smoothstep(.05,12.,dist)*(1.-smoothstep(92.,156.,dist))*reach;
 float level=mix(waterY(s,t),-.38,smoothstep(.1,26.,dist));
 float y=level+.024+surf*max(swell,-dist*.041);
 vSea=vec3(x,y,-s);
 vSurf=vec3(dist,surf*crest,surf*sin(v));
 gl_Position=projectionMatrix*viewMatrix*vec4(vSea,1.);
}
`,I_=`
uniform sampler2D chop;
uniform float seconds;
varying vec3 vSea;
varying vec3 vSurf;
void main(){
 vec3 eye=cameraPosition-vSea;
 float range=length(eye);
 vec3 V=eye/range;
 float t=seconds;
 vec2 uv=vec2(vSurf.x,-vSea.z);
 vec4 wind=texture2D(chop,uv*vec2(.053,.034)+t*vec2(.126,-.011));
 vec2 warp=.31*(wind.rg-.5);
 vec4 roll=texture2D(chop,uv*vec2(.173,.119)+t*vec2(.205,.027)+warp*.17);
 vec4 micro=texture2D(chop,vec2(uv.x*.68+.31*uv.y,uv.y*.52-uv.x*.34)+warp*.21+vec2(.36,.041)*t);
 float edge=vSurf.x+.46*(wind.b-.5)+.32*(roll.b-.5)+.115*(micro.b-.5);
 vec3 normal=normalize(cross(dFdx(vSea),dFdy(vSea)));
 if(edge<-.13)discard;
 if(normal.y<0.)normal=-normal;
 float fade=1.-smoothstep(40.,164.,range);
 vec2 ripple=(wind.rg-.5)*.32+(roll.rg-.5)*.185+(micro.rg-.5)*.125;
 normal=normalize(mix(vec3(0.,1.,0.),normal,.67)+vec3(ripple.x,0.,-ripple.y)*(.24+.76*fade));
 vec3 R=reflect(-V,normal);
 vec3 sun=normalize(vec3(42.,29.,-33.));
 float angle=clamp(dot(V,normal),0.,1.);
 float fresnel=.022+.82*pow(1.-angle,5.);
 // Beer attenuation of refracted sand gives way to aquamarine and deep water.
 float thickness=max(0.,edge*.055)/max(.48,angle);
 vec3 bottom=vec3(.58,.375,.192)*(.64+.65*roll.b+.22*micro.r);
 vec3 volume=mix(vec3(.028,.334,.345),vec3(.009,.085,.155),smoothstep(.42,4.3,thickness));
 volume*=.83+.12*wind.b+.21*max(0.,vSurf.y)+.18*max(0.,dot(normal,sun));
 vec3 body=mix(volume,bottom,exp(-thickness*vec3(4.6,2.36,1.83)));
 vec3 sky=mix(vec3(.70,.758,.78),vec3(.089,.31,.55),smoothstep(-.04,.52,R.y));
 float glint=clamp(dot(R,sun),0.,1.);
 vec3 water=mix(body,sky,fresnel)+vec3(1.,.88,.67)*(.29*pow(glint,30.)+3.2*pow(glint,388.));
 // An aerated advancing edge, receding lace and discontinuous whitecaps.
 float rim=1.-smoothstep(.055,.52,abs(edge-.11));
 float wash=1.-smoothstep(.05,3.6,edge);
 float breaker=smoothstep(.69,1.26,vSurf.y+.24*vSurf.z+.46*(wind.b-.5));
 float density=.49*wind.b+.34*roll.b+.17*micro.b;
 float froth=clamp(.83*rim+.57*wash+.84*breaker,0.,1.);
 float coverage=smoothstep(.56,.88,froth+1.36*(density-.45)+.28*roll.a+.19*micro.a);
 float foam=clamp(coverage+froth*.24+.42*rim,0.,1.)*smoothstep(-.13,.02,edge);
 vec3 white=vec3(.864,.944,.924)*(.68+.22*micro.b+.18*roll.a+.16*max(0.,dot(normal,sun)));
 water=mix(water,white,foam);
 float haze=1.-exp(-range*range*.000009);
 gl_FragColor=vec4(mix(water,vec3(.598,.731,.782),haze),1.);
 #include <colorspace_fragment>
}
`;function L1(i){let t,e;return(n,r,s)=>{if(!s){t&&(t.visible=!1);return}if(!t){e=C_();let o=new Ee({vertexShader:R_,fragmentShader:I_,side:Re,uniforms:{chop:{value:E_()},seconds:{value:0}}});t=new ce(e.geo,o),t.name="Tidal shelf",t.frustumCulled=!1,i.add(t)}t.visible=!0,e.move(n),t.material.uniforms.seconds.value=r}}var{sin:no,cos:P_,min:xu,max:Md,abs:U1,floor:D_,random:Bi}=Math;function L_(){let t=new Uint8Array(4096),e=245;for(let r=0;r<t.length;r++)t[r]=(e=Math.imul(e,1664525)+1013904223>>>0)>>>24;let n=new xn(t,64,64,gr);return n.wrapS=n.wrapT=gn,n.generateMipmaps=!0,n.magFilter=Ye,n.minFilter=vn,n.needsUpdate=!0,n}function B1(i){let t;return(e,n,r,s)=>{!t&&s&&(t=U_(i)),t?.(e,n,r,s)}}var F1=i=>(i=Ot(i,0,1),i*i*(3-2*i));function N1(i,t,e,n,r){let s=.382*n+1.87*e+.064*t+1.05*no(.094*t-.36*e),o=.64*n+2.46*e-.145*t+.5*no(.053*t+.4*e),a=.182*i+.053*t+1.32*e,l=.29*(no(s)+.32*no(2*s-1.35))+.128*no(o)+.23*no(a),c=Es(t,e);return c+(-.38-c)*F1((r-.1)/25.9)+.054+F1((r-.05)/11.95)*Md(l,-r*.041)}function U_(i){let t=[192,192,384,1280],e=[0,192,384,768],n=2048,r=[0,0,0,0],s=new Bn;s.setAttribute("position",new ue([-1,-1,0,1,-1,0,1,1,0,-1,1,0],3)),s.setIndex([0,1,2,0,2,3]);function o(w){let g=new fn(new Float32Array(n*4),4).setUsage(Ue);return s.setAttribute(w,g),g}let a=o("spawn"),l=o("flow"),c=o("style"),u={clock:{value:0},noiseMap:{value:L_()}},f=new Ee({transparent:!0,depthWrite:!1,side:Re,uniforms:u,vertexShader:`
   attribute vec4 spawn,flow,style;
   uniform float clock;
   varying vec4 tint;
   varying vec2 q;
   varying vec3 typeAgeSeed;
   void main(){
    float t=clock-spawn.w,kind=style.x,seed=style.w;
    if(t<0.||t>=flow.w||style.z<=0.){gl_Position=vec4(2.,2.,2.,1.);return;}
    float age=t/flow.w;
    vec3 p=spawn.xyz;
    vec2 corner=position.xy;
    float radius=style.y;
    float fade=(1.-age)*(1.+.6*age);
    vec3 color=mix(vec3(.37,.65,.72),vec3(.98,1.,.98),seed);
    if(kind<.5){
     // World-space foam stays behind at the wheel's point of contact.
     vec2 axis=vec2(sin(flow.y),-cos(flow.y));
     p.xz+=vec2(flow.x,flow.z)*t*(1.-age*.44);
     p.xz+=axis*corner.y*(radius+t*.52)+vec2(-axis.y,axis.x)*corner.x*(.42+t*.88);
     corner=vec2(0.);
    }else if(kind<1.5){
     p+=flow.xyz*(1.-exp(-3.4*t))*.294;
     p.y+=t*.34;
     corner*=radius+t*1.52;
     fade*=.58;
    }else{
     p+=flow.xyz*t;
     p.y-=4.905*t*t;
     fade*=smoothstep(-.06,.13,p.y-spawn.y);
    }
    vec4 eye=viewMatrix*vec4(p,1.);
    if(kind>1.5){
     vec2 velocity=(mat3(viewMatrix)*(flow.xyz-vec3(0.,9.81*t,0.))).xy;
     vec2 axis=normalize(velocity+vec2(.0001));
     float span=kind>2.5?radius+min(.1,length(velocity)*.005):radius*(1.8+age);
     corner=axis*position.y*span+vec2(-axis.y,axis.x)*position.x*radius*(kind>2.5?1.:.85+age);
     if(kind>2.5)color*=1.2+1.3*seed;
    }
    eye.xy+=corner;
    fade*=smoothstep(1.3,4.6,-eye.z)*(1.-smoothstep(40.,84.,-eye.z));
    tint=vec4(color,style.z*fade);
    q=position.xy;typeAgeSeed=vec3(kind,age,seed);
    gl_Position=projectionMatrix*eye;
   }`,fragmentShader:`
   uniform sampler2D noiseMap;
   varying vec4 tint;
   varying vec2 q;
   varying vec3 typeAgeSeed;
   void main(){
    float radius=dot(q,q),kind=typeAgeSeed.x;
    if(radius>1.||tint.a<.007)discard;
    float alpha=tint.a;
    if(kind>2.5){
     alpha*=1.-smoothstep(.12,1.,radius);
    }else{
     vec2 uv=q*.091+typeAgeSeed.z+vec2(.01,.06)*typeAgeSeed.y;
     float f=texture2D(noiseMap,uv).r*.49+texture2D(noiseMap,uv*3.8).r*.32+texture2D(noiseMap,uv*11.4).r*.19;
     float rough=radius+(.5-f)*1.12;
     alpha*=1.-smoothstep(.08,1.,rough);
     if(kind<.5)alpha*=.13+.87*smoothstep(.18,.6,f+radius*.27-.14);
     if(kind>1.5)alpha*=.38+.62*smoothstep(.24,.61,f);
    }
    gl_FragColor=vec4(tint.rgb,alpha);
    #include <colorspace_fragment>
   }`});f.forceSinglePass=!0,s.instanceCount=n;let m=new ce(s,f);m.name="Tire spray and foam",m.frustumCulled=!1,m.visible=!1,m.renderOrder=6,i.add(m);let h=null,d=-1/0,v=!1,x=new Uint8Array(40);function p(){l.array.fill(0),x.fill(0),r.fill(0),m.visible=!1,d=-1/0}function b(w,g,y,M,A,T,_,S,E,R,C){let I=e[w]+r[w]++%t[w];a.setXYZW(I,g,y,-M,A),l.setXYZW(I,T,_,S,E),c.setXYZW(I,w,R,C,Bi()),v=!0,d=Md(d,A+E)}return(w,g,y,M)=>{let A=w.t;if(!M||A<0){h!==null&&p(),h=null;return}h!==null&&(A<h||A-h>.45)&&p();let T=xu(.1,Md(0,h===null?y:A-h));if(h=A,u.clock.value=A,v=!1,A<d)for(let _=0;_<t[0];_++){let S=_*4;if(l.array[S+3]<=0||A-a.array[S+3]>=l.array[S+3])continue;let E=A-a.array[S+3],R=E*(1-.44*E/l.array[S+3]),C=-a.array[S+2]-l.array[S+2]*R,I=a.array[S]+l.array[S]*R,B=I-ve(C),U=B-Xi(C,A);a.array[S+1]=N1(I,C,A,B,U),U<-.2&&(l.array[S+3]=0),v=!0}if(T>0)for(let _ of w.list){let S=_.i===g.i,E=_.i*4;if(_.out||_.done||_.reboot||_.v<1.4||_.air>0||_.y-Dt(_.x,_.s)>.18||!S&&(U1(g.s-_.s)>72||U1(g.x-_.x)>56)){x.fill(0,E,E+4);continue}let R=no(_.yaw),C=P_(_.yaw),I=Ot(_.v/42,.07,1.3),B=_.v*T;for(let U=0;U<4;U++){let k=U<2?-1:1,z=U%2===0,Z=z?1.32:-1.32,N=_.x+.93*k*C+Z*R,J=_.s-.93*k*R+Z*C,q=N-ve(J),Y=q-Xi(J,A),pt=E+U;if(Y<=0){x[pt]=0;continue}let j=!x[pt];x[pt]=1;let X=(.35+.65*I)*(.28+.72*Ot(Y*.27,0,1))*(j?1.56:1),V=N1(N,J,A,q,Y),ot=S?1:.29,ft=z?1.13:.87,ht=xu(44,D_(Bi()+ot*((9+I*7)*B*X+(j?17:0))));for(let Lt=0;Lt<ht;Lt++){let Mt=Bi(),D=j?0:Mt*T,ct=(2.1+Bi()*5.7)*X*ft*k,mt=_.v*(z?.32:.17)+Bi()*2,Pt=mt*R+ct*C,it=-mt*C+ct*R,St=(1.7+Bi()*5.8)*X,Et=Bi()<.23?2:3;b(Et,N-_.vx*D+(Bi()-.5)*.28,V,J-_.v*C*D,A-D,Pt,St,it,xu(.83,St*.2),Et===2?.16+Bi()*.21:.013+Bi()*.029,Et===2?.68:.91)}(Bi()<B*.77*ot||j)&&b(1,N,V+.13,J,A,k*X*3+R*3,1.5+X*3,-C*3,.74,.33,.34*X),!z&&(Bi()<B*ot||j)&&b(0,N,V,J,A,C*k*X*1.8,_.yaw,R*k*X*1.8,1.05,xu(2.7,.86+B*.48),.71)}}m.visible=A<d,v&&(a.needsUpdate=l.needsUpdate=c.needsUpdate=!0)}}function vu(){let i=0,t=0,e=0,n=0,r=[1,.84,.7,.59,.53];function s(){i=t=e=n=0}function o(a){if(!(a>.001))return r[i];if(e+=Math.min(.1,a),t++,t>=8){let l=e/t;l>.031?(i=Math.min(r.length-1,i+(l>.06?2:1)),n=0):(n=l<.019?n+e:0,n>4&&(i=Math.max(0,i-1),n=0)),t=e=0}return r[i]}return{reset:s,sample:o}}var ha;function F_(){if(ha)return ha;let i=document.createElement("canvas");i.width=i.height=1024;let t=i.getContext("2d"),e=794,n=()=>(e=e*16807%2147483647)/2147483647;t.fillStyle="#000",t.fillRect(0,0,1024,1024),t.globalCompositeOperation="lighter";for(let r=0;r<64;r++){let s=n()*1024,o=n()*1024;for(let a=0;a<3;a++){let l=s+n()*55,c=o+n()*47,u=3+n()*4.7,f=t.createRadialGradient(l,c,0,l,c,5*u);f.addColorStop(0,"#ff0000"),f.addColorStop(.18,"#ff0000"),f.addColorStop(.206,"#481100"),f.addColorStop(.238,"#460000"),f.addColorStop(1,"#000"),t.fillStyle=f,t.fillRect(l-u*5,c-u*5,u*10,u*10),t.strokeStyle="#00c400",t.lineWidth=2,t.beginPath(),t.arc(l,c,u*1.15,1.13,2.97),t.stroke();for(let m=0;m<8;m++){t.strokeStyle="#00a300",t.lineWidth=n()*2+.8,t.beginPath();let h=n()*6.28,d=u+n()*8;t.moveTo(l+d*Math.cos(h),c+d*Math.sin(h)),t.lineTo(l+(d+5)*Math.cos(h),c+(d+3)*Math.sin(h)),t.stroke()}}if(r%2)for(let a=0;a<8;a++){t.strokeStyle="#005e00",t.lineWidth=n()*3+.65,t.beginPath();let l=s+n()*40,c=o+n()*26,u=19+n()*98;t.moveTo(l,c),t.lineTo(l+u*.3,c-7),t.lineTo(l+u,c-u*.23-1),t.stroke()}}for(let r of[110,368,638,890])for(let s of[105,376,623,911]){let o=s+n()*47,a=r+n()*68;for(let l=0;l<12;l++){let c=l*Math.PI/6,u=5+n()*17;t.beginPath(),t.moveTo(o,a),t.strokeStyle="#0000a7",t.lineWidth=n()+1;for(let f=1;f<6;f++)c+=(n()-.5)*.25,t.lineTo(o+f*u*Math.cos(c),a+f*u*Math.sin(c));t.stroke()}for(let l=0;l<5;l++)t.beginPath(),t.arc(o,a,5+l*6,l*.84,l*.84+1+n()*2),t.stroke()}return ha=new Nn(i),ha.wrapS=ha.wrapT=gn,ha}var Sd=new WeakMap;function N_(i,t,e){if(Sd.has(i))return Sd.get(i);let n=[i],r=F_();for(let s=1;s<=3;s++){let o=i.clone();o.customProgramCacheKey=()=>i.customProgramCacheKey()+"-impact-2-"+t+"-"+e,o.onBeforeCompile=(a,l)=>{i.onBeforeCompile(a,l),a.uniforms.scarMap={value:r},a.uniforms.stage={value:s},a.vertexShader=`varying vec3 scarPoint; uniform float stage;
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
   `)},n.push(o)}return Sd.set(i,n),n}var da;function B_(i){if(da)return da.clone();let t=i(),e=10985624,n=[[0,0,.014],[-.16,-.01,.054],[-.287,-.035,.065],[-.41,-.074,.033],[-.542,-.113,.114]],r=(o,a,l,c,u)=>{let f=new ye;f.setAttribute("position",new ue([...o,...a,...l,...c],3)),f.setIndex([0,1,2,0,2,3]),f.computeVertexNormals(),t.put(f,u,0,0,0)},s;for(let o=0;o<n.length;o++){let[a,l,c]=n[o],u=[[a,l+.06,c-.021],[a,l+.044,c],[a+(o===4?.042:0),l-.031,c],[a,l-.049,c-.012]];if(s)for(let f=0;f<3;f++)r(s[f],u[f],u[f+1],s[f+1],f===1?o===4?7947047:4672590:e);o<4&&t.bar(e,.014,[a,l,c],[a,l,c+.016],6),(o===1||o===2)&&t.bar(14590780,.008,[a+.082,l+.029,c+.003],[a+.038,l-.027,c+.006]),s=u}return t.bar(6315355,.035,[.009,.012,-.168],[.009,.012,.03],9),da=t.finish(new Se({vertexColors:!0,side:Re,metalness:.51,roughness:.41})),da.castShadow=!0,da.name="Torn armor",da.clone()}function O1(i,t,e,n,r,s){let o=[];for(let m of i.children)!m.isMesh||m.material.map||o.push({node:m,slots:N_(m.material,m.material===r,m.material===s)});let a=B_(n),[l,c,u]=t===1?[-.304,.776,1.927]:t===2?[-.31,.736,1.942]:t===3?[e===0?-.565:-.375,.83,e===0?2.273:1.973]:[-.306,.689,1.817];a.position.set(l,c,u),i.add(a),a.visible=!1;let f=0;return function(h,d,v){let x=h<=26?3:h<=53?2:h<=80?1:0;if(x!==f){for(let p=0;p<o.length;p++)o[p].node.material=o[p].slots[x];a.visible=x>=2,f=x}if(a.visible){let p=.037*Math.sin(d*18)+.059*Math.min(1,v/37)*Math.sin(d*33);a.rotation.set(-.16+p,.24+p,x===3?.92+p:.26+p)}}}var Nl=new G;function Oi(i,t,e,n,r,s){let o=2*Math.PI*r/4,a=Math.max(s-2*r,0),l=Math.PI/4;Nl.copy(t),Nl[n]=0,Nl.normalize();let c=.5*o/(o+a),u=1-Nl.angleTo(i)/l;return Math.sign(Nl[e])===1?u*c:a/(o+a)+c+c*(1-u)}var zi=class i extends _n{constructor(t=1,e=1,n=1,r=2,s=.1){let o=r*2+1;if(s=Math.min(t/2,e/2,n/2,s),super(1,1,1,o,o,o),this.type="RoundedBoxGeometry",this.parameters={width:t,height:e,depth:n,segments:r,radius:s},o===1)return;let a=this.toNonIndexed();this.index=null,this.attributes.position=a.attributes.position,this.attributes.normal=a.attributes.normal,this.attributes.uv=a.attributes.uv;let l=new G,c=new G,u=new G(t,e,n).divideScalar(2).subScalar(s),f=this.attributes.position.array,m=this.attributes.normal.array,h=this.attributes.uv.array,d=f.length/6,v=new G,x=.5/o;for(let p=0,b=0;p<f.length;p+=3,b+=2)switch(l.fromArray(f,p),c.copy(l),c.x-=Math.sign(c.x)*x,c.y-=Math.sign(c.y)*x,c.z-=Math.sign(c.z)*x,c.normalize(),f[p+0]=u.x*Math.sign(l.x)+c.x*s,f[p+1]=u.y*Math.sign(l.y)+c.y*s,f[p+2]=u.z*Math.sign(l.z)+c.z*s,m[p+0]=c.x,m[p+1]=c.y,m[p+2]=c.z,Math.floor(p/d)){case 0:v.set(1,0,0),h[b+0]=Oi(v,c,"z","y",s,n),h[b+1]=1-Oi(v,c,"y","z",s,e);break;case 1:v.set(-1,0,0),h[b+0]=1-Oi(v,c,"z","y",s,n),h[b+1]=1-Oi(v,c,"y","z",s,e);break;case 2:v.set(0,1,0),h[b+0]=1-Oi(v,c,"x","z",s,t),h[b+1]=Oi(v,c,"z","x",s,n);break;case 3:v.set(0,-1,0),h[b+0]=1-Oi(v,c,"x","z",s,t),h[b+1]=1-Oi(v,c,"z","x",s,n);break;case 4:v.set(0,0,1),h[b+0]=1-Oi(v,c,"x","y",s,t),h[b+1]=1-Oi(v,c,"y","x",s,e);break;case 5:v.set(0,0,-1),h[b+0]=Oi(v,c,"x","y",s,t),h[b+1]=1-Oi(v,c,"y","x",s,e);break}}static fromJSON(t){return new i(t.width,t.height,t.depth,t.segments,t.radius)}};var Wn=9015448,si=4605511,ai=1777704,oi=593168,yu=14603185,z1=13997636,io=16752147,ga=14825238,{sin:ps,cos:ro,PI:xa}=Math,k1=xa*2,O_=new ke({vertexColors:!0,toneMapped:!1}),_u=(i,t)=>(i.castShadow=!0,i.name=t,i),ma=(i,t,e,n,r,s,o,a,l=.024)=>i.put(new zi(s,o,a,1,l),t,e,n,r),Ie=(i,t,e,n,r,s=0,o=0,a=e,l=16)=>i.bar(t,e,[s,o,n],[s,o,r],l,a),wd=new Map;function pa(i,t){return wd.has(i)||wd.set(i,t()),wd.get(i).clone()}function z_(i,t,e,n,r){let s=i(),o=e-n;for(let a of[-1,1]){for(let l of[-1,1]){let c=l*.253,u=.253*a;s.box(ai,u,o-.141,c,.093,.242,.101),s.box(Wn,u,o-.051,c,.117,.044,.129),s.bar(yu,.023,[u,o,c],[u,o+.027,c],6)}s.box(si,a*.251,o-.024,0,.112,.055,.64),s.bar(si,.028,[a*.251,o,-.249],[a*.117,o+.078,.131],10),s.bar(Wn,.021,[a*.251,o,.249],[a*.12,o+.081,-.169],10)}ma(s,ai,0,o-.011,0,.531,.072,.519);for(let[a,l,c,u]of[[.219,.048,.037,Wn],[.19,.048,.085,oi],[.212,.023,.118,si]])s.bar(u,a,[0,o+c-l/2,0],[0,o+c+l/2,0],20);for(let a=0;a<12;a++){let l=.181*ps(a*xa/6),c=.181*ro(a*xa/6);s.bar(Wn,.014,[l,o+.13,c],[l,o+.145,c],6)}s.box(ai,0,o+.144,0,.38,.062,.195);for(let a of[-1,1]){let l=(r?.252:.172)*a;s.bar(si,.056,[a*.147,o+.155,0],[l,e,0],8),s.bar(ai,.086,[l*.96,e,0],[l+a*.045,e,0],12),s.bar(Wn,.05,[l+a*.046,e,0],[l+a*.066,e,0],8)}return _u(s.finish(t),"Hood cradle")}function k_(i,t){let e=i();ma(e,si,0,0,.01,.34,.308,.656,.047),ma(e,ai,0,.013,.327,.299,.23,.074),e.box(oi,0,.025,.369,.195,.105,.012);for(let n=0;n<3;n++)e.box(n===0?ga:Wn,0,n*.028-.004,.38,.15,.009,.013);for(let n of[-1,1]){e.box(Wn,n*.16,.09,0,.026,.026,.562);for(let r of[-.237,.225])e.bar(yu,.015,[.164*n,.041,r],[.182*n,.041,r],6)}e.box(oi,0,.168,0,.221,.041,.54);for(let n=-5;n<=5;n++)e.box(si,0,.195,n*.046,.208,.021,.024);ma(e,ai,0,.226,.131,.121,.114,.192),Ie(e,oi,.047,.234,.241,0,.226),Ie(e,ga,.028,.241,.244,0,.226),ma(e,ai,-.293,-.041,-.028,.224,.247,.445),e.box(Wn,-.407,-.026,-.028,.016,.189,.329),e.box(oi,-.417,-.026,-.028,.012,.139,.287);for(let n=0;n<4;n++)e.box(io,-.425,-.026,.059-n*.059,.009,.109,.027,.38);for(let n=0;n<=8;n++){let r=n/8,s=-.11-.257*r,o=.125-.023*r+.061*ps(xa*r);Ie(e,z1,.019,.105,-.072,s,o,.019,7),Ie(e,yu,.021,.103,.116,s,o,.021,7),Ie(e,ga,.019,-.072,-.128,s,o,.002,7),e.box(ai,s,o,.032,.034,.044,.029)}return e.box(oi,.169,.012,-.135,.028,.101,.174),e.box(z1,.186,.014,-.123,.009,.029,.118),Ie(e,oi,.179,-.286,-.419),Ie(e,Wn,.191,-.355,-.377),Ie(e,si,.175,-.41,-.523),_u(e.finish(t),"Heavy receiver")}function V_(i,t){let e=i();Ie(e,oi,.05,-.509,-1.31);for(let n=0;n<6;n++){let r=.098*ps(n*k1/6),s=.098*ro(n*k1/6);Ie(e,Wn,.035,-.494,-1.396,r,s,.035,10),Ie(e,ai,.039,-1.309,-1.442,r,s,.039,10),Ie(e,Wn,.041,-1.428,-1.453,r,s,.041,10),Ie(e,oi,.028,-1.453,-1.456,r,s,.028,10)}for(let n of[-.542,-.926,-1.249])Ie(e,ai,.164,n+.046,n-.036),Ie(e,n<-1?io:si,.17,n+.012,n-.019),Ie(e,Wn,.16,n-.036,n-.044);return _u(e.finish(t),"Rotating barrels")}function G_(i,t){let e=i();Ie(e,ai,.252,.324,-.932),Ie(e,si,.26,.281,-.194),Ie(e,oi,.223,.324,.339),Ie(e,Wn,.189,.339,.348),Ie(e,ai,.166,.348,.355);for(let n=0;n<5;n++)e.box(si,0,(n-2)*.051,.362,.214,.022,.016);for(let n=0;n<8;n++){let r=n*xa/4;e.box(n%2===0?7695191:si,-ps(r)*.247,ro(r)*.247,-.52,.185,.043,.571,0,0,r);for(let s of[-.291,-.741])e.bar(Wn,.014,[-ps(r)*.261,ro(r)*.261,s],[-ps(r)*.282,ro(r)*.282,s],6)}for(let[n,r]of[[.241,Wn],[.168,io],[-.212,oi],[-.83,oi],[-.866,io],[-.934,si]])Ie(e,r,.279,n+.024,n-.024);Ie(e,Wn,.258,-.955,-1.006),Ie(e,oi,.224,-1.006,-1.009),Ie(e,si,.193,-1.009,-1.011),Ie(e,oi,.169,-1.011,-1.014);for(let n of[-1,1]){e.box(ai,n*.267,0,-.486,.052,.139,.438);for(let r=0;r<4;r++)e.box(io,n*.298,0,-.36-.084*r,.017,.103,.04,-.52);Ie(e,Wn,.027,.257,-.926,n*.208,.203,.027,8)}return ma(e,oi,0,.279,.024,.173,.146,.253),Ie(e,si,.058,.151,.168,0,.282),Ie(e,ga,.039,.168,.171,0,.282),e.box(yu,0,.275,-.537,.057,.018,.279),_u(e.finish(t),"Siege launcher")}function V1(i,t,e,n,r){let s=[1.155,1.49,1.201,n===2?1.257:1.421][e],o=r?.409:.348,a=s+o,l=-1.29,c=pa("base"+s+o,()=>z_(i,t,a,o,r));c.position.z=l;let u=r?pa("launcher",()=>G_(i,t)):pa("receiver",()=>k_(i,t)),f=r?pa("nose",()=>{let m=i();return Ie(m,ga,.141,-1.014,-1.075,0,0,.108),Ie(m,io,.108,-1.075,-1.095,0,0,.093),Ie(m,ai,.093,-1.095,-1.172,0,0,.026),m.finish(t)}):pa("rotor",()=>V_(i,t));return u.add(f),{base:c,gun:u,part:f,y:a,z:l,muzzle:r?1.018:1.458}}var H_=new G(0,0,-1);function G1(i,t,e,n){let r=pa("missile",()=>{let f=t();Ie(f,si,.136,1.09,.246),Ie(f,io,.141,.459,.366),Ie(f,ga,.137,.248,0,0,0,.012);for(let v=0;v<4;v++){let x=v*xa/2;f.box(ai,-ps(x)*.145,ro(x)*.145,.927,.037,.228,.281,0,0,x)}let m=f.finish(e),h=t();Ie(h,16741152,.124,1.084,2.42,0,0,.012),Ie(h,16773038,.144,1.09,1.83,0,0,.032),m.add(h.finish(O_));let d=n.clone();return d.position.z=1.26,d.scale.setScalar(2.8),m.add(d),m});r.name="Rocket flight";let s=new ye,o=new Float32Array(114);s.setAttribute("position",new _e(o,3).setUsage(Ue));let a=new Fr(s,new Ko({map:n.material.map,color:10061174,depthWrite:!1,transparent:!0,size:1.6}));a.frustumCulled=!1,r.visible=a.visible=!1,i.add(r,a);let l=new G,c=new G,u=new G;return{dispose(){s.dispose(),a.material.dispose()},update(f,m,h){let d=(m-f.rocketT)/.32;if(a.visible=!!f.round&&d>=0&&d<2,r.visible=a.visible&&d<1&&f.exploded!==f.round,!a.visible)return;l.set(f.rx,f.ry,-f.rs),c.set(f.ex,f.ey,-f.es).sub(l),l.sub(i.position),r.visible&&(r.position.copy(l).addScaledVector(c,d).applyQuaternion(h),r.quaternion.setFromUnitVectors(H_,u.copy(c).normalize().applyQuaternion(h)),r.rotateZ(d*10)),a.material.opacity=.64*Math.min(1,2-d),a.material.size=1.17+d*.99;let v=Math.floor(Math.min(1,d)*38);s.setDrawRange(0,v);for(let x=0;x<v;x++){let p=d-x/38;u.copy(l).addScaledVector(c,x/38),u.x+=p*.42*ps(x*5),u.y+=p*(.43+.3*ro(x*41)),u.applyQuaternion(h).toArray(o,x*3)}s.attributes.position.needsUpdate=!0}}}var Vr=G,rr=8947068,ki=1250583,va=3290426,Ad=13155755,Bl=14062910,H1=16767614,W1=.866,bu=-.756,X1=[1.66,1.74,1.58,1.66],Td=new Map,Ol,Ed,q1,Cd,Y1;function W_(i,t,e){if(!Td.has(e)){let n=i(),r=X1[e];for(let o of[-1,1]){let a=o*W1;n.box(va,a,r-.137,bu,.224,.068,.489),n.box(rr,a,r-.177,bu,.209,.024,.472);for(let l of[-1,1]){let c=bu+l*.16;n.bar(va,.036,[o*.615,1.014,c+.087*l],[a,r-.181,c],8),n.bar(ki,.032,[o*.645,1.023,c-.13*l],[a,r-.195,c],8),n.bar(rr,.023,[o*.747,1.188,c],[a,r-.184,c],7),n.box(ki,a,r-.093,c,.211,.045,.055),n.bar(Ad,.018,[a+o*.109,r-.136,c],[a+o*.123,r-.136,c],6)}}let s=n.finish(t);s.castShadow=!0,Td.set(e,s)}return Td.get(e).clone()}function X_(i,t){if(Ol)return;let e=i(),n=(f,m,h,d,v=12,x=m)=>e.bar(f,m,[0,0,h],[0,0,d],v,x);e.put(new zi(.193,.184,.623,1,.023),va,0,0,-.046),e.box(ki,0,.088,-.059,.118,.043,.532),e.box(rr,0,.111,-.084,.07,.009,.452),e.box(ki,0,.112,.098,.111,.083,.138),e.box(12721162,0,.122,.169,.073,.021,.012),e.box(ki,0,.011,.268,.139,.12,.045),e.box(rr,0,.015,.292,.11,.087,.012),e.box(ki,0,.013,.301,.073,.049,.008),e.box(Bl,0,.009,.306,.05,.013,.005),e.box(rr,.1,0,-.026,.019,.104,.238),e.box(ki,.112,.003,-.029,.01,.081,.19),e.box(Bl,.117,-.024,-.026,.006,.013,.139),e.box(va,-.125,.013,.005,.071,.138,.308);for(let f=0;f<6;f++){let m=f*.051-.123;e.bar(Bl,.018,[-.137,.093,m],[-.068,.093,m],6),e.box(ki,-.117,.099,m,.023,.028,.027)}for(let f of[-1,1]){for(let m of[.187,-.252])e.bar(Ad,.014,[f*.099,.025,m],[f*.108,.025,m],6);e.box(rr,f*.098,.063,-.052,.01,.013,.52),e.box(ki,f*.084,-.064,-.099,.037,.051,.448)}n(rr,.083,-.348,-.407),n(ki,.078,-.408,-.869);for(let f=0;f<8;f++)n(f===0?rr:va,.087,-.429-.054*f,-.46-.054*f,10);n(rr,.087,-.866,-.93,10,.056),n(va,.044,-.928,-1.361),n(Ad,.049,-1.021,-1.059),n(ki,.066,-1.34,-1.539),n(rr,.07,-1.337,-1.374),n(Bl,.071,-1.38,-1.397),n(rr,.067,-1.536,-1.561),n(197638,.049,-1.56,-1.565);for(let f=0;f<4;f++)e.box(ki,0,0,-1.418-f*.033,.137,.045,.018);Ol=e.finish(t),Ol.castShadow=!0,Ol.name="Riot pod";let r=i();r.bar(Bl,.024,[0,-.059,0],[0,.051,0],8),r.bar(H1,.026,[0,-.063,0],[0,-.055,0],8),r.bar(H1,.024,[0,.05,0],[0,.061,0],8,.018),r.bar(4926479,.014,[0,.061,0],[0,.062,0],8),Ed=r.finish(new Se({vertexColors:!0,metalness:.47,roughness:.21,emissive:6566144}));let s=i();for(let f=0;f<10;f++){let m=2.4*f,h=.135+.21*(f%3)/2;s.bar(f%2?16740886:16757813,.085,[0,0,-.08],[h*Math.cos(m),h*Math.sin(m),-.31-.13*(f%5)],5,.002)}s.bar(16771463,.12,[0,0,0],[0,0,-1.06],8,.002),s.bar(16777215,.12,[0,0,-.26],[0,0,-.005],8,.055),q1=s.finish(new ke({vertexColors:!0,transparent:!0,blending:hi,depthWrite:!1,toneMapped:!1}));let o=document.createElement("canvas");o.width=o.height=64;let a=o.getContext("2d"),l=a.createRadialGradient(32,32,0,32,32,32);for(let[f,m]of[[0,"#fffef3"],[.17,"#ffdd8edd"],[.46,"#ff8e344d"],[1,"#ff670000"]])l.addColorStop(f,m);a.fillStyle=l,a.fillRect(0,0,64,64);let c=new Nn(o);c.colorSpace=qe,Cd=new pl(new Zo({map:c,blending:hi,depthWrite:!1,toneMapped:!1}));let u=i();u.bar(11549446,.004,[0,-.5,0],[0,.5,0],6,.027),u.bar(16770730,.004,[0,-.37,0],[0,.5,0],6,.015),Y1=u.finish(new ke({vertexColors:!0,transparent:!0,blending:hi,depthWrite:!1,toneMapped:!1,side:Re}))}function Z1(i,t,e,n,r,s){X_(n,r);let o=wr(s),a=o==="rocket",l=o==="heavy",c=o!=="twin"?V1(n,r,e,s,a):null,u=a?G1(i,n,r,Cd):null,f=c?.muzzle||1.566;t.add(c?.base||W_(n,r,e));let m=(c?[1]:[-1,1]).map(I=>{let B=new Ce,U=c?.gun||Ol.clone(),k=q1.clone(),z=Cd.clone();return c?B.position.set(0,c.y,c.z):B.position.set(I*W1,X1[e],bu),B.rotation.order="YXZ",U.scale.x=I,B.add(U),t.add(B),U.add(k,z),k.position.z=-f,z.position.z=-f-.24,k.visible=z.visible=!1,{d:I,pivot:B,gun:U,spark:k,glow:z,age:5,gain:1}}),h=Array.from({length:14},()=>({life:0,p:new Vr,v:new Vr,spin:0})),d=new En(Ed.geometry,Ed.material,h.length);d.name="Spent brass",d.frustumCulled=!1,d.instanceMatrix.setUsage(Ue);let v=Y1.clone(),x=new Ge,p=new Vr(0,1,0);v.visible=d.visible=!1,i.add(d,v);let b=0,w=0,g=1,y=0,M=new hn,A=new Vr,T=new Vr,_=new Vr,S=new Vr,E=new Vr,R=new Vr;function C(I,B,U){let k=I.round||0,z=k>b&&!I.out&&!I.reboot;if(k<b||I.reboot||I.out){g=1;for(let N of h)N.life=0;for(let N of m)N.age=1}b=k,g+=B,M.copy(i.quaternion).invert(),u&&(u.update(I,U,M),c.part.visible=!!I.ammo),z&&(g=0,a?_.set(I.ex,I.ey,-I.es):_.set(I.dx,1.91+I.dy,-I.beam).add(i.position),T.copy(_).sub(i.position).applyQuaternion(M).sub(t.position).applyQuaternion(x.quaternion.copy(t.quaternion).invert()));for(let N of m){let{pivot:J,gun:q,d:Y,glow:pt,spark:j}=N;if(N.age+=B,z){let V=E.copy(T).sub(J.position),ot=Math.max(3,-V.z);J.rotation.y=Ot(-Math.atan2(V.x,ot),-.2,.2),J.rotation.x=Ot(Math.atan2(V.y,ot),-.107,.158)}else if(g>.19){let V=Math.exp(-B*10);J.rotation.y*=V,J.rotation.x*=V}if(z&&(c||Y===(k%2?1:-1))&&(N.age=0,N.gain=.73+Math.random()*.59,j.rotation.z=Math.random()*6.28,!a)){let V=h[w++%h.length];V.life=1,V.spin=14+Math.random()*26,V.p.set(l?.192:.15*Y,.023,l?-.121:-.032).applyQuaternion(J.quaternion).add(J.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),V.v.set(Y*(3.7+Math.random()*2.1),2.35+Math.random()*1.98,1.2+Math.random()*2.8).applyQuaternion(i.quaternion),V.v.x+=I.vx,V.v.z-=I.v*Math.cos(I.yaw),V.v.y+=I.vy,S.set(0,0,-f).applyQuaternion(J.quaternion).add(J.position).applyQuaternion(t.quaternion).add(t.position).applyQuaternion(i.quaternion).add(i.position),A.copy(_).sub(S),y=A.length(),A.normalize()}l&&(c.part.rotation.z+=B*[0,23,40,57][Ba(I)]*Math.exp(-N.age*3.5)),q.position.z=(a?.16:l?.117:.081)*Math.exp(-N.age*(a?9:26));let X=Math.max(0,1-N.age*(a?8:16))*N.gain*(a?1.7:l?1.36:1);j.visible=pt.visible=X>0,X>0&&(j.scale.setScalar(X),pt.scale.setScalar(1.32*X))}let Z=Ot(g/.078,0,1);if(v.visible=Z<1&&y>.3,v.visible){let N=Math.min(y,.5+Z*y),J=Math.max(0,N-Math.min(4.15,y*.32));v.position.copy(S).addScaledVector(A,(N+J)*.5).sub(i.position).applyQuaternion(M),v.scale.set(1,N-J,1),v.quaternion.setFromUnitVectors(p,R.copy(A).applyQuaternion(M))}d.count=0;for(let N of h)if(N.life>0){let J=z&&N===h[(w-1)%h.length]?0:B;if(N.life-=J,N.p.addScaledVector(N.v,J),N.v.multiplyScalar(Math.exp(-.44*J)),N.v.y-=9.81*J,N.p.y<=Dt(N.p.x,-N.p.z)){N.life=0;continue}x.position.copy(N.p).sub(i.position).applyQuaternion(M),x.rotation.set(N.life*N.spin,N.life*17,N.life*9),x.scale.setScalar((l?1.35:1)*Math.min(1,Math.max(0,5*N.life))),x.updateMatrix(),d.setMatrixAt(d.count++,x.matrix)}d.visible=d.count>0,d.visible&&(d.instanceMatrix.needsUpdate=!0)}return{update:C,dispose(){d.dispose(),u?.dispose()}}}var{PI:Mu,sin:zl,cos:Ma,sqrt:$1,abs:q_,min:K1,max:Su}=Math,ya=[[-1.84,.942,.902,.25],[-1.78,1.092,.923,.36],[-1.58,1.27,1.01,.49],[-1.28,1.393,1.12,.56],[-.97,1.45,1.25,.667],[-.778,1.475,1.301,.727],[-.658,1.607,1.321,.761],[-.447,1.85,1.329,.784],[-.214,1.962,1.33,.793],[.071,2.011,1.326,.794],[.4,2.01,1.308,.772],[.733,1.937,1.285,.741],[1.025,1.808,1.24,.665],[1.288,1.62,1.175,.619],[1.47,1.407,1.117,.588],[1.53,1.256,1.072,.563]];function Sa(i,t){let e=0;for(;e<ya.length-2&&ya[e+1][0]<i;)e++;let n=ya[e],r=ya[e+1],s=ya[e-1]||n,o=ya[e+2]||r,a=r[0]-n[0],l=Su(0,K1(1,(i-n[0])/a)),c=(r[t]-s[t])/(r[0]-s[0]),u=(o[t]-n[t])/(o[0]-n[0]);return n[t]+(r[t]-n[t])*l*l*(3-2*l)+a*l*(1-l)*(c*(1-l)-u*l)}function J1(i,t,e){let n=[],r=[],s=[];for(let a=0;a<=t;a++)for(let l=0;l<=i;l++){n.push(...e(l/i,a/t)),s.push(l/i,a/t);let c=a*(i+1)+l;a&&l&&r.push(c-i-2,c-1,c,c-i-2,c,c-i-1)}let o=new ye;return o.setAttribute("position",new ue(n,3)),o.setAttribute("uv",new ue(s,2)),o.setIndex(r),o.computeVertexNormals(),o}function pi(i,t,e,n=0){let r=Sa(t,2),s=Sa(t,3),o=e>0?s*(1-.112*e)*$1(Su(0,1-e**5)):s*(1+.13*e**3);return[i*(o+n),r+e*(e>0?Sa(t,1)-r:.746),t]}function kl(i,t,e=0){let n=Ma(t*Mu/2),r=Sa(i,2);return[Math.sign(t)*Sa(i,3)*(1-.112*n)*$1(Su(0,1-n**5)),r+(Sa(i,1)-r)*n+e,i]}function Ti(i,t){return Array.from({length:i+1},(e,n)=>t(n/i))}function Rn(i,t,e,n,r=6){let s=new _i(n.map(o=>new G(...o)));i.put(new fs(s,r,e,6,!1),t,0,0,0)}function Gr(i,t,e,n,r,s,o,a,l=0){i.put(new Cn(1,18,10).scale(s,o,a),t,e,n,r,l)}function _a(i,t,e,n,r,s,o,a,l=0){let c=new Ze(s,a,6,32).scale(1,o/s,1);i.put(c,t,e,n,r,l)}var On=12630706,Hr=14868958,li=921619,ba=2303272,sr=4802631,Y_=[13555164,1053466,10790828,14248740,1255760],Z_=[47103,16721184,16763648,16759884,16773071],J_=["526","71","13","27","88"];function j1(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a}){let l=new Ce,c=t(),u=t(),f=t(),m=t(),h=t(),d=t(),v=Y_[i],x=Z_[i],p=i===1||i===4,b=i===1||i===3?1.37:1.327,w=(S,E,R,C,I)=>S.put(J1(R,C,I),E,0,0,0);w(c,v,32,54,(S,E)=>kl(-1.84+3.37*E,2*S-1));function g(S,E,R){w(h,1582127,E,R,S);for(let C of[I=>S(I,0),I=>S(I,1),I=>S(0,I),I=>S(1,I)]){let I=Ti(12,C);Rn(f,li,.016,I,12),Rn(u,i===1?sr:On,.007,I.map(([B,U,k])=>[B*1.01,U+.011,k*1.007]),12)}}for(let S of[-1,1]){let E=S>0;g((R,C)=>{let I=2*R-1,B=2*C-1,U=E?1.164+.191*B*(1-.23*I**6)-.077*I*I:-.578+.171*B*(1-.14*I**8)+.108*I*I;return kl(U,I*(E?.367:.418)*(1-.068*B**6),.014)},24,10)}for(let S=-16;S<=16;S++){let E=S/16;Rn(f,li,.009,Ti(4,R=>kl(1.391-.063*E*E+.095*R,E*.37,.009)),4)}Rn(u,On,.009,Ti(14,S=>kl(-1.836+1.03*S,0,.007)),18),f.box(li,0,.606,-.071,1.08,.347,2.95),f.box(ba,0,.993,.012,1.02,.477,2.87),u.box(sr,0,.419,-.12,.91,.053,2.86),w(c,v,20,6,(S,E)=>{let R=2*S-1;return[R*(.253+.112*E),.908-.068*E+.036*(1-R*R),-1.843+.048*R*R-.026*E]}),f.box(li,0,.869,-1.691,.73,.154,.281),u.bar(On,.057,[0,.993,-1.828],[0,.996,-1.86],24),f.bar(li,.047,[0,.996,-1.859],[0,.998,-1.863],24),u.bar(Hr,.009,[-.036,.998,-1.864],[.036,.998,-1.864],8),w(c,v,18,5,(S,E)=>{let R=kl(1.53,2*S-1);return[R[0],R[1]*(1-E)+E*1.083,1.527]});let y=document.createElement("canvas");y.width=1024,y.height=512;let M=y.getContext("2d");M.fillStyle=p?"#f7ebd5":"#10151b",M.translate(519,256),M.transform(1,-.035,-.09,1,0,0),M.textAlign="center",M.textBaseline="middle",M.font="900 484px Title, sans-serif",M.fillText(J_[i],0,13,972);let A=new Nn(y);A.colorSpace=qe,A.anisotropy=8;let T=new Se({map:A,side:Re,alphaTest:.47,roughness:.41,metalness:.31});for(let S of[-1,1]){if(w(c,v,40,10,(I,B)=>{let U=-1.84+3.37*I,k=K1(1,Su(0,(q_(U)-.61)/.48)),z=pi(S,U,-B*(1-.74*k));return z[0]-=S*k*B*.116,z}),f.box(ba,S*.548,.773,-.126,.065,.504,2.456),Rn(f,ba,.022,Ti(10,I=>pi(S,-.587+1.15*I,-.97,.003)),11),Rn(u,On,.009,Ti(10,I=>pi(S,-.587+1.15*I,-.915,.003)),11),i===2||i===3||i===4)for(let I=0;I<4;I++){let B=.054*I;Rn(f,li,.021,Ti(5,U=>pi(S,.409+B+(.338-B)*U,-.083-1.66*B,.024)),7),Rn(u,sr,.008,Ti(5,U=>pi(S,.409+B+(.338-B)*U,-.055-1.66*B,.025)),7)}g((I,B)=>{let U=.045*(2*B-1)**6,k=-.675+.882*I+(.319*B+U)*(1-I)-U*I;return pi(S,k,.064+.768*B-.025*(2*I-1)**8*(2*B-1),.013)},16,9),g((I,B)=>{let U=.067*(2*B-1)**6,k=.276+.698*I+(.048*B+U)*(1-I)-(.212*B*B+U)*I;return pi(S,k,.069+.734*B-.07*I*I*B,.013)},16,9);let E=(I,B,U,k,z,Z,N)=>w(m,I,24,2,(J,q)=>pi(S,B+U*J,k+(z-k)*J+Z*(q-.5)*(.2+.8*J),N));E(p?12501951:li,-.61,1.42,-.895,-.122,.29,.006),E(x,-.62,1.465,-.94,-.31,.067,.009),E(p?sr:ba,-.448,1.221,-.944,-.458,.086,.006);let R=new ce(J1(14,7,(I,B)=>pi(S,-.21-S*(I-.5)*.63,-.525+B*.453,.012)),T);R.receiveShadow=!0,l.add(R);for(let I of[-.66,.236])Rn(f,1512730,.006,Ti(9,B=>pi(S,I,-.964*B,.012)),9);Rn(u,p?sr:On,.009,Ti(22,I=>pi(S,-1.35+2.537*I,0,.005)),22),u.bar(Hr,.018,pi(S,.067,-.102,.034),pi(S,.19,-.102,.04)),u.bar(On,.014,pi(S,-.51,.122),[.945*S,1.464,-.527]),Gr(u,v,.971*S,1.48,-.527,.078,.061,.043),Gr(h,7506578,.971*S,1.48,-.494,.066,.051,.012),u.bar(On,.043,[S*.73,.512,-.757],[S*.73,.512,.757],12);for(let I of[-1,1]){let B=(U,k)=>{let z=(U-.5)*2.52,Z=.455+.523*k-.083*(2*U-1)**4;return[S*Z,.665+(.646-.082*k**4-.055*(1-k)**4)*Ma(z),I*(b+.628*zl(z))]};w(c,v,26,10,B),Rn(u,p?sr:On,.012,Ti(26,U=>B(U,1)),26),w(m,li,21,5,(U,k)=>{let z=B(U,k);return z[1]-=.021,z}),Rn(u,sr,.014,Ti(18,U=>B(U,.993)).map(([U,k,z])=>[U,k-.017,z]),18),Rn(f,li,.023,Ti(26,U=>B(U,.02)),26);for(let U of[0,1])Rn(u,sr,.014,Ti(10,k=>B(U,k)),10);u.bar(sr,.032,[S*.5,.785,I*b],[S*.62,I<0?1.073:1.178,I*(b+.119)])}let C=.737*S;Gr(f,li,C,1.015,-1.718,.14,.133,.158),Gr(c,v,C,1.045,-1.802,.193,.193,.193),Gr(u,Hr,C,1.05,-1.916,.181,.181,.094,.18),Gr(h,1382174,C,1.057,-1.955,.153,.153,.071,.18),_a(u,On,C,1.051,-1.98,.165,.165,.013,.18),_a(d,16775393,C,1.064,-2.001,.122,.122,.012,.18),d.bar(16775919,.009,[C-.096,1.07,-2.028],[C+.096,1.07,-2.028]),Gr(f,li,C,1.017,1.722,.129,.126,.154,-.45),Gr(c,v,C,1.037,1.806,.141,.182,.149,-.45),Gr(f,3671045,C,1.059,1.948,.103,.166,.046,-.45),_a(d,16717576,C,1.077,1.987,.072,.117,.012,-.45),_a(d,16740676,C,1.08,1.991,.073,.117,.004,-.45)}u.box(8880762,0,.68,-1.871,.962,.418,.065,-.59);for(let S=-2;S<=2;S++)f.bar(li,.045,[S*.152,.727,-1.942],[S*.152,.762,-2.001],14),u.bar(On,.012,[S*.152,.586,-1.837],[S*.152,.586,-1.886],6);Rn(u,On,.041,[[-.625,.894,-1.801],[-.485,.884,-2.01],[0,.856,-2.083],[.485,.884,-2.01],[.625,.894,-1.801]],20);for(let S of[-1,1])Rn(u,On,.034,[[S*.413,.472,-1.314],[S*.448,.497,-1.759],[S*.474,.813,-2.01],[S*.46,1.005,-2.01]],13);f.box(ba,0,.79,1.467,.94,.56,.22),u.box(7630694,0,.632,1.607,.614,.396,.263);for(let S=-5;S<=5;S++)u.box(On,S*.047,.632,1.751,.012,.305,.042);let _=(S,E,R,C,I,B=24)=>S.bar(E,R,[0,.99,C],[0,.99,C+I],B);_(u,sr,.284,1.47,.236),_(f,li,.257,1.694,.018),_a(u,Hr,0,.99,1.71,.27,.27,.014);for(let S=0;S<13;S++){let E=2*Mu*S/13;u.box(S%3?10392969:On,.157*Ma(E),.99+.157*zl(E),1.725,.19,.018,.055,.61,0,E+.165)}_(u,8749176,.094,1.705,.077),_(f,ba,.068,1.776,.011),_(u,Hr,.041,1.78,.03,8);for(let S of[-1,1]){let E=S*.389;for(let R=0;R<4;R++){let C=Mu*(R+.5)/4;u.bar(Hr,.013,[S*.269*zl(C),.99+.269*Ma(C),1.707],[S*.269*zl(C),.99+.269*Ma(C),1.734],6)}for(let R=0;R<2;R++){let C=E+S*.038*R;Rn(f,1315348,.013,[[C,.698,1.731],[S*.501,.812,1.668],[S*.509,1.036,1.535],[S*.291,1.091+.025*R,1.511]],10)}for(let R=0;R<5;R++)u.box(9997182,.077*S,.427+R*.037,1.748,.138,.012,.088);u.box(5854548,E,.731,1.595,.226,.245,.22);for(let R=0;R<6;R++)u.box(On,E,.624+R*.041,1.606,.262,.013,.236);f.bar(li,.104,[E,1.034,1.564],[E,1.211,1.564],16);for(let R=0;R<16;R++){let C=R*Mu/8,I=E+.102*zl(C),B=1.564+.102*Ma(C);u.bar(7893092,.008,[I,1.039,B],[I,1.215,B],5)}for(let R of[1.038,1.215])u.bar(Hr,.115,[E,R,1.564],[E,R+.021,1.564],18);for(let R=0;R<2;R++){let C=S*(.427-.114*R);Rn(u,R?10583896:9926753,.04,[[C,.661,1.523],[C,.48,1.715],[C*.39,.453+.083*R,1.85],[C*.37,.645+.081*R,1.861],[E,.79,1.702],[E,.917,1.65]],22)}u.bar(7563614,.098,[E,.938,1.532],[S*.377,.937,1.877],20),_a(u,Hr,S*.377,.937,1.877,.092,.092,.012),f.bar(li,.084,[S*.377,.937,1.86],[S*.377,.937,1.881],20),Rn(u,On,.034,[[S*.565,.795,1.345],[S*.531,.684,1.7],[S*.391,.463,1.941],[S*.27,.441,1.958],[0,.441,1.954]],13),u.bar(On,.035,[S*.48,.503,1.341],[S*.34,.442,1.944]),Rn(u,Hr,.028,[[S*.475,.588,1.822],[S*.362,.767,1.913],[S*.281,.79,1.925],[0,.79,1.932]],12),u.bar(sr,.023,[S*.32,.791,1.925],[S*.359,.44,1.944]);for(let R=0;R<3;R++)u.bar(On,.013,[S*.44,.505+R*.11,1.681],[S*.44,.515+R*.11,1.71],6)}for(let[S,E]of[[c,i===0?s:r],[u,e],[f,n],[m,r],[h,a],[d,o]]){let R=S.finish(E);R.castShadow=S!==d&&S!==m,l.add(R)}return l}function Q1(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,rubber:o,bulb:a,glass:l}){let c=new Ce,u=t(),f=t(),m=t(),h=t(),d=t(),v=[12290396,3487805,15066335,12529691,15789798][i],x=[15255444,7567745,14276816,15556155,13750474][i],p=4472891,b=9733752,w=1053207,g=461068,y=1976886,M=i===1||i===3?1.37:1.327,{cos:A,sin:T,PI:_,abs:S}=Math,E=(j,X,V)=>j+(X-j)*V,R=(j,X,V)=>j.map((ot,ft)=>E(ot,X[ft],V));function C(j,X,V,ot,ft=7){for(let ht=1;ht<ot.length;ht++)j.bar(X,V,ot[ht-1],ot[ht],ft)}function I(j,X,V,ot=!1){let ft=V[0].length,ht=[];for(let Mt=1;Mt<V.length;Mt++)for(let D=1;D<ft;D++){let ct=Mt*ft+D,mt=ct-ft;ht.push(mt-1,ct-1,ct,mt-1,ct,mt)}let Lt=new ye;Lt.setAttribute("position",new ue(V.flat(2),3)),Lt.setIndex(ot?ht.reverse():ht),Lt.computeVertexNormals(),j.put(Lt,X,0,0,0)}function B(j,X,...V){let ot=new ye,ft=[];for(let ht=2;ht<V.length;ht++)ft.push(...V[0],...V[ht-1],...V[ht]);ot.setAttribute("position",new ue(ft,3)),ot.computeVertexNormals(),j.put(ot,X,0,0,0)}function U(j,X,V,ot,ft=!1){let ht=V[0].map((Mt,D)=>new _i(V.map(ct=>new G(...ct[D])),!1,"catmullrom",.37)),Lt=Array.from({length:ot+1},(Mt,D)=>ht.map(ct=>ct.getPoint(D/ot).toArray()));return I(j,X,Lt,ft),Lt}function k(j,X,V,ot,ft,ht=14){j.bar(X,ft,V,ot,ht)}function z(j,X,V,ot,ft,ht,Lt=8){k(j,X,[V,ot,ft],[V,ot,ft+Math.sign(ft)*.009],ht,Lt)}m.box(w,0,.696,.048,1.31,.418,3.38),m.box(2500394,0,.47,.015,1.19,.079,3.16),m.box(g,0,.975,.08,1.45,.31,1.88);let Z=j=>1.984-.119*j*j,N=j=>j<.22?.931:j<.43?.931-(j-.22)*.46:.835+(j-.43)*.24,J=j=>1.218+.047*Math.exp(-110*(j-.71)**2)-.126*Math.max(0,j-.8)*3.8,q=t();for(let j=-15;j<=15;j++){let X=j*.059;for(let V=0;V<7;V++){let ot=.825+.051*V,ft=X+.0295*(V%2);if(S(ft)>.949||ot<N(S(ft))+.023||ot>J(S(ft))-.018)continue;let ht=Array.from({length:7},(Lt,Mt)=>{let D=(Mt+.5)*_/3,ct=ft+.033*A(D);return[ct,ot+.032*T(D),Z(ct)-.008]});C(q,5460307,.0029,ht.slice(0,4),4)}}let Y=.133;for(let j of[-1,1]){let Lt=function($,et,xt,Xt,Ht,Nt){return U($,et,ht.slice(xt,Xt+1).map(jt=>jt.slice(Ht,Nt+1)),(Xt-xt)*5,j<0)},X=($,et,xt)=>[j*$,et,xt],V=($,et,...xt)=>B($,et,...xt.map(([Xt,Ht,Nt])=>X(Xt,Ht,Nt))),ot=($,et,xt,Xt)=>U($,et,xt.map(Ht=>Ht.map(Nt=>X(...Nt))),Xt,j<0),ft=($,et,xt,...Xt)=>C($,et,xt,Xt.map(Ht=>X(...Ht))),ht=[[-2.07,.836,.238,.839,.7,.935],[-1.9,.939,.304,.954,.746,1.083],[-1.49,1.062,.362,1.07,.747,1.22],[-1.13,1.137,.449,1.14,.764,1.208],[-.932,1.179,.523,1.164,.742,1.192],[-.667,1.325,.53,1.303,.74,1.211],[-.364,1.484,.509,1.446,.747,1.232],[-.133,1.56,.49,1.516,.744,1.25],[.144,1.586,.492,1.542,.73,1.265],[.491,1.555,.488,1.515,.716,1.269],[.741,1.506,.484,1.479,.711,1.26],[1.069,1.414,.467,1.401,.711,1.235],[1.551,1.298,.49,1.283,.704,1.251],[1.83,1.23,.509,1.234,.7,1.261],[1.983,1.218,.511,1.219,.707,1.265]].map(([$,et,xt,Xt,Ht,Nt],jt)=>{let Q=jt===0?.18:jt===14?-.06:0,kt=X(0,et,$),Gt=X(xt,Xt,$+Q*.48),Kt=X(Ht,Nt,$+Q),zt=R(kt,Gt,.61);zt[1]+=.008;let Ut=R(Gt,Kt,.43);return Ut[1]+=jt>4&&jt<12?.038:.008,[kt,zt,Gt,Ut,Kt]});Lt(u,v,0,4,0,2),Lt(u,v,0,4,2,4);let Mt=Lt(d,y,4,7,0,4);Lt(u,v,7,10,0,2);let D=Lt(d,y,7,10,2,4);Lt(u,v,10,14,0,4),C(f,p,.011,[...Mt,...D.slice(1)].map($=>$.at(-1))),C(f,w,.018,ht[7].slice(2)),C(f,w,.025,ht.slice(7,11).map($=>$[2])),C(f,x,.009,ht.slice(7,11).map($=>$[2].map((et,xt)=>xt===1?et+.019:et)));for(let $=0;$<3;$++){let et=1.087+$*.026,xt=-1.47+$*.111;ft(m,w,.014,[.111,et,xt],[.288,et+.005,xt])}V(d,g,[.106,1.523,.685],[.345,1.505,.72],[.493,1.267,1.722],[.112,1.278,1.696]);for(let $=0;$<8;$++){let et=.823+$*.101,xt=1.506-(et-.823)*.259;ft(f,p,.014,[.126,xt,et],[.343+$*.019,xt-.01,et+.02])}let ct=ot(u,v,[[[.7,.935,-1.89],[.776,.959,-1.872],[.87,.984,-1.823]],[[.688,1.159,-1.68],[.87,1.19,-1.692],[1.035,1.142,-1.704]],[[.675,1.216,-M],[.914,1.299,-M],[1.116,1.244,-M]],[[.69,1.194,-.932],[.904,1.231,-.966],[1.071,1.16,-.96]],[[.706,1.199,-.645],[.835,1.176,-.65],[.953,1.078,-.643]],[[.713,1.249,.04],[.822,1.209,.03],[.964,1.144,.02]],[[.698,1.257,.641],[.835,1.226,.668],[.996,1.191,.677]],[[.681,1.224,.939],[.916,1.272,.978],[1.083,1.182,.951]],[[.68,1.239,M],[.957,1.354,M],[1.128,1.255,M]],[[.69,1.243,1.671],[.94,1.305,1.66],[1.107,1.139,1.677]],[[.707,1.265,1.923],[.92,1.212,1.892],[1.041,.962,1.859]]],50);I(u,v,ct.map(([$])=>{let et=$[2],xt=ht.findIndex(jt=>jt[4][2]>=et),Xt=xt<0?ht.length-1:Math.max(1,xt),Ht=ht[Xt-1][4],Nt=ht[Xt][4];return[R(Ht,Nt,(et-Ht[2])/(Nt[2]-Ht[2])),$]}),j>0);let mt=ct.map($=>$[2]);C(f,x,.009,mt),I(u,2499361,mt.map(([$,et,xt])=>[[$,et,xt],[$-j*.032,et-.028,xt],[$-j*.106,et-.036,xt]]),j<0);for(let $ of[-1,1]){m.box(w,j*.53,.748,$*M,.16,.363,.771),ft(f,p,.021,[.584,.87,$*M-.33],[.59,1.065,$*M],[.582,.87,$*M+.33]),ft(f,9010019,.021,[.597,.999,$*M],[.595,1.196,$*M]);for(let et=0;et<3;et++)ft(f,i===2?b:14127647,.013,[.527,1.036+et*.043,$*M],[.604,1.042+et*.043,$*M+.059],[.665,1.05+et*.043,$*M])}let Pt=[.953,1.078,-.643],it=[.964,1.144,.02],St=[.996,1.191,.677],Et=[.885,.626,-.713],Tt=[.929,.689,.526],ie=[.891,.572,.726],le=[.938,1.068,.24],O=[.922,.728,-.21];V(u,v,Pt,it,le,O,Et),V(u,v,it,St,le),V(u,v,St,ie,Tt),V(u,2434086,Et,O,Tt,ie),V(u,v,Pt,Et,[.698,.615,-.729],[.679,1.101,-.714]),V(u,v,St,[.664,1.157,.745],[.644,.596,.698],ie);let P=[[.758,1.01,.333],[.748,1.091,.619],[.76,.77,.477],[.766,.779,.175]],nt=[le,St,Tt,O];for(let $=0;$<4;$++)V(u,$===3?3749945:2368553,nt[$],nt[($+1)%4],P[($+1)%4],P[$]);V(d,g,...P);for(let $=0;$<4;$++)ft(f,p,.009,[.777,.819+$*.048,.23+$*.023],[.775,.819+$*.048,.495+$*.021]);V(u,w,Et,ie,[.923,.45,.68],[.921,.458,-.692]),V(u,2499879,[.935,.587,-.681],[.943,.654,-.21],[.948,.661,.444],[.924,.55,.682],[.925,.532,-.691]),ft(f,p,.01,[.942,.579,-.685],[.958,.651,-.207],[.958,.661,.448],[.94,.546,.671]),f.box(b,j*.876,.494,0,.114,.091,1.346);for(let $=0;$<8;$++)f.bar(p,.014,X(.932,.498,-.611+$*.17),X(.946,.498,-.611+$*.17),6);ft(f,p,.007,[.939,1.087,-.616],[.917,.73,-.637],[.9,.625,-.651]);let W=[[0,1,1,1],[1,1,1,.5],[1,.5,1,0],[1,0,0,0],[0,0,0,.5],[0,.5,0,1],[0,.5,1,.5]];for(let $=0;$<2;$++){let et=$?i+1:0;for(let xt of["012345","12","01643","01623","5612","05623"][et]){let[Xt,Ht,Nt,jt]=W[xt],Q=(kt,Gt)=>[.941+Gt*.026,.833+.179*Gt,-.425-j*(($-.5)*.121+(kt-.5)*.078+.026*Gt)];ft(m,i===1?16770232:g,.018,Q(Xt,Ht),Q(Nt,jt))}}let rt=[[0,.836,-2.07],[.238,.839,-1.984],[.7,.935,-1.89],[.87,.984,-1.823]];for(let $=0;$<3;$++){let et=rt[$],xt=rt[$+1];V(u,$===0?v:2368293,et,xt,[xt[0],.668,xt[2]+.063],[et[0],.668,et[2]+.063]),ft(f,x,.008,et,xt)}let K=[[.298,.813,-1.99],[.649,.884,-1.923],[.821,.941,-1.857]];V(u,1447706,[.346,.798,-1.994],[.865,.953,-1.849],[.734,.526,-1.759],[.597,.71,-1.96]),ft(m,w,.024,...K);for(let $=0;$<3;$++){let et=R(K[0],K[1],$/3+.025),xt=R(K[0],K[1],($+1)/3-.006);ft(h,16774623,.013,[et[0],et[1],et[2]-.032],[xt[0],xt[1],xt[2]-.032])}ft(h,15137791,.014,[.658,.885,-1.955],[.788,.929,-1.896]),V(u,w,[0,.722,-2.056],[.602,.729,-1.952],[.673,.561,-1.813],[0,.523,-1.851]),V(u,7432542,[.406,.734,-2.002],[.573,.739,-1.963],[.79,.494,-1.806],[.696,.489,-1.797],[.554,.664,-1.924],[.42,.683,-1.997]),ft(f,b,.038,[0,.539,-1.956],[.303,.55,-1.944],[.415,.716,-1.993],[.571,.715,-1.951],[.759,.49,-1.782]);for(let $=0;$<4;$++)ft(f,p,.012,[$*.081,.553,-1.953],[$*.081,.692,-2.046]);V(u,b,[0,.544,-1.957],[.318,.551,-1.941],[.736,.484,-1.766],[.466,.419,-1.469],[0,.419,-1.469]),V(u,w,[0,1.19,1.902],[.846,1.174,1.819],[.781,.631,1.768],[0,.599,1.774]);let At=[];for(let $=0;$<=24;$++){let et=$*.04,xt=Z(et);At.push([X(et,J(et),xt-.021),X(et,N(et),xt-.021)])}I(d,g,At,j<0),C(f,p,.022,At.map($=>$[1])),C(f,x,.009,At.map($=>$[0]));let bt=Array.from({length:17},($,et)=>X(.052*et,1.154+.003*T(et*.18),Z(.052*et)+.016));C(m,4196359,.029,bt),C(h,16718603,.014,bt.map(([$,et,xt])=>[$,et,xt+.022])),C(h,16738387,.005,bt.map(([$,et,xt])=>[$,et,xt+.033]));let Rt=X(.851,1.063,1.942);k(f,w,X(.851,1.063,1.84),Rt,.105,28),h.put(new Ze(.073,.009,7,32),16717830,Rt[0],Rt[1],Rt[2]+.006),f.put(new Ze(.095,.009,7,32),p,...Rt),z(m,g,Rt[0],Rt[1],Rt[2],.063,28),V(u,w,[0,.926,1.929],[.864,1.006,1.842],[.752,.645,1.84],[0,.598,1.851]),V(u,p,[.879,1.206,1.869],[1.041,.962,1.859],[.745,.911,1.888]),V(u,w,[.686,.956,1.853],[1.05,.961,1.85],[.702,1.172,1.673]),k(f,p,X(Y,.805,1.813),X(Y,.805,2.088),.104,28),k(m,g,X(Y,.805,2.088),X(Y,.805,2.102),.091,28),f.put(new Ze(.097,.008,7,32),b,j*Y,.805,2.1),V(u,3157289,[0,.688,1.974],[.574,.677,1.947],[.75,.522,1.833],[.61,.405,1.555],[0,.407,1.55]),ft(f,b,.031,[0,.685,1.988],[.571,.691,1.953],[.631,.671,1.942],[.745,.527,1.838]),V(u,1513497,[.273,.667,1.948],[.604,.668,1.901],[.735,.518,1.819],[.574,.424,1.772],[.288,.428,1.819]);for(let $ of[.286,.476,.612]){let et=1.981-$*.081;V(u,p,[$,.682,et],[$,.417,et-.12],[$,.408,1.486],[$,.612,1.65]),ft(f,b,.011,[$,.674,et],[$,.412,et-.127])}for(let $=0;$<3;$++)z(f,w,j*(.079+$*.207),.687,1.999-.013*$,.012);V(u,b,[0,.635,2.006],[.27,.635,1.996],[.283,.427,1.848],[0,.428,1.853]),z(f,p,j*.205,.594,1.98,.019)}let pt=[[.006,1.574,.17,1.655],[.083,1.568,.18,1.65],[.436,1.52,.194,1.597],[.855,1.451,.245,1.493]];for(let j of[-1,1])U(u,v,pt.map(([X,V,ot,ft])=>[[0,ft,X],[j*(ot-.028),ft-.005,X],[j*ot,ft-.024,X],[j*(ot+.022),V,X]]),12,j<0),B(d,g,[0,1.581,0],[0,1.655,0],[j*.14,1.65,0],[j*.17,1.629,0],[j*.188,1.581,0]);for(let j=-4;j<=4;j++)f.box(p,j*.029,1.61,-.003,.006,.037,.018);for(let[j,X]of[[u,i===2?s:r],[f,e],[m,o],[q,n],[d,l],[h,a]]){let V=j.finish(X);V.castShadow=X!==a&&j!==q,c.add(V)}return c}var Rd=i=>[1.223,1.37,1.327,1.2295,1.327][i];function tm(i,{kit:t,metal:e,paint:n,lacquer:r,nickel:s,bulb:o,glass:a,tire:l}){let c=new Ce,u=i===1||i===4,f=i===0,m=i===2,h=t(),d=t(),v=t(),x=t(),p=t(),b=t(),w=[5464426,1063218,16119803,13963809,14937846][i],g=[13168636,8974380,411851,15856107,35583][i],y=u?15398126:1384497,M=1250841,A=4277066,T=395531,_=12105130,S=1253930,E=Rd(i),{sin:R,cos:C,PI:I}=Math,B=(q,Y,pt)=>q.map((j,X)=>j+(Y[X]-j)*pt);function U(q,Y,pt,...j){for(let X=1;X<j.length;X++)q.bar(Y,pt,j[X-1],j[X],7)}function k(q,Y,pt,j=!1){let X=[],V=pt[0].length;for(let ft=1;ft<pt.length;ft++)for(let ht=1;ht<V;ht++){let Lt=ft*V+ht;X.push(Lt-V-1,Lt-1,Lt,Lt-V-1,Lt,Lt-V)}let ot=new ye;ot.setAttribute("position",new ue(pt.flat(2),3)),ot.setIndex(j?X.reverse():X),ot.computeVertexNormals(),q.put(ot,Y,0,0,0)}function z(q,Y,pt,j=!1,X=4){let V=pt[0].map((ht,Lt)=>new _i(pt.map(Mt=>new G(...Mt[Lt])),!1,"catmullrom",.42)),ot=X*(pt.length-1),ft=Array.from({length:ot+1},(ht,Lt)=>V.map(Mt=>Mt.getPoint(Lt/ot).toArray()));return k(q,Y,ft,j),ft}let Z=u?[[-2.064,1.133,.51,1.156,.8,1.09],[-1.86,1.241,.52,1.264,.81,1.176],[-1.4,1.31,.52,1.321,.81,1.29],[-.89,1.397,.54,1.38,.848,1.334],[-.57,1.613,.563,1.58,.843,1.382],[-.236,1.792,.598,1.763,.844,1.383],[.147,1.853,.635,1.802,.838,1.367],[.771,1.82,.628,1.763,.849,1.391],[1.147,1.747,.622,1.715,.862,1.438],[1.51,1.626,.663,1.605,.843,1.453],[1.826,1.503,.664,1.494,.858,1.428],[1.988,1.417,.632,1.407,.787,1.385]]:[[-2.027,1.066,.498,1.092,.756,1.072],[-1.807,1.17,.49,1.164,.774,1.167],[-1.32,1.219,.525,1.19,.786,1.209],[-.431,1.259,.576,1.23,.771,1.202],[-.161,1.482,.549,1.445,.782,1.199],[.108,1.674,.537,1.632,.783,1.224],[.387,1.734,.526,1.683,.78,1.252],[.772,1.724,.516,1.66,.791,1.29],[1.014,1.651,.53,1.608,.799,1.324],[1.285,1.472,.58,1.446,.803,1.322],[1.574,1.34,.618,1.319,.805,1.28],[1.889,1.271,.632,1.245,.762,1.204]];x.box(M,0,.762,0,1.27,.534,3.71),x.box(3093558,0,.479,0,1.2,.072,3.25),x.box(T,0,.937,.01,1.349,.344,1.676);let N=Z[0][0],J=Z[11][0];x.box(M,0,.851,N+.123,1.507,.45,.293),x.box(M,0,.91,J-.117,1.484,.572,.254),x.box(A,0,.582,N+.18,1.126,.088,.544,.18);for(let q of[-1,1]){let Y=(W,rt,K)=>[W*q,rt,K],pt=(W,rt,K,...At)=>U(W,rt,K,...At.map(bt=>Y(...bt))),j=(W,rt,K,At,bt,Rt)=>k(W,rt,[[Y(...K),Y(...At)],[Y(...Rt),Y(...bt)]],q<0),X=Z.map(([W,rt,K,At,bt,Rt],$)=>{let et=$===0?.031:$===11?-.043:0;return[Y(0,rt,W),Y(K*.59,rt*.72+At*.28+.006,W),Y(K,At,W+et*.46),Y(K*.43+bt*.57,At*.51+Rt*.49+.015,W+et*.76),Y(bt,Rt,W+et)]}),V=(W,rt,K,At,bt=0,Rt=4)=>z(W,rt,X.slice(K,At+1).map($=>$.slice(bt,Rt+1)),q<0),ot=V(h,w,0,3),ft=V(v,S,3,5),ht=V(h,u?M:w,5,8,0,2),Lt=V(v,659737,5,8,2,4),Mt=V(v,S,8,10,0,2);V(h,u?M:w,8,10,2,4),V(h,w,10,11),U(x,M,.013,...X[3]),U(x,M,.016,...X[5].slice(0,3)),U(x,M,.012,...X[8].slice(0,3)),U(x,M,.012,...Mt.map(W=>W[2])),U(x,M,.02,...ft.map(W=>W[2])),U(x,M,.02,...ht.map(W=>W[2])),U(x,M,.021,...Lt[Lt.length-1]),U(x,M,.016,...Lt[8]),U(x,M,.016,...Lt.map(W=>W[2])),U(x,A,.007,...ot.map(W=>W[2]));let D=(W,rt,K)=>k(h,w,[W,W.map(([At,bt,Rt])=>[At,K,rt])]);if(D(X[0],N-.013,1.016),D(X[11],J+.012,u?1.12:1.057),u){let W=[...ft,...ht.slice(1),...Mt.slice(1)].map(rt=>rt[2]);U(x,A,.025,...W),U(b,g,.008,...W.map(([rt,K,At])=>[rt+q*.012,K+.02,At])),pt(x,A,.028,[.655,1.466,-.399],[.919,1.512,-.48]),x.box(M,q*.933,1.517,-.482,.117,.062,.101)}else pt(x,M,.025,[.727,1.268,-.126],[.883,1.339,-.182]),h.put(new Cn(1,12,7).scale(.1,.056,.057),m?M:w,q*.905,1.349,-.19),d.box(_,q*.91,1.35,-.143,.136,.066,.012,0,-q*.16);let ct=u?.931:.847,mt=u?1.32:1.17,it=X.map(W=>W[4]).map(([W,rt,K])=>{let At=Math.abs(K)<.793?ct:.635;return[[W,rt,K],Y(At,rt-.06,K),Y(At,.675,K),Y(At-.054,.548,K)]});z(h,w,it,q<0,3);for(let W of[-1,1]){let rt=[],K=[],At=[],bt=u?1.62:1.45;for(let Rt=0;Rt<=26;Rt++){let $=bt*(2*Rt/26-1),et=E*W+(.647+Math.max(0,1.327-E)*Math.max(0,W*R($)))*R($),xt=.62+.657*C($),Xt=1.116+.046*C($),Ht=.642+.179*C($),Nt=.702+(u?.706:.604)*C($);rt.push([Y(Ht-.043,Nt-.046,et),Y(Ht+.015,Nt,et),Y(.946,xt+.055,et),Y(Xt-.027,xt+.007,et),Y(Xt,xt-.024,et)]),K.push([Y(Xt,xt-.023,et),Y(Xt-.007,xt-.06,et),Y(Xt-.066,xt-.065,et),Y(.694,xt-.088,et)]),At.push(Y(Xt,xt-.024,et))}if(k(h,m?W<0?w:g:u?w:2106408,rt,q<0),m&&W<0){let Rt=rt.slice(1,12).map(($,et)=>{let xt=B($[3],$[4],.11),Xt=B($[2],$[3],.43+et*.048);return[xt,Xt].map(([Ht,Nt,jt])=>[Ht+.005*q,Nt+.006,jt-.005])});k(b,g,Rt,q<0)}k(h,T,K,q<0),U(x,M,.011,...At);for(let Rt=3;Rt<25;Rt+=5){let[$,et,xt]=At[Rt];d.bar(_,.009,[$-.01*q,et,xt],[$+.005*q,et,xt],6)}}let St=(W,rt,K=0)=>[ct+K+.025*(rt-.646),rt,W];j(h,w,St(-.764,.645),St(.763,.645),St(.763,mt),St(-.764,mt));let Et=(W,rt,K,At,bt,Rt)=>{j(b,W,St(rt,K,.006),St(rt+Rt,K,.006),St(At+Rt,bt,.006),St(At,bt,.006))};if(u){for(let W=0;W<3;W++){let rt=-.353+.088*W;Et(W===2?y:g,rt,.686,rt+.192,1.244,.057),Et(W===0?y:g,rt+.539,.774,rt+.67,1.112,.054)}j(b,g,St(-.255,.757,.009),St(.217,.907,.009),St(.245,1.007,.009),St(-.214,.866,.009)),j(b,y,St(.218,1.013,.009),St(.742,1.187,.009),St(.742,1.234,.009),St(.216,1.068,.009)),pt(x,T,.013,St(-.524,1.304,.015),St(-.476,.671,.015),St(.614,.671,.015),St(.567,1.323,.015))}else if(m){j(b,g,St(-.71,.658,.01),St(.72,.658,.01),St(.72,.974,.01),St(-.71,.775,.01)),Et(g,.301,.793,.609,1.169,.149),Et(6471423,.236,.819,.526,1.169,.022),pt(x,T,.007,St(.59,1.17,.013),St(.58,.676,.013),St(-.517,.676,.013),St(-.52,1.163,.013));for(let W=0;W<2;W++){let rt=(At,bt)=>St(-.23-q*(At+(W-.5)*.169+.024*bt),1.003+bt*.106,.018),K=(At,bt)=>[[-At,-bt*.67],[-At,bt*.67],[-At*.53,bt],[At*.53,bt],[At,bt*.67],[At,-bt*.67],[At*.53,-bt],[-At*.53,-bt],[-At,-bt*.67]].map(([Rt,$])=>rt(Rt,W?.395+.606*$:$));k(b,T,[K(.071,1),K(.04,W?.55:.734)].map(At=>At.map(bt=>Y(...bt)))),W&&j(b,T,rt(.035,.171),rt(.071,.171),rt(.017,-1),rt(-.022,-1))}x.box(T,q*.486,1.715,.176,.044,.121,.16),j(b,g,[0,1.075,-2.039],[.48,1.105,-2.018],[.374,1.156,-1.902],[0,1.144,-1.89]),j(b,g,[0,1.287,1.875],[.47,1.279,1.876],[.709,1.338,1.53],[.549,1.319,1.58])}else{Et(g,-.394,.659,-.067,1.172,.198),Et(y,-.172,.659,.155,1.172,.039);for(let W=0;W<4;W++)Et(T,-.702+W*.056,.73,-.643+W*.056,1.071,.036);pt(x,T,.01,St(.616,1.2,.014),St(.615,.67,.014),St(-.504,.67,.014))}x.box(M,q*(ct+.018),mt-.063,.47,.026,.034,.153),pt(x,M,.049,[ct,.58,-.708],[ct,.58,.707]),pt(d,_,.014,[ct+.04,.574,-.695],[ct+.04,.574,.695]);let Tt=N-.047,ie=u?1.102:1.056,le=u?.626:.884,O=u?.178:.135,nt=(u?[[.042,ie-.055],[.124,ie],[.323,ie-.013],[.388,ie-.096],[.319,le+.054],[.226,le],[.078,le+.036]]:[[.028,ie-.023],[.088,ie],[.281,ie-.014],[.294,ie-.06],[.266,le+.016],[.106,le],[.031,le+.037]]).map(([W,rt])=>Y(W,rt,Tt));nt.push(nt[0]),k(h,T,[nt,nt.map(()=>Y(O,(ie+le)/2,Tt-.002))]),U(m?b:d,m?g:u?A:_,u||m?.02:.011,...nt);for(let W=0;W<7;W++){let rt=.07+W*(u?.041:.032);pt(x,u?M:A,.007,[rt,le+.036,Tt-.006],[rt,ie-.025,Tt-.006])}if(u){pt(p,12124159,.016,[.433,1.092,Tt],[.78,1.122,N-.017],[.88,1.165,-1.886]),pt(p,g,.008,[.462,1.063,Tt],[.781,1.09,N-.017]),pt(x,M,.027,[.39,.668,Tt],[.725,.737,Tt],[.864,1.044,-1.928]);for(let W=0;W<3;W++)pt(x,A,.013,[.473,.766+W*.052,Tt],[.689,.824+W*.052,Tt])}else if(m){j(b,T,[.313,.917,Tt-.012],[.715,.924,Tt+.006],[.796,1.084,Tt+.052],[.34,1.047,Tt-.01]),x.box(T,q*.529,.985,Tt,.378,.118,.036);for(let K of[.428,.588])d.bar(A,.043,Y(K,.997,Tt-.022),Y(K,.997,Tt-.027),20),x.bar(S,.032,Y(K,.997,Tt-.028),Y(K,.997,Tt-.031),16),p.bar(16773066,.012,Y(K,.997,Tt-.032),Y(K,.997,Tt-.033),12);for(let K of[.354,.515])pt(p,16755466,.014,[K,1.005,Tt-.036],[K+.04,.956,Tt-.036],[K+.112,.961,Tt-.036],[K+.166,1.024,Tt-.036]);pt(p,16759066,.009,[.34,1.017,Tt-.036],[.569,1.027,Tt-.036],[.732,1.041,Tt-.036]);let W=[[0,Tt-.056,.83,.584],[.46,Tt-.053,.849,.584],[.74,Tt-.029,.884,.598],[.87,Tt+.008,.922,.605],[1.013,Tt+.061,.979,.639],[1.12,Tt+.134,1.015,.703]],rt=W.map(([K,At,bt,Rt])=>[Y(K,bt+.023,At+.084),Y(K,bt,At),Y(K,bt-.057,At-.016),Y(K,bt-.079,At+.014)]);z(h,w,rt,q<0),z(h,w,W.slice(3).map(([K,At,bt,Rt])=>[Y(K,bt-.05,At-.006),Y(K,Rt+.041,At-.008),Y(K,Rt,At-.025)]),q<0),z(x,T,W.map(([K,At,bt,Rt])=>[Y(K,Rt+.035,At+.074),Y(K,Rt+.031,At-.056),Y(K,Rt,At-.055),Y(K,Rt,At+.13)]),q<0),j(b,T,[.514,.6,Tt-.021],[.873,.628,Tt+.001],[.867,.865,Tt+.015],[.548,.796,Tt-.02]);for(let K=0;K<8;K++)x.box(M,q*(.589+.027*K),.713,Tt-.022,.01,.15,.012);pt(b,g,.017,[0,1.085,N-.012],[.29,1.084,N-.012],[.714,1.102,N+.028],[.88,1.149,N+.147]);for(let K of[.278,.578])d.bar(_,.017,Y(K,1.161,-1.811),Y(K,1.177,-1.811),14);h.box(w,q*.516,.701,N-.057,.058,.23,.099,0,0,q*.126),h.box(w,q*.851,.718,N-.057,.065,.246,.108,0,-q*.22,-q*.09),x.box(T,q*.245,.712,N-.051,.489,.166,.02);for(let K=0;K<4;K++)x.box(A,q*.249,.65+.033*K,N-.067,.391,.01,.014);pt(b,g,.024,[.713,.868,Tt-.041],[.893,.978,-1.921],[1.03,1.118,-1.791])}else{z(h,w,[[0,.393],[.494,.386],[.731,.374],[.906,.315],[1.113,.217]].map(([W,rt])=>{let K=N+.317-rt;return[Y(W,.903,K+.031),Y(W,.88,K),Y(W,.853,K+.01),Y(W,.848,K+.067)]}),q<0),x.box(T,q*.525,.985,N-.036,.395,.157,.073);for(let W of[.444,.596])x.bar(A,.067,Y(W,.989,Tt),Y(W,.989,Tt-.034),18),p.put(new Ze(.048,.008,5,22),16773070,q*W,.989,Tt-.037),p.bar(16774374,.022,Y(W,.989,Tt-.034),Y(W,.989,Tt-.039),12);p.box(16756524,q*.697,.984,Tt-.027,.025,.082,.014),pt(x,M,.024,[.133,.675,Tt],[.733,.7,Tt]);for(let W=0;W<3;W++)pt(x,A,.008,[.13,.75+W*.036,Tt],[.666,.75+W*.036,Tt])}if(m||pt(d,_,.023,[.498,.533,N+.386],[.599,.634,N-.044],[.764,.684,N-.038]),u){x.box(T,q*.558,.704,2.006,.228,.109,.065);for(let W of[.684,.715])pt(d,_,.006,[.47,W,2.041],[.646,W,2.041]);p.box(11726591,q*.558,.739,2.041,.17,.008,.007)}else if(m)for(let W of[.487,.629])x.bar(T,.069,Y(W,.714,1.858),Y(W,.714,2.016),24),d.bar(_,.065,Y(W,.714,2.015),Y(W,.714,2.035),24),x.bar(T,.052,Y(W,.714,2.035),Y(W,.714,2.041),24);else pt(x,3553339,.062,[.452,.61,1.34],[.558,.714,1.948]),pt(d,_,.088,[.558,.714,1.931],[.558,.714,2.035]),pt(x,T,.07,[.558,.714,2.03],[.558,.714,2.041]);x.put(new Ze(.052,.014,6,14),16007439,q*.331,.55,1.974);for(let W of[.074,.224,.369])x.box(M,W*q,.528,1.819,.027,.133,.342,-.15);if(u){let W=[[0,1.247,2.007],[.493,1.237,2.007],[.793,1.302,1.974],[.897,1.351,1.799]];pt(x,M,.066,...W),pt(p,16720392,.019,...W.map(([rt,K,At])=>[rt,K,At+.065])),pt(p,16725270,.012,[.468,1.186,2.063],[.805,1.251,2.034]);for(let rt=0;rt<5;rt++)pt(x,A,.015,[.084,.792+rt*.063,2.014],[.603,.815+rt*.063,2.014]);pt(d,g,.019,[.3,.652,2.018],[.766,.821,2.016],[.84,1.08,1.981]),pt(x,M,.036,[0,1.516,1.822],[.683,1.5,1.838],[.823,1.438,1.786])}else{if(m)x.box(T,q*.566,1.081,1.93,.468,.159,.037),j(b,T,[.751,1.01,1.946],[.947,1.079,1.875],[.92,1.203,1.858],[.753,1.161,1.946]),pt(p,16720146,.015,[.351,1.108,1.953],[.69,1.117,1.953],[.797,1.147,1.949],[.925,1.175,1.888]),pt(p,16718084,.02,[.47,1.05,1.953],[.689,1.061,1.953],[.785,1.097,1.949],[.924,1.141,1.887]),pt(p,16764084,.007,[.368,1.059,1.953],[.452,1.059,1.953]),pt(h,w,.042,[0,.833,1.923],[.707,.843,1.925],[.858,.882,1.914],[1.064,.94,1.864]),pt(p,16720652,.014,[.773,.764,1.938],[.779,.849,1.94]),x.box(M,q*.422,1.707,.107,.052,.112,.094);else if(x.bar(T,.121,Y(.63,1.075,1.83),Y(.63,1.075,1.934),24),p.put(new Ze(.088,.019,6,24),16718089,q*.63,1.075,1.943),p.box(16760183,q*.63,1.074,1.947,.104,.017,.013),!f){for(let rt=0;rt<4;rt++)x.box(A,q*.214,.809+.046*rt,1.924,.419,.012,.021);pt(h,w,.029,[0,.765,1.92],[.404,.764,1.92],[.702,.883,1.92])}if(pt(x,A,.034,[.461,1.21,1.726],[.538,1.558,1.88],[.553,1.218,1.86]),x.box(M,q*.913,1.554,1.881,.032,.145,.21,-.095),pt(x,A,.031,[.73,.602,1.652],[.71,.658,f?2.286:1.995],[0,.658,f?2.286:1.995]),f){pt(x,A,.03,[.452,1.089,1.884],[.462,1.004,2.258],[.71,.658,2.286]),pt(x,A,.029,[.462,1.004,2.258],[0,1.004,2.273]);for(let rt of[.189,.784])pt(x,A,.031,[.467,1.659,rt],[.467,1.795,rt]);for(let rt of[1.79,1.931])pt(x,M,.02,[.642,rt,.061],[.642,rt,.944]);for(let rt of[.061,.33,.65,.944])pt(x,M,.017,[.642,1.794,rt],[.642,1.932,rt]);x.box(6119492,.295*q,1.977,.521,.542,.342,.664),x.box(3159597,.295*q,2.086,.521,.558,.035,.688);for(let rt of[.103,.263,.423])x.box(M,rt*q,1.972,.521,.04,.367,.682);for(let rt of[.241,.74])x.box(M,.298*q,1.974,rt,.555,.37,.038);for(let rt of[.324,.63])x.box(_,.581*q,2.078,rt,.017,.074,.051)}}}if(m){x.box(T,0,1.79,.108,1.198,.114,.139);for(let q=-6;q<=6;q++)d.bar(_,.042,[q*.086,1.79,.03],[q*.086,1.79,.041],10),p.bar(14809087,.033,[q*.086,1.79,.021],[q*.086,1.79,.031],10);x.box(M,0,1.256,-.86,.667,.095,.611,.127),x.box(T,0,1.308,-1.168,.59,.065,.022),h.box(g,0,1.007,1.908,.683,.267,.058),x.box(T,0,.995,1.956,.598,.164,.034);for(let q=-1;q<=1;q++)d.box(A,0,.995+q*.041,1.978,.559,.009,.009)}if(u||(x.box(M,0,1.564,1.886,1.821,.045,.202,-.1),h.box(m?g:w,0,1.568,1.98,1.808,.042,.027),p.box(16718856,0,1.539,1.981,.515,.016,.013)),f){let q=l(3355444,!1,1,0);q.rotation.y=-I/2,q.position.set(0,1.004,2.028),c.add(q);for(let Y of[1.79,1.931])for(let pt of[.061,.944])x.bar(M,.019,[-.649,Y,pt],[.649,Y,pt]);x.box(M,0,1.853,.027,1.236,.098,.059);for(let Y=-10;Y<=10;Y++)p.box(16772286,Y*.054,1.858,-.004,.041,.053,.014)}for(let[q,Y]of[[x,n],[h,r],[d,e],[v,a],[p,o],[b,r]]){let pt=q.finish(Y);pt.castShadow=Y!==o,pt.receiveShadow=Y!==o,m&&(pt.scale.y=.927),c.add(pt)}return c}var{sin:so,cos:wu,PI:em,min:yw,max:_r}=Math,Tu=G,$_=new Tu(0,1,0);function K_(i,t,e,n,r=!1){i.position.copy(t),n.subVectors(e,t),r||(i.scale.y=n.length()),i.quaternion.setFromUnitVectors($_,n.normalize())}var nm=[{ride:0,drop:.192,front:.155,rear:.183,damping:10.4,rate:193,shock:23},{ride:.027,drop:.263,front:.181,rear:.219,damping:16.8,rate:214,shock:30},{ride:.052,drop:.342,front:.204,rear:.257,damping:21.5,rate:244,shock:36}];function im(i,t,e){let n=new Tu,r=new Tu,s=new Tu,o=0,a=0,l=0,c=0,u=0,f=0,m,h=0,d=0,v=0;return(x,p)=>{if(!p&&m!==void 0)return;let b=nm[x.suspension]||nm[0],w=m===void 0||x.s<m-4||x.s>m+22;w&&(o=a=l=c=u=f=v=0,h=x.v,d=x.vy);let g=Ot(p,0,.075),y=so(x.yaw),M=wu(x.yaw),A=so(x.pitch),T=wu(x.pitch),_=so(x.roll),S=wu(x.roll),E=Ot((x.v-h)/Math.max(.001,g),-29,23),R=Ot((x.vy-d)/_r(.001,g),-10,24);h=x.v,d=x.vy,m=x.s;let C=S*M-_*A*y,I=-_*A*M-S*y,B=_*T,U=-_*M-S*A*y,k=-S*A*M+_*y,z=S*T,Z=0,N=0,J=0;for(let Mt of t){let D=Mt.d*.931,ct=Mt.z;Mt.baseX=x.x-ct*T*y,Mt.baseS=x.s-ct*T*M;let mt=Mt.baseX+D*C+e*U,Pt=Mt.baseS+D*I+e*k,it=(Dt(mt+.22,Pt)-Dt(mt-.22,Pt))/.44,St=(Dt(mt,Pt+.22)-Dt(mt,Pt-.22))/.44;Mt.radiusY=e/Math.sqrt(1+it*it+St*St),Mt.baseX+=it*Mt.radiusY,Mt.baseS+=St*Mt.radiusY;let Et=Dt(mt+it*Mt.radiusY,Pt+St*Mt.radiusY);Mt.axisY=_r(.55,z-it*U-St*k),Mt.axisX=B-it*C-St*I,Mt.ground=(Et-x.y+Mt.radiusY+ct*A-D*B-e*z)/Mt.axisY,Mt.bump=ct<0?b.front:b.rear,Mt.contact??={x:0,s:0,y:0,gap:0,load:0};let Tt=Ot(x.v/14,0,1)*(.019*so(Pt*.438+mt*.63)+.012*so(Pt*.882-mt*1.27)),ie=Mt.ground+Tt;ct<0?Z+=ie*.5:N+=ie*.5,J+=ie*Mt.d*.25}let q=Ot(1-x.air*9,0,1),pt=Ot((Z-N)*.32,-.155,.155)*q+E*.00164*q,j=Ot(J*.8+x.steer*Ot(x.v*.003,0,.103),-.16,.16)*q,X=Ot((Z+N)*.47-R*.00275,-.071,.105)*q;!w&&x.land>v+.06&&(a-=x.land*(5.25+7*b.ride),c+=Ot(Z-N,-.3,.3)*x.land*3),v=x.land;let V=Math.max(1,Math.ceil(g*180)),ot=g/V;for(let Mt=0;Mt<V;Mt++)a+=((X-o)*b.rate-a*b.damping)*ot,o+=a*ot,c+=((pt-l)*205-c*(14+b.damping*.42))*ot,l+=c*ot,f+=((j-u)*146-f*(10+b.damping*.39))*ot,u+=f*ot;let ft=-.3,ht=-.3;for(let Mt of t){Mt.bias=Mt.d*.93*so(u)*wu(l)-Mt.z*so(l);let D=Mt.ground-Mt.bias-Mt.bump;Mt.z<0?ft=_r(ft,D):ht=_r(ht,D)}let Lt=_r(ft,ht);if(o<Lt&&(o=Math.min(.33,Lt),a<0)){let Mt=Ot((ht-ft)/.14,-1,1);c+=a*Mt*.56/Math.abs(t[0].z),a*=.62*Math.abs(Mt)-.13}i.position.y=o+b.ride,i.rotation.set(l,0,u),i.updateMatrix();for(let Mt of t){let{w:D,d:ct,z:mt,lower:Pt,upper:it,spring:St,sleeve:Et,blade:Tt}=Mt,ie=o+Mt.bias,le=Ot(Mt.ground-ie,-b.drop,Mt.bump)-b.ride,O=Math.sqrt(_r(.18,.682**2+.068**2-(le-.068)**2)),P=ct*(O-.682)*Mt.axisX/Mt.axisY,nt=Ot(Mt.ground-ie-P,-b.drop,Mt.bump);w&&(Mt.stroke=nt,Mt.rate=0,Mt.spin=0);let W=Mt.stroke;for(let Ht=0;Ht<V;Ht++)if(Mt.rate+=((-b.drop-Mt.stroke)*404-Mt.rate*b.shock)*ot,Mt.stroke+=ot*Mt.rate,Mt.stroke<=nt){Mt.stroke=nt,Mt.rate=Ot((nt-W)/_r(.001,g),-3,0);break}let rt=Mt.stroke-b.ride,K=ct*(.931+Math.sqrt(_r(.18,.682**2+.068**2-(rt-.068)**2))-.682),At=e+ie+Mt.stroke,bt=Mt.contact;bt.x=Mt.baseX+K*C+At*U,bt.s=Mt.baseS+K*I+At*k,bt.y=Dt(bt.x,bt.s),bt.gap=_r(0,x.y+K*B+At*z-mt*A-Mt.radiusY-bt.y);let Rt=(Mt.stroke-W)/_r(.001,g),$=1+Mt.stroke*2.6+Rt*.124;bt.load=Ot($,.03,2.15)*Ot(1-bt.gap/.018,0,1),Mt.spin=(Mt.spin-ct*x.v*g/e)%(2*em),D.position.set(K,At,mt),D.rotation.set(Mt.spin,(ct<0?em:0)+(mt<0?-x.steer*.37:0),ct*rt*.196,"ZYX");let et=(Ht,Nt,jt,Q,kt,Gt,Kt,zt=!1)=>{n.set(ct*Nt,jt,Q).applyMatrix4(i.matrix),r.set(K-ct*kt,At+Gt,mt+Kt),K_(Ht,n,r,s,zt)};et(Pt,.159,.462,mt,.09,-.054,0),et(it,.291,.646,mt,.128,.083,0),Tt&&et(Tt,.555,.497,.417,.119,-.066,.048);let xt=mt<0?-1:1,Xt=mt<0?1.043:1.167;et(St,.596,Xt,mt+xt*.136,.194,-.036,xt*.114),et(Et,.596,Xt,mt+xt*.136,.194,-.036,xt*.114,!0)}}}function wa(i,t=!1){let e=i[0].index!==null,n=new Set(Object.keys(i[0].attributes)),r=new Set(Object.keys(i[0].morphAttributes)),s={},o={},a=i[0].morphTargetsRelative,l=new ye,c=0;for(let u=0;u<i.length;++u){let f=i[u],m=0;if(e!==(f.index!==null))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". All geometries must have compatible attributes; make sure index attribute exists among all geometries, or in none of them."),null;for(let h in f.attributes){if(!n.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+'. All geometries must have compatible attributes; make sure "'+h+'" attribute exists among all geometries, or in none of them.'),null;s[h]===void 0&&(s[h]=[]),s[h].push(f.attributes[h]),m++}if(m!==n.size)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". Make sure all geometries have the same number of attributes."),null;if(a!==f.morphTargetsRelative)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". .morphTargetsRelative must be consistent throughout all geometries."),null;for(let h in f.morphAttributes){if(!r.has(h))return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+".  .morphAttributes must be consistent throughout all geometries."),null;o[h]===void 0&&(o[h]=[]),o[h].push(f.morphAttributes[h])}if(t){let h;if(e)h=f.index.count;else if(f.attributes.position!==void 0)h=f.attributes.position.count;else return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed with geometry at index "+u+". The geometry must have either an index or a position attribute"),null;l.addGroup(c,h,u),c+=h}}if(e){let u=0,f=[];for(let m=0;m<i.length;++m){let h=i[m].index;for(let d=0;d<h.count;++d)f.push(h.getX(d)+u);u+=i[m].attributes.position.count}l.setIndex(f)}for(let u in s){let f=rm(s[u]);if(!f)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" attribute."),null;l.setAttribute(u,f)}for(let u in o){let f=o[u][0].length;if(f===0)break;l.morphAttributes=l.morphAttributes||{},l.morphAttributes[u]=[];for(let m=0;m<f;++m){let h=[];for(let v=0;v<o[u].length;++v)h.push(o[u][v][m]);let d=rm(h);if(!d)return console.error("THREE.BufferGeometryUtils: .mergeGeometries() failed while trying to merge the "+u+" morphAttribute."),null;l.morphAttributes[u].push(d)}}return l}function rm(i){let t,e,n,r=-1,s=0;for(let c=0;c<i.length;++c){let u=i[c];if(t===void 0&&(t=u.array.constructor),t!==u.array.constructor)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.array must be of consistent array types across matching attributes."),null;if(e===void 0&&(e=u.itemSize),e!==u.itemSize)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.itemSize must be consistent across matching attributes."),null;if(n===void 0&&(n=u.normalized),n!==u.normalized)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.normalized must be consistent across matching attributes."),null;if(r===-1&&(r=u.gpuType),r!==u.gpuType)return console.error("THREE.BufferGeometryUtils: .mergeAttributes() failed. BufferAttribute.gpuType must be consistent across matching attributes."),null;s+=u.count*e}let o=new t(s),a=new _e(o,e,n),l=0;for(let c=0;c<i.length;++c){let u=i[c];if(u.isInterleavedBufferAttribute){let f=l/e;for(let m=0,h=u.count;m<h;m++)for(let d=0;d<e;d++){let v=u.getComponent(m,d);a.setComponent(m+f,d,v)}}else o.set(u.array,l);l+=u.count*e}return r!==void 0&&(a.gpuType=r),a}var Te=2106155,on=1053979,Vl=10266030,ms=16774607,gs=G,Gl=new Se({vertexColors:!0,roughness:.58,metalness:.13}),Au=new ke({vertexColors:!0});function nn(){let i=[];function t(s,o,a,l,c,u=0,f=0,m=0){s.index&&(s=s.toNonIndexed()),s.deleteAttribute("uv"),typeof u=="object"?s.applyQuaternion(u):s.rotateX(u).rotateY(f).rotateZ(m),s.translate(a,l,c);let h=new se(o),d=new Float32Array(s.attributes.position.count*3);for(let v=0;v<d.length;v+=3)h.toArray(d,v);s.setAttribute("color",new _e(d,3)),i.push(s)}function e(s,o,a,l,c,u,f,...m){t(new _n(c,u,f),s,o,a,l,...m)}function n(s,o,a,l,c=7,u=o){let f=new gs(...l).sub(new gs(...a));t(new dr(u,o,f.length(),c),s,...a.map((m,h)=>(m+l[h])/2),new hn().setFromUnitVectors(new gs(0,1,0),f.normalize()))}function r(s=Gl){let o=new ce(wa(i),s);return o.castShadow=s===Gl,o.receiveShadow=!0,i=[],o}return{put:t,box:e,bar:n,finish:r}}var Id=new Map,Pd=new Map,am=["07","21","46","13","88"],br=new Se({vertexColors:!0,metalness:.72,roughness:.243}),lm=new Se({vertexColors:!0,side:Re,roughness:.208,metalness:.28}),Nd=new Se({vertexColors:!0,roughness:.94});var Dn=2369322,he=4933961,Aa=1184535,an=12105391,{PI:Le,sin:ln,cos:zn}=Math,Ta={value:null};function j_(i){if(Ta.value&&(!i||Ta.value.image.width===4096))return;let t=721,e=()=>(t=t*16807%2147483647)/2147483647,n=Eu(i?4096:2048,i?1024:512,(r,s,o)=>{r.fillStyle="#000",r.fillRect(0,0,s,o),r.globalCompositeOperation="lighter";for(let a=0;a<1850;a++){let l=e()*s,c=e()*o,u=(e()*39+2)*o/512,f=r.createRadialGradient(l,c,0,l,c,u);f.addColorStop(0,"#9628008a"),f.addColorStop(1,"#3c200000"),r.fillStyle=f,r.fillRect(l-u,c-u,u*2,u*2)}for(let a=0;a<42e3;a++){let l=e()*s,c=e()*o,u=(.62+e()**8*3.1)*o/512;r.fillStyle=a%4===0?"#ec7e00b3":"#dbb00058",r.fillRect(l,c,u,u*.63)}for(let a=0;a<(i?1300:550);a++){let l=e()*s,c=e()*o;r.strokeStyle=a%3===0?"#0012da":"#001080",r.lineWidth=e()*1.37+.41,r.beginPath(),r.moveTo(l,c),r.lineTo(l+e()**3*84+4,c+e()*13-6),r.stroke()}});n.wrapS=n.wrapT=fr,n.colorSpace=er,Ta.value?.dispose(),Ta.value=n}function Ea(i,t){i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)}br.onBeforeCompile=i=>Ea(i,".95");function Wl(i,t){let e=i.clone();return e.customProgramCacheKey=()=>"raid-v4-"+t,e.onBeforeCompile=n=>{n.uniforms.raidWearMap=Ta,n.vertexShader=`varying vec3 vRaidPos;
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
  `),(i===lm||i===br||i===Gl)&&Ea(n,(i===Gl?".39":i===br?".95":"1.13")+"*(1.-min(.95,patina*2.7))")},e}var Bd=Wl(Gl,.76),cm=Wl(br,.58),fm=Wl(lm,.69),Q_=Wl(br,.93),Hl=Wl(new Se({vertexColors:!0,side:Re,metalness:.83,roughness:.187}),.24),tb=Hl.onBeforeCompile;Hl.onBeforeCompile=i=>{tb(i),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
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
 `)};var Fd=new Se({vertexColors:!0,metalness:.21,roughness:.24});Fd.onBeforeCompile=i=>{Ea(i,".91"),i.fragmentShader=i.fragmentShader.replace("#include <opaque_fragment>",`
  float chroma=max(max(vColor.r,vColor.b),vColor.g)-min(min(vColor.r,vColor.b),vColor.g);
  outgoingLight+=vColor.rgb*smoothstep(.2,.95,chroma)*.15;
  #include <opaque_fragment>
 `)};function oo(i,t,e){let n=t.finish(e);return n.castShadow=e!==Au,i.add(n),n}function De(i,t,...e){let n=[];for(let s=2;s<e.length;s++)n.push(...e[0],...e[s-1],...e[s]);let r=new ye;r.setAttribute("position",new ue(n,3)),r.computeVertexNormals(),i.put(r,t,0,0,0)}function Eu(i,t,e){let n=document.createElement("canvas");n.width=i,n.height=t,e(n.getContext("2d"),i,t);let r=new Nn(n);return r.colorSpace=qe,r.anisotropy=4,r}function sm(i,t,e,n,r,s,o,a=0,l=0){let c=new ce(new Qe(s,o),new Se({map:t,roughness:.332,metalness:.12}));if(c.material.onBeforeCompile=u=>Ea(u,".51"),a){let u=c.geometry.attributes.position;for(let f=0;f<u.count;f++)u.setY(f,u.getY(f)-u.getX(f)*Math.sign(a)*.087)}c.position.set(e,n,r),c.rotation.set(l,a,0,"YXZ"),c.receiveShadow=!0,i.add(c)}function eb(i,t){let e="#"+t.toString(16).padStart(6,"0");return Eu(1024,512,(n,r,s)=>{let o=221+i*211,a=()=>(o=o*16807%2147483647)/2147483647,l=(u,f,m,h,d,v,x=v)=>{n.fillStyle=u,n.beginPath(),n.moveTo(f,m),n.lineTo(f+h,m-d),n.lineTo(f+h+x,m-d),n.lineTo(f+v,m),n.fill()};n.fillStyle=e,n.fillRect(0,0,r,s),l("#19191c",-680,568,1320,604,710,774),l("#f4eadb",-225,484,569,285,160,0),l("#131518",-268,297,929,334,58,393),l("#f2e5c9",103,158,640,184,16,185),l("#14151a",96,538,829,323,95,203),l("#f4eadb",501,499,626,195,91,11),l("#1c1a19",658,525,632,491,43,94),l("#1b1915",791,488,537,471,41,54),n.save(),n.translate(497,253),n.transform(1,-.09,-.19,1,0,0),n.fillStyle="#161819",n.fillRect(-247,-184,497,359),n.fillStyle="#fff0cb",n.fillRect(-234,-173,468,335),n.fillStyle="#141719",n.textAlign="center",n.font="1000 372px Head, sans-serif",n.fillText(am[i],0,128,432),n.restore(),n.fillStyle="#121415",n.fillRect(22,432,334,59),n.font="bold 37px sans-serif",n.fillStyle="#fff1dc",n.fillText(Ps[i].name.toUpperCase()+"   /   SSV",36,475,304),n.fillStyle="#171717",n.fillRect(718,408,276,63),n.fillStyle="#fff3df",n.font="italic 900 50px Head, sans-serif",n.fillText("DUST RIOT",735,456,239);for(let u of[15,r-15])for(let f of[28,s-32])n.fillStyle="#201e1c",n.beginPath(),n.arc(u,f,11,0,2*Le),n.fill(),n.fillStyle="#b8b5af",n.beginPath(),n.arc(u-1,f-1,8,0,2*Le),n.fill();let c=n.createLinearGradient(0,245,0,s);c.addColorStop(0,"rgba(53,35,26,0)"),c.addColorStop(1,"rgba(88,53,33,.6)"),n.fillStyle=c,n.fillRect(0,0,r,s);for(let u=0;u<370;u++){n.strokeStyle=u%3?"#e2b98f55":"#211a17aa",n.lineWidth=a()**4*3+.6;let f=a()*r,m=a()*s;n.beginPath(),n.moveTo(f,m),n.lineTo(f+a()**4*133,m-13*a()),n.stroke()}n.fillStyle="rgba(255,219,171,.48)";for(let u=0;u<9200;u++){let f=a()**5*4+.5;n.fillRect(a()*r,s-s*a()**1.8,f,f*.6)}})}var Dd,um=Nd.clone();um.onBeforeCompile=i=>{Dd||(Dd=Eu(1024,1024,(t,e)=>{t.fillStyle="#000",t.fillRect(0,0,e,e),t.translate(512,512),t.fillStyle="#e5dbbf",t.textAlign="center",t.font="900 56px sans-serif";for(let n of["DUNE  GRIP","35 \xD7 10.5 R15"]){t.save(),t.rotate(-.064*(n.length-1));for(let r of n)t.fillText(r,0,-335),t.rotate(.128);t.restore(),t.rotate(Le)}for(let n=0;n<72;n++)t.fillStyle=n%6===0?"#75604e":"#362f29",t.fillRect(-4,-458,8,36),t.rotate(Le/36)})),i.uniforms.tireArtwork={value:Dd},i.uniforms.raidWearMap=Ta,i.vertexShader=`varying vec3 vTire;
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
 `)};function nb(i,t,e,n){let r=t?.252:.21,s=t?.227:.17,o=n?48:24,a=14868441,l=3421754,c=1118743,u=(v,x)=>i.put(new bi(x.map(([p,b])=>new Yt(b,p)),o),v,0,0,0,0,0,-Le/2),f=(v,x,p,b,w=0,g=0,y=8)=>{let M=g*zn(w),A=g*ln(w);i.bar(v,x,[p,M,A],[b,M,A],y)};f(c,r-.006,-.128,.049,0,0,o),f(7827819,s*.88,.049,.061,0,0,o),f(2697003,s*.64,.061,.068,0,0,o),u(l,[[.145,s],[.115,s-.006],[.046,s-.004]]),u(a,[[.126,r-.007],[.144,r],[.152,r-.005],[.152,s+.008],[.147,s]]);let m=t?5:e?12:8,h=t?12302512:e?11118498:1579292,d=t?[[.052,.098,.031],[.093,.113,.018],[.181,.145,.014],[.228,.145,.033]]:e?[[.079,.121,.018],[.13,.115,.014],[.17,.127,.034]]:[[.066,.103,.024],[.119,.119,.015],[.172,.132,.037]];for(let v=0;v<m;v++){let x=v*Le*2/m,p=zn(x),b=ln(x),w=(g,y,M)=>[y,g*p-M*b,g*b+M*p];for(let g=1;g<d.length;g++){let[y,M,A]=d[g-1],[T,_,S]=d[g];if(De(i,h,w(y,M,-A),w(T,_,-S),w(T,_,S),w(y,M,A)),!!n)for(let E of[-1,1]){let R=[w(y,M,A*E),w(T,_,S*E),w(T,_-.008,(S+.006)*E),w(y,M-.008,(A+.006)*E)],C=[R[3],R[2],w(T,_-.039,S*E),w(y,M-.039,A*E)];De(i,t?a:e?13420997:l,...E>0?R:R.reverse()),De(i,l,...E>0?C:C.reverse())}}n&&t&&De(i,l,w(.094,.114,-.005),w(.18,.146,-.004),w(.219,.147,0),w(.18,.146,.004),w(.094,.114,.005))}if(f(h,t?.067:.085,.064,e?.127:.11,0,0,n?24:12),f(l,.039,.108,.141,0,0,n?20:10),f(e?a:c,.031,.14,.148,0,0,n?20:10),n){let v=t?5:6;for(let x=0;x<v;x++){let p=(x+.5)*2*Le/v;f(c,.012,.108,.128,p,.053,8),f(a,.008,.128,.139,p,.053,6)}for(let x=0;x<24;x++){let p=x*Le/12;f(c,.005,.061,.062,p,s*.785,6)}}if(!t)for(let v=0;v<(n?24:12);v++){let x=v*2*Le/(n?24:12);f(l,.008,.151,.156,x,.19,6),n&&f(a,.0055,.156,.161,x,.19,6)}}function Od(i,t=!0,e=0,n=0){let r=e===2,s=e===1&&n===2,o=e?"race-"+e+"-"+s+"-"+t:i+(t?16777216:0);if(Id.has(o))return Id.get(o).clone();let a=new Ce,l=nn(),c=nn(),u=nn(),f=r?.244:.196,m=[[f,-.128],[.29,-.152],[.36,-.155],[.389,-.142],[.408,-.112],[.416,-.055],[.417,.055],[.408,.112],[.389,.142],[.36,.155],[.29,.152],[f,.128],[f,-.128]];l.put(new bi(m.map(y=>new Yt(...y)),t?48:24),2697001,0,0,0,0,0,-Le/2);let h=(y,M,A)=>{let T=[],_=y.length;for(let C of[0,1])for(let[I,B]of y){let U=C?.87:1.04;I=M+(I-M)*U,B=A+(B-A)*U;let k=.448-.86*Math.max(0,Math.abs(I)-.027)**2-5*Math.max(0,I-.109)**2-.041*(1-C);T.push(I,k*zn(B/.44),k*ln(B/.44))}let S=new ye,E=[];for(let C=0;C<_;C++){let I=(C+1)%_;E.push(C,I,_+I,C,_+I,_+C),C>1&&E.push(_,_+C-1,_+C)}S.setAttribute("position",new ue(T,3)),S.setIndex(E);let R=S.toNonIndexed();return R.computeVertexNormals(),R},d=h(r?[[-.01,-.021],[.003,.021],[.069,.036],[.087,.018],[.077,-.02],[.027,-.032]]:[[-.016,-.017],[.027,.037],[.069,.026],[.078,-.005],[.045,-.031],[.032,-.018]],.034,0),v=h(e===1?[[.07,-.026],[.08,.021],[.122,.042],[.155,.032],[.155,-.031],[.11,-.042]]:[[.076,-.019],[.092,.024],[.123,.036],[.155,.024],[.153,-.015],[.106,-.031]],.12,0),x=h([[.115,-.024],[.134,.018],[.156,.022],[.161,-.021]],.14,0),p=r?t?32:23:e===1?t?28:20:t?30:21;for(let y=0;y<p;y++){let M=y*2*Le/p;for(let A of[-1,1]){let T=M+(A===1?0:Le/p),_=(S,E,R)=>{let C=new hn().setFromEuler(new Fn(R,A<0?Le:0,0));u.put(S.clone(),E,0,0,0,C)};_(d,y%4===1?5260859:4340791,T),_(v,4209462,T+.058*A),t&&!(y%2)&&_(x,3617325,T-.035*A),(t||!(y%3))&&u.box(3552047,.153*A,.362*zn(T),.362*ln(T),.018,e===1?.092:.068,e===1?.046:.032,T)}}if(e)nb(c,r,s,t);else{c.bar(1908002,.205,[-.134,0,0],[.09,0,0],24),c.bar(7564126,.154,[.09,0,0],[.097,0,0],32),t&&(c.put(new Ze(.161,.009,6,36),1578777,.122,0,0,0,Le/2),c.put(new Ze(.183,.013,6,36),3486258,.138,0,0,0,Le/2),c.put(new Ze(.202,.006,6,44),an,.152,0,0,0,Le/2),c.bar(1775896,.032,[.16,0,0],[.171,0,0],16),c.bar(10259569,.023,[.17,0,0],[.174,0,0],8)),c.bar(Aa,.094,[.096,0,0],[.125,0,0],16),c.bar(an,.048,[.125,0,0],[.162,0,0],12);for(let y=0;y<10;y++){let M=y*Le/5;if(c.box(4472376,.124,.13*zn(M),.13*ln(M),.043,.134,.033,M),!!t){c.box(10062969,.147,.12*zn(M),.12*ln(M),.007,.111,.009,M),c.bar(Aa,.01,[.097,.121*zn(M+.29),.121*ln(M+.29)],[.102,.121*zn(M+.29),.121*ln(M+.29)],7);for(let A of[0,.5]){let T=M+A*Le/5;c.bar(14931911,.007,[.151,.196*zn(T),.196*ln(T)],[.164,.196*zn(T),.196*ln(T)],5)}}}if(c.put(new Ze(.191,.02,t?6:4,t?36:20),i,.14,0,0,0,Le/2),t){l.put(new Ze(.26,.006,4,36),6641740,.149,0,0,0,Le/2),l.put(new Ze(.32,.005,4,36),5984840,.155,0,0,0,Le/2);for(let y=0;y<6;y++){let M=y*Le/3;c.bar(14538185,.011,[.126,.071*zn(M),.071*ln(M)],[.151,.071*zn(M),.071*ln(M)],6)}}}let b=oo(a,l,um),w=u.finish(Nd),g=b.geometry;return b.geometry=wa([g,w.geometry]),g.dispose(),w.geometry.dispose(),oo(a,c,br),Id.set(o,a),a.clone()}function om(i,t,e,n,r,s,o,a,l){let c=a?.882:1.002,u=l?[[.574,.74,1.204,.707,1.164,.91],[.786,.895,1.299,.601,1.16,1.022],[1.018,1.018,1.338,.56,1.199,1.153],[1.286,1.058,1.354,.499,1.226,1.192],[1.552,1.04,1.325,.477,1.18,1.16],[1.727,.987,a?1.288:1.277,.479,1.173,1.075]]:[[-.753,.755,1.075,.64,1.05,.844],[-.933,.918,1.172,.609,1.152,1.032],[-1.116,1.043,1.211,.609,a?1.092:1.126,1.078],[-1.362,1.071,1.193,.622,a?1.001:1.088,1.104],[-1.585,1.004,1.125,.65,c+.086,1.003],[-1.752,.801,c+.081,.64,c+.019,c-.091]],f;for(let[d,v,x,p,b,w]of u){let g=(S,E)=>[S*r,E,d],y=l?(d-.574)/1.153:-d-.753,M=(S,E)=>g(p+(v-p)*S,b+(x-b)*S+E),A=.27+.32*y,T=.11-.083*y,_=[g(p,b),M(A-T,.023),M(A,.028),M(A+.036,.033),M(.721,.033),g(v-.044,x+.008),g(v-.016,x-.006),g(v+.002,x-.033),g(v+.006,w+.036),g(v+.003,w),g(v-.036,w-.012),g(p-.015,w-.014)];if(f){let S=[s,Te,o===2?he:16378313,s,s,s,s,Dn,on,Te,on,Te];for(let E=0;E<_.length;E++){let R=(E+1)%_.length;De(i,S[E],f[E],_[E],_[R],f[R])}t.bar(he,.011,f[9],_[9],6),t.bar(o===2?an:16444624,.005,f[7],_[7],5),(l||y<.87)&&t.bar(he,.007,f[4],_[4],6)}else De(i,Dn,..._);if(t.bar(an,.01,g(v-.006,w+.032),g(v+.012,w+.032),6),y>.16&&y<.94){let[S,E,R]=_[4];t.bar(Aa,.016,[S,E-.004,R],[S,E+.003,R],9),t.bar(an,.009,[S,E+.002,R],[S,E+.009,R],6)}f=_}if(De(i,s,...f),!l){De(i,on,[r*.68,c+.051,-1.756],[r*.805,c+.051,-1.756],[r*.73,.749,-1.763],[r*.48,.634,-1.779]);return}let m=1.754;De(i,Te,[r*.462,1.209,m],[r*.77,1.253,m],[r*.961,1.231,m],[r*.922,1.092,m],[r*.682,1.029,m],[r*.46,1.107,m]),e.box(on,.714*r,1.144,1.688,.467,.119,.13,0,0,r*.104);let h=(d,v,x,p,b=.014,w=16720138)=>n.bar(w,b,[d*r,v,m+.01],[x*r,p,m+.01],7);if(h(.542,1.169,.898,1.202,.019),h(.898,1.202,.881,1.129,.018),a)h(.881,1.128,.716,1.077);else for(let d=0;d<4;d++)h(.65+.054*d,1.106+.005*d,.69+.054*d,1.11+.005*d,.011);for(let d=0;d<9;d++)n.box(16756096,r*(.566+.038*d),1.171+.00355*d,m+.03,.028,.009,.006,0,0,r*.096);h(.929,1.203,.912,1.149,.009,16747560),t.bar(he,.026,[r*.43,.837,1.742],[r*.581,1.109,1.723]),t.bar(he,.022,[r*.728,1.026,1.701],[r*.563,1.107,1.725])}function hm(i){if(Pd.has(i))return Pd.get(i).clone();let t=new Ce,e=nn(),n=nn(),r=nn(),s=nn(),o=i===2?15857147:Ps[i]?.color??16278802,a=i===1||i===3,l=a?1.697:i===2?1.894:1.783,c=a?.69:.655,u=a?-.38:-.44,f=a?.64:.55,m=a?.774:.752,h=eb(i,o);e.box(on,0,.56,-.127,1.13,.25,2.64),e.box(he,0,.424,-.12,.94,.04,2.74),e.box(Dn,0,.823,.14,1.39,.446,1.53),e.box(Te,0,.965,-.713,1.32,.22,.39),e.box(Aa,0,.837,.985,.891,.498,.83),e.bar(he,.167,[0,.569,1.178],[0,.569,1.702],12,.145),n.bar(he,.117,[-.415,.554,1.335],[.415,.554,1.335],12),n.bar(he,.033,[-.402,.611,1.842],[.402,.611,1.842],10),n.box(he,0,.579,1.447,.53,.367,.43),e.box(Aa,0,.625,1.682,.471,.287,.063),n.box(9538432,0,.554,-1.58,.772,.058,.495,.48);for(let g of[-1,1]){let y=g*m,M=g*c;om(r,n,e,s,g,o,i,a,!1),i!==2&&om(r,n,e,s,g,o,i,a,!0),De(r,9998985,[0,.391,-1.327],[g*.46,.409,-1.344],[g*.367,.619,-1.879],[0,.618,-1.901]),n.bar(an,.014,[g*.371,.618,-1.882],[0,.618,-1.908],8);for(let C=0;C<3;C++){let I=g*(.056+.112*C);n.bar(he,.014,[I,.597,-1.85],[I,.59,-1.871],6),n.bar(Vl,.01,[I,.59,-1.87],[I,.582,-1.879],6),e.bar(on,.02,[I,.568,-1.785],[I,.506,-1.642],7)}for(let C=0;C<7;C++)n.box(7829881,g*(.021+C*.045),.798,-1.794,.008,.226,.008);De(r,he,[0,.384,1.351],[g*.384,.414,1.26],[g*.273,.521,1.796],[0,.508,1.808]),De(r,Dn,[0,.508,1.808],[g*.273,.521,1.796],[g*.406,.641,1.776],[0,.692,1.796]),De(r,8682608,[0,.478,1.811],[g*.243,.497,1.81],[g*.34,.588,1.828],[0,.591,1.836]);for(let C=0;C<3;C++){let I=g*(.047+C*.081);n.bar(on,.024,[I,.541,1.811],[I,.548,1.832],8),n.bar(14538690,.012,[I,.541,1.832],[I,.545,1.838],6)}n.bar(he,.033,[g*.396,.61,1.843],[g*.58,.785,1.716],10),n.bar(he,.033,[g*.578,.782,1.72],[g*.578,.877,1.407],10),e.box(Aa,g*.217,.601,1.85,.089,.097,.072),n.bar(an,.019,[g*.157,.604,1.895],[g*.281,.604,1.895],8),e.put(new Ze(.054,.013,6,16),i===2?15832074:14233612,g*.219,.551,1.892,.111);for(let C=0;C<3;C++)e.box(on,.111*g,.677+.021*C,1.809,.195,.012,.023);n.bar(he,.034,[.799*g,.502,-.714],[.799*g,.502,.718],8);for(let C of[-.737,.737])n.bar(he,.031,[.802*g,.503,C],[.613*g,.527,C*1.103],8);e.bar(Te,.045,[y*.77,.52,-.882],[y,.53,.869]),e.bar(3618362,.036,[y,.537,-.96],[y,.538,.83]),e.bar(Te,.035,[y,1.09,-.957],[M,l,u]),e.bar(Te,.033,[M,l,u],[M,l,f]),e.bar(Te,.035,[M,l,f],[y,.78,.76]),e.bar(Te,.032,[M,l,f],[y*.84,1.11,1.415]),e.bar(Te,.026,[M,l,f],[-M,1.017,.582]),e.bar(Te,.021,[y,1.017,-.76],[y,1.15,.602]),e.bar(Te,.024,[y*.82,1.196,.66],[y*.68,1.13,1.542]),De(r,o,[y,.583,-.711],[y,.58,.572],[y,1.204,.735],[y,1.051,-.843]),De(r,2763564,[y,.58,-.72],[y,.58,.592],[y*.71,.43,.73],[y*.71,.43,-.53]),De(r,Te,[y,1.06,-.83],[y,1.211,.742],[y*.82,1.113,.642],[y*.82,1.025,-.794]),De(r,Dn,[y,.59,.56],[y,1.206,.742],[y*.79,1.049,1.47]),sm(t,h,y+g*.004,.876,-.029,1.129,.469,g*Le/2);for(let C=0;C<4;C++)n.bar(Vl,.012,[y,.623,C*.335-.58],[y+g*.018,.623,C*.335-.58],6);let A=(C,I)=>{let B=c+(m-c)*I,U=u+(f-u)*C;return[B*g,l-.006-(l-1.071-C*.123)*I,U+(C*.732+(1-C)*-.915-U)*I]};for(let C=1;C<8;C++)e.bar(2500136,.01,A(C/8,0),A(C/8,1),5);for(let C=1;C<5;C++)e.bar(2434087,.011,A(0,C/5),A(1,C/5),5);e.bar(Te,.025,[y,1.204,.713],[y*.896,l-.018,f]),e.bar(Te,.032,[y,1.07,-.92],[y,1.084,-.756]),e.bar(Te,.023,[y*.862,.869,1.152],[y,1.193,.591]),De(r,Dn,[y,.673,.561],[g*.795,1.22,.691],[g*.886,1.18,.928],[g*.807,.94,.861]);for(let C=0;C<4;C++)n.bar(he,.015,[g*(.776+C*.006),.919+C*.065,.638],[g*(.812+C*.021),.983+C*.065,.841],5);let T=a?.882:1.002;De(r,o,[0,1.113,-.894],[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[0,T,-1.79]),De(r,o,[y*.85,1.152,-.898],[y*.91,T+.036,-1.72],[.594*g,T+.055,-1.709],[.595*g,1.17,-.911]),De(r,Te,[0,1.124,-.903],[g*.235,1.143,-.9],[g*.163,T+.033,-1.71],[0,T+.022,-1.8]),De(r,Te,[y*.91,T+.036,-1.72],[0,T,-1.79],[0,T-.158,-1.783],[y*.91,T-.121,-1.741]),e.bar(Te,.023,[0,1.103,-.909],[y,1.132,-.9]),De(r,Dn,[y*.845,1.152,-.898],[g,1.135,-1.084],[y,.599,-.691],[y,1.05,-.84]),De(r,Dn,[y*.92,T+.036,-1.72],[g*.36,T,-1.795],[g*.31,.658,-1.789],[g*.685,.867,-1.747]);let _=(C,I)=>[C*g,T+I,-1.855+.095*C];De(r,on,_(.368,-.046),_(.81,.069),_(.761,-.038),_(.484,-.154)),n.bar(he,.015,_(.368,-.046),_(.81,.069),7),e.box(on,.591*g,T-.043,-1.729,.39,.124,.113,0,.109*g,.27*g),n.bar(he,.018,[.396*g,T-.139,-1.825],[.793*g,T-.037,-1.786],9);for(let C=0;C<3;C++){let I=.555+C*.084;e.bar(6314326,.03,[g*I,T-.073+C*.022,-1.764],[g*I,T-.073+C*.022,-1.803+.009*C],10),s.bar(16774874,.019,[g*I,T-.072+C*.022,-1.803+.009*C],[g*I,T-.072+C*.022,-1.812+.009*C],9)}let S=Math.atan((1.113-T)/.896),E=(C,I,B)=>[g*C,1.112-(1.113-T)*I+B,-.896-.894*I];e.bar(he,.014,E(.572,.03,.042),E(.591,.936,.037),7);for(let C of[.13,.802])n.bar(an,.028,E(.498,C,.027),E(.498,C,.037),12),e.bar(on,.017,E(.498,C,.036),E(.498,C,.042),10);e.box(Te,...E(.372,.456,.025),.184,.029,.319,-S);for(let C=0;C<5;C++)n.box(he,...E(.372,.323+.066*C,.048),.16,.012,.041,-S-.358);if(s.bar(ms,.011,_(.41,-.05),_(.758,.04),7),s.bar(ms,.009,_(.759,.04),_(.724,-.027),7),s.bar(ms,.009,_(.424,-.056),_(.489,-.124),7),De(r,Te,E(.537,.1,.057),E(.554,.83,.055),E(.272,.96,.045)),De(r,ms,E(.497,.742,.057),E(.527,.794,.058),E(.281,.96,.047)),e.bar(he,.037,[g*.529,.636,-1.816],[g*.39,.83,-1.863]),(i===0||i===2)&&(n.bar(i===2?ms:he,.043,[g*.62,.59,-1.79],[g*.44,.93,-1.95],9),n.bar(i===2?ms:he,.043,[g*.44,.93,-1.95],[0,.93,-1.95],9),e.put(new Ze(.054,.014,6,13),15216141,g*.271,.59,-1.91,-.12)),i===1)for(let C=0;C<5;C++){let I=.425+.077*C;n.bar(he,.014,[g*I,T-.186+.027*C,-1.846],[g*(I+.05),T+.012+.026*C,-1.838],5)}i===3&&(De(r,16775391,[g*.04,1.138,-.903],[g*.17,1.153,-.9],[g*.129,T+.049,-1.71],[g*.033,T+.034,-1.791]),n.bar(an,.04,[y*1.11,.571,-.705],[y*1.11,.55,.753],8)),e.bar(on,.021,[0,1.148,-.913],[m*g,1.148,-.913]),n.bar(he,.012,[g*.54,1.15,-.938],[g*.33,1.224,-.887]),e.bar(on,.013,[g*.063,1.172,-.915],[g*.64,1.273,-.845],6),e.bar(Te,.017,[y,1.22,-.638],[y*1.22,1.29,-.71]),e.box(on,y*1.226,1.292,-.71,.161,.106,.09,0,-g*.214),n.box(Vl,y*1.226,1.292,-.661,.125,.08,.01,0,-g*.214),e.box(1448734,.361*g,1.12,.287,.46,.739,.163,-.15),e.box(o,.361*g,1.32,.384,.272,.456,.025,-.15),e.box(Te,.365*g,1.131,.047,.42,.423,.311),e.put(new Cn(.166,16,12),g>0?he:Dn,.345*g,1.407,.031),e.put(new Cn(.168,16,3,0,Le*2,.89,.184),o,.345*g,1.407,.031),n.put(new Cn(.169,16,3,0,Le*2,1.87,.087),an,.345*g,1.407,.031),e.box(Dn,.345*g,1.329,-.088,.179,.067,.114,.14),n.put(new Cn(.17,16,5,-.16,Le+.32,1.12,.67),2699835,.345*g,1.407,.031,0,Le,0);for(let C of[-1,1])e.bar(C===1?o:Dn,.048,[g*.347+C*.16,1.274,.017],[g*.347+C*.137,1.141,-.382]);let R=new _i([new gs(g*.321,.773,1.633),new gs(g*.539,.811,1.691),new gs(g*.62,1.16,1.412),new gs(g*.568,1.321,1.104)]);e.put(new fs(R,14,.017,5,!1),2632493,0,0,0);for(let C=0;C<3;C++){let I=R.getPoint(C*.27+.24),B=R.getTangent(C*.27+.24).multiplyScalar(.018);n.bar(13420220,.021,I.clone().sub(B).toArray(),I.clone().add(B).toArray(),6)}e.bar(921876,.019,[y,1.046,-.826],[y,1.202,.737],8);for(let C of[-.64,.59]){n.box(he,y+g*.008,.813,C,.032,.171,.073);for(let I of[.762,.867])n.bar(an,.011,[y,I,C],[y+.029*g,I,C],6)}n.bar(9276035,.061,[y,1.121,.568],[y+.016*g,1.121,.568],14),e.bar(1645596,.043,[y+.016*g,1.121,.568],[y+.022*g,1.121,.568],12),n.box(8750212,y+.026*g,1.121,.568,.018,.013,.058);for(let C=0;C<6;C++){let I=C*.052;n.bar(C%2?11707281:7362629,.083,[g*(.336+I*.1),.87+I*.155,1.445+I],[g*(.338+I*.1),.873+I*.155,1.464+I],12)}for(let C=0;C<4;C++){let I=C*Le/2+.785;n.bar(15720647,.007,[g*.375+.078*zn(I),.931+.077*ln(I),1.856],[g*.377+.078*zn(I),.934+.077*ln(I),1.883],5)}n.bar(he,.061,[g*.414,.497,.417],[g*.62,.497,.417],10),n.bar(an,.024,[g*.616,.497,.417],[g*.65,.497,.417],6);for(let C of[-1,1]){let I=C*(a?1.37:1.327),B=I+C*.136,U=C<0?1.043:1.167;e.bar(Te,.053,[g*.424,.666,I],[g*.538,U,B],8),n.bar(he,.036,[g*.53,U,B],[g*.675,U,B],9),n.bar(an,.022,[g*.676,U,B],[g*.703,U,B],6);for(let k of[-1,1])n.bar(he,.041,[g*.177,.462,I+.173*k],[g*.378,.685,I+.174*k],7)}n.bar(12956826,.046,[g*.563,.907,1.146],[g*.555,1.403,1.083],10);for(let C of[.965,1.35])e.box(Te,.558*g,C,1.114,.122,.04,.13);e.bar(2697516,.03,[g*.53,.636,1.592],[g*.48,1.192,1.799]),e.bar(2697516,.03,[g*.421,1.162,1.807],[g*.413,1.36,1.04]),e.bar(Te,.026,[g*.45,1.156,1.397],[g*.48,1.155,1.79]),n.bar(he,.03,[g*.223,.587,1.708],[g*.46,1.18,1.831]),n.bar(10718064,.079,[g*.327,.855,1.358],[g*.377,.934,1.862],14),n.bar(Vl,.084,[g*.372,.929,1.826],[g*.377,.935,1.874],14),n.put(new Ze(.078,.01,7,22),13351330,.377*g,.936,1.877,-.143,.077*g),e.bar(197638,.07,[g*.376,.935,1.871],[g*.378,.937,1.88],22)}let d=nn();De(d,7574687,[-m,1.135,-.928],[m,1.135,-.928],[c,l-.027,u-.025],[-c,l-.027,u-.025]);let v=d.finish(new Se({vertexColors:!0,side:Re,roughness:.129,metalness:.05,transparent:!0,opacity:.285,depthWrite:!1}));v.material.forceSinglePass=!0,v.material.onBeforeCompile=g=>{Ea(g,"3.8"),g.fragmentShader=g.fragmentShader.replace("#include <opaque_fragment>",`
   diffuseColor.a=.215+.58*raidEdge;
   #include <opaque_fragment>
  `)},t.add(v),e.box(1514527,0,l-.092,u-.065,c*2,.098,.015,.666),e.bar(on,.034,[-.356,1.036,-.635],[-.356,1.184,-.39]),e.put(new Ze(.156,.017,7,24),he,-.356,1.184,-.39,-.395),e.bar(he,.018,[-.498,1.185,-.39],[-.208,1.185,-.39]),e.box(Dn,0,1.203,-.715,1.323,.127,.163,-.247);for(let g of[-1,1])e.bar(11352092,.026,[g*.327,1.338,.349],[g*.327,1.105,.577]),e.box(o,g*.259,.668,-1.877,.103,.037,.062),e.box(Te,g*.259,.661,-1.902,.047,.022,.031);e.box(on,0,.796,-1.724,.756,.304,.126);for(let g=0;g<5;g++)n.box(he,0,.695+.052*g,-1.795,.671,.016,.022);e.bar(Te,.035,[-.554,.64,-1.821],[.554,.64,-1.821]),e.bar(Te,.034,[-.399,.83,-1.863],[.399,.83,-1.863]),e.bar(Te,.035,[-c,l,u],[c,l,u]),e.bar(Te,.032,[-c,l,f],[c,l,f]),e.bar(Te,.032,[-.466,1.177,1.825],[.466,1.177,1.825]),e.bar(Te,.027,[-.307,.554,1.767],[.307,.554,1.767]);for(let g of[-1,1]){n.put(new Ze(.179,.012,5,22),8880765,g*.245,1.365,.812);for(let y=0;y<8;y++){let M=y*Le/4;e.box(he,g*.245+.105*zn(M),1.365+.105*ln(M),.801,.131,.052,.023,0,0,M+.29)}n.bar(2960946,.05,[g*.245,1.365,.81],[g*.245,1.365,.837],9)}e.box(Dn,0,1.362,.659,1.012,.556,.192,.104);for(let g=-8;g<=8;g++)n.box(he,g*.057,1.356,.77,.01,.478,.018,.104);for(let g=-4;g<=4;g++)e.box(on,0,1.36+.051*g,.784+.005*g,.956,.018,.014);e.box(Te,0,l-.115,.701,1.285,.102,.061);for(let g of[-1,1])e.bar(Te,.026,[c*g,l,f],[.593*g,l-.106,.701]),n.bar(he,.016,[c*g,l,f],[.591*g,l-.233,.692]);e.box(Dn,0,l-.044,(f+.701)/2,1.238,.115,.712-f);for(let g=-8;g<=8;g++)n.box(he,.065*g,l-.043,.715,.049,.014,.026);if(i===2&&e.box(Te,0,l-.209,.711,1.129,.128,.036),a)for(let g of[-1,1])s.box(16719893,.489*g,l-.11,.737,.214,.065,.021),s.box(16759393,.283*g,l-.11,.737,.134,.038,.021);else{s.box(16719885,0,l-.121,.737,1.16,.047,.021);for(let g=-9;g<=9;g++)s.box(16747888,g*.059,l-.121,.752,.042,.017,.009)}let x=Od(o),p=a?.521:.239,b=a?1.51:1.659;x.rotation.set(p,0,Le/2),x.position.set(0,1.363,b),t.add(x);for(let g of[-1,1]){let y=i===0?14907172:i===2?15247927:o,M=(_,S,E)=>[_*g,1.363+S*zn(p)-E*ln(p),b+S*ln(p)+E*zn(p)],A=[g*.188,1.197,b-.464];for(let _ of[M(.185,.118,-.422),M(.185,.168,-.352),M(.185,.168,.351),M(.185,.089,.414),M(.185,-.106,.415),[.185*g,.956,1.806]]){let[S,E,R]=A,[C,I,B]=_;n.box(y,S,(E+I)*.5,(R+B)*.5,.053,.012,Math.hypot(I-E,B-R)+.005,Math.atan2(E-I,B-R)),e.box(2631204,S+g*.013,(E+I)*.5,(R+B)*.5,.006,.014,Math.hypot(I-E,B-R)+.005,Math.atan2(E-I,B-R)),A=_}let T=M(.183,.183,.221);n.box(he,...T,.077,.028,.097,p);for(let _ of[.179,.255])n.box(an,...M(.183,.208,_),.087,.015,.019,p);n.box(14140075,...M(.183,.215,.217),.036,.015,.057,p),n.bar(he,.026,[.277*g,1.151,b-.217],[.277*g,1.171,b+.221],8),n.bar(he,.022,[.277*g,1.171,b+.221],[g*.144,.942,1.791],8)}let w=Eu(512,214,(g,y,M)=>{g.fillStyle="#191c1c",g.fillRect(0,0,y,M),g.fillStyle="#f7f1dc",g.font="italic 1000 195px sans-serif",g.textAlign="center",g.fillText("T"+am[i],y/2,178,459);let A=g.createLinearGradient(0,37,0,M);A.addColorStop(0,"#9b6b3e00"),A.addColorStop(1,"#8e5831ac"),g.fillStyle=A,g.fillRect(0,0,y,M),g.fillStyle="#dfab6c80";let T=191;for(let _=0;_<1985;_++)T=T*16807%2147483647,g.fillRect(T%y,M-(T%186)**2/187,1+_%4,2);for(let _ of[17,y-17])for(let S of[17,M-17])g.fillStyle="#b8b1a7",g.beginPath(),g.arc(_,S,8,0,2*Le),g.fill()});e.box(Te,0,.853,1.787,.495,.223,.085),sm(t,w,0,.857,1.834,.472,.197),e.box(on,0,l+.004,(u+f)/2,c*2+.055,.035,f-u+.14),e.box(o,0,l+.035,(u+f)/2,c*2+.033,.029,f-u+.148);for(let g of[-1,1]){let y=[g*(c+.016),l+.049,u-.074],M=[g*(c+.016),l+.049,f+.074],A=[g*(c+.045),l+.011,u-.068],T=[g*(c+.045),l+.011,f+.068];De(r,o,y,M,T,A),n.bar(he,.01,A,T,7);for(let _=0;_<4;_++){let S=u+_*(f-u)/3;n.bar(an,.01,[g*(c-.014),l+.049,S],[g*(c-.014),l+.055,S],6)}}for(let g of[-1,1])e.box(Dn,g*(c-.072),l+.051,(u+f)/2,.087,.009,f-u+.145),e.box(16181710,g*(c-.133),l+.051,(u+f)/2,.015,.006,f-u+.145),De(r,Te,[g*.41,l+.053,.453],[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[g*.385,l+.054,-.341]),De(r,he,[g*.29,l+.154,.518],[g*.29,l+.116,-.258],[0,l+.116,-.258],[0,l+.154,.518]),e.box(on,g*.49,l-.141,.71,.262,.153,.044);e.box(on,0,l+.064,.161,.58,.083,.744),e.box(on,0,l+.084,.557,.536,.098,.078);for(let g=0;g<4;g++)n.box(he,0,l+.061+g*.023,.598,.506,.011,.023,.412);e.box(Te,0,l+.104,-.285,.492,.07,.157);for(let g of[-1,1]){n.bar(he,.043,[g*.122,l+.124,.038],[g*.122,l+.124,-.637],10);for(let y of[-.573,-.479,-.39])n.bar(an,.048,[g*.122,l+.124,y],[g*.122,l+.124,y+.031],8);e.bar(on,.033,[g*.122,l+.124,-.635],[g*.122,l+.124,-.641],8)}e.box(on,0,l-.042,u-.114,1.083,.123,.127),n.bar(he,.014,[-.557,l+.023,u-.176],[.557,l+.023,u-.176],8);for(let g=0;g<6;g++){let y=(g-2.5)*.176;n.box(he,y,l-.042,u-.179,.153,.092,.012),s.box(i===0?16745472:11185840,y,l-.042,u-.188,.14,.071,.012);for(let M=-1;M<=1;M++)s.box(i===0?16770197:ms,y+M*.044,l-.042,u-.198,.033,.048,.011)}if(e.bar(on,.009,[.581,1.407,.677],[.604,l+.479,.907],5),s.bar(16738339,.013,[.604,l+.457,.903],[.604,l+.486,.909],5),i===2){for(let M=0;M<4;M++){let A=(M-1.5)*.268;e.bar(on,.131,[A,l+.149,u+.048],[A,l+.149,u-.128],16),n.bar(ms,.129,[A,l+.149,u-.129],[A,l+.149,u-.148],16),s.bar(16772036,.108,[A,l+.149,u-.148],[A,l+.149,u-.157],16)}let g=nn(),y=15199730;for(let M of[-1,1]){De(g,y,[M*.477,1.165,1.761],[M*.882,1.075,1.718],[M*.965,1.22,1.667],[M*.752,1.34,1.601],[M*.481,1.315,1.63]),De(g,12306386,[M*.965,1.22,1.667],[M*.988,1.258,1.095],[M*.811,1.38,.796],[M*.693,1.43,1.01],[M*.752,1.34,1.601]),De(g,y,[M*.965,1.22,1.667],[M*.988,1.258,1.095],[M*.823,1.147,.826],[M*.9,1.081,1.533],[M*.882,1.075,1.718]),De(g,an,[M*.477,1.165,1.761],[M*.882,1.075,1.718],[M*.763,1.022,1.65],[M*.524,1.047,1.691]),e.box(on,M*.699,1.216,1.748,.353,.115,.053,0,0,-M*.103),s.box(12000013,M*.699,1.216,1.778,.32,.062,.025,0,0,-M*.103);for(let A=-3;A<=3;A++){let T=.699+.043*A;s.box(16738120,M*T,1.216-.0044*A,1.795,.033,.037,.011,0,0,-M*.103)}for(let A of[1.078,1.337,1.587])n.bar(he,.012,[M*.937,1.196,A],[M*.991,1.196,A],6);g.bar(y,.035,[M*.476,1.16,1.787],[M*.33,.641,1.798],10),g.bar(y,.037,[M*.332,.628,1.811],[M*.493,.717,1.794],10),g.bar(y,.033,[M*.49,.714,1.793],[M*.78,1.112,1.717],10),g.bar(y,.028,[M*.684,l-.083,.71],[M*.541,1.297,1.561],10),g.bar(y,.034,[M*.692,l+.024,u],[M*.66,l+.036,f+.11],10),e.box(16757248,M*.244,.579,1.845,.083,.134,.037);for(let A of[-1,1])g.bar(y,.021,[M*.809,.561,A*.698],[M*.798,1.071,A*.718],8)}g.bar(y,.054,[-.364,.63,1.832],[.364,.63,1.832],14),g.bar(y,.036,[-.675,l+.027,.677],[.675,l+.027,.677],12),g.box(y,0,l+.018,.649,1.379,.061,.161),oo(t,g,Hl)}if(i===4){for(let g of[-1,1])n.bar(he,.026,[g*.554,1.212,1.131],[g*.643,1.899,1.533],8),n.bar(he,.021,[g*.552,1.302,1.582],[g*.643,1.887,1.533],7),e.box(Dn,g*.974,1.941,1.56,.026,.201,.369,-.176),n.box(o,g*.974,1.944,1.571,.031,.029,.298,-.176);e.box(Dn,0,1.923,1.556,1.94,.052,.312,-.163),n.box(o,0,1.956,1.706,1.95,.035,.04,-.163)}return oo(t,e,Bd),oo(t,n,cm),oo(t,r,i===2?Hl:fm),oo(t,s,Au),Pd.set(i,t),t.clone()}var Ld=new Map;function ib(i,t){let e=i+(t?16777216:0);if(Ld.has(e))return Ld.get(e);let n=nn(),r=nn(),s=nn(),o=nn(),a=nn(),l=[],c=t?144:72,u=9;for(let d=0;d<=c;d++){let v=d/c,x=v+.036*ln(v*Le)-.012*ln(2*Le*v),p=v*u*2*Le;l.push(new gs(.069*zn(p),.117+.737*x,.069*ln(p)))}let f=new se(i).multiplyScalar(1.47);n.put(new fs(new _i(l),c,.0165,t?7:5,!1),f,0,0,0),n.bar(15265269,.029,[0,0,0],[0,1,0],10),n.bar(3422270,.044,[0,.056,0],[0,.27,0],10);for(let d of[.075,.846])n.bar(2631722,.088,[0,d,0],[0,d+.047,0],10),n.bar(16768170,.089,[0,d+.015,0],[0,d+.026,0],10);a.bar(14064453,.048,[0,.02,0],[0,.339,0],12);for(let d of[.059,.274,.321])a.bar(3882049,.055,[0,d,0],[0,d+.019,0],10);a.bar(an,.03,[-.084,0,0],[.084,0,0],8),a.bar(2631979,.06,[-.043,0,0],[.043,0,0],10);let m=(d,v,x,p)=>a.bar(p,x,[.12,d,0],[.12,d+v,0],10);a.bar(5526098,.032,[0,.087,0],[.12,.087,0],8),m(.038,.293,.038,f),m(.072,.036,.041,Dn),m(.131,.124,.0395,15984335),m(.173,.019,.041,an),m(.292,.034,.042,Dn),m(.331,.014,.031,an),m(.345,.021,.015,i),a.bar(an,.014,[0,.033,0],[.12,.033,0],8);for(let d of[-1,1])r.bar(8618627,.036,[0,0,d*.184],[0,1,0],7),r.bar(an,.039,[0,0,d*.184],[0,.135,d*.159],7),s.bar(10197134,.027,[0,0,d*.156],[0,1,0],7),s.bar(f,.034,[0,.72,d*.044],[0,.91,d*.014],7);r.bar(6776420,.046,[0,.09,0],[0,.998,0],8),r.bar(2237482,.086,[0,.89,0],[0,1.082,0],10);for(let d=0;d<5;d++)r.bar(2630954,.069,[0,.515+d*.061,0],[0,.569+d*.061,0],8,.045);r.bar(an,.021,[0,.934,-.108],[0,.934,.108],8),r.bar(he,.042,[0,.84,-.128],[0,.84,.128],8);for(let d of[-1,1])r.bar(an,.026,[0,.84,.115*d],[0,.975,.012*d],7);n.bar(3815733,.043,[-.051,.023,0],[.051,.023,0],8),n.bar(an,.019,[-.063,.023,0],[.063,.023,0],8),s.bar(he,.045,[0,.943,0],[0,1.054,0],8),o.box(5065804,0,.496,0,.071,.985,.113);for(let d of[-1,1])o.box(f,.036*d,.59,0,.004,.46,.036);for(let d of[-1,1])o.box(8815225,0,.502,.052*d,.093,.876,.014);for(let d of[.045,.944])o.bar(he,.064,[-.056,d,0],[.056,d,0],8);let h=[r.finish(br),s.finish(br),n.finish(Fd),a.finish(Fd),o.finish(cm)];for(let d of h)d.castShadow=!0;return Ld.set(e,h),h}function rb(i,t){let[e,n,r]=t===2?[.133,.805,2.105]:t===3?[.558,.714,2.035]:[.377,.937,1.88],s=[-1,1].map(c=>{let u=new dr(.282,.282,2.52,16).rotateX(Le/2).translate(c*e,n,r+1.11),f=new Float32Array(u.attributes.position.count).fill(c);return u.setAttribute("sideSign",new _e(f,1)),u}),o=wa(s);for(let c of s)c.dispose();let a=new Ee({transparent:!0,side:ji,depthWrite:!1,uniforms:{time:{value:0},thrust:{value:1}},vertexShader:`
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
   }`}),l=new ce(o,a);return l.name="twin-exhaust",l.renderOrder=3,l}function sb(){let t=new Float32Array(57),e=new Float32Array(19),n=new ye;n.setAttribute("position",new _e(t,3).setUsage(Ue)),n.setAttribute("phase",new _e(e,1).setUsage(Ue));let r=new Ee({transparent:!0,depthWrite:!1,uniforms:{pixelScale:{value:720},severity:{value:0}},vertexShader:`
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
  }`}),s=new Fr(n,r);s.frustumCulled=!1,s.visible=!1,s.renderOrder=4;let o=0,a=0;return{points:s,update(l,c){let u=Ot((38-l.hp)/32,0,1);if(a+=(u-a)*(1-Math.exp(-c*10)),s.visible=a>.018,!!s.visible){o+=c,r.uniforms.severity.value=a,r.uniforms.pixelScale.value=(globalThis.innerHeight||720)*Math.min(2,globalThis.devicePixelRatio||1)*.85;for(let f=0;f<19;f++){let m=e[f]=(o*1.12+f/19)%1,h=.39+ln(12.39*f)*(.021+m*.35);t[f*3]=h+ln(o*3)*m*.25,t[f*3+1]=1.08+m*(1.67+.48*ln(f*35.81)),t[f*3+2]=1.85+m*(.55+Math.min(5.3,l.v*.163))}n.attributes.position.needsUpdate=n.attributes.phase.needsUpdate=!0}}}}var zd=new Se({vertexColors:!0,metalness:.4,roughness:.136,side:Re});zd.onBeforeCompile=i=>Ea(i,".65");var ob=[hm,j1,Q1,tm],Ud=new Map;function ab(i,t){if(!i)return hm(t);let e=i*5+t;if(!Ud.has(e)){let n=ob[i](t,{kit:nn,metal:br,paint:Bd,lacquer:fm,nickel:Hl,rubber:Nd,bulb:Au,glass:zd,tire:Od});Ud.set(e,n)}return Ud.get(e).clone()}function dm(i,t=!1,e=null,n=0,r=!1){let s=yo.includes(e)?e:yo[ic[n][i]];j_(t);let o=new Ce,a=ab(n,i),l=[],c=[],u=.448,f=i===2?15857147:Ps[i].color,m=n===3?Rd(i):i===1||i===3?1.37:1.327;o.add(a);let h=O1(a,n,i,nn,zd,Au);for(let _ of[-1,1]){for(let I of[-m,m]){let B=Od(f,t,n,i),U=ib(s,t),[k,z,Z,N,J]=U.slice(0,I<0?4:5).map(q=>q.clone());N.scale.x=_,B.position.set(_*.93,u,I),B.rotation.y=_<0?Le:0,B.name=(I<0?"front":"rear")+(_<0?"-left":"-right"),Z.name=B.name+"-spring",l.push({w:B,d:_,z:I,lower:k,upper:z,spring:Z,sleeve:N,blade:J}),o.add(B,k,z,Z,N),J&&o.add(J)}let S=nn();S.box(6579558,0,0,0,.082,.137,1.199),S.box(11247245,.046*_,-.066,0,.048,.033,1.187);for(let I of[-1,1])for(let B of[.16,.35,.547])S.bar(an,.012,[.053*_,.048,I*B],[.071*_,.048,I*B],6);for(let I=-1;I<=1;I++)S.box(he,.035*_,0,I*.508,.054,.139,.086);S.box(n?s:f,.051*_,0,0,.027,.037,.85);let E=S.finish(Q_),R=nn();E.castShadow=!0;for(let I of[-1,1])R.bar(Vl,.027,[0,0,.38*I],[_,0,.38*I]);let C=R.finish(br);E.position.set(_*.791,.633,0),C.position.set(_*.544,.635,0),C.scale.x=.25,c.push({head:E,shaft:C,d:_}),a.add(E,C)}let d=r?{update(){},dispose(){}}:Z1(o,a,n,nn,Bd,i),v=rb(t,n);n===3&&i===2&&(v.position.y=.714*(.927-1)),a.add(v),v.visible=!1;let x=sb();o.add(x.points);let p=i===1||i===3?1.697:i===2?1.894:1.783,b=nn();for(let _ of[-1,1])b.bar(16777215,.014,[_*.719,.629,1.59],[_*.719,1.202,1.55]),b.bar(16777215,.018,[_*.738,1.245,.709],[_*.671,p-.038,.605]),b.box(16777215,.859*_,.62,0,.011,.025,1.002);b.box(16777215,0,p-.028,.728,1.305,.033,.016);let w=b.finish(new ke({color:4644095,transparent:!0,opacity:.8,depthWrite:!1,blending:hi}));n===2&&w.scale.set(1.1,.88,1.12),w.visible=!1,a.add(w);let g=im(a,l,u),y=0,M=!1,A=1.8,T=0;return{group:o,tires:l,dispose(){for(let{head:_,shaft:S}of c)_.geometry.dispose(),S.geometry.dispose();d.dispose();for(let _ of[v,x.points,w])_.geometry.dispose(),_.material.dispose();o.clear()},update(_,S,E){o.position.set(_.x,_.y,-_.s),o.rotation.set(_.pitch,-_.yaw,_.roll,"YXZ"),y+=S,_.shield>1&&!_.out&&(M=!0),(!_.shield||_.out)&&(M=!1),_.ram>T+.01&&(A=_.fury?.72:1.8),T=_.ram,w.visible=!!(M||_.fury||_.hit>.28)&&!_.out,w.visible&&(w.material.color.setHex(_.hit>.28?16751927:_.fury&&(!M||ln(y*5)>0)?16724e3:2018047),w.material.opacity=.76+.21*ln(y*9.5)),h(_.hp,y,_.v),x.update(_,S),g(_,S);for(let{head:R,shaft:C,d:I}of c){let B=_.dir===I&&_.ram>A-.46?2.6*ln((A-_.ram)*6.82):0;R.position.x=I*(.791+B),C.scale.x=.251+B}if(v.visible=!!_.boost&&!_.out,v.visible){let R=v.material.uniforms;R.time.value=y,R.thrust.value=.86+.26*Ot(_.v/78,0,1)+(_.nitro>0?.12:0)}d.update(_,S,E)}}}var{sin:xs,cos:ao,PI:kd,max:Bw,min:lb}=Math,Cu=2*kd;function cb(i){let t=nn(),e=2499110,n=16747275,r=9865850;t.put(new Cn(.249,16,12),e,0,0,0);for(let a of[-1,1]){t.bar(r,.145,[0,.184*a,0],[0,.225*a,0],12),t.bar(e,.103,[0,.223*a,0],[0,.26*a,0],10),t.bar(16763681,.066,[0,.26*a,0],[0,.285*a,0],10),t.put(new Ze(.198,.023,6,16),n,0,a*.155,0,kd/2);for(let l=0;l<10;l++){let c=l*Cu/10;t.box(l%2?n:13127692,.235*xs(c),.069*a,.235*ao(c),.126,.113,.039,0,c,0)}}t.put(new Ze(.248,.012,6,16),16771968,0,0,0,kd/2);let s=new Se({vertexColors:!0,roughness:.36,metalness:.32}),o=new En(t.finish(s).geometry,s,10);return o.instanceMatrix.setUsage(Ue),o.count=0,o.frustumCulled=!1,o.castShadow=!0,i.add(o),o}function fb(i){let t=new Bn().copy(new Qe(2,2)),e=2600,n=m=>{let h=new fn(new Float32Array(e*4),4);return h.setUsage(Ue),t.setAttribute(m,h),h},r=n("startRad"),s=n("endAlpha"),o=n("tint"),a=new Ee({transparent:!0,depthWrite:!1,side:Re,vertexShader:`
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
   }`}),l=new ce(t,a);l.frustumCulled=!1,l.visible=!1,l.renderOrder=7,i.add(l);let c=0;function u(m,h,d,v,x,p,b,w,g){c>=e||w<.01||(r.setXYZW(c,m,h,d,b),s.setXYZW(c,v,x,p,w),o.setXYZW(c++,g.r,g.g,g.b,1))}function f(){if(l.visible=c>0,t.instanceCount=c,c)for(let m of[r,s,o])m.clearUpdateRanges(),m.addUpdateRange(0,c*4),m.needsUpdate=!0;c=0}return{segment:u,flush:f}}function pm(i){let t=cb(i),e=new Ge,{segment:n,flush:r}=fb(i),s=new se(16738568),o=new se(16760103),a=new se(8659455),l=new se(11953663);function c(d,v){let x=d.tx-d.ox,p=d.ty-d.oy,b=d.ts-d.os,w=d.ox+v*x,g=d.oy+v*p+20*v*(1-v),y=-d.os-v*b;e.position.set(w,g,y),e.rotation.set(13*v,7*v+d.i,9*v),e.updateMatrix(),t.setMatrixAt(t.count++,e.matrix);let M=w,A=g,T=y;for(let S=1;S<=15;S++){let E=v-S*.009;if(E<0)break;let R=d.ox+E*x,C=d.oy+E*p+20*E*(1-E),I=-d.os-E*b;if(n(M,A,T,R,C,I,.25-.009*S,1-S/16,S<5?o:s),S%2===0){let B=E*54+d.i;n(R,C,I,R+xs(B)*.2,C+.22*ao(B),I+.27,.048,1-S/16,o)}M=R,A=C,T=I}let _=1.24+2*(1-v);for(let S=0;S<=36;S++){let E=Cu*(S/36+v*.19),R=d.tx+_*xs(E),C=-d.ts+_*ao(E),I=Dt(R,-C)+.13;S%9>0&&n(M,A,T,R,I,C,.12,.66+.24*xs(v*35),s),M=R,A=I,T=C}}function u(d,v){let x=25*(1-(1-v)**2),p=1-v*v,b,w,g;for(let y=0;y<=88;y++){let M=Cu*y/88,A=d.ox+x*xs(M),T=-d.os+x*ao(M),_=Dt(A,-T)+.43+.21*ao(23*M+v*39)+.12*xs(33*M-v*27);y&&(n(b,w,g,A,_,T,.44,p,a),n(b,w+.18,g,A,_+.18,T,1.79,p*.21,l)),b=A,w=_,g=T}}function f(d,v,x){let p=Math.floor(v*21)+d.i*107;for(let b=0;b<3;b++){let w,g,y;for(let M=0;M<=10;M++){let A=p*19+M*9+b*8,T=1.37+.21*ao(A*5.54),_=M/10*2.74+b*Cu/3+p,S=d.x+xs(_)*T,E=-d.s+ao(_)*T*1.46,R=d.y+1.27+.69*xs(A*4.31);M&&n(w,g,y,S,R,E,.116,x,b===2?l:a),w=S,g=R,y=E}}}function m(){t.visible=!1,t.count=0,r()}function h(d,v,x){t.count=0;for(let p of d.list){if(p.jam>0&&!p.out&&!p.reboot&&f(p,d.t,lb(1,p.jam*4)),!p.used)continue;let b=d.t-p.useT;b>=0&&b<.8&&(p.used===1&&t.count<10&&c(p,Ot(b/.8,0,1)),p.used===2&&b<.6&&u(p,b/.6))}t.visible=t.count>0,t.visible&&(t.instanceMatrix.needsUpdate=!0),r()}return m(),{update:h,reset:m}}var{sin:Xl,cos:Vd,max:mm,min:ub,exp:hb}=Math;function db(i){let t=[],e=[];function n(s,o,a,l,c){t.push(...s,...o,...a,...s,...a,...l);for(let u=0;u<6;u++)e.push(c,c,c)}if(i===0){let s=(o,a,l=0)=>[o,l+mm(0,-o-.19)*.57+a*o*.24,a];for(let o of[-.23,.19])for(let[a,l]of[[-.55,-.19],[-.19,.55]])n(s(a,o),s(a,o+.04),s(l,o+.04),s(l,o),.65),n(s(a,o),s(l,o),s(l,o,-.037),s(a,o,-.037),.34);for(let o=0;o<13;o++){let a=(o-6)*.087;if(o===2)continue;let l=o===3?-.03:.21;n(s(a,-.21),s(a,l),s(a+.044,l,.029),s(a+.044,-.21,.029),1),n(s(a,-.21),s(a,-.21,-.032),s(a,l,-.032),s(a,l),.29)}}else if(i===1){let s=(o,a,l=0)=>{let c=(o-6)*.178;return[.61*Xl(c),.55*Vd(c)-.36+l,a+(o===12?Xl(a*22)*.032:0)]};for(let o=0;o<12;o++)for(let[a,l,c,u,f]of[[-.2,-.165,-.08,0,.46],[-.165,.135,0,0,.84],[.135,.165,0,.02,1],[.165,.19,.02,-.06,.35]])n(s(o,a,c),s(o,l,u),s(o+1,l,u),s(o+1,a,c),f)}else{let s=i===2?1:-1,o=[[-.54,-.08,-.13],[-.16,.02,-.19],[.08,.04,-.11],[.36,.14,-.16],[.51,.04,.048],[.19,.02,.12],[.07,.05,.22],[-.23,.05,.17],[-.34,.02,.05]];for(let a=0;a<o.length;a++){let l=o[a],c=o[(a+1)%o.length],u=.58+.35*Xl(a*.92);t.push(...l,0,-.06*s,0,...c);for(let f=0;f<3;f++)e.push(u,u,u);n(l,c,[c[0],c[1]-.02,c[2]],[l[0],l[1]-.02,l[2]],1)}}let r=new ye;return r.setAttribute("position",new ue(t,3)),r.setAttribute("color",new ue(e,3)),r.computeVertexNormals(),r}function gm(i){let t=new Se({vertexColors:!0,side:Re,metalness:.65,roughness:.38}),e=[1,2,10,14].map((m,h)=>{let d=new En(db(h),t,m*6);d.instanceMatrix.setUsage(Ue),d.frustumCulled=!1,d.visible=!1,d.castShadow=h<2,i.add(d);let v=Array.from({length:d.count},()=>({life:0,axis:new G,quat:new hn,color:new se}));return{mesh:d,pool:v,count:m,kind:h}}),n=new hn,r=new G(0,1,0),s=new G,o=new G,a=new Ge,l=0;function c(){l=0;for(let{mesh:m,pool:h}of e){m.visible=!1,m.count=0;for(let d of h)d.life=0}}function u(m,h,d,v,x,p,b){let w=b|0,g=0,y=()=>((w=Math.imul(w,1664525)+1013904223|0)>>>0)/4294967296,M=l++%6,A=y()*6.28;for(let{kind:T,count:_,pool:S}of e)for(let E=0;E<_;E++){let R=S[M*_+E],C=T<2,I=A+g++*2.4+y()*.35,B=(C?7+4*y():6+17*y())*x;R.x=m+Vd(I)*.82*x,R.z=d+Xl(I)*.82*x,R.y=h+y()*.57,R.dx=B*Vd(I),R.dz=B*Xl(I)-v*(C?.58:.2+.57*y()),R.dy=(C?7.5+y()*5:1.6+y()*17)*x,R.span=x*(T===0?1:T===1?.79+.38*y():T===2?.24+.28*y():.072+.17*y()),R.drag=C?.49:.87+y()*.68,R.spin=C?6+y()*6:10+24*y(),R.quat.setFromAxisAngle(r,I),R.axis.set(y()-.5,y()*.72-.36,y()-.5).normalize(),R.age=0,R.life=(C?5:3)+y()*1.2,R.rest=!1,R.color.setHex(T===0?6511958:g%3===0?p:[3552313,6445651,10065554,2498332][E%4])}}function f(m){for(let{kind:h,mesh:d,pool:v}of e){let x=0;for(let p of v){if(!p.life||(p.age+=m)>=p.life)continue;if(!p.rest&&m>0){let w=hb(-p.drag*m),g=(1-w)/p.drag;p.x+=p.dx*g,p.z+=p.dz*g,p.y+=p.dy*g-4.905*m*m,p.dx*=w,p.dz*=w,p.dy=p.dy*w-9.81*m,p.quat.premultiply(n.setFromAxisAngle(p.axis,p.spin*m));let y=Dt(p.x,-p.z);if(p.y<y+.61*p.span){s.set(Dt(p.x-.5,-p.z)-Dt(p.x+.5,-p.z),1,Dt(p.x,-p.z+.5)-Dt(p.x,-p.z-.5)).normalize(),o.copy(r).applyQuaternion(p.quat);let M=s.dot(o),A=h===1?.205:h===0?.049:.069,T=y+p.span*(A+.38*Math.sqrt(mm(0,1-M*M)));if(p.y<=T){p.y=T;let _=p.dx*s.x+p.dy*s.y+p.dz*s.z;_<0&&(p.dx=(p.dx-1.39*_*s.x)*.56,p.dz=(p.dz-1.39*_*s.z)*.56,p.dy=(p.dy-1.39*_*s.y)*.65,p.spin*=-.52,_>-1.55&&(M<0&&o.negate(),p.quat.premultiply(n.setFromUnitVectors(o,s)),p.y=y+p.span*A,p.rest=!0))}}}let b=p.span*ub(1,3*(p.life-p.age));a.position.set(p.x,p.y,p.z),a.scale.setScalar(b),a.quaternion.copy(p.quat),a.updateMatrix(),d.setMatrixAt(x,a.matrix),d.setColorAt(x++,p.color)}d.count=x,d.visible=x>0,x&&(d.instanceMatrix.needsUpdate=d.instanceColor.needsUpdate=!0)}}return{burst:u,update:f,reset:c}}var{sin:Wr,cos:Xr,exp:Gd,min:vs,max:ql,PI:Hd}=Math;function pb(){let t=new Float32Array(262144),e=new Uint8Array(512*512*4),n=9705;function r(){return((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296}for(let o=8,a=.48;o<=256;o*=2,a*=.56){let l=Float32Array.from({length:o*o},r);for(let c=0;c<512*512;c++){let u=c%512*o/512,f=Math.floor(c/512)*o/512,m=u|0,h=f|0,d=(m+1)%o,v=(h+1)%o;u-=m,f-=h,u=u*u*(3-2*u),f=f*f*(3-2*f),t[c]+=a*((1-f)*((1-u)*l[o*h+m]+u*l[o*h+d])+f*((1-u)*l[o*v+m]+u*l[o*v+d]))}}for(let o=0;o<512*512;o++){let a=o%512,l=o-a,c=512*512-1;e[4*o]=vs(255,t[o]*255),e[4*o+1]=vs(255,ql(0,128+1190*(t[l+(a+512-1)%512]-t[l+(a+1)%512]))),e[4*o+2]=vs(255,ql(0,128+1190*(t[o-512&c]-t[o+512&c]))),e[4*o+3]=vs(255,ql(0,128+430*(t[o-512*6&c]-t[o+512*6&c])))}let s=new xn(e,512,512);return s.wrapS=s.wrapT=gn,s.generateMipmaps=!0,s.magFilter=Ye,s.minFilter=vn,s.needsUpdate=!0,s}function mb(i){let e=new Bn().copy(new Qe(2,2)),n=new fn(new Float32Array(640*4),4).setUsage(Ue),r=new fn(new Float32Array(640*4),4).setUsage(Ue);e.setAttribute("place",n),e.setAttribute("state",r);let s=new Ee({uniforms:{cloud:{value:i}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`});return{mesh:new ce(e,s),position:n,data:r,capacity:640}}function gb(){let t=new Bn().copy(new Qe(1,1)),e=new fn(new Float32Array(1500*4),4).setUsage(Ue),n=new fn(new Float32Array(1500*4),4).setUsage(Ue);t.setAttribute("start",e),t.setAttribute("velocity",n);let r={value:0},s=new Ee({uniforms:{clock:r},transparent:!0,depthWrite:!1,blending:hi,vertexShader:`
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
   }`});return{mesh:new ce(t,s),capacity:1500,start:e,velocity:n,clock:r}}function xm(i){let t=pb(),e=mb(t),n=gb(),r=e.mesh,s=n.mesh,o=gm(i),a=new En(new Qe(1,1).rotateX(-Hd/2),new Ee({transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,uniforms:{cloud:{value:t}},vertexShader:`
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
   }`}),16),l=[a,r,s];for(let _ of l)_.frustumCulled=!1,i.add(_);a.renderOrder=-2,r.renderOrder=6,s.renderOrder=7;let c=_=>Array.from({length:_},()=>({life:0})),u=c(e.capacity),f=c(16),m=[],h=new se,d=new Pe,v=0,x=0,p=0,b=0,w=0,g=!1,y=0;function M(){o.reset(),v=x=p=b=w=y=0,g=!1;for(let _ of[u,f])for(let S of _)S.life=0;for(let _ of l)_.visible=!1}M();function A(_,S,E,R=0,C="wreck",I=1,B=6645609){let U=-E,k=C==="wreck",z=k||C==="drum",Z=C==="sand",N=C==="crash",J=k?1:z?.66:N?.51:.21,q=I*93211+_*91+E*357|0,Y=()=>((q=Math.imul(q,1664525)+1013904223|0)>>>0)/4294967296,pt=vs(72,ql(0,R));function j(X,V,ot,ft,ht,Lt,Mt,D,ct,mt=0,Pt=0){let it=u[ct===4?480+w++%160:x++%480];it.x=X,it.y=V,it.z=ot,it.dx=ft,it.dy=ht,it.dz=Lt,it.r=Mt,it.life=D,it.jet=Pt,it.heat=ct,it.t=v+mt,it.seed=Y()}if(C==="smoke"){for(let X=0;X<16;X++){let V=X*2.4,ot=X<5?.32:1.53,ft=X<8?0:(X-7)*.155;j(_+Xr(V)*ot,S+Y()*1.52,U+Wr(V)*ot,Xr(V)*5.3,.26+Y()*.44,Wr(V)*4,2.25+Y()*.83,4-ft,4,ft)}return}if(z){let X=Dt(_,E),V=f[b++%f.length];V.x=_,V.y=X+.047,V.z=U,V.t=v,V.life=10,V.size=J*13,V.dx=Dt(_+.5,E)-Dt(_-.5,E),V.dz=Dt(_,E-.5)-Dt(_,E+.5),o.burst(_,S,U,pt,J,B,I);for(let ot=0;ot<17;ot++){let ft=ot*2*Hd/17,ht=J*(18+Y()*13);j(_,X+.3,U,Xr(ft)*ht,Y()*1.69,Wr(ft)*ht,1.62+Y()*1.59,1.24+Y()*.74,-1)}for(let ot=0;ot<19;ot++){let ft=ot*2.4,ht=ot>6,Lt=J*(ht?.68:.28),Mt=2.2+Y()*5,D=(ht?6:2)+Y()*4;j(_+Xr(ft)*Lt,S+Y()*.37,U+Wr(ft)*Lt,Xr(ft)*D*J,Mt,Wr(ft)*D*J-pt*.26,J*(1.83+1.36*Y()),3.2+Y()*1.84,(ht?.99:1.51)+Y()*.54-.084*Mt,Y()*.131)}for(let ot=0;ot<(k?9:5);ot++){let ft=ot*2.4,ht=J*(13+Y()*16),Lt=7+Y()*15;for(let Mt=0;Mt<9;Mt++){let D=.5+Mt*.069,ct=ht*D;j(_,S,U,Xr(ft)*ct,Lt*D,Wr(ft)*ct-pt*.32,J*(1.12-.085*Mt+Y()*.19),.81+Y()*.96,.18+Y()*.63,.018+Y()*.016,1)}}for(let ot=0;ot<13;ot++){let ft=ot*2.4;j(_+Xr(ft)*J,X+.27,U+Wr(ft)*J,Xr(ft)*3,1.97+Y()*2,Wr(ft)*3-1,J*(.87+.77*Y()),2.2,.88+.49*Y(),.125*ot)}j(_,S,U,0,1,-pt*.28,8.9*J,.36,3)}else{for(let X=0;X<(N?4:2);X++)j(_,S,U,(Y()-.5)*6,1+Y()*2,(Y()-.5)*6-pt*.28,J*(1.9+Y()),.38+Y()*.34,Z?-.1:N?.43:.19);Z||j(_,S,U,0,0,-pt*.54,N?1.6:.77,.104,3)}for(let X=0;X<(z?176:N?40:Z?0:10);X++){let V=Y()*2*Hd,ot=(z?9:3)+Y()*(z?29:13),ft=p++%n.capacity;n.start.setXYZW(ft,_,S,U,v);let ht=z&&X%4===0;n.velocity.setXYZW(ft,Xr(V)*ot*(ht?.31:1),(Y()-.13)*(ht?10:z?24:10),(Wr(V)*ot-pt*.44)*(ht?.31:1),ht?1.5+Y()*1.4:(z?.37:.14)+Y()*(z?.93:.27)),g=!0,y=ql(y,v+(z?2.91:.42))}}function T(_,S){v+=_,n.clock.value=v;let E=S.position;m.length=0;for(let C of u){let I=v-C.t;if(!C.life||I<0||I>=C.life)continue;let B=(1-Gd(-3.6*I))*.278;C.px=C.x+C.dx*B+I*I*(C.heat===4?.047:.42),C.pz=C.z+C.dz*B,C.py=C.y+C.dy*(C.heat<0||C.jet?B:I*.71+.29*B),C.jet&&(C.py+=.51*I-.24*I*I),C.distance=(E.x-C.px)**2+(E.y-C.py)**2+(E.z-C.pz)**2,m.push(C)}m.sort((C,I)=>I.distance-C.distance);let R=0;for(let C of m){let I=v-C.t,B=I/C.life,U=C.heat===3,k=C.r*(U?.82+B:.21+.66*(1-Gd(-12*I))+.54*B),z=U?(1-B)**2:C.heat===4?.86*(1-B**6):.96*(1-B*B)*(C.heat<0?.79:1),Z=C.heat>=3||C.heat<0?C.heat:C.heat*(1-vs(1,I*(C.jet?1.71:.827)))**1.15;e.position.setXYZW(R,C.px,C.py,C.pz,k),e.data.setXYZW(R++,Z,I,C.seed,z)}r.geometry.instanceCount=R,r.visible=R>0,R&&(e.position.needsUpdate=e.data.needsUpdate=!0),g&&(s.geometry.instanceCount=vs(n.capacity,p),n.velocity.needsUpdate=n.start.needsUpdate=!0,g=!1),s.visible=v<y,R=0,o.update(_);for(let C of f){let I=v-C.t;if(!C.life||I>=C.life)continue;let B=C.size;d.set(B,0,0,C.x,B*C.dx,1,B*C.dz,C.y,0,0,B,C.z,0,0,0,1),a.setMatrixAt(R,d),a.setColorAt(R++,h.setRGB(Gd(-I*3.4),vs(1,C.life-I),0))}a.count=R,a.visible=R>0,R&&(a.instanceMatrix.needsUpdate=a.instanceColor.needsUpdate=!0)}return{reset:M,burst:A,update:T}}var jn=G,Zl=1/120,Ca=2567477,Vi=1053206,Ra=1841945,Ru=12039341,lo=5264481,Mr=16737552,Wd=16772038,xb=332580,_m=[];function Yd(i,t,e,n,r){let s=i.index?i.toNonIndexed():i;s.deleteAttribute("uv"),s.translate(e,n,r);let o=new se(t),a=new Float32Array(s.attributes.position.count*3);for(let l=0;l<a.length;l+=3)o.toArray(a,l);s.setAttribute("color",new _e(a,3)),_m.push(s)}function wn(i,t,e,n,r,s,o){Yd(new Cn(1,12,8).scale(r,s,o),i,t,e,n)}function Sr(i,t,e,n,r,s,o,a=0){Yd(new _n(r,s,o).rotateZ(a),i,t,e,n)}function Ln(i,t,e,n,r,s=1,o=1){Yd(new dr(e,n,r,12).scale(s,1,o),i,0,t,0)}function Ia(){return wa(_m.splice(0))}function vb(){Ln(Ca,.05,.221,.162,.48,1,.755),wn(Ca,0,.211,0,.223,.139,.158),wn(Vi,0,-.185,0,.192,.146,.139),Ln(Ra,-.11,.187,.194,.088,1,.78),Ln(lo,.276,.186,.219,.083,1,.75),Ln(Vi,.343,.116,.154,.105,1,.94),Sr(Ra,0,.104,.15,.231,.273,.076);for(let o=0;o<5;o++)Sr(lo,0,.012+.047*o,.193,.197,.031,.018);for(let o of[-1,1])wn(Mr,.202*o,.256,.006,.114,.101,.127),wn(Vi,.208*o,.231,.012,.114,.085,.128),Sr(Mr,o*.105,.1,-.147,.056,.41,.031,-o*.257),Sr(Mr,o*.102,.117,.151,.053,.396,.036,-o*.275),Sr(Ru,o*.106,.067,-.17,.072,.055,.014),Sr(Ru,o*.145,.26,.168,.044,.038,.011),Sr(Vi,o*.169,-.131,0,.065,.12,.158);Sr(Ru,0,-.107,-.145,.083,.075,.025);let i=Ia();wn(Wd,0,.005,0,.156,.173,.17),wn(Vi,0,-.112,0,.131,.056,.148),wn(Mr,0,-.081,-.046,.156,.07,.167),wn(xb,0,.012,-.066,.164,.088,.147),wn(4093333,0,.048,-.109,.138,.018,.101),wn(Vi,0,.064,-.056,.171,.028,.163),Sr(Vi,0,-.077,-.21,.079,.028,.012);for(let o of[-1,1])wn(Vi,o*.151,.008,-.035,.025,.044,.041),wn(Ru,o*.164,.008,-.035,.018,.025,.023),wn(Mr,o*.069,.011,.071,.043,.16,.094);let t=Ia();Ln(Ca,0,.093,.074,.304),Ln(Mr,.082,.099,.096,.095),Ln(Wd,.02,.089,.087,.021),wn(Ra,0,-.15,0,.087,.086,.085);let e=Ia();Ln(Ca,0,.081,.058,.294),Ln(lo,.038,.086,.076,.149),Ln(Mr,-.063,.076,.073,.038),Ln(Vi,-.105,.069,.071,.05),wn(Vi,0,-.196,0,.071,.096,.067),wn(Mr,0,-.178,.036,.063,.066,.036),wn(Vi,0,-.197,-.053,.05,.049,.039);let n=Ia();Ln(Ca,0,.119,.092,.43,1,1.055),Ln(lo,.038,.12,.109,.143),Ln(Mr,-.063,.108,.105,.031),wn(Ra,0,-.206,0,.1,.108,.106),wn(lo,0,-.203,-.067,.096,.107,.065);let r=Ia();Ln(Ca,0,.093,.065,.42),Ln(Ra,-.061,.096,.071,.302),Ln(Wd,.081,.101,.099,.029),Ln(Mr,.042,.099,.098,.035);for(let o of[-.02,-.092])Ln(lo,o,.092,.088,.023);wn(Ra,0,-.215,-.053,.087,.082,.155),Sr(Vi,0,-.265,-.053,.157,.046,.284),wn(lo,0,-.211,-.152,.082,.054,.069);let s=Ia();return[i,t,e,n,r,s,e,n,r,s]}var Yr=[[-.207,.254,0],[.207,.254,0],[-.112,-.214,0],[.112,-.214,0],[0,.501,-.035]],bm=[];function Ai(i,t,e,n=e){bm.push([i,t,e,n])}for(let i=0;i<4;i++)for(let t=i+1;t<4;t++)Ai(i,t,new jn(...Yr[i]).distanceTo(new jn(...Yr[t])));for(let i=0;i<2;i++){Ai(i,4,.312,.325),Ai(i+2,4,.681,.725);let t=2*i-1,e=5+i*4,n=(r,s,o,a,l)=>{let c=new jn(s,o,a).setLength(l).add(new jn(...Yr[r]));Ai(r,Yr.length,l),Yr.push(c.toArray())};n(i,t*.89,i?.41:-.25,-.27,.309),n(e,t*.56,.73,-.55,.285),n(i+2,t*.41,-.69,-.84,.437),n(e+2,t*.18,-.94,.39,.421),Ai(i,e+1,.235,.586),Ai(i+2,e+3,.33,.849),Ai(1-i,e,.398,.751),Ai(i,e+2,.537,.918),Ai(3-i,e+2,.36,.687),Ai(4,e+1,.219,2),Ai(4,e,.218,2)}Ai(7,11,.211,1.19);Ai(8,12,.196,1.91);var yb=[.142,.142,.119,.119,.157,.088,.109,.111,.13,.088,.109,.111,.13],Iu=[.3,.3,.246,.246,.447,.79,1.31,.43,.751,.79,1.31,.43,.751],Xn=new jn,Pa=new jn,Da=new jn;function _b(i){let{p:t,old:e}=i;for(let n=0;n<t.length;n++){let r=t[n];Xn.subVectors(r,e[n]).multiplyScalar(n>=5?.9969:.9979),e[n].copy(r),r.add(Xn),r.y-=18.8*Zl*Zl}for(let n=0;n<6;n++){for(let[r,s,o,a]of bm){let l=t[r],c=t[s],u=Xn.subVectors(l,c).length();if(u<1e-8||u>=o&&u<=a)continue;let f=(Ot(u,o,a)/u-1)/(Iu[r]+Iu[s]);l.addScaledVector(Xn,f*Iu[r]),c.addScaledVector(Xn,-f*Iu[s])}if(n%2!==0)for(let r=0;r<t.length;r++){let s=t[r],o=s.x,a=-s.z,l=Dt(o,a),c=l+yb[r]-s.y;if(c<=0)continue;Da.set(l-Dt(o+.08,a),.08,l-Dt(o,a-.08)).normalize(),Xn.subVectors(s,e[r]);let u=Math.min(0,Xn.dot(Da));s.addScaledVector(Da,Math.min(c,.24)*Da.y),Xn.addScaledVector(Da,-u).multiplyScalar(Math.max(0,.986+u*6.1)),e[r].copy(s).sub(Xn).addScaledVector(Da,u*.24)}}}var Yl=new jn,qr=new jn,Pu=new jn,Xd=new jn,qd=new jn,vm=new Pe;function ym(i){let{p:t,group:e}=i,n=e.children;Xd.lerpVectors(t[0],t[1],.5),qd.lerpVectors(t[2],t[3],.5),Yl.subVectors(t[1],t[0]).normalize(),qr.subVectors(Xd,qd).normalize(),Pu.crossVectors(Yl,qr).normalize(),Yl.crossVectors(qr,Pu).normalize(),n[0].position.lerpVectors(Xd,qd,.542),n[0].quaternion.setFromRotationMatrix(vm.makeBasis(Yl,qr,Pu)),n[1].position.copy(t[4]),n[1].quaternion.copy(n[0].quaternion);function r(s,o,a){qr.subVectors(t[o],t[a]).normalize(),Pa.crossVectors(qr,Pu),Pa.lengthSq()<.01&&Pa.crossVectors(qr,Yl),Pa.normalize(),Xn.crossVectors(Pa,qr),n[s].quaternion.setFromRotationMatrix(vm.makeBasis(Pa,qr,Xn)),n[s].position.lerpVectors(t[o],t[a],.5)}for(let s=0;s<2;s++){let o=5+s*4,a=2+s*4;r(a,s,o),r(a+1,o,o+1),r(a+2,s+2,o+2),r(a+3,o+2,o+3)}}function Mm(i){let t,e=[];function n(){t??=vb();let a=new Ce;a.name="Rally driver";let l=new Se({vertexColors:!0,metalness:.12,roughness:.58,alphaHash:!0});for(let c of t){let u=new ce(c,l);u.castShadow=u.receiveShadow=!0,a.add(u)}return i.add(a),{group:a,material:l,p:Yr.map(()=>new jn),old:Yr.map(()=>new jn)}}function r(){for(let a of e)a.group.visible=!1}function s(a,l,c,u,f,m,h){let d=e.find(b=>!b.group.visible);d||(e.length<10?(d=n(),e.push(d)):d=e.reduce((b,w)=>b.age>w.age?b:w)),d.age=d.acc=0,d.group.visible=!0,d.material.opacity=1,d.material.color.setHex(h??16777215).lerp(new se(16777215),.81);let v=m&1?1:-1,x=new jn((m&4?-1:1)*(5.8+m%11*.127),v*2.9,-v*4.71),p=new jn(v*9.4+Ot(f,-12,12)*.23,12.45,-Math.max(4,u*.637));for(let b=0;b<Yr.length;b++){let w=d.p[b].fromArray(Yr[b]);Xn.crossVectors(x,w).add(p),(b===6||b===10)&&(Xn.y+=3,Xn.x+=(b===6?-1:1)*1.48),(b===8||b===12)&&(Xn.y-=1.33,Xn.z+=b===8?-2:2),w.x+=a+v*.426,w.y+=l+1.65,w.z-=c,d.old[b].copy(w).addScaledVector(Xn,-Zl)}ym(d)}function o(a){if(!(a<=0)){for(let l of e)if(l.group.visible){if(l.age+=a,l.age>4.3){l.group.visible=!1;continue}for(l.material.opacity=Ot((4.3-l.age)*2,0,1),l.acc+=Math.min(a,.25);l.acc>=Zl;)_b(l),l.acc-=Zl;ym(l)}}}return{launch:s,update:o,reset:r}}function Sm(i){let t=xm(i),e=Mm(i),n=pm(i),r=new Xs(16755790,0,16,1.7);i.add(r);let s,o=[],a=0,l=0,c=new hn,u=new G;function f(){o=[],a=0,l=0,r.intensity=0,t.reset(),e.reset(),n.reset()}function m(p,b,w,g,y){let M=y/(1+.05*g);M>r.intensity&&(r.position.set(p,b,-w),r.intensity=M),l=Math.max(l,Math.min(1,M/310)/(1+g*.06))}function h(p,b,w,g){for(s=p,r.intensity*=Math.exp(-g*6),l*=Math.exp(-g*6.5);a<p.spent.length;a++){let y=qn[p.spent[a]],M=Math.hypot(y.x-b.x,y.s-b.s);if(M>112)continue;let A=Dt(y.x,y.s)+.74;t.burst(y.x,A,y.s,0,"drum",y.id+207,14498067),m(y.x,A+1.1,y.s,M,224)}for(let y of p.list){let M=o[y.i]??={round:0,wreck:0,hit:0},A=w[y.i],T=Math.hypot(y.x-b.x,y.s-b.s),_=xp[p.series||0][y.model].color;if(y.det&&(M.det||0)<y.det&&Math.hypot(y.tx-b.x,y.ts-b.s)<115&&(t.burst(y.tx,y.ty,y.ts,0,"wreck",y.i*3041+y.det,15307558),m(y.tx,y.ty+1.56,y.ts,Math.hypot(y.tx-b.x,y.ts-b.s),346)),M.det=y.det,y.exploded>(M.exploded||0)){let S=Math.hypot(y.ex-b.x,y.es-b.s);S<120&&(t.burst(y.ex,y.ey,y.es,0,"wreck",y.i*137+y.exploded,16742935),m(y.ex,y.ey+1.4,y.es,S,330))}if(M.exploded=y.exploded,y.fogT>=0&&y.fogT!==M.fog&&T<110&&p.t-y.fogT<4&&t.burst(y.fx,Dt(y.fx,y.fs)+.75,y.fs,0,"smoke",y.i*471+y.use,3421751),M.fog=y.fogT,M.round<y.round&&T<100&&wr(y.model)==="rocket")m(y.rx,y.ry,y.rs,T,39);else if(M.round<y.round&&T<100){let S=y.target>=0?p.list[y.target]:null;if(S){let E=S.x+Math.sin(y.round*14)*.56,R=S.s-1.82;t.burst(E,S.y+1.07+.23*Math.sin(y.round*2),R,S.v,"hit",y.round,_)}else if(y.target===-1){let E=y.x+y.dx,R=y.s+y.beam,C=Dt(E,R);y.y+1.91+y.dy<C+.25&&t.burst(E,C+.08,R,0,"sand",y.round,_)}T<18&&m(y.x+(y.round%2?1:-1)*.86,y.y+1.73,y.s+2.3,T,7)}if(M.wreck<y.wreck&&T<160&&(y.reboot||y.out)){let S=113*y.i+244*y.wreck+Math.round(y.s*3);A.update(y,0,p.t);let E=S&1?1:-1;M.toss={x:y.x,y:y.y,s:y.s,age:0,v:y.launchV*Math.cos(y.yaw),vx:y.launchX,sign:E,base:A.group.quaternion.clone()},t.burst(y.x,y.y+1,y.s,y.launchV,"wreck",S,_),e.launch(y.x,y.y,y.s,y.launchV,y.launchX,S,_),m(y.x,y.y+1.85,y.s,T,462)}else y.hit>M.hit+.22&&T<80&&!y.out&&!y.reboot&&y.event!==3&&t.burst(y.x,y.y+.7,y.s+1.17,y.v,"crash",y.i+Math.floor(p.t*16),_);M.hit=y.hit,M.wreck=y.wreck,M.round=y.round,!y.out&&!y.reboot&&(M.toss=null)}}function d(p,b,w){let g=o[p.i].toss;if(!g||g.age>=3.5)return!1;let y=g.age=Math.min(3.5,g.age+w),M=(1-Math.exp(-y*1.78))*.39,A=g.x+M*(g.vx-9*g.sign),T=g.s+M*g.v,_=Dt(A,T),S=y<1.16?7.6*y*(1.16-y):y<1.66?5.7*(y-1.16)*(1.66-y):0,E=Math.PI*Math.min(1,y/.99)+.32*Math.sin((y-.99)*12)*Math.exp(-3*Math.abs(y-.99)),R=_+Math.max(0,g.y-_)*(1-Ot(y*2,0,1))+S+.92+.27*Math.abs(Math.sin(E));return c.setFromEuler(b.group.rotation.set(-.46*Math.sin(Math.min(y/1.45,1)*Math.PI),-g.sign*M*2,g.sign*E,"YXZ")),b.group.quaternion.copy(g.base).multiply(c),u.set(0,.92,0).applyQuaternion(b.group.quaternion),b.group.position.set(A,R,-T).sub(u),b.group.visible=b.shade.visible=!0,b.shade.position.set(A,_+.06,-T),b.shade.material.opacity=.63/(1+S),y>=1.16&&!g.contact&&(g.contact=!0,t.burst(A,_+.42,T,0,"crash",p.i,7957847)),g.cx=A,g.cy=R,g.cs=T,!0}function v(p,b,w){let g=o[p.i]?.toss;if(!g)return!1;let y=g.age,M=Ot(y*1.6,0,1),A=g.cx+g.sign*(6.5+M*8.5),T=g.cs-12.8+M*17+Math.min(y,1.9)*2.6;return b.position.set(A,Math.max(Dt(A,T)+1.4,g.cy+3.4),-T),w.set(g.cx+g.sign*Math.min(y*5,3.5),g.cy+.94,-g.cs-1.4),!0}function x(p,b){n.update(s,p,b),t.update(p,b),e.update(p)}return{reset:f,step:h,tumble:d,follow:v,update:x,get shake(){return l}}}function bb(i){let t=[[.34,-.14],[.345,.044],[.359,.06],[.359,.081],[.342,.095]];for(let s of[.36,.72])t.push([.342,s-.047],[.368,s-.019],[.368,s+.009],[.342,s+.037]);t.push([.342,1.015],[.363,1.028],[.363,1.057],[.333,1.062],[.325,.98],[0,.966]);let e=new bi(t.map(s=>new Yt(...s)),32),n=new Ee({uniforms:i,vertexShader:`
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
   }`}),r=new En(e,n,48);return r.castShadow=!0,r}function Mb(i){let t=new Bn().copy(new Qe(1,1)),e=1392;t.setAttribute("source",new fn(new Float32Array(e*4),4)),t.setAttribute("kind",new fn(new Float32Array(e),1));let n=new Ee({transparent:!0,depthWrite:!1,uniforms:i,vertexShader:`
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
   }`}),r=new ce(t,n);return r.renderOrder=3,r}function Sb(){let i=2156,t=()=>((i=Math.imul(i,1664525)+1013904223|0)>>>0)/4294967296,e=256,n=Float32Array.from({length:e*e},t),r=new Uint8Array(e*e*4);function s(a,l,c){a*=c/e,l*=c/e;let u=a|0,f=l|0,m=u+1&c-1,h=f+1&c-1,d=a-u,v=l-f;return d*=d*(3-2*d),v*=v*(3-2*v),(n[f*e+u]*(1-d)+n[f*e+m]*d)*(1-v)+(n[h*e+u]*(1-d)+n[h*e+m]*d)*v}for(let a=0;a<e;a++)for(let l=0;l<e;l++){let c=(a*e+l)*4;r[c]=255*(.51*s(l,a,8)+.26*s(l,a,16)+.14*s(l,a,32)+.06*s(l,a,64)+.03*s(l,a,128)),r[c+1]=255*s(l,a,64),r[c+2]=255*t(),r[c+3]=255*(.7*s(l,a,16)+.3*s(l,a,32))}let o=new xn(r,e,e);return o.wrapS=o.wrapT=gn,o.generateMipmaps=!0,o.magFilter=Ye,o.minFilter=vn,o.needsUpdate=!0,o}function wb(i){let t=new Ee({uniforms:i,transparent:!0,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-1,polygonOffsetUnits:-1,vertexShader:`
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
   }`});return new En(new Qe(4,4).rotateX(-Math.PI/2),t,48)}function wm(i){let t={clock:{value:0},noiseMap:{value:Sb()}},e=bb(t),n=Mb(t),r=wb(t);for(let c of[e,n,r])c.frustumCulled=!1,i.add(c);let s=[],o,a=-1/0;function l(c,u,f){if(!(o&&u>0))for(let m=0;m<f;m++){let h=c+(m===2?-.82:m===1?.91:0),d=ve(h)+u*(en(h)+.5+(m===1?.37:m===2?.72:0)),v=Dt(d,h),x=3.85*Math.sin(d*17.3+h*.8),p=new Pe().makeRotationY(x).setPosition(d,v,-h),b=Dt(d+.5,h)-Dt(d-.5,h),w=Dt(d,h-.5)-Dt(d,h+.5),g=new Pe().set(1,0,0,d,b,1,w,v+.055,0,0,1,-h,0,0,0,1);s.push({x:d,y:v,s:h,seed:x,drum:p,spill:g})}}return(c,u,f)=>{if(o!==!!c.beach){o=!!c.beach,a=-1/0,s.length=0;for(let x of[6,28,43,57.5,102,125,173])l(x,-1,x===6||x===102?3:2);for(let x of[14.25,32,42,80,124,185])l(x,1,x===14.25?3:2);for(let x=298;x<Vn;x+=Math.round(145+55*Math.sin(x*8)))Math.abs(x-Math.round(x/1e3)*1e3)>25&&l(x,x%2?1:-1,x%3===1?3:2);for(let x=1e3;x<=Vn;x+=1e3)for(let p of[-1,1])l(x-4,p,2);s.sort((x,p)=>x.s-p.s)}if(f>0&&(t.clock.value+=f),Math.abs(u.s-a)<8)return;a=u.s;let m=0,h=0,{source:d,kind:v}=n.geometry.attributes;for(let x of s){let{x:p,y:b,s:w,seed:g,drum:y,spill:M}=x;if(!(w<u.s-46)){if(w>u.s+168)break;e.setMatrixAt(m,y),r.setMatrixAt(m,M),m++;for(let A=-12;A<=16;A++)d.setXYZW(h,p,b+.99,-w,g),v.setX(h++,A)}}e.count=r.count=m,e.instanceMatrix.needsUpdate=r.instanceMatrix.needsUpdate=!0,n.geometry.instanceCount=h,d.needsUpdate=v.needsUpdate=!0}}var{sin:Jr,cos:ys,PI:Hi,abs:Tb,max:iT,min:Tm}=Math,Gi={nitro:60671,repair:5177221,shield:4691199,fury:16738593,bomb:16751638,emp:12019711,smoke:14082796},Ab={4:Gi.nitro,5:Gi.repair,6:Gi.shield,7:Gi.fury,11:Gi.bomb,12:Gi.emp,13:Gi.smoke},Qn=1712163,Eb=2301983,Cb=3222569,Zr=9407875,co=4999235,Jl=8799273,Du=16759316;function Lu(i,t=256,e=t){let n=document.createElement("canvas");n.width=t,n.height=e,i(n.getContext("2d"),t,e);let r=new Nn(n);return r.colorSpace=qe,r.anisotropy=4,r}function Rb(){let i=Lu((t,e)=>{let n=18,r=()=>(n=n*16807%2147483647)/2147483647;t.fillStyle="#f4f1e8",t.fillRect(0,0,e,e);for(let s=0;s<1300;s++){let o=r()*e,a=r()*e;t.fillStyle=s%2?"#52332063":"#ffefc48c",t.fillRect(o,a,1+r()**6*25,.8+r()*2),s%6===0&&(t.fillStyle="#5a311825",t.beginPath(),t.arc(o,a,2+r()*15,0,Hi*2),t.fill())}});return i.wrapS=i.wrapT=gn,new Se({map:i,metalness:.24,roughness:.66,vertexColors:!0})}function Ib(i,t){let e=nn(),{box:n,bar:r,put:s}=e;function o(f,m,h,d){n(Qn,f,m,h,d,.22,.046);for(let v=0;v<5;v++)n(Du,f+d*(v-2)*.188,m,h+.027,d*.091,.236,.013,0,0,-.48)}function a(f,m,h,d,v,x,p=0,b=0){s(new Ze(d,v,6,24),x,f,m,h,p,b)}if(i==="tires"){for(let f=0;f<3;f++){let m=f===2?.07:f===0?-.52:.53,h=f===2?.83:.23,d=f===2?.04:-.11,v=f===2?.57:Hi*.5;a(m,h,d,.374,.156,Eb,v);for(let x=0;x<20;x++){let p=2*Hi*x/20,b=ys(p)*.52,w=Jr(p)*.52,g=new hn().setFromEuler(new Fn(v,0,p));s(new _n(.057,.111,.225),Cb,m+b,h+w*ys(v),d+w*Jr(v),g)}a(m,h-.102*Jr(v),d+.102*ys(v),.295,.019,co,v)}o(0,.29,.473,1.86);for(let f of[-1,1])n(Jl,.76*f,.18,.44,.052,.54,.048)}else if(i==="barrel"){for(let f=0;f<2;f++){let m=f===0?-.48:.46,h=f===0?-.17:.09,d=f===0?1.23:1.07;r(f===0?12334876:13976593,.419,[m,0,h],[m,d,h],24);for(let v of[.04,d*.31,d*.68,d-.02])a(m,v,h,.42,.023,co,Hi*.5);r(16768925,.422,[m,d*.38,h],[m,d*.61,h],24),r(Qn,.083,[m+.21,d,h],[m+.21,d+.036,h],10),n(Qn,m,.49*d,h+.428,.212,.212,.02,0,0,Hi*.25),n(Du,m,.49*d,h+.442,.162,.162,.015,0,0,Hi*.25),n(Qn,m,.51*d,h+.455,.042,.11,.012),n(Qn,m,.423*d,h+.455,.04,.034,.012);for(let v=0;v<12;v++)n(v%2?Jl:co,m+.36*Jr(v*.21),d*.21+.024*v,h+.415*ys(v*.21),.016,.09,.023)}o(.46,.87,.54,.73)}else if(i==="wreck"){n(Jl,0,.46,0,1.48,.71,1.02,.04,0,.03),n(Qn,0,.19,.04,1.78,.23,1.13),n(co,0,.77,0,1.61,.18,1.12);for(let f of[-1,1]){n(Qn,.52*f,.92,0,.56,.29,1.11,0,0,-.34*f);for(let m=0;m<4;m++){let h=m*.25-.39;r(Zr,.074,[.57*f,1.03,h],[.96*f,.69,h],8),r(co,.077,[.96*f,.69,h],[.92*f,.41,h],8),r(Qn,.053,[.34*f,.78,h],[.34*f,1.18,h],8),r(Jl,.109,[.34*f,1.18,h],[.34*f,1.21,h],8)}for(let m=0;m<6;m++)n(m%2?Zr:Qn,.52*f,.75+m*.045,.578,.49,.027,.14,0,0,-.34*f)}for(let[f,m,h]of[[-.35,.44,.211],[0,.67,.174],[.29,.39,.147]])r(2170653,h,[f,m,.51],[f,m,.646],16),a(f,m,.655,h-.021,.018,Zr),r(Zr,h*.32,[f,m,.66],[f,m,.705],8);r(Jl,.146,[-.9,.2,-.49],[.87,.38,-.72]),o(0,.17,.662,1.69)}else if(i==="jump")n(co,0,2,0,.08,4.28,.083),n(Qn,0,.27,0,.18,.61,.18),n(Du,0,.55,0,.19,.102,.19),n(Zr,0,4.17,0,1.23,.045,.075);else{let f=Gi[i],m=i==="smoke"||i==="emp"||i==="bomb";if(n(Qn,0,.54,0,1.48,.94,1.11),m){n(3490643,0,.574,0,1.46,.612,1.192);for(let h of[-1,1]){r(Zr,.027,[.352*h,1.09,0],[.352*h,1.24,0]);for(let d=0;d<3;d++)n(f,.66*h,.429+d*.093,.627,.134,.05,.025,0,0,h*.25);for(let d of[.253,.848])n(f,0,d,.614*h,1.068,.039,.026)}r(Qn,.04,[-.37,1.237,0],[.37,1.237,0])}n(f,0,.58,0,1.55,.71,1.165),n(co,0,1.06,0,1.55,.124,1.14);for(let h of[-1,1]){n(Qn,0,.55,.586*h,.94,.538,.042),n(Qn,.767*h,.548,0,.09,.56,.68);for(let d of[-1,1])n(Qn,.65*h,.556,.5*d,.242,1.11,.24),n(Zr,.65*h,.873,.607*d,.146,.21,.054),r(Zr,.039,[h*.637,.238,.6*d],[h*.637,.238,.646*d],6);for(let d=-2;d<=2;d++)n(Zr,.627*h,1.15,d*.17,.165,.068,.112);n(Qn,0,.545+.484*h,0,1.625,.128,1.235)}}let l=e.finish(t).geometry,c=l.attributes.position,u=new Float32Array(c.count*2);for(let f=0;f<c.count;f++)u[2*f]=c.getX(f)+c.getZ(f)*.43,u[2*f+1]=c.getY(f)+c.getZ(f)*.69;return l.setAttribute("uv",new _e(u,2)),l}function Pb(i){let t="#"+(Gi[i]??Du).toString(16).padStart(6,"0");return Lu(e=>{function n(s,o){e.fillStyle=o,e.beginPath(),s.forEach(([a,l],c)=>c?e.lineTo(a,l):e.moveTo(a,l)),e.closePath(),e.fill()}if(i==="jump"){e.fillStyle="#141b21",e.fillRect(1,1,254,510),e.fillStyle=t,e.fillRect(8,8,240,496);for(let s of[42,185])n([[23,s+67],[128,s],[233,s+67],[233,s+137],[128,s+77],[23,s+137]],"#0d1218");e.fillStyle="#10191f",e.textAlign="center",e.font="94px Head, sans-serif",e.fillText("JUMP",128,452,210);return}if(i==="danger"){n([[128,8],[253,230],[3,230]],"#161510"),n([[128,28],[236,220],[20,220]],t),n([[113,90],[143,90],[138,163],[118,163]],"#181719"),e.fillStyle="#181719",e.fillRect(116,178,24,24);return}for(let[s,o]of[[122,"#071019"],[116,t],[98,"#071019"]])e.fillStyle=o,e.beginPath(),e.arc(128,128,s,0,2*Hi),e.fill();let r="#fffdf5";if(i==="nitro"&&n([[136,48],[82,144],[123,144],[107,208],[181,101],[140,101],[165,48]],r),i==="repair"&&(e.fillStyle=r,e.fillRect(107,58,42,140),e.fillRect(58,107,140,42)),i==="shield"&&(n([[128,52],[190,78],[180,153],[159,183],[128,207],[97,183],[76,153],[66,78]],r),n([[128,76],[166,93],[159,144],[145,168],[128,182]],t)),i==="bomb"){let s=(o,a,l,c)=>{e.fillStyle=c,e.beginPath(),e.arc(o,a,l,0,2*Hi),e.fill()};n([[128,88],[148,69],[174,97],[154,117]],r),s(114,146,52,r),s(114,146,36,t),n([[77,151],[132,106],[148,126],[93,170]],r),n([[174,42],[180,61],[201,57],[185,73],[198,89],[176,83],[167,98],[165,78],[149,73],[167,65]],t)}if(i==="emp"){e.lineWidth=17;for(let s of[-1,1])for(let o of[53,78]){let a=s<0?Hi:0;e.beginPath(),e.arc(128,128,o,a-.69,a+.69),e.strokeStyle=o===53?t:r,e.stroke()}n([[139,42],[83,141],[119,141],[108,213],[173,111],[137,111],[160,42]],r)}if(i==="smoke"){e.fillStyle=r;for(let[s,o,a]of[[77,127,24],[110,108,35],[139,95,37],[172,119,28],[151,125,31],[108,132,26]])e.beginPath(),e.arc(s,o,a,0,2*Hi),e.fill();n([[57,163],[183,163],[167,176],[76,176]],t),n([[106,184],[169,184],[150,196],[91,196]],r)}if(i==="fury"){for(let s of[100,156])n([[s,58],[s+17,83],[s+17,130],[s+25,145],[s+25,163],[s-25,163],[s-25,145],[s-17,130],[s-17,83]],r);e.fillStyle=t,e.fillRect(90,170,20,25),e.fillRect(146,170,20,25)}},256,i==="jump"?512:256)}function Db(i,t,e,n=!1){let r=new En(t,e,64);return r.instanceMatrix.setUsage(Ue),r.count=0,r.frustumCulled=!1,r.castShadow=r.receiveShadow=n,r.visible=!1,i.add(r),r}function Lb(i){let e=new Float32Array(1260),n=new Float32Array(1260),r=[],s=new Map,o=new ye;o.setAttribute("position",new _e(e,3)),o.setAttribute("color",new _e(n,3));let a=new ml(o,new $o({vertexColors:!0,transparent:!0,depthWrite:!1,blending:hi}));a.frustumCulled=!1,a.renderOrder=6,i.add(a);let l;return(c,u,f)=>{c!==l&&(l=c,r.length=0,s.clear());for(let h of c.list){let d=s.get(h.i)||[0,0],v=h.flash||0,x=h.hit||0;if(!c.test&&Tb(h.s-u.s)<70&&(v>d[0]+.15||x>d[1]+.08)){let p=v>d[0]&&Ab[h.event]||16747044;for(let b=0;b<42&&r.length<210;b++){let w=b%2?1:-1,g=Math.random;r.push({x:h.x+w*.92,y:h.y+.47+g()*.8,z:-h.s-.53,dx:w*(1+g()*10)+h.vx,dy:1+g()*9,dz:-h.v*(.32+g()*.81)+g()*6,life:.2+g()*.4,c:new se(b%4?p:16776416)})}}s.set(h.i,[v,x])}let m=0;for(let h=0;h<r.length;h++){let d=r[h];if(d.life-=f,d.dy-=f*20,d.life<=0)continue;r[m]=d;let v=.006+.009*Tm(1,d.life*5);d.x+=d.dx*f,d.y+=d.dy*f,d.z+=d.dz*f;let x=Tm(1,d.life*5);e.set([d.x,d.y,d.z,d.x-d.dx*v,d.y-d.dy*v,d.z-d.dz*v],m*6),n.set([d.c.r*x*3,d.c.g*x*3,d.c.b*x*3,d.c.r*x*.1,d.c.g*x*.1,d.c.b*x*.1],m*6),m++}r.length=m,a.visible=!!r.length,o.setDrawRange(0,r.length*2),o.attributes.position.needsUpdate=o.attributes.color.needsUpdate=!0}}function Am(i){let t={},e={},n=[],r=Rb(),s=new Qe(1,1),o=(p,b,w=!1)=>{let g=Db(i,p,b,w);return n.push(g),g};for(let p of["tires","barrel","wreck","jump",...Object.keys(Gi)])t[p]=o(Ib(p,r),r,!0);for(let p of["jump","danger",...Object.keys(Gi)])e[p]=o(s,new ke({map:Pb(p),alphaTest:.37,side:Re}));let a=Lu((p,b)=>{let w=p.createLinearGradient(0,0,b,0);for(let[y,M]of[[0,0],[.3,.17],[.47,.53],[.5,.95],[.53,.53],[.7,.17],[1,0]])w.addColorStop(y,"rgba(255,255,255,"+M+")");p.fillStyle=w,p.fillRect(0,0,b,b),p.globalCompositeOperation="destination-in";let g=p.createLinearGradient(0,0,0,b);g.addColorStop(0,"#fff0"),g.addColorStop(1,"#ffff"),p.fillStyle=g,p.fillRect(0,0,b,b)}),l=Lu((p,b)=>{let w=p.createRadialGradient(b/2,b/2,0,b/2,b/2,b/2);w.addColorStop(0,"#fff"),w.addColorStop(.39,"#ffffff6b"),w.addColorStop(.65,"#ffffff21"),w.addColorStop(1,"#ffffff00"),p.fillStyle=w,p.fillRect(0,0,b,b)});function c(p,b){return o(s,new ke({map:p,transparent:!0,opacity:b,blending:hi,depthWrite:!1}))}let u=c(l,.85),f=c(a,.91),m=o(s,new ke({map:l,color:2494723,transparent:!0,opacity:.95,depthWrite:!1,polygonOffset:!0,polygonOffsetFactor:-3})),h=new Ge,d=new se,v=Lb(i);function x(p,b,w,g,y,M=1,A=1,T=0,_=0,S){h.position.set(b,w,g),h.rotation.set(T,y,_,"YXZ"),h.scale.set(M,A,1),h.updateMatrix(),S!==void 0&&p.setColorAt(p.count,d.setHex(S)),p.setMatrixAt(p.count++,h.matrix)}return(p,b,w)=>{for(let g of n)g.count=0;if(v(p,b,w),!p.test){for(let g=b.cursor||0;g<qn.length;g++){let{x:y,s:M,kind:A}=qn[g],T=M-b.s;if(T>196)break;if(T<0||A==="barrel"&&p.spent.includes(g))continue;let _=Dt(y,M),S=-Math.atan(qi(M)),E=Gi[A],R=-M,C=ys(S),I=Jr(S),B=Math.atan(Dt(y-I*.5,M+C*.5)-Dt(y+I*.5,M-C*.5)),U=Math.atan(Dt(y+C*.5,M+I*.5)-Dt(y-C*.5,M-I*.5));x(t[A],y,_,R,S,1,1,B,U),x(m,y,_+.048,R,S,3.65,2.72,-Hi*.5+B,U);let k=Math.atan2(b.x-y,T+9),z=Ot((T-30)/95,0,1),Z=Ot(T/9,.035,1);if(E){let N=1+.09*Jr(p.t*6.3+g),J=2.61+z*1.16,q=(1.44+z*1.5)*Z;x(f,y,_+1.05+3.6*Z,R,k,1.62*N*Z,7.2*Z,0,0,E),x(u,y,_+J,R,k,q*2.9*N,q*2.9*N,0,0,E),x(e[A],y+.15*Jr(k),_+J,R+.15*ys(k),k,q,q),x(u,y,_+.075,R,S,4.5,4,-Hi*.5+B,U,E),x(e[A],y+.654*Jr(S),_+.547,R+.654*ys(S),S,.522,.522)}else{let N=(.92+1.32*z)*Z;x(e.danger,y,_+1.98+z*.78,R,k,N,N)}}if(!p.beach)for(let[g,,y]of Pi){let M=g-y*.57;if(!(M<b.s-12||M>b.s+212))for(let A of[-1,1]){let T=ve(M)+A*(en(M)+.38),_=Dt(T,M),S=-Math.atan(qi(M-27))-.18*A;x(t.jump,T,_,-M,S),x(e.jump,T+.068*Jr(S),_+2.82,-M+.068*ys(S),S,1.32,2.64)}}}for(let g of n)g.visible=g.count>0,g.visible&&(g.instanceMatrix.needsUpdate=!0,g.instanceColor&&(g.instanceColor.needsUpdate=!0))}}function Ub(){let t=new Uint8Array(16384),e=2389,n=Float32Array.from(t,()=>(e=e*16807%2147483647)/2147483647),r=(a,l,c)=>n[(l&c)*128+(a&c)],s=(a,l,c)=>a+(l-a)*c*c*(3-2*c);for(let a=0;a<t.length;a++){let l=0;for(let c=0;c<5;c++){let u=16>>c,f=a%128/u,m=(a>>7)/u,h=f|0,d=m|0,v=128/u-1;l+=s(s(r(h,d,v),r(h+1,d,v),f-h),s(r(h,d+1,v),r(h+1,d+1,v),f-h),m-d)*(.51/2**c)}t[a]=255*l}let o=new xn(t,128,128,gr);return o.wrapS=o.wrapT=gn,o.magFilter=o.minFilter=Ye,o.needsUpdate=!0,o}var Fb;function Em(){let i=Tr().points,t=24,e=3*t,n=new Bn().copy(new Qe(1,1)),r=new fn(new Float32Array(3*e),3),s=new fn(new Float32Array(4*e),4);n.setAttribute("centerPoint",r),n.setAttribute("info",s);let o=new Ee({uniforms:{mist:{value:Fb??=Ub()},hood:{value:0}},transparent:!0,depthWrite:!1,vertexShader:`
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
   }`}),a=new ce(n,o);a.frustumCulled=!1,a.renderOrder=5,a.name="Damage vent trails";let l=[0,0,0],c=null;function u(f,m,h){let d=c===null?1:Math.max(0,f.clock-c);c=f.clock,o.uniforms.hood.value=Number(h);let v=0;for(let x=0;x<3;x++){let[p,b,w]=i[x],g=x-1,y=Math.min(1,Math.max(0,(f.damage[x]-5)/19));l[x]+=(y-l[x])*(1-Math.exp(-d*8));let M=l[x];if(!(M<.015))for(let A=0;A<t;A++){let T=(f.clock*1.38+8+A/t+x*.34)%1,_=A*4.43+x*2.4,S=Math.sin(15*T+_)*.045+Math.cos(T*6+_)*.18*T,E=T*(.55+Math.min(5.8,m.v*.114))*(.33+.67*Math.min(1,T*2.5)),R=g*(.48*E+.29*T)-m.steer*T*.6+S,C=T*(1.21+M*1.72+.28*Math.sin(_))+.065*Math.sin(_+T*9)*T;r.setXYZ(v,p+R,b+.057+C,w+.018+E),s.setXYZW(v,.14+.11*M+T*(.6+1.2*M),T,_,(.15+.56*M)*Math.sqrt(M)),v++}}a.visible=!!v&&!m.out,n.instanceCount=v,r.needsUpdate=s.needsUpdate=!0}return{attach(f,m,h){i=Tr(m,h).points,c=null,l.fill(0),f.children[0].add(a)},detach(){a.removeFromParent()},update:u}}var Nb=new zi(1,1,1,1,.16),Bb=new Se({roughness:.46,metalness:.32}),Ob=15266556,Zd=1203656,Cm=9609137,La=1055014,zb=new G(0,1,0),Rm=[-1,1];function Im(){let i=new Ce,t=new En(Nb,Bb,38);i.name="42 \xB7 Rival",t.frustumCulled=!1,t.castShadow=!0,i.add(t);let e=new G,n=new G,r=new Ge,s=new se,o=0;function a(f){r.updateMatrix(),t.setMatrixAt(o,r.matrix),t.setColorAt(o++,s.setHex(f))}function l(f,m,h,d,v,x,p){r.position.set(m,h,d),r.scale.set(v,x,p),r.quaternion.identity(),a(f)}function c(f,m,h,d,v,x,p,b){e.set(m,h,d),n.set(v,x,p),r.position.lerpVectors(e,n,.5),r.scale.set(b,e.distanceTo(n),b),r.quaternion.setFromUnitVectors(zb,n.sub(e).normalize()),a(f)}function u(f,m,h,d){o=0;let v=.013*Math.sin(f*23)*d,x=.204+v-.028*m;l(Zd,0,x,0,.29,.135,.234),l(La,0,x,.098,.202,.117,.111),l(Ob,0,x+.11,-.019,.296,.127,.166),l(La,0,x+.11,-.105,.26,.088,.022),l(Cm,0,x+.11,.066,.18,.042,.014),c(La,-.11,x+.09,.035,-.168,x+.25,.095,.012),l(f%1.2<.46?16729105:6366484,-.168,x+.25,.095,.036,.036,.036);for(let w of Rm){l(7666943,w*.061,x+.117,-.12,.063,.035,.014);for(let g of Rm){let y=Math.sin(18*f)*w*g*d,M=w*.25,A=g*.183+.051*y,T=.025+.05*Math.max(0,y);c(La,w*.093,x,g*.057,M,x+.013,A,.051),l(Zd,M,x,A,.08,.064,.075),c(Cm,M,x,A,M*1.22,T,A,.042),l(La,M*1.22,T,A,.083,.062,.09)}}let p=-.196-.16*m,b=.396-.354*m;c(Zd,.136,x,0,.19,.174,-.105,.066),c(14129493,.19,.174,-.105,.04,b,p,.032),l(La,.04,b,p,.137,.097,.099),t.count=o,t.instanceMatrix.needsUpdate=t.instanceColor.needsUpdate=!0}return{group:i,update:u}}var Uu=G,{sin:kn,cos:_s,PI:fo}=Math,Pm=new Uu(0,1,0),or=i=>i<=0?0:i>=1?1:i*i*(3-2*i);function Ua(i,t){let e=Math.abs(i),n=1.132+.049*(t+1.32)-.022*or((e-.25)/.31),r=or((.355-e)/.055)*or((t+1.2)/.062)*or((-.51-t)/.08);return n+(1.216-n)*r+.71*Math.max(0,t+.43)*or((.78-e)/.24)}function Fu(){let i=new Ce;i.name="42";function t(D,ct=.55,mt=.34){return new Se({color:D,metalness:ct,roughness:mt})}let e=t(15332351,.31,.22),n=t(1066686,.47,.23),r=t(1317408,.54,.31),s=t(11648193,.77,.23),o=t(4476241,.64,.38),a=t(1578772,.12,.78),l=t(12611900,.63,.28),c=t(466741,.39,.12),u=new ke({color:5303551}),f=new ke({color:16121855}),m=new ke({color:16731672}),h=new Map;function d(D,ct=0,mt=0,Pt=0){let it=new Ce;return it.position.set(ct,mt,Pt),D.add(it),it}function v(D,ct,mt,Pt,it,St){let Et=new ce(ct,mt);return Et.position.set(Pt,it,St),D.add(Et),Et.castShadow=!mt.isMeshBasicMaterial,Et.receiveShadow=!0,Et}function x(D,ct){return h.has(D)||h.set(D,ct()),h.get(D)}function p(D,ct,mt,Pt,it,St,Et,Tt,ie=0){let le=ie?x([St,Et,Tt,ie].join(),()=>new zi(St,Et,Tt,2,ie)):x("cube",()=>new _n),O=v(D,le,ct,mt,Pt,it);return ie||O.scale.set(St,Et,Tt),O}function b(D,ct,mt,Pt,it,St,Et,Tt="y",ie=16){let le=v(D,x("tube"+ie,()=>new dr(1,1,1,ie)),ct,mt,Pt,it);return le.scale.set(St,Et,St),Tt==="x"&&(le.rotation.z=fo/2),Tt==="z"&&(le.rotation.x=fo/2),le}function w(D,ct,mt,Pt,it,St){let Et=v(D,x("sphere",()=>new Cn(1,18,12)),ct,mt,Pt,it);return Et.scale.setScalar(St),Et}function g(D,ct,mt){D.position.copy(ct),D.scale.y=D.position.distanceTo(mt),D.quaternion.setFromUnitVectors(Pm,y.subVectors(mt,ct).normalize())}let y=new Uu;function M(D,ct,mt=e){let Pt=d(D);return b(Pt,s,0,.5,0,ct*.65,1),b(Pt,r,0,.42,0,ct,.67),b(Pt,mt,0,.36,0,ct*1.08,.42),b(Pt,l,0,.68,0,ct*1.09,.065),Pt}let A=d(i),T=d(A),_=d(T,0,.148,-.028);b(T,r,0,-.101,0,.077,.081),b(T,s,0,-.114,0,.083,.015),p(T,o,0,0,0,.202,.185,.161,.042),p(T,e,0,.009,-.027,.211,.153,.148,.035),p(T,r,0,-.061,-.099,.092,.021,.016,.005);for(let D=0;D<4;D++)p(T,D===3?n:u,-.029+.019*D,-.061,-.109,.011,.015,.003);p(T,r,0,.015,.081,.16,.14,.056,.012);for(let D=-2;D<=2;D++)p(T,s,0,.019+D*.018,.109,.113,.007,.013);for(let D of[-1,1])b(T,l,D*.076,.01,.084,.019,.143),b(T,o,D*.076,.054,.084,.022,.019),b(T,s,D*.112,.025,0,.039,.048,"x"),b(T,r,D*.14,.025,0,.035,.012,"x");b(T,r,0,.102,-.025,.058,.071),b(T,l,0,.105,-.025,.062,.016),p(_,r,0,.035,0,.291,.145,.143,.036),p(_,e,0,.059,.013,.31,.141,.142,.038),p(_,n,0,.108,-.041,.311,.026,.114,.012),p(_,r,0,.074,.083,.195,.052,.012,.005);for(let D=-3;D<=3;D++)p(_,D===-3?m:D===3?u:o,D*.023,.073,.09,.012,.026,.004);let S=[];for(let D of[-1,1]){let ct=d(_,D*.073,.032,-.066);b(ct,r,0,0,0,.072,.065,"z",32),b(ct,s,0,0,-.028,.065,.018,"z",32),b(ct,o,0,0,-.039,.059,.009,"z",32),b(ct,c,0,0,-.044,.053,.009,"z",32);let mt=d(ct,0,0,-.049);S.push(mt),b(mt,u,0,0,0,.034,.006,"z",32),b(mt,r,0,0,-.004,.026,.005,"z",32),b(mt,c,0,0,-.007,.018,.005,"z"),w(mt,f,-.011,.014,-.011,.008),w(mt,f,.007,-.004,-.011,.003),p(ct,e,0,.063,-.025,.134,.018,.07,.008).rotation.z=D*.089,b(_,o,D*.155,.038,.009,.042,.025,"x"),b(_,s,D*.17,.038,.009,.028,.013,"x"),b(_,r,D*.18,.038,.009,.012,.013,"x",6)}let E=d(T,-.095,.069,.108);b(E,s,0,.034,0,.018,.042);for(let D=0;D<6;D++)b(E,r,0,.061+D*.009,0,.013,.006);b(E,s,0,.202,0,.004,.222),b(E,r,0,.313,0,.012,.031);let R=new ke({color:16729606}),C=w(E,R,0,.34,0,.019),I=w(E,new ke({color:16729876,transparent:!0,opacity:.22,depthWrite:!1}),0,.34,0,.032),B=["101101111001001","111001111100111"];function U(D,ct,mt,Pt,it){for(let St=0;St<2;St++)for(let Et=0;Et<15;Et++)B[St][Et]==="1"&&p(D,f,ct-(St*4+Et%3-3)*it,mt+(2-Math.floor(Et/3))*it,Pt,it*1.02,it*1.02,.002)}p(T,n,0,.021,-.102,.113,.091,.012,.004),U(T,0,.021,-.11,.012),p(_,n,0,.114,-.1,.081,.049,.009,.004),U(_,0,.114,-.106,.008);let k=[];for(let D of[-1,1])for(let ct of[-1,1]){let mt=d(A);mt.name="Grip "+D+" "+ct,mt.rotation.y=-D*(ct<0?.54:2.43),p(mt,a,0,.011,0,.083,.022,.103,.008),p(mt,e,0,.027,0,.08,.028,.091,.009);for(let it of[-1,1])p(mt,s,.023*it,.019,-.052,.015,.026,.036,.005).rotation.x=-.29;w(mt,r,0,.049,0,.023);let Pt=d(A);b(Pt,o,0,0,0,.033,.054,"x"),b(Pt,s,D*.028,0,0,.022,.013,"x"),b(Pt,r,D*.037,0,0,.011,.006,"x",6),k.push({s:D,front:ct,foot:mt,knee:Pt,upper:M(A,.019,o),lower:M(A,.021)})}let z=.85;A.scale.setScalar(z);let Z=d(i),N=t(1645342,.025,.76),J=[[0,-.087],[.059,-.087],[.065,-.085],[.069,-.078],[.069,-.069],[.067,-.068],[.067,-.064],[.069,-.063],[.069,.063],[.067,.064],[.067,.068],[.069,.069],[.069,.078],[.065,.085],[.059,.087],[0,.087]];v(Z,new bi(J.map(([D,ct])=>new Yt(D,ct)),48),N,0,0,0);let q=t(16777215,.02,.53),Y=256,pt=512,j=new Uint8Array(Y*pt*4);for(let D=0;D<pt;D++)for(let ct=0;ct<Y;ct++){let mt=ct/Y*fo*2,Pt=(D*Y+ct)*4,it=mt*17+.74*kn(D*.021+2*mt)+.12*_s(D*.013+6*mt),St=9*kn(it)+5*kn(it*3+.38)+2*kn(it*6)+4*_s(mt*32+D*.014)+5*_s(mt*87+D*.07);j.set([196+St,135+St,72+St,255],Pt)}q.map=new xn(j,Y,pt),q.map.colorSpace=qe,q.map.magFilter=Ye,q.map.minFilter=kh,q.map.generateMipmaps=!0,q.map.needsUpdate=!0;let X=[[.022,0],[.023,.069],[.019,.129],[.018,.161],[.022,.23],[.024,.29],[.027,.305],[.024,.313],[0,.315]];v(Z,new bi(X.map(([D,ct])=>new Yt(D,ct)),32),q,0,0,0).rotation.x=fo/2;let V=[];for(let D of[-1,1]){let ct=d(i),mt=d(i);b(mt,o,0,0,0,.032,.054,"x"),b(mt,l,D*.03,0,0,.024,.012,"x"),p(ct,r,0,0,0,.069,.054,.061,.014);for(let Pt=-1;Pt<=1;Pt++)p(ct,s,-D*.014,.011,Pt*.023,.056,.031,.019,.005),p(ct,o,-D*.041,-.004,Pt*.023,.018,.027,.019,.005);p(ct,e,D*.029,0,0,.025,.05,.06,.009),p(ct,n,0,.034,0,.069,.02,.073,.009);for(let Pt=-1;Pt<=1;Pt++)p(ct,e,-D*.024,.03,Pt*.023,.033,.014,.019,.004),b(ct,r,D*.031,.016,.021*Pt,.006,.016,"x",8);p(ct,u,D*.018,.045,0,.006,.003,.05),b(mt,n,D*.025,0,0,.034,.013,"x"),b(mt,s,D*.036,0,0,.017,.008,"x",8),V.push({hand:ct,elbow:mt,s:D,upper:M(i,.022,o),fore:M(i,.024)})}let ot=[];for(let D=0;D<18;D++){let ct=p(i,D%3?n:f,0,0,0,.003,.025,.003);ct.material=D%3?m:f,ct.castShadow=!1,ot.push(ct)}let ft=new Xs(16752949,0,.73,2);ft.position.set(.037,.075,-.36),i.add(ft);let ht=new Uu,Lt=new Uu;function Mt(D,ct,mt,Pt,it=0,St){let{progress:Et=1,dx:Tt=0,dz:ie=0}=St||{},le=Math.hypot(Tt,ie),O=Math.max(2,Math.round(le/.176)),P=Et*O,nt=Pt*or(Et*8)*or((1-Et)*8),W=mt?kn(D*15)*Pt:kn(P*2*fo)*nt,rt=le?nt*Tt/le:0;A.visible=!mt,mt?(T.position.set(.014*W,.342-.044*ct+.012*Pt*_s(D*30)+.003*kn(D*4),-.05*ct),T.rotation.set(-.13*ct-.08*Pt,.12*W,.058*W)):(T.position.set(.019*W+.022*rt,.215-.034*ct-.018*nt+.006*nt*_s(P*4*fo)+.003*kn(D*4),-.035*ct-.015*nt),T.rotation.set(-.36-.1*ct-.1*nt,.09*W-.24*rt,.078*W-.055*rt),_.position.set(0,.123,-.067),_.rotation.set(.25-.14*ct+.038*kn(D*5),.12*kn(D*3.4)-.26*rt,-.06*W+.04*kn(D*3)));let K=D%1.4,At=K<.14||K>.24&&K<.35||it>0;R.color.setHex(At?16736272:7673607),I.visible=At,C.scale.setScalar(At?.021:.017),it&&(T.position.y+=.016*it,T.rotation.z+=.115*kn(D*13)*it,_.rotation.y+=.27*_s(D*13)*it),E.rotation.set(.86+.31*nt+.12*kn(D*17),0,.15*kn(D*12));for(let Rt of S)Rt.position.x=.009*kn(D*3.4),Rt.position.y=-.005-.006*ct,Rt.scale.y=1-.92*Math.pow(Math.max(0,_s(D*2.6)),170);for(let{s:Rt,front:$,foot:et,knee:xt,upper:Xt,lower:Ht}of k){let Nt=(Rt*$>0?.5:0)+($>0?.055:0),jt=Math.floor(P-Nt),Q=(P-Nt-jt)/.415,kt=jt<=0?0:jt>=O?1:or((jt+Nt-.29)/O),Gt=jt<0?0:jt>=O-1?1:or((jt+Nt+.71)/O),Kt=(kt+(Gt-kt)*or(Q)-or(Et))*i.scale.x,zt=jt>=0&&jt<O&&Q<1?.081*kn(fo*Q)**2:0,Ut=.264*Rt+Kt*Tt,re=.169*$+Kt*ie,xe=i.position,We=Ua(xe.x+Ut,xe.z+re)-xe.y;et.position.set(Ut/z,We/z+zt,re/z),et.rotation.x=$*(.052+zt*3),ht.set(.072*Rt,-.076,.05*$).applyQuaternion(T.quaternion).add(T.position),xt.position.lerpVectors(ht,et.position,.53),xt.position.x+=.132*Rt,xt.position.z+=.085*$,xt.position.y+=.175+.42*zt-.022*ct-.014*nt,g(Xt,ht,xt.position),Lt.copy(et.position),Lt.y+=.049,g(Ht,xt.position,Lt)}if(mt)Z.position.set(.038+.087*(1-ct),.109+.286*(1-ct)+.008*W+.17*it,-.364+.089*(1-ct)),Z.rotation.set(.96-1.04*ct+.59*it,.41,0,"YXZ");else{let Rt=1-ct;Z.position.set(.038+.135*Rt,.109+(.201-.073*nt)*Rt+.008*W+.117*it,-.364+.048*Rt),Z.rotation.set((.77-.28*nt)*Rt-.08+.54*it,.41,0,"YXZ")}for(let{s:Rt,elbow:$,hand:et,upper:xt,fore:Xt}of V){if(ht.set(Rt*.126,.025,0).applyQuaternion(T.quaternion).add(T.position),mt||ht.multiplyScalar(z),Rt===1)et.position.set(.013,0,.215).applyQuaternion(Z.quaternion).add(Z.position),et.quaternion.copy(Z.quaternion),mt?$.position.set(.231,.239-.091*ct,-.039+.024*W):$.position.set(.215,.18-.039*ct-.045*nt,-.051+.02*W);else if(mt)et.position.set(-.148,.058+.054*(1-ct)+.023*W,-.241+.048*W),et.rotation.set(-.24+.09*W,.4,.76),$.position.set(-.235,.216-.057*ct,-.071+.025*W);else{let Nt=-.226+.076*nt,jt=i.position;et.position.set(-.12,.036+Ua(jt.x+-.12,jt.z+Nt)-jt.y+.072*nt,Nt),et.rotation.set(-.08,.28,.15+.27*nt),$.position.set(-.192,.149-.044*ct,-.067+.018*W)}g(xt,ht,$.position),g(Xt,$.position,et.position)}let bt=Math.max(0,ct*10-9);ft.intensity=.19*bt;for(let Rt=0;Rt<ot.length;Rt++){let $=ot[Rt],et=(D*7+.378*Rt)%1,xt=Rt*2.4;$.visible=bt>.005,$.visible&&(y.set(_s(xt),.5+kn(Rt*21)*.4,kn(xt)),$.position.copy(y).multiplyScalar(et*.19).add(ht.set(.038,.018-.049*et*et,-.365)),$.quaternion.setFromUnitVectors(Pm,y.normalize()),$.scale.set(.003,.028,.003).multiplyScalar(bt*(1-et)))}}return Mt(0,0,!1,0),{group:i,update:Mt}}var{sin:Jd,cos:Dm,PI:Lm}=Math,Bu=12764614,kb=7767960,Nu=1053978,$d=2632238,Vb=1394846,Um=i=>i>=24?4:i>=16?3:i>=8?2:i>0?1:0;function Gb(){let i=new Se({vertexColors:!0,metalness:.56,roughness:.33}),t=nn(),e=nn();t.box($d,0,-.037,0,.294,.073,.216),t.box(Nu,0,-.084,0,.239,.052,.174),t.box(Nu,0,.003,0,.314,.015,.235);for(let o of[-1,1]){t.box(kb,o*.15,.014,0,.016,.014,.233),t.box($d,0,.014,o*.111,.292,.014,.016),t.bar(13071679,.01,[o*.087,.014,-.097],[o*.087,.014,.097],10);for(let a=-1;a<=1;a++)t.box(Bu,o*.087,.018,a*.07,.025,.014,.01),t.box(3618102,o*.12,.014,a*.061,.021,.017,.044)}for(let o=-4;o<=4;o++)t.box(5985360,0,.014,o*.021,.134,.01,.009);t.bar(13520922,.007,[-.082,.021,-.064],[-.021,.021,.046]),t.bar(4265993,.005,[.084,.02,.081],[.043,.019,-.05]);let n=t.finish(i);e.put(new zi(.304,.016,.225,1,.007),10794178,0,.031,0),e.box(Nu,0,.04,0,.186,.002,.17);for(let o=-2;o<=2;o++)e.box(4016470,0,.046,o*.032,.174,.006,.027,.33),e.box(Bu,0,.05,o*.032-.012,.172,.003,.003);for(let o of[-1,1]){e.box(Vb,o*.114,.04,0,.031,.003,.208);for(let a of[-.084,.084]){let l=o*.127;e.bar($d,.014,[l,.04,a],[l,.043,a],12),e.bar(Bu,.009,[l,.043,a],[l,.05,a],6),e.bar(Nu,.004,[l,.05,a],[l,.0505,a],6)}for(let a=-1;a<=1;a++)e.box(16687665,o*.114,.043,.018*a,.028,.002,.008,0,-.36*o)}let r=e.finish(i);r.castShadow=!0;let s=[r];for(let o of[.19,.52,1]){let a=r.clone();a.geometry=r.geometry.clone();let{position:l,color:c}=a.geometry.attributes;for(let u=0;u<l.count;u++){let f=l.getX(u),m=l.getZ(u),h=Ot((f-m*.63-.015)/.19,0,1),d=Ot((-.04-f-m*.37)/.12,0,1),v=1-o*(.22+.47*h+.2*d);l.setXYZ(u,f-o*.045*h,l.getY(u)+o*(.132*h-.016*d),m+.014*o*h),c.setXYZ(u,c.getX(u)*v,c.getY(u)*v*v,c.getZ(u)*v*v)}a.geometry.computeVertexNormals(),s.push(a)}return{skins:s,coreMesh:n}}var Hb;function Fm(i){let{skins:t,coreMesh:e}=Hb??=Gb(),n=[],r=new hn,s=new hn,o=new G,a=new G,l=new _n(.116,.006,.011),c=new Vs(.193,.199,40).rotateX(-Lm/2),u=new _n(.026,.011,.187),f=new _n(.056,.023,.103),m=new Se({color:Bu,metalness:.65,roughness:.31});for(let p=0;p<3;p++)for(let b of[!1,!0]){let w=p-1,g=new Ce,y=t[0].clone();g.name=(b?"Tail guard ":"Hood armor ")+p;let M=new ke({color:5701083}),A=new ce(l,M);A.position.set(0,.025,.111);let T=b?null:new ce(c,M);T&&(T.position.y=.088,g.add(T)),g.add(e.clone(),y,A);let _=[-1,1].map(E=>{let R=new ce(u,m);return R.position.set(.11*E,.032,0),R.rotation.y=.22*E,g.add(R),R});i.add(g);let S=[];for(let E=0;E<4;E++){let R=E?new ce(f,m):t[3].clone();R.visible=!1,R.scale.copy(g.scale),i.add(R),S.push({mesh:R,velocity:new G,origin:new G,born:-10})}n.push({i:p,rear:b,anchor:g,lid:y,led:A,halo:T,clamps:_,signal:M,debris:S,side:w||(b?1:-1),prior:null,change:-10,repair:!1})}function h(p,b,w,g){let{anchor:y,side:M,rear:A,debris:T}=p;for(let _=g?0:1;_<T.length;_++){let S=T[_];S.born=w,S.origin.copy(y.position).applyQuaternion(r).add(o),S.velocity.set(M*(A?1.74:3.14)*(1+.53*_),A?5.2+_*.84:8.5+_*.76,(A?5:3)+_*.7),S.velocity.applyQuaternion(r),S.velocity.x+=b.vx+Jd(b.yaw)*b.v*.69,S.velocity.y+=b.vy,S.velocity.z-=Dm(b.yaw)*b.v*.69}}function d(p,b){let w=p.clock;o.set(b.x,b.y,-b.s),r.setFromEuler(v.set(b.pitch,-b.yaw,b.roll,"YXZ")),s.copy(r).invert();for(let g of n){let{i:y,side:M,rear:A,anchor:T,lid:_,led:S,halo:E,signal:R,prior:C}=g,I=p.damage[y],B=Um(I);C!==null&&I!==C&&(g.change=w,g.repair=I<C,I>C&&Um(C)<B&&B>=2&&h(g,b,w,B===4)),g.prior=I;let U=w-g.change,k=Ot(1-U/.21,0,1),z=B===3;if(_.visible=B!==4,_.visible){_.geometry=t[B].geometry;let J=z?(.064+.044*Math.min(1,b.v/40))*Jd(w*32+y):0;_.rotation.z=M*(J+B*.014+k*.081*Dm(U*52)),_.rotation.x=z?-.101+J:0,_.position.y=(z?.025:B*.003)+k*.018,_.scale.x=M}let Z=Ot(1-(I-24)/(y===1?12:8),0,1);for(let J of g.clamps)J.visible=B===4&&Z>0,J.visible&&(J.scale.z=Z,J.position.z=.093*(1-Z),J.position.y=.032+k*.016);let N=p.active&&p.panel===y;E&&(E.visible=N,E.scale.setScalar(1+k*.075)),S.position.y=B===4?.025:.054,R.color.setHex(k>.4?g.repair?9109423:16775340:N?16755481:B>1?16728085:B?16757832:5629183),B>1&&!N&&R.color.multiplyScalar(.66+.34*Jd(14*w));for(let J=0;J<g.debris.length;J++){let{mesh:q,origin:Y,velocity:pt,born:j}=g.debris[J],X=w-j;if(q.visible=X>=0&&X<1.72,!!q.visible){if(a.copy(Y).addScaledVector(pt,X),a.y-=7.2*X*X,a.y<Dt(a.x,-a.z)){q.visible=!1;continue}q.position.copy(a).sub(o).applyQuaternion(s),q.rotation.set(T.rotation.x+X*(10+3*J),M*X*5,X*M*(8+J))}}}}let v=new Fn;function x(p=3,b=2){let{points:w,size:g,angle:y,tail:M}=Tr(p,b),[A,T,_,S,E,R,C]=M;for(let{i:I,rear:B,anchor:U,debris:k}of n){let z=I-1;B?(U.position.set(z*A,z?T:S,z?_:E),U.rotation.set(Lm/2,z*.085,0,"YXZ"),U.scale.set(z?R:R*1.116,1.3,z?C:C*1.19)):(U.position.set(...w[I]),U.rotation.x=(z?-.088:-.173)-y,U.scale.setScalar(g));for(let Z of k)Z.mesh.scale.copy(U.scale)}for(let I of n){I.prior=null,I.change=-10;for(let B of I.debris)B.mesh.visible=!1,B.born=-10}}return{reset:x,update:d}}function Wb(i,t=3,e=2){let n=i.children[0],r=n.getObjectByName("Hood cradle");if(!r)return;let s=n.getObjectByName(e===2?"Siege launcher":"Heavy receiver");if(!s)return;let o=s.parent,a=Tr(t,e).roof;return r.userData.pivotY??=o.position.y,r.position.set(0,a-r.userData.pivotY,.62),o.position.set(0,a,.62),s}function Nm(i=Fu){let t=new Ce,e=i(),n=Fm(t),r=new Ce;t.name="Repair deck",r.add(e.group),t.add(r);let s=[[-.13,-.34],...Yn.map(([h,d])=>[h-.038,d+.36])],o,a,l,c;function u(h,d=3,v=2){o=Wb(h,d,v),a=Tr(d,v),l=d===3&&v===2,c=d===0,s[0][1]=l?-.34:d===3&&(v===0||v===3)?-.56:-.79,r.position.set(...a.offset),r.rotation.x=-a.angle,r.scale.setScalar(a.size),n.reset(d,v),h.children[0].add(t),t.visible=!1}function f(h,d,v=!0){if(o&&(o.visible=!0),t.visible=v&&!d.out&&!d.reboot,!t.visible||(e.group.visible=h.active&&!d.done,n.update(h,d),!e.group.visible))return;let{panel:x,elapsed:p,travel:b,hit:w,from:g}=h,[y,M]=s[g+1],[A,T]=s[x+1],_=A-y,S=T-M,E=b*b*(3-2*b),R=y+_*E,C=M+S*E;e.group.position.set(R,Ua(R,C),C),e.update(p,w,!1,b<1?1:0,0,{progress:b,dx:_,dz:S})}function m(h,d,v,x){o&&(o.visible=!1);let p=Ot((1.32-v)/.9,0,1),b=1-Ot(x/.72,0,1),w=e.group.position.x*(.06+.94*p)+.1*(1-p);h.position.set(w,1.78+.04*b,-.25-(l?.18:.045)*b),r.localToWorld(h.position);let g=a.angle+(c?.074:0);d.set(w,1.78+.04*b-2.74+.64*b+a.angle*3.4,-10.25-(l?.18:.045)*b),r.localToWorld(d),c&&(t.worldToLocal(h.position),h.position.z=-.68,t.localToWorld(h.position)),h.fov=69+20*p+5*b+g*24}return{attach:u,detach(){o&&(o.visible=!0),o=null,t.removeFromParent()},update:f,view:m}}var{min:$l,max:Xb,abs:Kd,sin:Ou,cos:qb,hypot:Yb,random:mi}=Math;function Zb(){let t=new Uint8Array(262144),e=new Float32Array(256*256),n=42,r=()=>((n=Math.imul(n,1664525)+1013904223|0)>>>0)/4294967296,s=Float32Array.from({length:256*256},r);function o(l,c){let u=Math.floor(l),f=Math.floor(c),m=l-u,h=c-f;m=m*m*(3-2*m),h=h*h*(3-2*h);let d=u&255,v=u+1&255,x=(f&255)*256,p=(f+1&255)*256;return(s[x+d]*(1-m)+s[x+v]*m)*(1-h)+(s[p+d]*(1-m)+s[p+v]*m)*h}for(let l=0;l<256;l++)for(let c=0;c<256;c++){let u=(c-128)/128,f=(l-128)/128,m=0,h=.77,d=2*u+o(u*3,f*3)*.62,v=2*f+o(f*3,u*3)*.62;for(let b=0;b<6;b++){m+=h*(o(d+23,v+16)-.5),h*=.57;let w=d;d=d*1.61-v*1.23,v=w*1.23+v*1.61}let x=u*u+f*f,p=Xb(0,1-x);e[l*256+c]=Ot((p+m*.92-.19)*p*1.16,0,1)}for(let l=1;l<255;l++)for(let c=1;c<255;c++){let u=l*256+c,f=u*4;t[f]=Ot(128+(e[u-1]-e[u+1])*860,0,255),t[f+1]=Ot(128+(e[u-256]-e[u+256])*860,0,255),t[f+2]=r()*255,t[f+3]=e[u]*255}let a=new xn(t,256,256);return a.magFilter=Ye,a.minFilter=vn,a.generateMipmaps=!0,a.needsUpdate=!0,a}function Bm(i,t,e){let n=e?9e3:1900,r=e?new ye:new Bn,s=e?_e:fn,o=new s(new Float32Array(n*4),4).setUsage(Ue),a=new s(new Float32Array(n*4),4).setUsage(Ue),l=new s(new Float32Array(n*4),4).setUsage(Ue);r.setAttribute("spawn",o),r.setAttribute("launch",a),r.setAttribute("state",l),e?(r.setAttribute("position",new _e(new Float32Array(n*3),3)),r.setDrawRange(0,0)):(r.setAttribute("position",new ue([-.5,-.5,0,.5,-.5,0,.5,.5,0,-.5,.5,0],3)),r.setIndex([0,1,2,0,2,3]),r.instanceCount=0);let c=new Ee({transparent:!0,depthWrite:!1,uniforms:t,vertexShader:`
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
   }`}),u=e?new Fr(r,c):new ce(r,c);u.frustumCulled=!1,u.renderOrder=e?5:4,i.add(u);let f=0,m=0;return{add(h,d,v,x,p,b,w,g,y,M,A){let T=f++%n;o.setXYZW(T,h,d,-v,t.clock.value-A),a.setXYZW(T,x,p,b,w),l.setXYZW(T,e?mi()**.68:mi(),g,y,M),m++},update(){if(!m)return;let h=$l(n,f);e?r.setDrawRange(0,h):r.instanceCount=h;for(let d of[o,a,l])d.needsUpdate=!0;m=0},clear(){f=m=0,e?r.setDrawRange(0,0):r.instanceCount=0}}}function Jb(i,t){let n=new ye,r=new Uint16Array(2200*6),s=new _e(new Float32Array(2200*12),3).setUsage(Ue),o=new _e(new Float32Array(2200*16),4).setUsage(Ue);for(let m=0;m<2200;m++){let h=m*4;r.set([h,h+1,h+2,h+2,h+1,h+3],m*6)}n.setIndex(new _e(r,1)),n.setAttribute("position",s),n.setAttribute("info",o),n.setDrawRange(0,0);let a=new Ee({transparent:!0,uniforms:t,depthWrite:!1,side:Re,polygonOffset:!0,polygonOffsetUnits:-1,polygonOffsetFactor:-1,vertexShader:`attribute vec4 info; uniform float clock;varying vec3 stamp;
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
   }`});a.forceSinglePass=!0;let l=new ce(n,a);l.frustumCulled=!1,l.renderOrder=1,i.add(l);let c=0,u=!1;function f(m,h,d,v){let x=h.x+d*.302*h.cy,p=h.s-d*.302*h.sy;s.setXYZ(m,x,Dt(x,p)+.023,-p),o.setXYZW(m,d,h.travel,t.clock.value,v)}return{add(m,h,d){let v=c++%2200*4;f(v,m,-1,d),f(v+1,m,1,d),f(v+2,h,-1,d),f(v+3,h,1,d),u=!0},update(){u&&(n.setDrawRange(0,$l(c,2200)*6),s.needsUpdate=o.needsUpdate=!0,u=!1)},clear(){c=0,n.setDrawRange(0,0)}}}function Om(i){let t={cloud:{value:Zb()},clock:{value:0},px:{value:720},pace:{value:new G},sun:{value:new G(42,29,-33).normalize()}},e=Bm(i,t,!1),n=Bm(i,t,!0),r=Jb(i,t),s=[],o=[],a=[],l=null;function c(){s.length=o.length=a.length=0,t.clock.value=0,e.clear(),n.clear(),r.clear()}function u(f,m,h,d,v=f.i===0){if(m<=0)return;let x=f.land>.16&&f.land>(o[f.i]||0)+.055;o[f.i]=f.land;let p=Ou(f.yaw),b=qb(f.yaw),w=f.model===1||f.model===3?1.37:1.327;v&&t.pace.value.set(f.vx,f.vy,-f.v*b);let g=Ot((Kd(f.x-ve(f.s))-en(f.s)+2)/4,0,1),y=Ot((f.vx-f.v*p)/6,-1,1),M=Ot(Kd(y)+Kd(f.steer)*.42,0,1.35),T=Ot(f.v/46,0,1.19)*(.86+g*.64+f.boost*.33+M*.44)*(1-Di(f.s)*.66);for(let _=0;_<4;_++){let S=d?.[_],E=f.i*4+_,R=S?.d??(_<2?-1:1),C=S?.z??(_%2?w:-w),I=C>0,B=S?.contact,U=B?.x??f.x+R*.93*b-C*p,k=B?.s??f.s-C*b-R*.93*p,z=B?.y??Dt(U,k),Z=B?.load??1;if((B?B.gap>.052||Z<=0:f.y-C*Ou(f.pitch)+R*.93*Ou(f.roll)-z>.237)||f.v<1.6&&!x){s[E]=null;continue}let J=s[E],q=J?Yb(k-J.s,U-J.x):0;(q>9||J&&k<J.s)&&(J=null);let Y=J?J.travel+q:0,pt=(x||!J&&(f.land>.135||Z>1.48))&&t.clock.value-(a[E]??-1)>.16;pt&&(a[E]=t.clock.value);let j=s[E]={x:U,s:k,sy:p,cy:b,travel:Y,y:z},X=Ot(.42+.58*Z+.21*R*y,.33,1.38);J&&q>.002&&r.add(J,j,(I?.84:.34)*(.78+g*.29+M*.21)*X);let V=(J?q:$l(f.v*m,.6))*X,ot=$l(1.65,(I?1:.56)*T*X),ft=Math.floor(mi()+V*(v?7.6:h?2.9:1.17)*(I?1:.42)+(pt?v?18:h?9:4:0)),ht=h?Math.floor(mi()+V*(v?68:7)*(I?1:.24)*(1+M*.33)+(pt?v?138:39:0)):0;for(let Lt=0;Lt<ft+ht;Lt++){let Mt=Lt>=ft,D=Mt||mi()<(v?.71:I?.52:.37),ct=J&&!pt?mi():0,mt=(mi()-.5)*.36,Pt=U+(J?(J.x-U)*ct:0)+mt*b,it=k+(J?(J.s-k)*ct:0)-mt*p,St=z+(J?(J.y-z)*ct:0),Et=mi(),Tt=(pt?1.85:.5+ot)*(.32+.68*Et),ie=D?(.17+.38*Et)*f.v:0,le=(R*(I?3.2:3.85)+(mi()-.5)*4.2+y*2.9)*Tt,O=(I?mi()*6:mi()*4-6)*Tt-ie,P=le*b-O*p,nt=le*p+O*b,W=(Mt?5.14:D?4.2:3.25)*Tt+ie*Ou(f.pitch),rt=Mt?.23+.39*Et:D?.29+.31*Et:1.28+mi()*.84,K=Mt?.007+.025*mi()**3:(D?.62:1.27)*(.64+mi()*.66)*(pt?1.38:1),At=Mt?.91:(D?.81:v?.263:.323)*$l(1.2,ot+.14)*(h?1:1.18);(Mt?n:e).add(Pt,St+.095,it,P,W,nt,rt,K,At,+D,(pt?0:ct-1)*m)}}}return{emit:u,clear:c,update(f,m){l||(l=i.children.find(h=>h.isDirectionalLight)),l&&t.sun.value.subVectors(l.position,l.target.position).normalize(),t.clock.value+=f,t.px.value=m,e.update(),n.update(),r.update()}}}var{PI:jd,sin:bs,cos:Kl,abs:Fa,random:$b,max:$r,min:jl}=Math,zm=G;function Kb(i,t){let e=document.createElement("canvas");e.width=e.height=i,t(e.getContext("2d"),i);let n=new Nn(e);return n.colorSpace=qe,n}function jb(i){let t={value:0},e=new Ws().load("sky.webp",s=>{t.value=1;let o=document.createElement("canvas");o.width=1024,o.height=512;let a=o.getContext("2d");a.drawImage(s.image,0,0,1024,301);let l=a.createRadialGradient(660,176,1,660,176,58);l.addColorStop(0,"#fffdea"),l.addColorStop(.17,"#fff4d6cd"),l.addColorStop(1,"#fff4d600"),a.fillStyle=l,a.fillRect(600,116,120,120);let c=a.createLinearGradient(0,251,0,407);c.addColorStop(0,"#e2b184"),c.addColorStop(1,"#ae7855"),a.fillStyle=c,a.fillRect(0,252,1024,260);let u=new Nn(o);u.mapping=ta,u.colorSpace=qe,i.environmentIntensity=.24,i.environment=u});e.colorSpace=qe,e.wrapS=fr;let n=new Ee({side:Hn,depthWrite:!1,uniforms:{loaded:t,photo:{value:e},beach:{value:0}},vertexShader:"varying vec3 direction;void main(){direction=position;gl_Position=projectionMatrix*modelViewMatrix*vec4(position,1.);}",fragmentShader:`varying vec3 direction;uniform sampler2D photo;uniform float beach,loaded;
 void main(){
  vec3 d=normalize(direction);
  float az=atan(d.x,-d.z);
  vec2 uv=vec2(.5+az/3.141593,.151+asin(clamp(d.y,-1.,1.))*.94);
  vec3 clearSky=mix(vec3(.78,.69,.58),vec3(.17,.34,.56),smoothstep(.0,.52,d.y));
  vec3 sky=mix(clearSky,texture2D(photo,uv).rgb,loaded);
  sky=mix(sky,vec3(.052,.135,.215),smoothstep(.79,1.4,uv.y));
  sky=mix(vec3(.98,.61,.34),sky,smoothstep(-.085,.016,d.y));
  sky=mix(sky,mix(vec3(.68,.79,.82),vec3(.32,.56,.79),smoothstep(.0,.21,d.y)),
    beach*(1.-smoothstep(.07,.245,d.y)));
  float rad=length(d-normalize(vec3(42.,29.,-33.)));
  sky+=vec3(1.,.77,.45)*(.077/(rad+.037)+.85*(1.-smoothstep(.012,.015,rad)));
  gl_FragColor=vec4(sky,1.);
  #include <colorspace_fragment>
 }`}),r=new ce(new Cn(1120,44,28),n);return r.renderOrder=-10,r.frustumCulled=!1,i.add(r),r}function Qb(i){let t=new ks(1,1,mr),e=new Ui(1,1,{depthTexture:t,samples:0,colorSpace:qe}),n=new qo,r=new qs(-1,1,1,-1,0,1),s={frame:{value:e.texture},depthMap:{value:t},px:{value:new Yt},focal:{value:0},motion:{value:0},seed:{value:0}},o=new Ee({depthTest:!1,depthWrite:!1,uniforms:s,vertexShader:"varying vec2 coord;void main(){coord=uv;gl_Position=vec4(position.xy,0.,1.);}",fragmentShader:`varying vec2 coord;uniform float motion,seed;uniform sampler2D frame,depthMap;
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
 }`});return n.add(new ce(new Qe(2,2),o)),(a,l,c,u)=>{let{width:f,height:m}=i.domElement,h=f*m>36e5?0:jl(2,i.capabilities?.maxSamples||0);e.samples!==h&&(e.dispose(),e.samples=h),e.setSize(f,m),s.px.value.set(1/f,1/m),s.focal.value=.5*m*l.projectionMatrix.elements[5],s.motion.value=c,s.seed.value=u%13,i.setRenderTarget(e),i.render(a,l),i.setRenderTarget(null),i.render(n,r)}}function km(i,t,e=null){let n=new qo,r=new Gn(63,1,.14,1500),s=jb(n),o=C1(n),a=Am(n),l=Om(n),c=wm(n),u=R1(n),f=D1(n),m=L1(n),h=B1(n);n.fog=new hl(16766629,.00345);let d=new bl(16771271,3.2);n.add(d,d.target,new _l(15201279,14788728,1.25)),t.shadowMap.enabled=!0,t.shadowMap.type=Ml,d.castShadow=!0,d.shadow.mapSize.set(2048,2048),Object.assign(d.shadow.camera,{left:-22,right:22,top:22,bottom:-22,near:.5,far:135}),d.shadow.normalBias=.014,d.shadow.bias=-11e-5,i.replaceChildren(t.domElement);let v=Kb(64,Z=>{let N=Z.createRadialGradient(32,32,1,32,32,32);N.addColorStop(0,"#fff"),N.addColorStop(.55,"#ffffffb0"),N.addColorStop(1,"#ffffff00"),Z.fillStyle=N,Z.fillRect(0,0,64,64)}),x=new En(new Qe(1,1).rotateX(-jd/2),new ke({map:v,color:2561035,transparent:!0,depthWrite:!1,opacity:.74}),40),p=new Ge;x.frustumCulled=!1,x.instanceMatrix.setUsage(Ue),x.renderOrder=-1,n.add(x);let b=Qb(t),w=Sm(n),g=[],y=0,M=0,A=0,T=1,_=vu(),S=!!globalThis.matchMedia?.("(pointer: coarse)").matches,E=S?1024:2048;d.shadow.mapSize.setScalar(E);let R=[],C=!1,I;function B(Z,N=0,J=!1){T=1,_.reset(),J!==C&&(C=J,d.shadow.mapSize.setScalar(jl(t.capabilities.maxTextureSize,J?4096:E)),d.shadow.map?.dispose(),d.shadow.map=null);for(let q of R)q.bay.detach(),q.steam.detach();for(let q of g)n.remove(q.group,q.shade),q.shade.geometry.dispose(),q.shade.material.dispose(),q.dispose?.();if(w.reset(),l.clear(),A=M=y=0,g=Z.list.map(q=>{let Y=dm(q.model,q.i===N,q.i===N?q.shockColor:null,Z.series||0,!!e&&q.i===N);return Y.shade=new ce(new Qe(3.8,5.85,5,8).rotateX(-jd/2),new ke({color:4661526,map:v,depthWrite:!1,transparent:!0})),n.add(Y.group,Y.shade),Y}),Z.service){let q=1;for(let Y of Z.list){if(!(Z.services?.[Y.i]??(Y.i===N?Z.service:null)))continue;let j=g[Y.i],X=Y.i===N?0:q++,V=R[X]??={bay:Nm(X?Im:void 0),steam:Em()};V.bay.attach(j.group,Z.series,Y.model),V.steam.attach(j.group,Z.series,Y.model),j.crew=V}I=R[0].bay}}let U=new zm,k=new zm;function z(Z,N,J,q,Y=null){let pt=innerWidth,j=innerHeight,X=jl(3840/pt,2160/j,(t.capabilities.maxTextureSize||4096)/$r(pt,j)),V=C||Y?.capture?X:jl($r(1,devicePixelRatio),X,S?Math.sqrt(13e5/(pt*j)):1/0)*T;(t.domElement.width!==Math.floor(pt*V)||t.domElement.height!==Math.floor(j*V))&&t.setDrawingBufferSize(pt,j,V);let ot=!!Z.beach;s.material.uniforms.beach.value=+ot,n.fog.color.setHex(ot?13952747:16766629),o(N.s,N.x,ot,Z.t),e||(a(Z,N,J),u(N.s,ot,Z),f(Z,N,J)),m(N.s,Z.t,ot),h(Z,N,J,ot),c(Z,N,J);let ft=N.y,ht=N.s,Lt=N.x;d.position.set(Lt+42,ft+29,-ht-33),d.target.position.set(Lt,ft,-ht),w.step(Z,N,g,J),x.count=0;for(let it of Z.list){let St=g[it.i];if(St.group.visible=St.shade.visible=!it.out&&Fa(it.s-ht)<290&&Fa(it.x-Lt)<290&&(!it.done||it===N),it.reboot||it.out){St.group.visible=St.shade.visible=!1,w.tumble(it,St,J);continue}if(!St.group.visible)continue;if(St.update(it,J,Z.t),St.crew){let O=Z.services?.[it.i]??Z.service,P=it===N||(it.x-Lt)**2+(it.s-ht)**2<1764;St.crew.bay.update(O,it,P),St.crew.steam.update(O,it,it===N&&!Y&&q===0&&O.active)}let Et=Dt(it.x,it.s),Tt=St.shade.geometry.attributes.position,ie=bs(it.yaw),le=Kl(it.yaw);for(let O=0;O<Tt.count;O++){let P=Tt.getX(O),nt=Tt.getZ(O);Tt.setY(O,Dt(it.x+P*le-nt*ie,it.s-P*ie-nt*le)-Et)}if(Tt.needsUpdate=!0,St.shade.position.set(it.x,Et+.048,-it.s),St.shade.rotation.y=-it.yaw,St.shade.material.opacity=.73/(1+$r(0,it.y-Et)*2.5),Fa(it.s-ht)<50)for(let O of St.tires){let P=O.contact;if(!P||P.gap>.22)continue;let nt=Math.sqrt(1-P.gap/.22)*(.86+.14*jl(P.load,1.6));p.position.set(P.x,P.y+.035,-P.s);let W=Math.atan2(Dt(P.x,P.s+.38)-Dt(P.x,P.s-.38),.76),rt=Math.atan2(Dt(P.x+.27,P.s)-Dt(P.x-.27,P.s),.54);p.rotation.set(W,-it.yaw-(O.z<0?it.steer*.37:0),rt,"XZY"),p.scale.set(.69*nt,1,.91*nt),p.updateMatrix(),x.setMatrixAt(x.count++,p.matrix)}Fa(it.s-ht)<130&&Fa(it.x-Lt)<130&&(!ot||it.x-ve(it.s)<Xi(it.s,Z.t))&&l.emit(it,J,Fa(it.s-ht)<24,St.tires,it===N)}x.instanceMatrix.needsUpdate=!0,l.update(J,j*V*.89);let Mt=1-Math.exp(-J*7);A+=(N.yaw*.78+Math.atan2(N.vx,Math.max(N.v,4))*.13-A)*(1-Math.exp(-J*11));let D=Ot((N.v-10)/55,0,1);y+=(N.boost-y)*Mt;let ct=q===1?13.1:q===4?7.35+.49*D+.4*y:10.36+.48*D+.29*y,mt=q===1?6.07:q===4?2.83+.25*D:3.98+.32*D,Pt=.091*w.shake+.049*N.hit+.034*N.land;if(Y){let it=Y.angle-N.yaw,St=Y.dist*Math.cos(Y.elev),Et=Lt+St*bs(it),Tt=ht-St*Kl(it);r.position.set(Et,$r(ft+1.05+Y.dist*bs(Y.elev),Dt(Et,Tt)+.22),-Tt),Y.crew&&Z.services[N.i].active?U.set(Lt+Math.sin(N.yaw)*1.24,ft+1.27,-ht-Math.cos(N.yaw)*1.24):U.set(Lt,ft+1.03,-ht)}else if(q===2)r.position.set(Lt+8.93,ft+1.33,-ht+3.2+2.8*bs(Z.t*1.12)),r.position.y=$r(r.position.y,Dt(r.position.x,-r.position.z)+.32),U.set(Lt,ft+1.03,-ht+.55);else if(q===3){let it=Ot(Z.t/5.8,0,1),St=12+bs(jd*it)*4;r.position.set(Lt-St,$r(Dt(Lt-St,ht+18-35*it)+1.5,ft+1.45),-ht-18+35*it),U.set(Lt,ft+1.02,-ht-.47)}else{let it=Lt-ct*bs(A),St=ht-ct*Kl(A),Et=$r(ft+mt+.16*y,Dt(it,St)+1.34);for(let ie=2;ie<6;ie++){let le=ie/6,O=Dt(Lt+le*(it-Lt),ht+le*(St-ht));Et=$r(Et,ft+1+(O+.48-ft-1)/le)}r.position.set(it,Et,-St);let Tt=Dt(Lt+bs(A)*14,ht+14*Kl(A))-Dt(Lt,ht);M+=(Ot(Tt*.52,-1.12,1.07)-M)*Mt,U.set(Lt+bs(A)*11,ft+1.28+M-$r(0,Et-ft-mt-.16*y)*11/ct,-ht-11*Kl(A))}Y||w.follow(N,r,U),Y||(r.position.y+=Pt*($b()-.5)*4),r.fov=Y?34:q===3?23:q===2?40:(q===1?64:q===4?54:58)+D*8.5+y*5.5,!Y&&q===0&&Z.service?.active&&!N.out&&!N.done&&!N.reboot&&I.view(r,U,pt/j,Z.service.elapsed),e&&(r.aspect=pt/j,e.view(r,U,g[0].group,J)),r.aspect=pt/j,r.updateProjectionMatrix(),r.lookAt(U),!Y&&!e&&r.rotateZ(-N.steer*.022),s.position.copy(r.position),w.update(J,r),Y||C||!S&&T>.72?b(n,r,Y||q===2||q===3?0:D*D*.009+y*.024,Z.t):t.render(n,r),!C&&!Y&&(T=_.sample(J))}return{quality:!0,canvas:t.domElement,reset:B,replay(){A=M=y=0,w.reset(),l.clear()},draw:z,project(Z){return k.set(Z.x,Z.y+3,-Z.s).project(r),k.z<1&&k.z>0?[(k.x+1)*innerWidth/2,(1-k.y)*innerHeight/2]:null}}}function Vm(i,t){let e=document.createElement("div"),n=document.createElement("div");e.id="deck",n.id="hands",i.append(e,n);let r=Yn.map(([s,o])=>{let a=document.createElement("div");return a.style.left=(s+1.215)*400+"px",a.style.top=(o+2.16)*400+"px",e.append(a),a});return()=>{let s=t.pilot&&t.mode==="eyes";if(e.hidden=n.hidden=!s,!s)return!1;let o=innerWidth,a=innerHeight,l=a*.5/Math.tan(35*Math.PI/180),c=Math.sin(t.yaw),u=Math.cos(t.yaw),f=Math.cos(t.pitch),m=Math.sin(t.pitch);function h(b,w){b-=t.x,w-=t.z;let g=u*b+c*w,y=c*b-u*w+.065,M=.51+t.bob,A=y*f+M*m;return[o*.5*A+l*g,a*.5*A+l*(M*f-y*m),0,A]}let d=h(-1.215,-2.16),v=(b,w)=>h(b-1.215,w-2.16).map((g,y)=>g-d[y]),x=[...v(.0025,0),...v(0,.0025),0,0,1,0,...d];e.style.transform="matrix3d("+x.join(",")+")",t.marks=Yn.map(([b,w],g)=>{r[g].className=t.fix[g]===3?"fixed":g===t.target?"hot":"";let[y,M,,A]=h(b,w);return[100*y/A/o,100*M/A/a,A<.01?2:.5]});let p=Math.round(t.hit*11);return n.style.backgroundPosition=p%3*50+"% "+Math.floor(p/3)*100/3+"%",n.style.transform="translateY("+((.724-t.pitch)*l+t.bob*a)+"px)",!0}}var{sin:jr,cos:Gm,min:Ms,max:Ql,floor:tp}=Math;function Kr(i){let t=jr(i*39.719)*24318.57;return t-tp(t)}var Qd=(i,t,e)=>i+(t-i)*e;function Hm(i){let t,e,n,r,s,o=null;function a(f,m,h,d,v){t=h,e=d,n=v,r=f.t,s=m,o=null}function l(f){let m=Xi(f,r);return t(ve(f)+m,Es(f,r),f)}function c(f,m){let h=o?.s===m?o.point:l(m),d=l(f);if(o={point:d,s:f},!d||!h)return;let[v,x,p]=d,[b,w,g]=h;if(Ms(v,b)>e+2*p||Ms(x,w)>n+3||Ql(x,w)<-3)return;let y=f-s.s,M=(p+g)*.5,A=(v+b)*.5,T="#176687";if(y>162)T="#6ba1b1";else if(x-w>6&&p>g&&i.createConicGradient&&A+45*M>0){let k=v-p*(v-b)/(p-g),z=x-p*(x-w)/(p-g),Z=i.createConicGradient(0,k,z),N=(J,q)=>Z.addColorStop(Math.atan2(x-z,v+J*p-k)/(2*Math.PI),q);N(45,"#155e82"),N(22,"#157d9e"),N(13,"#1b9ba9"),N(8,"#20acae"),N(4,"#64bdb7"),N(2,"#7ec4bb"),N(0,"#c4cab1"),T=Z}else if(A+45*M>0){let k=i.createLinearGradient(A,0,A+45*M,0);k.addColorStop(0,"#c4cab1"),k.addColorStop(.046,"#7ec4bb"),k.addColorStop(.18,"#20acae"),k.addColorStop(.49,"#157d9e"),k.addColorStop(1,"#155e82"),T=k}i.beginPath(),i.moveTo(v,x+1.2),i.lineTo(b,w-1.2),i.lineTo(e+1,w-1.2),i.lineTo(e+1,x+1.2),i.fillStyle=T,i.fill(),y>32&&y<=162&&(i.fillStyle="rgba(138,185,192,"+(y-32)/130*.74+")",i.fill());let _=Ms(.42,Ql(0,x-w)*.3),S=_/Ql(.001,x-w),E=x+_,R=w-_;function C(k,z,Z,N,J){let q=v+p*k,Y=b+g*z;if(Ms(q,Y)>e||Ql(q+Z*p,Y+N*g)<0)return;let pt=q+(q-Y)*S,j=Y-(q-Y)*S;i.beginPath(),i.moveTo(pt,E),i.lineTo(j,R),i.lineTo(j+N*g+.5,R),i.lineTo(pt+Z*p+.5,E),i.fillStyle=J,i.fill()}let I=k=>.082*jr(k*1.82+r*2.16)+.054*jr(k*3.83-r*1.28),B=I(f),U=I(m);if(C(B,U,.64+.25*jr(.9*f+r),.64+.25*jr(.9*m+r),"#e9fff9a1"),C(B-.07,U-.07,.13,.13,"#fcfffff2"),!(y>150)){for(let k=0;k<2;k++){let z=(r*.146+k*.5)%1,Z=(1-z)*22,N=pt=>Z+.42*jr(pt*.44+r+k)+.95*Gm(pt*.19-r*.57+k)+.13*jr(pt*1.37-r),J=N(f),q=N(m),Y=Ms(1,z*6,(1-z)*8);C(J,q,1.04,1.04,"rgba(7,82,109,"+.46*Y+")"),C(J-.36,q-.36,.82,.82,"rgba(197,247,238,"+.62*Y+")"),C(J-.13,q-.13,.18+.22*Kr(f),.18+.22*Kr(m),"rgba(255,255,255,"+.87*Y+")")}if(!(y>62)){i.beginPath();for(let k=0;k<(y<18?18:7);k++){let z=f*23+k,Z=Kr(z+7)*1.67,N=Kr(z-5),J=Qd(p,g,N),q=Qd(v,b,N)+J*(k%3?Z:.46+Kr(z+2)*22);if(q<0||q>e)continue;let Y=Qd(x,w,N)+jr(z+3*r)*J*.035;i.rect(q,Y,.8+J*(.04+Kr(z*.32)*.23),.55+J*.021)}i.fillStyle="#f8ffff9f",i.fill()}}}function u(f,m,h){if(!t||h<=0)return;let d=f.t;for(let v of f.list){if(v.out||v.done||v.reboot||v.v<3||v.air>.09||v.s<m.s-2||v.s>m.s+48)continue;let x=Ms(1,v.v/32),p=jr(v.yaw),b=Gm(v.yaw);for(let w of[-1,1]){let g=v.s-1.37*b-1.18*w*p,y=v.x-1.37*p+1.18*w*b,M=Ms(1,(y-ve(g)-Xi(g,d)+.36)/1.28);if(M<=0)continue;let A=Es(g,d)+.11,T=x*M,_=v===m?42:16;for(let S=0;S<2;S++){i.beginPath();for(let E=S;E<_;E+=2){let R=d*(2.1+Kr(E)*1.25)+E*.618,C=R-tp(R),I=E*23+w*12+tp(R),B=T*(.25+1.67*Kr(I))*C,U=t(y+w*B,A+T*(.23+Kr(I+6))*C*(1.94-C*2),g-C*Ms(4.8,.138*v.v));if(!U)continue;let[k,z,Z]=U;if(k<0||k>e||z>n)continue;let N=Ql(.47,Z*(1-C)*T*(S?.047:.165));i.moveTo(k+N,z),i.arc(k,z,N,0,Math.PI*2)}i.fillStyle=S?"#ffffffec":"#c8f6fa8c",i.fill()}}}}return{prepare:a,band:c,spray:u}}var{abs:uo,cos:ho,sin:Oe,min:ci,max:Mn,PI:ar,random:Wi,floor:Tn}=Math,ne="#10171d",un="#37404a",Be="#a6b0ac",ti="#fff4d4",Ss="#ff4917",Wm=Ps.map(i=>"#"+i.color.toString(16).padStart(6,"0")),ei=i=>{let t=Oe(i*834.127)*6173.54;return t-Tn(t)},Xm=["07","21","46","13","88"];function qm(i,t=!0){let e=new Image,n=0,r=!1;e.onload=()=>{r=!0},e.src="rigs.webp";let s=L=>"#"+(L.shockColor??yo[ic[n][L.model]]).toString(16).padStart(6,"0");function o(L,at){let H=at?1.06:1.23;l.drawImage(e,480*(n-1),280*(L.model+(at?5:0)),480,280,-2.4*H,-2.65*H,4.8*H,2.8*H)}let a=document.createElement("canvas"),l=a.getContext("2d",{alpha:!1}),c=Hm(l),u=new Image;u.src="road-art.png";let f=!1,m=0;i.replaceChildren(a);let h,d,v,x,p,b,w,g=0,y=!1,M,A,T,_=(L,at,H,gt,lt)=>{l.fillStyle=L,l.fillRect(at,H,gt,lt)};function S(L,...at){l.beginPath(),l.moveTo(at[0],at[1]);for(let H=2;H<at.length;H+=2)l.lineTo(at[H],at[H+1]);l.closePath(),l.fillStyle=L,l.fill()}function E(L,at,...H){l.beginPath(),l.moveTo(H[0],H[1]);for(let gt=2;gt<H.length;gt+=2)l.lineTo(H[gt],H[gt+1]);l.lineWidth=at,l.strokeStyle=L,l.stroke()}function R(L,at,H,gt,lt=gt){l.fillStyle=L,l.beginPath(),l.ellipse(at,H,gt,lt,0,0,2*ar),l.fill()}function C(L,at,H,gt,lt){l.save(),l.translate(at,H),l.scale(gt/64,gt/64),l.fillStyle=lt,l.font="italic 900 64px Arial",l.textAlign="center",l.fillText(L,0,0),l.restore()}function I(L,at,...H){let gt=l.createLinearGradient(0,L,0,at);return H.forEach((lt,vt)=>gt.addColorStop(vt/(H.length-1),lt)),gt}function B(){let L=document.createElement("canvas");L.width=L.height=96;let at=L.getContext("2d");for(let H=0;H<44;H++){let gt=27+Wi()*42,lt=27+Wi()*42,vt=6+Wi()*21,_t=at.createRadialGradient(gt,lt,0,gt,lt,vt);_t.addColorStop(0,"#ffedc048"),_t.addColorStop(.6,"#ffcf8a20"),_t.addColorStop(1,"#ee994400"),at.fillStyle=_t,at.fillRect(gt-vt,lt-vt,vt*2,vt*2)}return L}let U=B(),k=new Image;k.src="sky.webp";let z=new Image,Z=vu(),N,J,q=1;z.onload=()=>{let L=document.createElement("canvas");L.width=L.height=512;let at=L.getContext("2d");at.drawImage(z,0,0,512,512);let H=at.getImageData(0,0,512,512);for(let lt=0;lt<H.data.length;lt+=4){let vt=127+(H.data[lt+1]-174)*2;H.data[lt]=H.data[lt+1]=H.data[lt+2]=vt}at.putImageData(H,0,0),N=l.createPattern(L,"repeat");let gt=document.createElement("canvas");gt.width=gt.height=512;for(let lt=0;lt<H.data.length;lt+=4){let vt=H.data[lt]-127;H.data[lt]=H.data[lt+1]=H.data[lt+2]=vt<0?0:255,H.data[lt+3]=Math.min(120,Math.abs(vt)*1.45)}gt.getContext("2d").putImageData(H,0,0),J=l.createPattern(gt,"repeat")},z.src="sand.webp";function Y(){_(I(-d*.1,w+d*.015,"#216da4","#6ab6d9","#cde8e7","#ffeac5"),0,0,h,d);let L=h*.73-v*g*.26,at=w-.23*d,H=l.createRadialGradient(L,at,0,L,at,d*.29);H.addColorStop(0,"#ffffed"),H.addColorStop(.13,"#fff5c882"),H.addColorStop(1,"#ffeed000"),_(H,0,0,h,d),R("#fffde7",L,at,.034*d),_(I(w,w+.06*d,"#a1c9cf","#6ba1b1","#176687"),0,w,h,d);for(let gt=0;gt<3;gt++){let lt=h*(.61-gt*.072)-v*g*.57;l.beginPath(),l.moveTo(0,w);for(let vt=0;vt<lt+8;vt+=8){let _t=(vt-lt)/d,yt=_t*11+M.s*(8e-4+gt*5e-4)+gt*2.8,te=(.155-.03*gt+.046*Oe(yt)+.021*Oe(yt*2.75)+.008*ho(yt*8)+.004*Oe(yt*15))*Ot(-_t*1.8,0,1);l.lineTo(vt,w-d*te)}l.lineTo(lt,w+d*.025),l.lineTo(0,w+d*.036),l.fillStyle=["#9daeb4","#827f87","#926c5b"][gt],l.fill()}_(I(w-.1*d,w+.025*d,"#ffdfb500","#ffe5ba56"),0,w-.1*d,h,.125*d)}function pt(){if(f&&!y)return Y();if(_(I(-d*.07,w+d*.02,"#194d74","#4989b1","#d6baa1","#ecc48c"),0,0,h,d),k.naturalWidth){let L=Mn(h*1.62,d*2.9),at=L*k.naturalHeight/k.naturalWidth,H=y?.1+.04*Oe(M.s*.007):Ot(.08+g*.32,-.46,.46);l.drawImage(k,(h-L)*(.5+H),w-.844*at,L,at)}for(let L=0;L<3;L++){l.beginPath(),l.moveTo(0,d);for(let at=0;at<h+32;at+=32){let H=at/d+g*.83+(y?M.s*.007:M.x*.003);l.lineTo(at,w+d*(.024*L+.023+.023*Oe(H*6+L*5)+.013*Oe(H*17+1.3*L)))}l.lineTo(h,d),l.fillStyle=["#da985e","#c18149","#e6a35c"][L],l.fill()}_(I(w-.13*d,w+.1*d,"#ffcc8c00","#ffd19a38","#ffc67500"),0,w-.13*d,h,.23*d)}function j(L,at,H){if(y)return[h*.51+(H-M.s)*A,T+(M.y-at)*A,A];let gt=H-p;if(gt<=.28)return null;let lt=v/gt;return[h*.5+(L-x)*lt-v*g,w+(b-at)*lt,lt]}function X(L){return!M||L.s<M.s-2||L.s>M.s+240?null:j(L.x,L.y+2.91,L.s)?.slice(0,2)||null}function V(L){let at=ve(L),H=en(L);for(let gt of f?[-1]:[-1,1]){let lt=at+gt*H,[vt,_t,yt]=j(lt,Dt(lt,L),L);vt<-yt||vt>h+yt||(_(ne,vt-.072*yt,_t-1.8*yt,.144*yt,1.8*yt),_(ti,vt-.085*yt,_t-1.56*yt,.17*yt,.38*yt),_(Ss,vt-.085*yt,_t-1.84*yt,.17*yt,.31*yt),L%48===0&&(_(ne,vt-.04*yt,_t-4.9*yt,.08*yt,3.46*yt),S(Ss,vt,_t-4.9*yt,vt+gt*yt,_t-4.75*yt,vt+gt*yt,_t-2.5*yt,vt,_t-2.72*yt),S(ti,vt,_t-4.26*yt,vt+gt*yt,_t-4.11*yt,vt+gt*yt,_t-3.46*yt,vt,_t-3.61*yt)))}}function ot(L){let at=ve(L),H=en(L)+1,[gt,lt,vt]=j(at,Dt(at,L),L);l.save(),l.translate(gt,lt),l.scale(vt,vt),_(ne,-H-.48,-9.8,H*2+.96,2.19),_(Ss,-H-.48,-7.76,H*2+.96,.18);for(let _t of[-1,1]){_(ne,_t*H-.48,-9.8,.96,11);for(let yt=0;yt<5;yt++)_(Ss,_t*H-.48,-7+yt*1.54,.96,.66);for(let yt=0;yt<7;yt++)for(let te=0;te<4;te++)(yt+te)%2&&_(ti,_t*(H-.5*yt)-.25,-9.8+te*.51,.51,.51)}C(L===46?"DUST  RIOT":L===Vn?"FINISH":L/1e3+" KM",0,-8.12,1.71,ti),l.restore()}let ft=[-450,-100,-60,-39,-26,-19,-16,-13,-10,-7,-4,0,4,7,10,13,16,19,26,39,60,100,450],ht=!1;function Lt(L){let at=ve(L),H=en(L),gt=[],lt=f?Es(L,m):-1/0,vt=yt=>j(yt,Mn(lt,Dt(yt,L)),L),_t=uo(M.x-at);for(let yt of ft){let te=uo(yt)<=16?yt*H/16:yt+Math.sign(yt)*(H-16),wt=at+(uo(yt)===450?Math.sign(yt)*Mn(450,_t+460):te);gt.push(vt(wt))}if(ht){let yt=gt[22],te=gt[0],wt=[];for(let Bt of[-1,1]){let qt=[gt[11+Bt*5]];for(let Zt=14;Zt<=246;Zt+=8){let Ct=at+Bt*Zt;qt.push(vt(Ct))}qt.push(Bt<0?te:yt),wt.push(qt)}gt.bands=wt}return gt}function Mt(L,at,H,gt,lt,vt){let[_t,yt,te]=L[H],[wt,Bt,qt]=at[H];S(vt,_t+te*gt,yt,_t+te*(gt+lt),yt,wt+qt*(gt+lt),Bt+.65,wt+qt*gt,Bt+.65)}function D(L,at,H,gt){let lt=Di(L),vt=ve(L),_t=Dt(vt,L+1)-Dt(vt,L),yt=Ot((L-M.s)/270,0,.79);for(let wt of at.bands?[-1,0,1]:[-1]){let Bt=wt<0?at:at.bands[wt],qt=wt<0?H:H.bands[wt];for(let Zt=wt<0&&at.bands?6:0;Zt<(wt<0&&at.bands?16:Bt.length-1);Zt++){let[Ct,Vt]=Bt[Zt],[ee,ae]=Bt[Zt+1],[oe,sn]=qt[Zt],[F,tt]=qt[Zt+1];if(Mn(Ct,ee,oe,F)<0||ci(Ct,ee,oe,F)>h||ci(Vt,ae,sn,tt)>d)continue;let dt=wt<0&&Zt>=6&&Zt<16,ut=ee===Ct?0:(ae-Vt)/(ee-Ct),st=Ot(_t*-.54+ut*.31+(dt?-.135:.003)+.032*Oe(Zt*.83+L*.034)+.03*ei(L),-.3,.17),Ft="rgb("+Tn(236+st*121+lt*3)+","+Tn(166+st*144+lt*51+yt*24)+","+Tn(93+st*106+lt*84+yt*40)+")";if(f){let Wt=Ot((Zt-6)/5,0,1),$t=st*70+yt*15;Ft="rgb("+Tn(242-57*Wt+$t)+","+Tn(203-35*Wt+$t)+","+Tn(148+3*Wt+$t)+")"}S(Ft,Ct-.75,Vt-.35,ee+.75,ae-.35,F+.75,tt+1,oe-.75,sn+1)}}if(N&&L-M.s<28&&at[11][1]<d&&H[11][1]>0){let wt=(at[11][2]+H[11][2])*.5,Bt=Mn(.2,H[11][1]-at[11][1]);l.save(),l.beginPath();for(let[ee,ae]of at)l.lineTo(ee,ae);for(let ee=H.length-1;ee>=0;ee--)l.lineTo(H[ee][0],H[ee][1]);l.clip(),q>.72&&(l.globalCompositeOperation="overlay"),l.globalAlpha=.52*(1-Ot((L-M.s)/28,0,1));let qt=h*.5-v*g-x%7*wt,Zt=H[11][1]+L%7*Bt,Ct=wt*7/512,Vt=Bt*7/512;l.translate(qt,Zt),l.scale(Ct,Vt),_(q>.72?N:J,-qt/Ct,-Zt/Vt,h/Ct,d/Vt),l.restore()}if(L-M.s<95){for(let wt of[8,11,14])for(let Bt of[-1,1]){let qt=1.02*Bt+Oe(L*.023+wt*.61)*.54;Mt(at,H,wt,qt,.42,"#64371f37"),Mt(at,H,wt,qt+.42,.081,"#ffe4a33f")}for(let wt=0;wt<(L-M.s<25?18:2);wt++){let Bt=7+Tn(ei(L*3+wt)*9),[qt,Zt,Ct]=at[Bt],Vt=ei(L+11*wt)*3-.6;_(wt%2?"#793c2833":"#ffe1a659",qt+Vt*Ct,Zt,.11*Ct+.1,.022*Ct+.35)}}f&&c.band(L,gt);let te=Ot((280-L+M.s)/92,0,1);if(l.globalAlpha=te,L%5===0){let wt=!f&&ei(L+3)>.5?1:-1,Bt=vt+wt*(en(L)+1+ei(L+2)*18),[qt,Zt,Ct]=j(Bt,Dt(Bt,L),L),Vt=Ct*(.22+ei(L)*1.25);qt>-Vt&&qt<h+Vt&&(R("#9f542a8c",qt-Vt*.5,Zt,Vt*1.29,Vt*.18),S("#794736",qt-Vt,Zt,qt-.5*Vt,Zt-Vt*.71,qt+Vt*.4,Zt-Vt*.82,qt+Vt,Zt-.11*Vt,qt+.47*Vt,Zt+Vt*.09),S("#c77d4f",qt-.5*Vt,Zt-Vt*.71,qt+.41*Vt,Zt-Vt*.83,qt+Vt,Zt-.1*Vt,qt-.03*Vt,Zt-.29*Vt))}L%16===0&&V(L),(L===46||L>0&&L<=Vn&&L%1e3===0)&&ot(L),l.globalAlpha=1}let ct=[],mt=[],Pt=0;function it(L){for(let at of L.list){let H=ct[at.i]??={};at.round>0&&H.round!==at.round&&(H.fired=L.t),H.round=at.round,H.age=at.round&&!at.reboot&&!at.out?Mn(0,L.t-H.fired):1/0}}function St(L,at,H,gt){if(!t||at<8)return;let lt=wr(L.model),vt=lt==="rocket",_t=lt==="twin",yt=ct[L.i].age,te=Ba(L),wt=L.ammo?te===3?"#ffe955":te===2?"#ff9222":"#a2edff":Ss,Bt=!vt&&yt<.068?j(L.x+L.dx,L.y+1.91+L.dy,L.s+L.beam):null;for(let qt of _t&&!y?[-1,1]:[0]){let Zt=!qt||qt===(L.round%2?1:-1),Ct=Zt?Mn(0,1-yt/.103):0,Vt=y?1.04:H*.76+qt*.99,ee=y?[-1.68,-1.56,-1.47,-1.48][n]:gt+(_t?.1:0);if(l.save(),l.translate(Vt,ee),y){if(E(ne,.09,-.19,.32,.03,-.06,.49,.22),E(Be,.028,-.19,.31,.03,-.06,.49,.21),l.translate(-Ct*.12,0),vt){_(ne,-.21,-.227,1.4,.455),_(I(-.21,.2,Be,un,ne),-.18,-.21,1.42,.42);for(let ae of[-.19,.16,.83,1.16])_(ne,ae,-.25,.11,.5);for(let ae=0;ae<3;ae++)E("#ff9c22",.05,.39+ae*.14,.081,.5+ae*.14,-.081);_(Be,1.2,-.24,.09,.48)}else{let ae=_t?.12:.19;_(ne,-.22,-ae,.71,ae*2),_(Be,-.19,-ae,.67,.036),_(ne,.46,-ae*.42,.94,ae*.84),_(Be,.59,-ae*.36,.8,.025);for(let oe=0;oe<5;oe++)_(un,.52+.086*oe,-ae*.65,.05,ae*1.3);_(un,1.29,-ae*.6,.19,ae*1.2);for(let oe=0;oe<4;oe++)_("#c7934e",-.15+oe*.069,-ae*.6,.042,ae)}_(wt,.19,-.054,.057,.07),l.translate(vt?1.31:1.49,0)}else{let ae=_t?-.57*qt:0;for(let oe of[-1,1])E(ne,.074,oe*.063,0,ae+oe*.086,.68),E(Be,.021,oe*.063,0,ae+oe*.086,.68);if(l.translate(0,Ct*.082),vt){_(ne,-.32,-.28,.64,.42),R(ne,0,-.31,.24,.2),R(Be,0,-.31,.203,.17),R(ne,0,-.31,.165,.136),R(un,0,-.11,.35,.31),R(Be,0,-.11,.29,.265),R(ne,0,-.11,.26,.233),R("#452621",0,-.11,.21,.179);for(let oe=0;oe<8;oe++)R("#f6bd60",ho(oe*ar/4)*.309,-.11+Oe(oe*ar/4)*.273,.02);_(wt,-.1,.071,.2,.039)}else{let oe=_t?.124:.22;if(_(ne,-.084,-.38,.168,.39),_(un,-.11,-.43,.22,.118),_(Be,-.108,-.43,.216,.025),_(ne,-oe,-.24,2*oe,.41),_(un,-oe+.02,-.215,2*oe-.04,.33),_(Be,-oe+.03,-.195,2*oe-.06,.03),_(wt,-oe*.54,-.098,oe*1.08,.046),!_t)for(let sn=0;sn<4;sn++)_("#ddb45d",oe+.01,-.15+sn*.065,.101,.046)}l.translate(0,vt?-.51:-.435)}if(Zt&&yt<.068){if(Bt){let oe=l.getTransform(),sn=a.width/h;l.save(),l.setTransform(sn,0,0,sn,0,0),E("#ff7829c2",_t?3:5,oe.e/sn,oe.f/sn,Bt[0],Bt[1]),E("#fff9be",_t?1:2,oe.e/sn,oe.f/sn,Bt[0],Bt[1]),l.restore()}let ae=(vt?.44:_t?.19:.28)*(.66+Ct*.42);R("#ff862886",0,0,ae*1.32),R("#ffe05a",0,0,ae*.75),R(ti,0,0,ae*.46)}if(!vt&&Zt&&yt<.28){let ae=yt,oe=qt||1;l.translate(oe*(.22+3*ae)*(y?-1:1),.4-3*ae+9*ae*ae),l.rotate(ae*29),_("#f1b954",-.069,-.027,.138,.054),_(ti,-.06,-.021,.1,.012)}l.restore()}}function Et(L,at){let H=wt=>j(L.rx+(L.ex-L.rx)*wt,L.ry+(L.ey-L.ry)*wt,L.rs+(L.es-L.rs)*wt),gt=H(at),lt=H(Mn(0,at-.07));if(!gt||!lt)return;let[vt,_t,yt]=gt;if(vt<-3*yt||vt>h+3*yt||_t<-3*yt||_t>d+3*yt)return;l.save();for(let wt=10;wt>0;wt--){if(at<wt*.025)continue;let Bt=H(at-wt*.025);if(!Bt||Bt[2]>d*.32)continue;let qt=Bt[2]*(.21+wt*.065);l.globalAlpha=(11-wt)*.066,l.drawImage(U,Bt[0]-qt,Bt[1]-qt,2*qt,2*qt)}l.globalAlpha=1,E("#ff622baf",Mn(2,yt*.18),lt[0],lt[1],vt,_t),E("#fff496",Mn(1,yt*.077),lt[0],lt[1],vt,_t),l.translate(vt,_t),l.rotate(Math.atan2(_t-lt[1],vt-lt[0]));let te=Mn(yt,10);l.scale(te,te),S(ne,-.22,-.11,.156,-.11,.32,0,.156,.11,-.22,.11),_(Be,-.21,-.08,.33,.057),R("#ff782195",-.2,0,.25),R(ti,-.2,0,.105),l.restore()}function Tt(L,at){for(;Pt<L.spent.length;){let H=qn[L.spent[Pt++]];mt.push({x:H.x,s:H.s,y:Dt(H.x,H.s),t:0})}for(let H of L.list){let gt=ct[H.i]??={};if(H.round&&H.rocketT>=0&&H.exploded!==H.round){let lt=(L.t-H.rocketT)/.32;lt>=0&&lt<=1&&Et(H,lt)}if(H.exploded&&H.exploded!==gt.exploded&&mt.push({x:H.ex,y:H.ey,s:H.es,t:0}),gt.exploded=H.exploded,H.wreck&&gt.wreck!==H.wreck&&mt.push({x:H.x,s:H.s,y:H.y,t:0,driver:!0}),H.det&&gt.det!==H.det&&mt.push({x:H.tx,s:H.ts,y:H.ty,t:0}),H.use&&gt.use!==H.use&&H.used!==1&&mt.push({x:H.ox,s:H.os,y:H.oy,t:0,kind:H.used}),H.used===1&&L.t-H.useT<.8){let lt=Ot((L.t-H.useT)/.8,0,1),vt=j(H.ox+lt*(H.tx-H.ox),H.oy+lt*(H.ty-H.oy)+20*lt*(1-lt),H.os+lt*(H.ts-H.os));vt&&(R(ne,vt[0],vt[1],vt[2]*.24),R("#ff7821",vt[0],vt[1],vt[2]*.17))}gt.wreck=H.wreck,gt.det=H.det,gt.use=H.use}for(let H=mt.length-1;H>=0;H--){let gt=mt[H],lt=gt.t+=at,vt=gt.kind===3?4:gt.kind===2?.65:2.2;if(lt>vt){mt.splice(H,1);continue}let _t=j(gt.x,gt.y,gt.s);if(!_t)continue;let[yt,te,wt]=_t;if(!(yt<-6*wt||yt>h+6*wt||wt>d*.5)){if(l.save(),l.translate(yt,te),l.scale(wt,wt),l.globalAlpha=Ot((vt-lt)*1.7,0,1),gt.kind===2)l.beginPath(),l.ellipse(0,0,22*lt,4*lt,0,0,ar*2),l.lineWidth=.145,l.strokeStyle="#de92ff",l.stroke();else{for(let Bt=0;Bt<16;Bt++){let qt=(1+ei(23*Bt))*ci(1,.2+4*lt),Zt=ho(Bt*2.4)*qt*1.2,Ct=-qt*(1+.6*Oe(Bt))-lt*2,Vt=l.createRadialGradient(Zt,Ct,0,Zt,Ct,qt*1.8);!gt.kind&&lt<.5+.18*ei(Bt)?(Vt.addColorStop(0,"#fffadc"),Vt.addColorStop(.38,"#ffb911"),Vt.addColorStop(.72,"#fc4300bd")):(Vt.addColorStop(0,"#26242bd9"),Vt.addColorStop(.51,"#504b49b3")),Vt.addColorStop(1,"#52453700"),R(Vt,Zt,Ct,qt*1.8)}if(gt.driver){l.translate(6*lt,-1.3-Mn(0,lt*(10-6*lt))),l.rotate(lt*6),E(ne,.36,0,-.3,0,.37),R(Be,0,-.57,.22);for(let Bt of[-1,1])E(ne,.145,0,-.21,Bt*.52,-.36,Bt*.73,.06),E(un,.18,0,.27,Bt*.32,.61,Bt*.46,1.02)}}l.restore()}}}let ie=[[-.66,-1.045],[0,-.962],[.66,-1.045]],le=[[0,-1.77],...ie.map(([L,at])=>[L+.42,at-.101])],O=L=>L<=0?0:L>=1?1:L*L*(3-2*L),P;function nt(){let L=document.createElement("canvas");L.width=L.height=80;let at=L.getContext("2d");for(let H=0;H<23;H++){let gt=19+ei(H+631)*42,lt=19+ei(H+622)*42,vt=9+ei(H+618)*10,_t=at.createRadialGradient(gt,lt,0,gt,lt,vt);_t.addColorStop(0,lt<35?"#534e47ae":"#151418d4"),_t.addColorStop(.58,"#27242675"),_t.addColorStop(1,"#211d1f00"),at.fillStyle=_t,at.fillRect(gt-vt,lt-vt,vt*2,vt*2)}return L}function W(L){let at=L>1?.065:0,H=I(-.14,.145,...L>1?["#d6cab7","#84756a","#332f2d"]:["#f8ffff","#b5ccdb","#4a5972"]);S(H,-.29,-.093,-.225,-.136,.232,-.136,.29,-.081,.29,.068,.235,.126,-.105,.126,-.137,.126-at,-.16,.126,-.237,.126,-.29,.067),E("#f7f9e9",.015,-.276,-.09,-.224,-.13,.23,-.13,.282,-.08);for(let gt=-1;gt<=1;gt++){let lt=.066*gt;E(ne,.043,-.159,lt-.014,.141,lt-.014),E(Be,.011,-.135,lt+.01,.153,lt+.01)}for(let gt of[-1,1]){_(L>1?"#71351a":"#0a3583",.206*gt-.024,-.101,.048,.202);for(let lt of[-.075,.075])R(ti,.206*gt,lt,.015)}L&&(R("#20141180",-.127,.007,.074,.063),E("#26201f",.023,-.212,-.13,-.11,-.03,-.15,.025,-.067,.124),E(ti,.012,-.2,-.13,-.098,-.03,-.138,.025))}let rt=[[.72,.81,-.25],[.65,.76,-.49],[.78,.84,-.53],[[.72,.76,-.65],[.84,.88,-.11],[1,1,0],[.81,.84,-.22],[.84,.88,-.11]]],K=[.72,.76,-.145],At=(L,at)=>L.services?.[at.i]??(at===M?L.service:null),bt=[];function Rt(L){for(let at of L.list){let H=At(L,at);if(!H||at.out||at.reboot){bt[at.i]=null;continue}let gt=bt[at.i];(!gt||gt.job!==H)&&(gt=bt[at.i]={job:H,panels:H.damage.map(lt=>({previous:lt,lost:-10,fixed:-10}))});for(let lt=0;lt<3;lt++){let vt=gt.panels[lt],_t=H.damage[lt];_t>=24&&vt.previous<24&&(vt.lost=H.clock),_t<vt.previous&&(vt.fixed=H.clock),vt.previous=_t}}}function $(L,at,H){let{clock:gt,damage:lt}=L,[vt,_t,yt]=y?K:n===3?rt[3][at.model]:rt[n],te=at!==M&&H*vt<17;l.save(),l.translate(0,yt),l.scale(vt,_t);for(let wt=0;wt<3;wt++){let[Bt,qt]=ie[wt],Zt=lt[wt],Ct=bt[at.i].panels[wt],Vt=wt===0?-1:1,ee=Zt>=24?4:Zt>=16?3:Zt>=8?2:Zt?1:0,ae=gt-Ct.fixed,oe=gt-Ct.lost;l.save(),l.translate(Bt,qt),l.lineJoin="round";let sn=L.active&&L.panel===wt;if(_("#07101b",-.311,-.153,.622,.306),sn||ae<.29){let F=ae<.29?"#78ffbf":"#ffbd40";for(let tt of[-1,1])E(F,.034,tt*.2,-.16,tt*.315,-.16,tt*.315,.16,tt*.2,.16)}if(te){if(ee<4&&_(ee>1?un:Be,-.27,ee===3?-.26:-.11,.54,.22),ee>=2){P??=nt();let F=(gt+5+wt*.31+at.i*.17)%1;l.globalAlpha=.3+.16*(ee-2),l.drawImage(P,-.5+Vt*F*.3,-.85-F*.64,1,1)}l.restore();continue}if(ee>=2){for(let F=-2;F<=2;F++)_(un,.084*F-.024,-.126,.048,.248);E("#dc581d",.025,-.28,-.09,-.125,.05,.073,-.057,.284,.05),E("#ffd069",.013,-.28,.1,-.14,.05,-.09,.105,.24,-.07),R("#ff5c1488",0,0,.126+.03*Oe(gt*19),.084)}if(ee<4){l.save();let F=ee===3;l.translate(0,(F?-.144:ee===2?-.042:0)-.09*Mn(0,1-ae/.18)**2),l.rotate(Vt*(F?.46+.082*Oe(gt*27):ee===2?.108:0)),W(ee),l.restore()}if(ee>=2){P??=nt();let F=.64+ci(1,at.v/67)*.52;for(let tt=0;tt<9;tt++){let dt=(gt*F+8+tt/9+wt*.31+at.i*.17)%1,ut=.32+dt*(.67+.21*ee),st=(y?-.81-ci(2,at.v*.037):wt===1?-.33:Vt*.5)*dt;l.save(),l.globalAlpha=(.176*(ee-1)+.08)*(1-dt)**1.12,l.translate(Vt*.196+st+dt*.13*Oe(tt*32+gt*6),-.055-dt*(.91+ee*.32)),l.rotate(tt*5.1+dt*.8),l.drawImage(P,-ut/2,-ut/2,ut,ut),l.restore()}}if(oe>=0&&oe<.84){l.save(),l.globalAlpha=ci(1,(.84-oe)*6),l.translate(Vt*oe*(wt===1?1.75:2.7),oe*(6.3*oe-3.8)),l.rotate(oe*12*Vt);let F=1+oe*1.6;l.scale(F,F*ho(oe*16)),W(3),l.restore();for(let tt=0;tt<4;tt++){let dt=oe*(tt+1)*1.65;R(Be,Vt*dt*.8,oe*oe*7-dt,.028)}}l.restore()}L.active&&!at.done&&et(L),l.restore()}function et({elapsed:L,travel:at,panel:H,hit:gt,from:lt}){let[vt,_t]=le[lt+1],[yt,te]=le[H+1],wt=O(at),Bt=yt-vt,qt=te-_t,Zt=lt===-1?5:3,Ct=at*Zt,Vt=Oe(Ct*2*ar)*.024,ee="#144dcc",ae="#eff7ff";l.save(),l.translate(vt+Bt*wt,_t+qt*wt),l.scale(.85,1),l.lineJoin=l.lineCap="round",R("#07102488",0,0,.44,.105);for(let ut of[-1,1])for(let st of[-1,1]){let Ft=ut*st>0?.5:0,Wt=Tn(Ct-Ft),$t=(Ct-Ft-Wt)/.43,Qt=Wt<=0?0:Wt===Zt?1:O((Wt+Ft-.29)/Zt),de=Wt<0?0:Wt>=Zt-1?1:O((Wt+Ft+.71)/Zt),pe=Qt+(de-Qt)*O($t)-wt,fe=Wt>=0&&Wt<Zt&&$t<1?.085*Oe(ar*$t)**2:0,Me=ci(st*(.36+.061*ut)+pe*Bt,(1.31-vt-Bt*wt)/.85),Fe=.096*ut+pe*qt-fe,tn=st*.386+pe*Bt*.4,Ve=-.21+ut*.069-fe*.55+gt*.029,Xe=[Vt,-.136,tn,Ve,Me,Fe];E(ne,.085,...Xe),E(ut<0?un:Be,.044,...Xe),E(ut<0?Be:ae,.042,tn,Ve,tn*.5+Me*.5,(Ve+Fe)*.5),R(un,tn,Ve,.052),R(ae,tn,Ve,.027),R(ne,Me,Fe,.068,.033),R(Be,Me,Fe-.018,.053,.02)}let oe=.048*gt+.008*Oe(L*12),sn=.268+.042*Oe(L*16),F=L%1.4;E(ne,.022,.117,-.2,sn,-.63+oe);let tt=F<.14||F>.24&&F<.35;tt&&R("#ff520063",sn,-.63+oe,.094),R(tt?"#ff4d08":"#611d11",sn,-.63+oe,.041),tt&&R("#fff6ad",sn,-.64+oe,.022),l.save(),l.translate(Vt,oe),l.rotate(Vt*3),_(ne,-.142,-.27,.284,.208),_(ee,-.116,-.246,.232,.153),C("42",0,-.112,.142,ae);let dt=I(-.467,-.23,ae,"#b9d3ec","#44546b");E(ne,.25,-.114,-.341,.114,-.341),E(dt,.21,-.114,-.35,.114,-.35),E(ee,.053,-.163,-.433,.163,-.433);for(let ut of[-1,1]){let st=ut*.098,Ft=-.323;R(ne,st,Ft,.099),R("#56f1ff",st,Ft,.066),R("#041023",st,Ft,.042),R(ae,st-.022,Ft-.019,.017)}if(l.restore(),E(ne,.077,.13,-.18,.26,-.13,.172,.082),E(ae,.041,.13,-.18,.26,-.13,.172,.082),R(ee,.172,.082,.062,.047),l.save(),l.translate(-.2,-.17+.055*gt),l.rotate(.97-1.24*gt),E("#663712",.06,.05,0,-.307,0),E("#ecbe7e",.038,.05,0,-.307,0),E("#10121a",.175,-.307,-.05,-.307,.05),E("#363b48",.139,-.307,-.051,-.307,.051),R("#171822",-.307,-.091,.082,.041),R(ee,0,0,.065),R(ae,0,-.023,.039,.023),l.restore(),gt>.88){for(let ut=0;ut<7;ut++){let st=ut*.94,Ft=.11+.11*ei(ut+Tn(L*24));E(ut%2?ti:"#ff9c19",.025,-.5,.1,-.5+Ft*ho(st),.1+Ft*Oe(st))}R("#fff6c0",-.5,.1,.066)}l.restore()}function xt(L,at){let[H,gt,lt]=j(L.x,L.y,L.s),vt=Wm[L.model],_t=Dt(L.x,L.s),yt=j(L.x,_t,L.s);if(H<-4*lt||H>h+4*lt||gt<0||gt>d+4*lt)return;l.save(),l.translate(...yt.slice(0,2)),l.scale(lt,lt),l.globalAlpha=Ot(.71-(L.y-_t)*.11,.1,.7),R("#51291e",-.17,.015,1.87,.28),l.restore(),l.save(),l.translate(H,gt),l.scale(lt,lt);let te=Ot(L.roll,-.28,.28),wt=L.model===2?.21:L.model===1||L.model===3?-.12:0,Bt=Ot((L.vx/Mn(8,L.v)-g)*.58,-.33,.33),qt=.27*L.land*Oe(L.land*14)+.025*Oe(L.s*1.9)-ci(.13,L.air*.7);for(let Ct of[-1,1]){l.save(),l.translate(Ct*1.24,-.53-te*Ct),l.rotate(-te*.55),_(ne,-.34,-.45,.68,.96),_(un,-.24,-.47,.49,.95);for(let Vt=0;Vt<10;Vt++){let ee=-.46+(L.s*.78+Vt*.1)%.98;S("#1a1a1e",-.35,ee,0,ee+.06,.35,ee,.35,ee+.064,0,ee+.117,-.35,ee+.064),E("#5f554a",.012,-.3,ee,0,ee+.06,.3,ee)}_("#c8995d6b",.26,-.41,.035,.82),l.restore(),E(ne,.083,Ct*.35,-.45,Ct*1.29,-.51-te*Ct,Ct*.67,-1.05),E(Be,.033,Ct*.35,-.47,Ct*1.29,-.53-te*Ct),E(ne,.118,Ct*1.2,-.58-te*Ct,Ct*.76,-1.25+qt);for(let Vt=0;Vt<7;Vt++){let ee=Vt/7;E(Vt%3?s(L):Be,.044,Ct*(1.14-.44*ee),-.58-te*Ct*(1-ee)-ee*(.65-qt),Ct*(1.25-.44*ee),-.65-te*Ct*(1-ee)-ee*(.65-qt))}}if(l.translate(0,qt),l.rotate(-te),n&&r){St(L,lt,Bt,n===1?-2.49:n===2?-2.02:L.model===0?-2.67:-2.31),o(L,!1),at&&$(at,L,lt);for(let Ct of[-1,1]){let Vt=Ct*(n===1?.46:n===2?.164:.68);if(L.boost&&(S("#51e9ff",Vt-.09,-.81,Vt,.04+Oe(L.s)*.08,Vt+.09,-.81),S(ti,Vt-.05,-.81,Vt,-.32,Vt+.05,-.81)),L.ram>1.34&&L.dir===Ct){let ee=Ct*(1+2.6*Oe((1.8-L.ram)*6.82));_(un,0,-.89,ee,.16),_(vt,ee-.19,-1.1,.38,.62)}}l.restore();return}let Zt=-1.88-wt;St(L,lt,Bt,Zt-.07),_(ne,-.88,-1.17,1.76,.74),S(vt,-.95,-.97,-1.13,-1.24,-.8,-1.38,.82,-1.38,1.13,-1.24,.95,-.97),S("#112934",-.83,-1.27,Bt-.69,Zt,Bt+.69,Zt,.83,-1.27),S("#275063",Bt-.67,Zt,Bt+.4,Zt,-.78,-1.28);for(let Ct of[-1,1])if(E(ne,.1,.86*Ct,-1.13,Bt+Ct*.68,Zt),E(ne,.065,-.66*Ct,-1.25,Bt+Ct*.62,Zt),E(Be,.019,.89*Ct,-1.21,Bt+.71*Ct,Zt),_(ne,Ct*.83-.2,-1.15,.4,.22),_("#ff2312",Ct*.83-.16,-1.11,.32,.105),_("#ffc477",Ct*.83-.14,-1.1,.25,.026),R(Be,Ct*.6,-.71,.133),R(ne,Ct*.6,-.71,.097),L.boost&&(S("#51e9ff",Ct*.69,-.7,Ct*.6,-.12+Oe(L.s)*.08,Ct*.49,-.7),S(ti,Ct*.65,-.7,Ct*.6,-.32,Ct*.55,-.7)),L.ram>1.34&&L.dir===Ct){let Vt=Ct*(1+2.6*Oe((1.8-L.ram)*6.82));_(un,0,-.89,Vt,.16),_(vt,Vt-.19,-1.1,.38,.62)}_(ne,-.54,-1.23,1.08,.39);for(let Ct=-4;Ct<=4;Ct++)_(Be,Ct*.107-.014,-1.17,.029,.27);if(_(un,-.84,-.61,1.68,.102),_(Be,-.84,-.62,1.68,.028),_(ne,Bt-.82,Zt-.12,1.64,.17),_(vt,Bt-.8,Zt-.099,1.6,.084),[1,3,4].includes(L.model)){for(let Ct of[-1,1])_(Ct===1?un:ne,Ct*.72,-1.64,.084,.33);_(ne,-1.18,-1.76,2.36,.17),_(vt,-1.16,-1.75,2.32,.064)}_("#142535",-.28,-1.62,.56,.34),C(Xm[L.model],0,-1.33,.33,ti),E(Be,.018,-.86,-1.37,-.22,-1.37),E("#ffefb688",.015,.66,-1.34,1.12,-1.23);for(let Ct of[-1,1]){E(ne,.032,Ct*.49,-.48,Ct*.79,-.78,Ct*1.11,-.78),E(Be,.025,Ct*.53,-.48,Ct*.83,-.78),_("#e13a09",Ct*.84-.15,-1.04,.29,.032),_(un,Bt+Ct*.72-.06,Zt-.17,.12,.088);for(let Vt=0;Vt<4;Vt++)R(Be,Ct*(.31+.08*Vt),-.53,.017)}if(E(ne,.022,.82,-1.29,.97,-2.72),S(Ss,.97,-2.72,1.51+Oe(L.s*.54)*.07,-2.49,.94,-2.38),L.model===0||L.model===2){l.save(),l.translate(0,-1.03),l.scale(1,.67);let Ct=I(-.5,.46,"#4f4842","#18181c","#352f2b");R(Ct,0,0,.49);for(let Vt=0;Vt<24;Vt++)l.rotate(ar/12),_(Vt%2?"#242429":"#393736",-.047,-.507,.093,.075);R(un,0,0,.31),R(ne,0,0,.253);for(let Vt=0;Vt<8;Vt++)l.rotate(ar/4),E(Be,.023,0,0,0,.227);R("#676157",0,0,.112),R(ne,0,0,.059);for(let Vt of[-1,1])E("#a0804e",.04,-.42,Vt*.41,.42,-Vt*.41);l.restore()}L.hit>.29&&(l.globalAlpha=.3,_("#ff5d0a",-.91,-1.26,1.82,.61)),at&&(l.globalAlpha=1,$(at,L,lt)),l.restore()}function Xt(L,at){let[H,gt,lt]=j(L.x,L.y,L.s),vt=Wm[L.model];l.save(),l.translate(H,gt),l.scale(lt,lt),l.rotate(-L.pitch);let _t=.42*L.land*Oe(L.land*14);for(let yt of[-1,1]){let te=1.45*yt;E(ne,.12,te,-.58,yt*.62,-1.29+_t);for(let wt=0;wt<7;wt++)E(wt%3?s(L):Be,.06,te-yt*(wt*.11),-.66-wt*(.1-_t/7),te-yt*(wt*.11+.11),-.51-wt*(.1-_t/7))}l.save(),l.translate(0,_t),n&&r?o(L,!0):(S(ne,-2,-.78,-1.87,-1.34,-1,-1.42,-.78,-2.05,.46,-2.05,1.08,-1.42,2.15,-1.21,2.23,-.87,.8,-.63,-1.04,-.64),S("#245364",-.83,-1.44,-.66,-1.94,.32,-1.94,.92,-1.44),E(ne,.07,-.59,-1.96,.24,-1.34),S(vt,-1.99,-1.19,-1.77,-1.49,.88,-1.44,2.15,-1.22,1.91,-1.08,.92,-1.18,.66,-.75,-.81,-.75,-1.04,-1.22),S(ne,-.86,-1.39,-.12,-1.39,.52,-.83,-.35,-.86),E(Be,.06,-.91,-.69,.83,-.69),_(vt,-.86,-2.09,1.38,.092),_(ti,1.93,-1.2,.209,.122),_(Ss,-1.91,-1.28,.14,.12),E(ne,.026,-1.41,-1.14,-1.55,-2.93),S(Ss,-1.55,-2.93,-2.39,-2.73,-1.53,-2.6),C(Xm[L.model],-.21,-.94,.41,ti)),St(L,lt,0,0),at&&!L.out&&!L.reboot&&$(at,L,lt),l.restore();for(let yt of[-1,1]){l.save(),l.translate(yt*1.45,-.56+ci(.1,L.air)),l.rotate(L.s*1.7),R(ne,0,0,.58),R(un,0,0,.47),R(ne,0,0,.41),R(vt,0,0,.32),R(ne,0,0,.27);for(let te=0;te<18;te++)l.rotate(ar/9),_("#363338",-.079,-.61,.164,.08),te%2===0&&E(Be,.028,0,0,0,.26);R(vt,0,0,.088),l.restore()}l.restore()}let Ht=[],Nt=[];function jt(L,at){let H=L.land>.19&&L.land>(Nt[L.i]||0)+.035;if(Nt[L.i]=L.land,!at||L.v<2||L.air>.06)return;let gt=uo(L.s-M.s)<16,lt=(1-Di(L.s)*.52)*(.23+L.v/43+uo(L.steer)*.6),vt=H?gt?95:13:Tn(Wi()+at*(gt?122:25)*lt);for(let _t=0;_t<vt;_t++){let yt=Wi()>.5?1:-1,te=gt&&Wi()<.69,wt=(H?8.8:4.2*lt)*Wi(),Bt=L.x+yt*1.23,qt=L.s-1.38+Wi()*.39;f&&Bt-ve(qt)>Xi(qt,m)||Ht.push({x:Bt,s:qt,y:Dt(Bt,qt)+.15,vx:L.vx*.37+yt*(1+wt),vy:wt*(te?1:.38),vs:y?L.v*(H?.54:.34)-Wi()*5:-Wi()*3,t:0,r:te?.014+Wi()*.045:.72+Wi()*.66,grit:te})}}function Q(L){let at=[];for(let H of Ht){if(H.t+=L,H.t>1.24||H.s<M.s-36||H.grit&&H.y<Dt(H.x,H.s))continue;H.x+=H.vx*L,H.y+=H.vy*L,H.s+=H.vs*L,H.vy-=L*(H.grit?9.81:1.25);let gt=j(H.x,H.y,H.s);if(!gt||H.s>M.s+164)continue;at.push(H);let[lt,vt,_t]=gt,yt=_t*(H.r+(H.grit?0:H.t*2.51));vt-yt>d||lt+yt<0||lt-yt>h||(H.grit?(l.globalAlpha=.8*(1-H.t/1.24),R("#8a441e",lt,vt,ci(2.2,yt*.47),ci(1.5,yt*.3))):(l.globalAlpha=(1-H.t/1.24)**2*(y?.57:.42),l.drawImage(U,lt-yt,vt-yt,2*yt,2*yt)))}Ht=at,l.globalAlpha=1}function kt(L,at){let H=Mn(0,L.y-Dt(L.x,L.s));A=ci(h/10.6,d/(7.25+.8*H)),T=d*(.68-.36*Ot(H/8,0,1)),w=d*.49-H*A*.29,pt();let gt=h/A;for(let lt=Tn(L.s-gt);lt<=L.s+gt;lt++){let vt=j(L.x,Dt(L.x,lt),lt),_t=j(L.x,Dt(L.x,lt+1),lt+1),yt=(vt[1]-_t[1])/A,te=Ot(yt*1.9,-.75,.75);S("rgb("+Tn(232+22*te)+","+Tn(156+38*te)+","+Tn(75+31*te)+")",vt[0]-.6,vt[1],_t[0]+.6,_t[1],_t[0]+.6,d,vt[0]-.6,d),E("#ffdb8d",2,vt[0],vt[1],_t[0],_t[1]);for(let wt=1;wt<16;wt++){let Bt=ei(lt+wt*2.16);_(wt%2?"#893d272c":"#ffcd7888",vt[0]+Bt*A,vt[1]+(_t[1]-vt[1])*Bt+ei(lt*wt*.06)*d*.44,A*.062,1.6)}}if(N){l.save(),l.globalCompositeOperation="overlay",l.globalAlpha=.5;let lt=A*8/512,vt=L.s%8*A;l.translate(-vt,T),l.scale(lt,lt*.43),_(N,vt/lt,0,h/lt,(d-T)/(lt*.43)),l.restore()}R("#59311d6e",h*.51,T+H*A,A*2.4,A*.092),Xt(L,at)}function Gt(L){let at=j(L.x,Dt(L.x,L.s),L.s);if(!at)return;let[H,gt,lt]=at;if(H<-lt*3||H>h+lt*3||gt<-lt*4)return;let vt={bomb:"#ff982c",emp:"#bc71ff",smoke:"#b5c6d8",nitro:"#38e9ff",repair:"#74ffa2",shield:"#579aff",fury:"#ff7b22"}[L.kind],_t=Ot((L.s-M.s)*.014,1,2.5);if(l.save(),l.translate(H,gt),l.scale(lt,lt),R("#491c1088",0,.04,1.45,.22),vt){_(vt+"33",-.49,-6,.98,5),_(ne,-.8,-1.35,1.6,1.35);for(let yt of[-1,1])_(un,yt*.66-.07,-1.33,.14,1.28),_(vt,yt*.49-.035,-1.27,.07,1.16);_(vt,-.81,-1.3,1.62,.14),R(ne,0,-2.4*_t,.75*_t),R(vt,0,-2.4*_t,.68*_t),C({bomb:"B",emp:"E",smoke:"S",nitro:"N",repair:"+",shield:"S",fury:"F"}[L.kind],0,-2.09*_t,.87*_t,ne)}else{if(L.kind==="tires")for(let yt=0;yt<3;yt++)_(yt===1?"#38373a":ne,-.85,-.36*(yt+1),1.7,.33),R(un,0,-.36*(yt+1),.85,.079);else if(L.kind==="barrel"){_("#a44129",-.56,-1.24,1.12,1.24),R(un,0,-1.24,.56,.1);for(let yt of[.3,.93])_(Be,-.58,-yt,1.16,.09)}else{_("#42342f",-1,-.94,2,.94),_(un,-.66,-1.22,1,.42);for(let yt=-3;yt<=3;yt++)_(Be,yt*.19,-.87,.06,.74)}S("#ffc756",0,-2.83*_t,.73*_t,-1.53*_t,-.73*_t,-1.53*_t),C("!",0,-1.71*_t,.91*_t,ne)}l.restore()}function Kt(L){for(let at of[-1,1]){let H=ve(L.s)+at*en(L.s),gt=j(H,Dt(H,L.s),L.s);if(!gt)continue;let[lt,vt,_t]=gt;_(ne,lt-.12*_t,vt-4*_t,.24*_t,4*_t),_("#ffbb26",lt-.65*_t,vt-4*_t,1.3*_t,2.3*_t);for(let yt of[3.8,3])E(ne,_t*.24,lt-.54*_t,vt-(yt-.52)*_t,lt,vt-yt*_t),E(ne,_t*.24,lt,vt-yt*_t,lt+.54*_t,vt-(yt-.52)*_t)}}function zt(L,at){if(L.t<at.at||L.t-at.at>4.35||at.s<M.s-10||at.s>M.s+160)return;let H=ua(L,at),gt=H.age-1.35,lt=j(H.tx,H.ty,-H.tz);if(lt){let[Bt,qt,Zt]=lt,Ct=2.6*Zt;if(Bt+Ct>=0&&Bt-Ct<=h&&qt<d+2*Zt&&qt>=0){if(l.save(),l.translate(Bt,qt),gt<0){let Vt=Mn(3,.25*Ct);R("#ff2d144d",0,0,Ct,Vt),l.lineWidth=Mn(2,.07*Zt),l.strokeStyle="#ff3d15",l.stroke(),R("#ffe15d22",0,0,Ct*(1-H.u),Vt*(1-H.u)),l.strokeStyle="#ffed96",l.stroke();let ee=Mn(Zt,10)*(1+.12*Oe(L.t*22));S("#fd3917",0,-2.6*ee,-ee,-.8*ee,ee,-.8*ee),C("!",0,-1.02*ee,1.3*ee,ti)}else{let Vt=Ot((3-gt)*2,0,1);l.globalAlpha=Vt,R("#e92e0e93",0,0,Ct,.24*Ct),R("#ffb30e9b",0,0,.8*Ct,.19*Ct);let ee=l.createRadialGradient(0,-.2*Ct,0,0,-.2*Ct,1.35*Ct);ee.addColorStop(0,"#ffdc47ed"),ee.addColorStop(.54,"#ff590698"),ee.addColorStop(1,"#ff440000"),_(ee,-1.35*Ct,-1.55*Ct,2.7*Ct,2.7*Ct);for(let ae=0;ae<22;ae++){let oe=L.t*(1.39+ei(ae))+ae*.33,sn=oe-Tn(oe),F=(ae/21-.5)*1.78*Ct,tt=.12*Ct*Oe(ae*8.91),dt=Ct*(1-sn)*(.21+.07*ei(ae)),ut=(.24+.68*Oe(sn*ar)+Mn(0,.31-gt))*Ct,st=Oe(ae*6.7+L.t*14)*.16*Ct,Ft=(Wt,$t,Qt)=>{l.beginPath(),l.moveTo(F-$t,tt),l.quadraticCurveTo(F-1.1*$t,tt-.44*Qt,F+st,tt-Qt),l.quadraticCurveTo(F-.2*st+1.72*$t,tt-.35*Qt,F+$t,tt),l.fillStyle=Wt,l.fill()};Ft("#ff570aca",dt,ut),Ft("#ffce28e8",dt*.77,ut*.65),Ft("#fff4cc",dt*.55,ut*.36),R("#ffe762",F+st,tt-ut-sn*Ct*.5,Mn(.6,.014*Ct))}}l.restore()}}if(gt>=0)return;let vt=j(H.x,H.y,-H.z);if(!vt)return;let[_t,yt,te]=vt,wt=Mn(16,te);for(let Bt=5;Bt>=1;Bt--){if(H.age<Bt*.032)continue;let qt=ua(L,{...at,at:at.at+Bt*.032}),Zt=j(qt.x,qt.y,-qt.z);Zt&&R("#ff782487",Zt[0],Zt[1],wt*(6-Bt)*.046)}l.save(),l.translate(_t,yt),l.scale(wt,wt),R("#ff531950",0,0,.58),R("#ffb52b",0,0,.33),l.rotate(H.age*15),_(ne,-.135,-.18,.27,.44),_(ne,-.06,-.34,.12,.18),_("#fefae7",-.106,-.067,.212,.18),R("#ff5212",0,-.39,.16,.27),R("#fff9bf",0,-.4,.098,.18),l.restore()}function Ut(L,at){let H=ve(L.s)+L.d*(en(L.s)+L.q),gt=j(H,Dt(H,L.s),L.s);if(!gt)return;let[lt,vt,_t]=gt;if(!(lt<-_t*3||lt>h+_t*3||vt<0||vt>d+_t*5)){if(l.save(),l.translate(lt,vt),l.scale(-L.d*_t,_t),L.type===3){let yt=L.hostile?"#f6421b":"#edb536";_(ne,-.061,-4.88,.122,5),S(yt,-.02,-4.84,-1.15,-4.49,-.88,-3.39,-1.17,-2.09,-.02,-2.35),E(ne,.13,-.79,-3.29,-.5,-3.86,-.24,-3.29),L.hostile&&C("!",-.5,-2.67,.77,ne);for(let te=0;te<3;te++)R(ne,0,-.24*te-.15,.54,.15),_(un,-.47,-.24*te-.24,.92,.055)}else if(u.naturalWidth){let yt=224/(L.type?43:60);if(R("#45241b88",-.25,.018,L.type?1.7:.63,L.type?.21:.093),l.drawImage(u,224*(L.seed%8),224*L.type,224,224,-.5*yt,-.76*yt,yt,yt),L.hostile){let te=at.throws?.find(Bt=>Bt.s===L.s+3),wt=te?m-te.at:0;if(wt>0&&wt<.68){let Bt=Math.sin((wt/.68)**.65*ar)*1.6;E(ne,.17,.18,-1.48,.18+.69*Oe(Bt),-1.48-.69*ho(Bt)),R(un,.18+.69*Oe(Bt),-1.48-.69*ho(Bt),.11,.1)}}}l.restore()}}function re(L,at,H){let gt=H===3?18:H===1?13.8:H===4?7.8:10.25,lt=H===3?2.68:H===1?6.18:H===4?3.13:4.15;v=H===3?ci(h*1.66,d*2.18):ci(h*.89,d*.93)*(1-at.v*.00155-at.boost*.041),x=at.x-gt*g,p=at.s-gt;let vt=Ot(at.pitch,-.25,.24)*.56;b=Mn(at.y+lt-vt*gt,Dt(x,p)+1.6),w=d*(H===3?.75:.787)-(b-at.y)*v/gt,pt(),f&&c.prepare(L,at,j,h,d);let _t=L.list.filter(wt=>!wt.out&&!wt.reboot&&wt.s>p+2.4&&wt.s<M.s+278&&(!wt.done||wt===at)).sort((wt,Bt)=>wt.s-Bt.s);if(!L.test){for(let wt of Cs[+f].pieces){if(wt.s>at.s+275)break;wt.s>p+1&&_t.push(wt)}for(let wt=at.cursor;wt<qn.length&&qn[wt].s-at.s<210;wt++)L.spent.includes(wt)||_t.push(qn[wt]);if(!f)for(let[wt,,Bt]of Pi){let qt=wt-Bt*.57;qt>at.s-5&&qt<at.s+212&&_t.push({kind:"jump",s:qt})}_t.sort((wt,Bt)=>wt.s-Bt.s)}ht=uo(at.x-ve(at.s))>12;let yt=Tn(at.s+280),te=Lt(yt);for(let wt=yt-1;wt>p+.29;wt--){let Bt=wt-at.s,qt=Bt>130?8:Bt>60?4:Bt>24?2:1;if(q<.6&&Bt>32&&(qt*=2),wt%qt&&wt!==46&&wt%1e3&&wt%16)continue;let Zt=Lt(wt);for(D(wt,te,Zt,yt),te=Zt,yt=wt;_t.length&&_t[_t.length-1].s>=wt;){let Ct=_t.pop(),Vt=Ct.kind?210:275;l.globalAlpha=Ot((Vt-Ct.s+at.s)/72,0,1),typeof Ct.type=="number"?Ut(Ct,L):Ct.kind==="jump"?Kt(Ct):Ct.kind?Gt(Ct):xt(Ct,At(L,Ct)),l.globalAlpha=1}}}function xe(L,at,H,gt){n=L.series||0,f=!!L.beach,m=L.t,h=innerWidth,d=innerHeight,q=Z.sample(H);let lt=ci(devicePixelRatio,1.6,2048/h)*q;(a.width!==Tn(h*lt)||a.height!==Tn(d*lt))&&(a.width=Tn(h*lt),a.height=Tn(d*lt)),l.setTransform(lt,0,0,lt,0,0),M=at,y=gt===2,g+=(Math.tan(at.yaw*.89)-g)*(1-Math.exp(-H*11)),v=d*.91,l.save(),t&&it(L),(L.services||L.service)&&Rt(L),y?kt(at,At(L,at)):re(L,at,gt);for(let _t of L.list)!_t.out&&!_t.reboot&&(!y||_t===at)&&uo(_t.s-at.s)<125&&jt(_t,H);if(Q(H),f&&!y&&c.spray(L,at,H),L.throws)for(let _t of L.throws)zt(L,_t);t&&Tt(L,H);let vt=l.createRadialGradient(h*.5,d*.48,d*.25,h*.5,d*.48,Math.hypot(h,d)*.55);vt.addColorStop(0,"#06101d00"),vt.addColorStop(1,"#07101c55"),_(vt,0,0,h,d),l.restore()}function We(){Z.reset(),bt.length=0,ct.length=mt.length=Pt=0,g=0,Ht=[],Nt=[],M=null}return{draw:xe,project:X,reset:We}}var ep={unit0:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor0:[[50.457,53.464,.915],[70.146,36.599,.941],[105.212,48.588,.921]],unit1:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor1:[[3.554,93.588,.858],[50.407,53.467,.917],[96.273,81.137,.874]],unit2:[[59.63,71.282,.944],[40.543,75.04,.942],[32.165,64.582,.951]],visor2:[[-13.644,59.172,.908],[27.332,39.514,.937],[50.456,53.461,.915]]};function Ym(i,t){let e=qm(i,!1),n=i.firstElementChild.getContext("2d"),r=t.state,s={};for(let x of Object.keys(ep)){let p=s[x]=new Image;p.src=x+".webp?v=17"}let o=[1,35,62],a=[27,54,81],l=[],c=0;function u(x){if(!l.length)for(let R=0;R<8;R++){let C=new Image;C.src="crawl-"+R+".webp?v=17",l.push(C)}let p=r.idx,b=r.time%1.4,w=b<.14||b>.24&&b<.35,g=0;r.deployed&&(r.done&&r.cheer>.05?g=89+Math.floor(r.time*11)%7:r.done?g=95:r.moving?g=o[p]+Math.floor(r.travel*(a[p]-o[p])):g=a[p]+(r.hit>.02?1+Math.round(r.hit*6):w?0:1)),l[Math.floor(g/12)]?.naturalWidth||(g=c);let y=l[Math.floor(g/12)];if(!y?.naturalWidth)return;c=g;let M=innerWidth,A=innerHeight,T=Math.min(Math.max(A,M*9/16),M*1.22),_=T*16/9,S=(M-_)*.5,E=A-T+Math.sin(x.s*.47)*A*.003;n.save(),n.setTransform(n.canvas.width/M,0,0,n.canvas.height/A,0,0),n.drawImage(y,g%3*864,Math.floor(g%12/3)*486,864,486,S,E,_,T),n.restore()}let f=Vm(i,r),m=t.sim.list.slice(1),h=null,d=1;function v(x,p,b){let w=r.mode==="eyes",g=r.mode==="drive";if(e.draw({...x,test:!0,list:g?x.list:m},p,b,g?0:4),f()){h=null;return}if(r.crew){r.marks=[],h=null,u(p);return}if(g){r.marks=[],h=null;return}let y=(w?"visor":"unit")+r.idx,M=s[y],A=innerWidth,T=innerHeight,_=Math.max(T,A*9/16),S=_*16/9,E=(A-S)*.5-(w?r.turn*A*.1:0),R=(T-_)*.5+Math.sin(p.s*.47)*T*.003+(w?r.look*T*.9:0);if(r.marks=ep[y].map(([I,B,U])=>[(E+S*I*.01)*100/A,(R+_*B*.01)*100/T,U]),r.look>.985)return;if(n.save(),n.setTransform(n.canvas.width/A,0,0,n.canvas.height/T,0,0),!M.naturalWidth){n.fillStyle="#101820",n.fillRect(A*.34,T*.4,A*.32,46),n.fillStyle="#fff",n.textAlign="center",n.font="18px sans-serif",n.fillText("Loading mechanic\u2026",A/2,T*.4+29),n.restore();return}let C=Math.round(r.hit*5);h!==y&&(d=0,h=y),d=Math.min(1,d+b*9),n.drawImage(M,C%2*800,Math.floor(C/2)*450,800,450,E,R+T*(1-d)*.028,S,_);for(let[I,[B,U]]of r.marks.entries())r.fix[I]===3&&(n.fillStyle="#0a211d",n.strokeStyle="#57f6c8",n.lineWidth=2,n.beginPath(),n.arc(B*A/100,U*T/100,12,0,Math.PI*2),n.fill(),n.stroke(),n.fillStyle="#57f6c8",n.textAlign="center",n.font="bold 16px sans-serif",n.fillText("\u2713",B*A/100,U*T/100+6));n.restore()}return{draw:v,replay:e.reset,reset:e.reset}}function Zm(i){let t,e,n,r,s,o=!1,a=0,l=1;function c(w){o=!!w,e&&!i&&e.gain.setTargetAtTime(o?0:.69,t.currentTime,.012)}function u(){!i||!i.bus||(t=i.ctx,e=i.bus,s=i.noise)}function f(){if(i){u();return}let w=globalThis.AudioContext||globalThis.webkitAudioContext;if(w){if(!t)try{t=new w({latencyHint:"interactive"});let g=t.createDynamicsCompressor();g.threshold.value=-13,g.knee.value=7,g.ratio.value=7,g.attack.value=.002,g.release.value=.095,e=t.createGain(),e.gain.value=0,e.connect(g).connect(t.destination);let y=(A,T)=>{let _=t.createBuffer(1,Math.round(A*t.sampleRate),t.sampleRate),S=_.getChannelData(0);for(let E=0;E<S.length;E++)S[E]=T(E/S.length);return _};s=y(2,()=>2*Math.random()-1);let M=(A,T)=>{let _=t.createBufferSource(),S=t.createBiquadFilter(),E=t.createGain();return E.gain.value=0,S.frequency.value=T,_.buffer=A,_.loop=!0,_.connect(S).connect(E).connect(e),_.start(),{gain:E.gain,rate:_.playbackRate,cut:S.frequency}};n=M(y(.32,A=>{let T=2*Math.PI*32*A+.105*Math.sin(A*16*Math.PI);return Math.tanh(Math.sin(T)+.6*Math.sin(.5*T)+.32*Math.sin(2*T)+.21*Math.sin(3.5*T))}),480),r=M(s,830),c(o)}catch{t?.close().catch(()=>{}),t=e=null;return}t.state!=="running"&&t.resume().catch(()=>{})}}function m(w,g,y,M,A,T=0,_=0){if(!t||o||t.state!=="running")return;let S=t.currentTime+_,E=w==="bandpass",R=E?t.createBufferSource():t.createOscillator(),C=E?t.createBiquadFilter():R;E&&(R.buffer=s,R.connect(C)),C.type=w,C.frequency.setValueAtTime(g,S),C.frequency.exponentialRampToValueAtTime(y,S+A);let I=t.createGain(),B=t.createStereoPanner();B.pan.value=T,I.gain.setValueAtTime(0,S),I.gain.linearRampToValueAtTime(M,S+.002),I.gain.exponentialRampToValueAtTime(1e-4,S+A),C.connect(I).connect(B).connect(e),E?R.start(S,Math.random()):R.start(S),R.stop(S+A+.005)}function h(w,g,y,M,A=0,T=0,_=.084){if(!t||o||t.state!=="running")return;let S=t.currentTime+T,E=.965+Math.random()*.07,R=t.createGain(),C=t.createStereoPanner();R.connect(C).connect(e),C.pan.value=A,R.gain.setValueAtTime(1e-4,S),R.gain.linearRampToValueAtTime(_,S+.014),R.gain.exponentialRampToValueAtTime(_*.44,S+M*.68),R.gain.exponentialRampToValueAtTime(1e-4,S+M);for(let I of[1,2.06]){let B=t.createOscillator(),U=t.createGain();U.gain.value=I===1?1:.19,B.type=I===1?"sine":"triangle";let k=B.frequency;k.setValueAtTime(w*I*E,S),k.exponentialRampToValueAtTime(g*I*E,S+.38*M),k.exponentialRampToValueAtTime(y*I*E,S+M),B.connect(U).connect(R),B.start(S),B.stop(S+M+.01)}}function d(w){w==="out"?(m("bandpass",2200,420,.45,.13),h(490,1520,1190,.19,-.14,.042),h(1270,813,1880,.24,.15,.23)):w==="home"?h(1520,760,280,.35,.2):h(570,1040,640,.12,-.22,0,.054)}function v(w=0,g=0){if(!t||t.state!=="running")return;let y=t.currentTime,M=Math.min(1,Math.abs(w)/54);if(!i){let A=.54+1.29*M+.014*Math.sin(21*y)+.009*Math.sin(13*y);n.rate.setTargetAtTime(A,y,.06),n.cut.setTargetAtTime(205+M*610,y,.08),n.gain.setTargetAtTime(.069+.066*M,y,.05),r.cut.setTargetAtTime(460+M*1250,y,.12),r.gain.setTargetAtTime(.019+.245*M,y,.1)}if(g>.025&&y>=a){a=y+.28-.12*g,l*=-1;let A=.32*l,T=.38+.62*g;l>0&&h(620,920+Math.random()*440,490,.142,A,.014,.031*T),m("triangle",380+42*l,1130,.034*T,.175,A),m("bandpass",1220,3300,.094*T,.136,A),m("sine",413,191,.078*T,.088,A,.098),m("bandpass",3800,1840,.17*T,.074,A,.098)}}function x(){let w=.95+.1*Math.random();m("sine",157*w,47,.56,.174),m("bandpass",954,260,.48,.135),m("bandpass",2580,1080,.18,.068,.15);for(let[g,y,M,A]of[[378,.121,.19,-.12],[824,.072,.21,.18],[1397,.043,.17,-.2],[2341,.023,.13,.23],[3907,.014,.14,-.14]])m("sine",g*w,g*w*.987,y,M,A);m("bandpass",3900,1560,.094,.079,-.22,.045),h(340,665,420,.1,.16,.073,.037)}function p(w){u();let g=(w-1)*.54;m("bandpass",4600,420,.51,.29,g),m("sawtooth",166,48,.078,.19,g,.024);for(let[y,M]of[[1733,.012],[1170,.062],[687,.12],[859,.223]])m("sine",y,y*.82,.063,.23,g,M),m("bandpass",y*2,y,.21,.09,g,M)}function b(){h(890,1320,880,.112,-.17,.08),h(1080,1980,1680,.218,.15,.19)}return{start:f,update:v,hammer:x,success:b,mute:c,call:d,shear:p}}var{sin:Jm,cos:e4}=Math;function $m(i){let t=new Ce,[e,n]=Yn[i];t.position.set(e,i===1?1.113:1.138,n),t.rotation.x=i===1?-.173:-.088;function r(u,f,m,h,d,v,x){let p=new ce(new _n(f,m,h),new Se({color:u,metalness:.62,roughness:.38}));return p.position.set(d,v,x),p.castShadow=p.receiveShadow=!0,t.add(p),p}r(2105639,.271,.028,.222,0,.008,0);let s=r(7303272,.24,.018,.194,0,.032,0),o=[];for(let u=-2;u<=2;u++)o.push(r(1053206,.141,.011,.014,0,.047,u*.032));for(let u of[-.107,.107])for(let f of[-.079,.079])r(13814716,.021,.014,.021,u,.048,f);let a=new ke({color:16740373,transparent:!0,depthWrite:!1}),l=new ce(new Vs(.185,.196,64,1,0,6.28),a);l.rotation.x=-Math.PI/2,l.position.y=.116,t.add(l);let c=r(16777215,.009,.014,.114,.09,.053,0);return c.material=a,{part:t,update(u,f,m){l.visible=m&&f<3,l.scale.setScalar(1+.056*Jm(u*7)),a.color.setHex(f===3?5701083:m?16757270:16726018),a.opacity=m?.88+.12*e4(u*6):.85,s.rotation.z=(3-f)*.093,s.position.y=.032+.008*(3-f),s.material.color.setHex(f===3?8958140:7360580),o.forEach((h,d)=>{h.rotation.y=Jm(d*4)*(3-f)*.067,h.position.y=.047+.007*(3-f)})}}}var{sin:Qr,cos:Km,atan:np,hypot:n4,exp:zu,max:ip,min:rp}=Math,Ei=i=>i<=0?0:i>=1?1:i*i*(3-2*i),sp=G;function jm(i){let t=vp([{name:"Pilot",model:2},{name:"Ash",model:3},{name:"Juno",model:1},{name:"Mo",model:0}]);t.series=3;let e=t.list[0],n=Fu(),r=Yn.map((N,J)=>$m(J)),s=new Ce;s.add(n.group,...r.map(N=>N.part));let o={loop:0,demo:!0,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0},a=0,l=-10,c=-10,u=0,f=0,m=0,h=0,d=0,v=-1,x=0,p=0,b=0,w=!1,g=-1,y=0,M=0,A=0,T=0,_=0,S=_p(o,e,i),E=[0,2,1];function R(N=!0){M=0,a=t.t=0,l=c=-10,v=-1,u=f=p=x=_=b=0,w=!1,S.stop(),n.group.rotation.set(0,0,0),Object.assign(o,{crew:!1,deployed:!1,cheer:0,pilot:!1,demo:N,mode:"outside",idx:0,fix:[0,0,0],look:0,turn:0,loop:o.loop+1,done:!1}),A=-.11,T=-.675,e.s=38,e.hp=19,e.v=25,C(0)}function C(N){N<0||N>2||(M=0,v=-1,o.idx=N,h=A,d=T,m=a,f=.32+n4(Yn[N][0]-.11-A,Yn[N][1]+.36-T)*.71,x=a+f,o.turn=o.look=0)}function I(N){if(N==="demo"){R(!0);return}if(N==="restart"){R(!1);return}if(N==="standby"){R(!1),o.crew=!0,o.loop=1,u=0;return}if(N==="deploy"){if((o.demo||o.done)&&I("standby"),o.crew&&o.deployed){o.deployed=!1,M=0,v=-1,u=0,i.call?.("home");return}o.pilot&&(S.stop(),w=!1),o.crew=!0,o.pilot=!1,o.demo=!1,o.mode="outside",o.deployed=!0,g=-1,o.look=o.turn=0,u=1,A=-.13,T=-.34,n.group.rotation.y=0,C(o.fix.findIndex(q=>q<3)),f=1.52,x=a+f,y=a,i.call?.("out");return}if(o.crew&&N!=="pilot"&&N!=="drive")return;if(N==="pilot"){o.crew&&o.deployed&&(n.group.rotation.x=0,S.init(),o.x=A,o.z=T,o.pilot=!0),o.crew=!1,o.deployed=!1,n.group.rotation.x=0,o.demo&&R(!1),o.pilot||S.init(),M=0,v=-1,u=1,S.stop(),Object.assign(o,{pilot:!0,demo:!1,mode:"eyes",look:0,turn:0});return}if(o.pilot){N==="drive"?(S.stop(),o.mode="drive",n.group.visible=!1):N==="camera"?o.mode="eyes":N==="center"?S.center():N==="strike"&&o.mode==="eyes"&&S.strike();return}if(N==="strike"||N==="repair"){if(o.demo&&o.done&&R(!1),(o.demo||o.mode==="drive")&&(o.mode="eyes"),o.demo=!1,o.fix[o.idx]===3){let q=o.fix.findIndex(Y=>Y<3);if(q<0)return;C(q)}M=rp(3-o.fix[o.idx],N==="repair"?3:M+1);return}if(N==="drive"){o.crew&&(o.pilot=!0,S.init(),S.stop(),u=1,n.group.rotation.x=0,n.group.visible=!1),o.crew=!1,o.deployed=!1,M=0,o.demo=!1,o.mode="drive",o.look=o.turn=0;return}let J=o.demo;if(o.demo=!1,o.mode==="drive"){o.mode="eyes";return}J&&N!=="camera"&&(o.mode="eyes"),N==="camera"&&(o.mode=o.mode==="outside"?"eyes":"outside"),(N==="left"||N==="right")&&C((o.idx+(N==="left"?2:1))%3),typeof N=="number"&&o.idx!==N&&C(N)}R();function B(N,J={}){a+=N,t.t=a,e.s>=938?(o.demo||o.done&&!o.pilot&&!o.crew?R(o.demo):(e.s=38,o.loop++),o.wrapped=!0):o.wrapped=!1,o.demo?(o.mode=a>15?"drive":a>10.25?"outside":a>4.1?"eyes":"outside",b=Ei((a-4.15)/.6)*(1-Ei((a-5.25)/.6)),(_===0&&a>5.72||_===1&&a>8.64)&&(_++,C(E[_]))):b=0;let q=o.mode==="drive",Y=0;if(o.pilot)q||(Y=S.walk(N,J,a,n));else{let V=o.crew&&o.deployed;V&&!o.done&&o.fix[o.idx]===3&&a-l>.52&&(C(o.fix.findIndex(Et=>Et<3)),f=1.06,x=a+f,i.call?.("move")),o.look+=((o.crew?0:J.look||b||0)-o.look)*(1-zu(-N*9)),o.turn+=((o.crew?0:J.turn||0)-o.turn)*(1-zu(-N*8)),u=Ot(u+(q?-N:N)*1.38,0,1);let ot=Yn[o.idx],ft=Ot((a-m)/f,0,1),ht=Ei(ft);A=h+(ot[0]-.038-h)*ht,T=d+(ot[1]+.36-d)*ht;let Lt=(!o.crew||V)&&!q&&ht===1&&u>=1&&o.look<.38&&Math.abs(o.turn)<.55,Mt=V?a>x+.24:o.demo?a>1.79&&a>x+.24:J.hit||M>0;Lt||(v=-1),Lt&&Mt&&a-l>(V?.62:.354)&&o.fix[o.idx]<3&&v<0&&(v=a),v>=0&&a-v>=.127&&(v=-1,c=l=a,i.hammer(),M=ip(0,M-1),o.fix[o.idx]++,e.hp=rp(100,e.hp+9),o.fix[o.idx]===3&&i.success(),e.hp===100&&(w=!0,g=a));let D=v>=0?.88*Ei((a-v)/.127):1-Ei((a-c)/.276);o.busy=M>0||v>=0,o.hit=D,o.done=w,o.moving=ht<1||u<1,o.label=ot[2],Y=o.moving?1:0;let ct=Ei(u),mt=-.31+(T+.31)*ct,Pt=o.mode==="eyes"&&u>.8,it=.102*(1-Ei((Math.abs(A)-.26)/.13))*(1-Ei((-mt-1.03)/.22)),St=Pt?1.133+.063*(mt+1.5)+it+.012*Y*Qr(24*a):Ua(A*ct,mt);n.group.position.set(A*ct,St,mt),o.travel=ft,o.cheer=V&&o.done?Ei((a-g-.28)*3)*(1-Ei((a-g-1.72)*2)):0,n.group.rotation.set(0,0,0),o.crew&&!V&&(Y=0),n.group.visible=u>.015&&(!o.crew||V),n.group.scale.setScalar(ip(.01,ct)),n.update(a,D,Pt,Y,o.cheer,{progress:ft,dx:ot[0]-.038-h,dz:ot[1]+.36-d})}r.forEach((V,ot)=>V.update(a,o.fix[ot],ot===(o.pilot?o.target:o.idx))),o.speed=e.v,o.time=a,q&&!o.demo?(p=Ot(p+(J.steer||0)*N*7,-6.3,6.3),e.v=Ot(e.v+(J.gas?10:J.brake?-14:0)*N,12,39)):(p*=zu(-N*1.5),e.v+=(25+2*Qr(a*.85)-e.v)*(1-zu(-N*1.5))),e.s+=N*e.v,o.distance=rp(900,e.s-38);let pt=a%36,j=[p,-4.8,4.8,-4.4],X=[0,-35+pt*6,46-pt*4,28+pt*2];for(let V of t.list){let ot=V.i;V.s=e.s+X[ot],ot&&(V.v=e.v+[0,6,-4,2][ot]),V.x=ve(V.s)+j[ot]+(ot?.36*Qr(a+ot):0),V.y=Dt(V.x,V.s),V.yaw=np(qi(V.s))+(ot||!q?0:(J.steer||0)*.113),V.pitch=np((Dt(V.x,V.s+1)-Dt(V.x,V.s-1))*.5),V.roll=np((Dt(V.x+.9,V.s)-Dt(V.x-.9,V.s))*.556),V.vx=V.v*Qr(V.yaw),V.steer=Ot(qi(V.s+6)-qi(V.s-6),-.5,.5)}i.update(e.v,Y*(q?0:1))}let U=new sp,k=new sp,z=new sp;function Z(N,J,q){let Y=q.children[0];if(s.parent!==Y&&Y.add(s),Y.updateWorldMatrix(!0,!0),o.mode==="eyes"&&u>.8){let j=n.group.position;if(o.pilot){let X=Qr(o.yaw),V=Km(o.yaw),ot=Km(o.pitch);U.set(j.x-.065*X,j.y+.51,j.z+.065*V),k.set(U.x+X*ot,U.y-Qr(o.pitch),U.z-V*ot)}else U.set(j.x,j.y+.51+.004*Qr(a*19),j.z+.065),k.set(j.x+.032+.6*o.turn,j.y+.113+.455*o.look,j.z-.382);N.fov=70,N.near=.026}else if(o.crew){let j=o.deployed?Ei((a-y)/1.37):0,X=n.group.position,V=ip(0,.94-N.aspect)*1.85,ot=X.x*j,ft=-1.06+(X.z+1.1)*j;U.set(ot-1.43+.38*j+.15*Qr(a*.71),2.39-.37*j+V*.39,ft-3.18+1.4*j-V),k.set(ot*.89,1.43+j*.023,ft-.062),N.fov=35+V*7,N.near=.056}else if(o.mode==="drive")U.set(0,3.54,7.4),k.set(0,1.16,-7.8),N.fov=57,N.near=.14;else{let j=o.demo?1-Ei((a-.22)/2.04)+Ei((a-12.1)/2.6):.105,X=Qr(a*.43)*.27;U.set(-1.71-1.7*j+X,2.03+.58*j,-3.33-2.72*j),k.set(-.075,1.395-.32*j,-1.03+.96*j),N.fov=37,N.near=.074}N.position.copy(Y.localToWorld(U)),J.copy(Y.localToWorld(k)),N.lookAt(J),N.updateProjectionMatrix(),N.updateMatrixWorld(),o.marks=r.map(({part:j})=>(z.set(0,.104,0),j.localToWorld(z).project(N),[(1+z.x)*50,(1-z.y)*50,z.z]))}return{sim:t,p:e,state:o,view:Z,update:B,act:I,bot:n}}var ge=i=>document.getElementById(i),Xu=[...document.querySelectorAll(".mark")],Qm=[...document.querySelectorAll(".panelButton")],tc=new Set,po=i=>tc.has(i),Yu=Zm(),rn=jm(Yu),It=rn.state,Vu=["Left intake","Nose plate","Right intake"],ws=!1,ap=!1,lp=!1,go=!1,Ts=!1,Gu=new URLSearchParams(location.search),i4=cp(),lr=fp(ge,It,ec,Gu),xo,Hu,qu=!1,op=0,Wu=0,He=(i,t)=>{ge(i).textContent!==String(t)&&(ge(i).textContent=t)};function ec(){if(!ap){ap=!0,ws=!0;try{Yu.start()}catch{ws=!1}He("sound",ws?"Sound on":"Sound off")}}function mo(){qu||(qu=!0,xo=Ym(ge("road"),rn),xo.reset(),Hu?.dispose(),ge("quality").hidden=!0,He("renderer","Lite"))}function r4(){if(new URLSearchParams(location.search).has("lite"))return mo();try{let i=document.createElement("canvas"),t=i.getContext("webgl2",{alpha:!1,antialias:!1,failIfMajorPerformanceCaveat:!0});if(!t)return mo();let e=t.getExtension("WEBGL_debug_renderer_info");if(e&&/swiftshader|llvmpipe|software|lavapipe|warp\b/i.test(t.getParameter(e.UNMASKED_RENDERER_WEBGL)))return mo();i.addEventListener("webglcontextlost",mo),Hu=new Il({canvas:i,context:t,antialias:!1,alpha:!1}),Hu.setSize(innerWidth,innerHeight,!1),xo=km(ge("road"),Hu,rn),xo.reset(rn.sim)}catch{mo()}}function Sn(i){ec(),Ts=!1,It.crew&&i==="reset"?rn.act("standby"):It.crew&&i==="cycle"?rn.act("drive"):It.pilot&&i==="reset"?(rn.act("restart"),rn.act("pilot")):It.pilot&&typeof i=="number"?rn.act("strike"):i==="try"||i==="reset"?(rn.act("restart"),rn.act("camera"),i==="try"&&rn.act("repair")):i==="cycle"?rn.act(It.mode==="drive"?"camera":"drive"):typeof i=="number"?(It.mode==="drive"&&rn.act("camera"),rn.act(i),rn.act("repair")):rn.act(i),He("status",i==="demo"?"Replaying demo":i==="cycle"&&It.mode==="drive"?"Drive engaged":i==="try"||i==="repair"||i==="strike"||typeof i=="number"?"Repair queued  /  "+Vu[It.idx]:"Switching view")}ge("sound").onclick=()=>{if(!ap){ec();return}ws=!ws,Yu.mute(!ws),He("sound",ws?"Sound on":"Sound off")};ge("deploy").onclick=()=>Sn("deploy");ge("pilot").onclick=()=>Sn("pilot");ge("replay").onclick=()=>Sn("demo");ge("reset").onclick=()=>Sn("reset");ge("eye").onclick=()=>Sn("camera");ge("exit").onclick=()=>Sn("cycle");ge("look").onclick=()=>{if(It.pilot)return Sn("center");ec(),Ts=!Ts};var tg=-1/0;ge("primary").onpointerdown=i=>{i.pointerType!=="touch"||!It.pilot||It.mode!=="eyes"||It.done||(i.preventDefault(),tg=performance.now(),Sn("strike"))};ge("primary").onclick=i=>{i.detail&&performance.now()-tg<650||(It.crew?Sn(It.done?"standby":"deploy"):It.pilot?Sn(It.mode==="drive"?"pilot":It.done?"drive":"strike"):It.demo||It.mode==="drive"&&It.done?Sn("try"):It.mode==="drive"?Sn("camera"):It.done?Sn("drive"):Sn("repair"))};for(let i of[Xu,Qm])i.forEach((t,e)=>t.onclick=()=>Sn(e));ge("road").onclick=i=>{if(It.pilot||It.crew)return;if(It.demo){Sn("try");return}if(It.mode==="drive"||It.done)return;if(Ts){Ts=!1;return}let t=i.clientX/innerWidth*100,e=i.clientY/innerHeight*100,n=1/0,r=It.idx;for(let[s,[o,a,l]]of(It.marks||[]).entries()){let c=Math.hypot((t-o)*innerWidth/innerHeight,e-a);l<1&&c<n&&(n=c,r=s)}n<21?Sn(r):Sn("strike")};var ku={KeyG:"deploy",KeyH:"deploy",KeyF:"center",KeyP:"pilot",KeyA:"left",ArrowLeft:"left",KeyD:"right",ArrowRight:"right",KeyC:"camera",KeyB:"cycle",KeyR:"reset",KeyV:"demo",Space:"strike",Enter:"try"};addEventListener("keydown",i=>{if(i.ctrlKey||i.metaKey||i.altKey)return;let t=i.code;if(!(!ku[t]&&!["ArrowUp","ArrowDown","KeyW","KeyS"].includes(t))&&!(t==="Enter"&&i.target?.matches?.("button:focus-visible,a:focus-visible"))&&(i.preventDefault(),!i.repeat)){if(tc.add(t),ec(),It.crew){let e={KeyG:"deploy",KeyH:"deploy",Enter:"deploy",KeyP:"pilot",KeyB:"cycle",KeyR:"reset",KeyV:"demo"}[t];e&&Sn(e);return}if(It.pilot){let e={KeyG:"deploy",KeyH:"deploy",Space:"strike",KeyB:"cycle",KeyC:"cycle",KeyF:"center",KeyR:"reset",KeyV:"demo",KeyP:"pilot",Enter:"pilot"}[t];e&&Sn(e);return}It.mode==="drive"&&["left","right"].includes(ku[t])||ku[t]&&Sn(ku[t])}});addEventListener("keyup",i=>tc.delete(i.code));addEventListener("blur",()=>{tc.clear(),lr.reset()});document.addEventListener("visibilitychange",()=>{lp=document.hidden,Yu.mute(lp||!ws),tc.clear(),lr.reset(),Wu=0});function s4(){let i;try{i=navigator.getGamepads?.()}catch{}let t=i4(i,It,Sn),e=lr.axes;go=t.connected;let n=(l,c)=>Number(po(l))-Number(po(c)),r=n("KeyD","KeyA")||e.dx||t.dx,s=n("KeyS","KeyW")||e.dy||t.dy,o=n("ArrowRight","ArrowLeft")||e.pan||t.pan,a=n("ArrowDown","ArrowUp")||e.tilt||t.tilt;return{dx:r,dy:s,pan:o,tilt:a,hit:po("Space")||t.hit,look:po("KeyW")||po("ArrowUp")||t.up||Ts?1:Math.max(0,-t.tilt),turn:t.pan,steer:r||n("ArrowRight","ArrowLeft"),gas:s<-.23||po("ArrowUp")||t.gas,brake:s>.23||po("ArrowDown")||t.brake}}function o4(i){let t=lr.enabled;He("mode",i?"Manual drive":"Autodrive  /  "+(go?"Pad online":t?"Touch":"Manual bot")),He("view",i?"Atlas 09   /   Chase":"42   /   Manual optics");let e=It.target>=0,n=i?"You have the wheel":It.done?"Armor restored":It.notice>0?It.feedback:It.label+"  \xB7  "+(e?It.fix[It.idx]+"/3  \xB7  In reach":It.pitch<=.32?"Look down":It.range<.45?"Step closer":"Follow the orange dots");He("status",n),He("help",i?t?"Move stick up for gas, down to brake":go?"Left stick steer  \xB7  RT gas  \xB7  LT brake  \xB7  Start deploy":"A / D steer  \xB7  W / S gas and brake  \xB7  B deploy":It.done?"Take the wheel or reset to practice again":t?(lr.layout==="twin"?"Left stick move  \xB7  Right stick look":"Stick to move  \xB7  Swipe to look")+"  \xB7  Tap per hit":go?"Left stick move  \xB7  Right stick look  \xB7  RT or bottom button per hit  \xB7  R3 center  \xB7  L1 auto repair":"WASD move  \xB7  Arrows or drag to look  \xB7  Space per hit  \xB7  F center  \xB7  B drive  \xB7  H auto repair"),He("primary",i?"Pilot 42":It.done?"Drive":"Hammer"),ge("primary").disabled=!1,ge("primary").classList.toggle("armed",e&&!It.done&&!i),ge("primary").classList.toggle("swing",It.hit>.48),ge("eye").hidden=ge("stations").hidden=!0,ge("look").hidden=i,ge("exit").hidden=i||It.done,He("look","Center");let r=ge("pointer").style;r.left=50+It.x*53+"%",r.top=50+It.z*23+"%",r.transform="translate(-50%,-50%) rotate("+It.yaw+"rad)",Yn.forEach(([s,o],a)=>{let l=ge("dot"+a);l.style.left=50+s*53+"%",l.style.top=50+o*23+"%",l.className=It.fix[a]===3?"fixed":a===It.target?"hot":""}),ge("scope").hidden=i}function a4(){ge("scope").hidden=ge("stations").hidden=ge("eye").hidden=ge("look").hidden=!0,ge("exit").hidden=ge("reset").hidden=!1,ge("primary").disabled=!1;for(let i of Xu)i.hidden=!0;He("primary",It.done?"Reset track":It.deployed?"Recall 42":"Deploy 42"),He("exit","Drive"),He("view","42   /   Exterior"),He("mode","Autodrive  /  "+(It.deployed?It.done?"All clear":"Repairing":"Standby")),He("status",It.done?"42  /  Armor restored":It.deployed?It.label+"  \xB7  "+(It.moving?"Crawling":It.fix[It.idx]===3?"Repaired":It.fix[It.idx]+" / 3 hits"):"42 ready  /  "+(3-It.fix.filter(i=>i===3).length)+" panels left"),He("help",It.done?"Drive or reset the repair loop":go?"L1 deploy or recall   \xB7   Start to pilot":"H deploy or recall   \xB7   P to pilot")}function l4(){let i=It.mode==="drive",t=It.mode==="eyes",e=It.fix.filter(r=>r===3).length;if(lr.refresh(),document.body.classList.toggle("crew",It.crew),ge("deploy").hidden=It.crew||It.done&&It.pilot,He("pilot","Pilot 42"),He("reset","Reset"),ge("pilot").hidden=It.pilot,ge("layout").hidden=!(It.pilot&&lr.enabled),ge("quality").href=It.pilot?"?lite=1&pilot=1"+(lr.enabled?"&layout="+lr.layout:""):It.crew?"?lite=1&crew=1":"?lite=1",He("hp",rn.p.hp),He("repaired",e+" / 3 repaired"),ge("bar").firstElementChild.style.cssText="width:"+rn.p.hp+"%;background:"+(It.done?"var(--mint)":"var(--orange)"),He("mph",Math.round(rn.p.v*2.237)),He("lap","Loop "+String(It.loop).padStart(2,"0")+"  \xB7  "+Math.floor(It.distance)+" / 900 m"),It.crew){a4();return}if(It.pilot){ge("reset").hidden=!1,He("exit","Drive");for(let r of Xu)r.hidden=!0;o4(i);return}ge("scope").hidden=!0;let n=It.fix[It.idx]<3?It.idx:It.fix.findIndex(r=>r<3);He("mode",It.demo?"\u25B6  Demo  /  Autodrive":i?"Manual drive":"Autodrive active"),He("view",t?"42   /   Optics":i?"Atlas 09   /   Chase":"42   /   Exterior"),He("status",It.done?"Armor restored":i?"You have the wheel":It.look>.55?"Road ahead":It.label+"   /   "+(It.moving?"Moving":It.fix[It.idx]===3?"Repaired":It.fix[It.idx]+" of 3 strikes")),He("help",It.demo?"Click Start repair to fix the first panel.":i?go?"Left stick to steer   \xB7   Triggers for gas and brake":"A / D to steer   \xB7   W / S for gas and brake":It.done?"All panels repaired. Take the wheel or reset.":go?"Left stick to move   \xB7   Hold bottom button to hammer":"Click a panel to repair it, or use A / D and hold Space."),He("primary",It.demo||i&&It.done?"Start repair":i?"Pilot 42":It.done?"Drive":It.busy?"Repairing\u2026":"Repair "+Vu[n]),ge("primary").disabled=!!(It.busy&&!It.demo&&!i&&!It.done),ge("eye").hidden=i||It.demo,ge("look").hidden=!t||It.demo,ge("exit").hidden=i||It.done||It.demo,ge("reset").hidden=It.demo,ge("stations").hidden=It.demo||i||It.done,He("look",Ts?"Look down":"Look up"),He("eye",t?"Exterior":"Bot view"),He("exit","Drive"),ge("primary").classList.remove("armed","swing"),Qm.forEach((r,s)=>{r.textContent=Vu[s]+"  "+(It.fix[s]===3?"\u2713":It.fix[s]+"/3"),r.className="panelButton "+(It.fix[s]===3?"fixed":s===It.idx?"active":""),r.disabled=It.fix[s]===3}),Xu.forEach((r,s)=>{let[o,a,l]=It.marks?.[s]||[0,0,2];r.hidden=i||It.look>.36||l<0||l>1||o<4||o>96||a<20||a>83||It.fix[s]===3||It.demo,!r.hidden&&(r.style.left=o+"%",r.style.top=a-3+"%",r.className="mark "+(s===It.idx?"active":""),r.textContent="0"+(s+1)+"  /  "+It.fix[s]+"\xB73",r.setAttribute("aria-label","Repair "+Vu[s]))})}function eg(i){let t=Wu?(i-Wu)*.001:.016;if(Wu=i,!lp){qu||(op=t>.18?op+1:0,(op>=3||t>1.5)&&mo());let e=s4(),n=Math.min(.24,Math.max(.001,t));do{let r=Math.min(.05,n);rn.update(r,e),n-=r,(It.wrapped||It.time<.07)&&(Ts=!1,xo.replay())}while(n>1e-5);try{xo.draw(rn.sim,rn.p,Math.min(t,.064),0)}catch(r){if(qu)throw r;mo(),xo.draw(rn.sim,rn.p,.016,0)}l4(),ge("load").hidden=!0}requestAnimationFrame(eg)}Gu.has("pilot")||Gu.has("layout")?rn.act("pilot"):Gu.has("crew")&&rn.act("standby");ge("load").querySelector("a").href=It.pilot?"?lite=1&pilot=1"+(lr.enabled?"&layout="+lr.layout:""):It.crew?"?lite=1&crew=1":"?lite=1";r4();requestAnimationFrame(eg);})();
/*! Bundled license information:

three/build/three.core.js:
three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2025 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
